import {
  Component,
  computed,
  EventEmitter,
  HostListener,
  Output,
  signal,
  ViewChild,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-shield",
  templateUrl: "./smart-shield.component.html",
  styleUrls: ["./smart-shield.component.css"],
  standalone: false,
})
export class SmartShieldComponent {
  //vn
  productCat: any;
  productDetails: any;
  moment = moment;
  isMobile = false;
  maxDate = "20/07/2000";
  age = signal(18);
  policyTermList: number[] = [5];
  freqList = signal([
    "Yearly",
    "Half Yearly",
    "Quarterly",
    "Monthly",
    "Single",
  ]);

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();

  @HostListener("window:scroll", [])
  onWindowScroll() {
    // Show the button when scrolled down by 300 pixels
    this.showScrollToTop = window.pageYOffset > 300;
  }

  // Method to scroll to the top
  scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  constructor(
    private premiumCalc: PremiumCalculatorService,
    private productData: ProductDataService,
    private serviceListService: ServiceListService,
    private deviceVerificationService: DeviceVerificationService
  ) {}
  myForm: FormGroup;
  smartShieldForm = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    smoker: new FormControl("Non-smokar", Validators.required),
    gender: new FormControl("Male", Validators.required),
    plan: new FormControl("Level Term Assurance", Validators.required),
    dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
    policyTerm: new FormControl("5", Validators.required),
    frequency: new FormControl("Yearly", Validators.required),
    sumAssured: new FormControl("2500000", [
      Validators.required,
      this.valSumAssured.bind(this),
    ]),
    sumAssuredSldr: new FormControl("2500000", Validators.required),
  });

  valSumAssured(control: AbstractControl) {
    return control.value < 2500000
      ? { sumAssuredErr: "Minimum sum assured is 25,00,000" }
      : control.value > 1000000000
        ? { sumAssuredErr: "Maximum Sum assured is 100cr" }
        : control.value % 100000
          ? { sumAssuredErr: "Sum assured is multiple of 100000" }
          : null;
  }

  valAge(control: AbstractControl) {
    const year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    return year < 18
      ? { minageErr: "Minimum entry age is 18" }
      : year > 60
        ? { maxageErr: "Maximum entry age is 60" }
        : null;
  }

  validatForm() {
    this.smartShieldForm.markAllAsTouched();
    if (this.smartShieldForm.valid) {
      this.ApiCall();
    }
    console.log("form:", this.smartShieldForm);
  }
  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Protection Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "45",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartShieldForm.controls.dob.valueChanges.subscribe((bday: any) => {
      this.age.set(moment().diff(moment(bday, "DD/MM/YYYY"), "years"));
      if (!this.smartShieldForm.controls.dob.errors && this.age() >= 18) {
        this.fillPolicyTerm();
      }
      console.log("age:", this.age());
    });
    this.smartShieldForm.controls.sumAssured.valueChanges.subscribe(
      (val: any) => {
        this.smartShieldForm.controls.sumAssuredSldr.setValue(val, {
          emitEvent: false,
        });
      }
    );
    this.smartShieldForm.controls.sumAssuredSldr.valueChanges.subscribe(
      (val: any) => {
        this.smartShieldForm.controls.sumAssured.setValue(val, {
          emitEvent: false,
        });
      }
    );
  }

  fillPolicyTerm() {
    this.policyTermList = [];
    for (let i = 5; i <= 80 - this.age(); i++) {
      this.policyTermList.push(i);
    }
  }

  get formData() {
    return this.smartShieldForm.controls;
  }

  ApiCall() {
    let serviceName = this.serviceListService.apiNameList.smartShieldNew;
    // let serviceName = getPremiumSmartShieldNew
    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.formData.staffDiscount.value}</isStaff>
    <isJkResident>false</isJkResident>
    <smokerType>${this.formData.smoker.value}</smokerType>
    <age>${this.age()}</age>
    <gender>${this.formData.gender.value}</gender>
    <policyTerm>${this.formData.policyTerm.value}</policyTerm>
    <premFreq>${this.formData.frequency.value}</premFreq>
    <sumAssured>${this.formData.sumAssured.value}</sumAssured>
    <plan>${this.formData.plan.value}</plan>
    <isCC13Rider>false</isCC13Rider>
    <cc13Term></cc13Term>
    <cc13SA></cc13SA>
    <loanRtofInterest>0</loanRtofInterest>
    <KFC>N</KFC>
  </${serviceName}>`;

    let planCode;
    switch (this.formData.plan.value) {
      case "Level Term Assurance":
        planCode = "SHIELD2A";
        break;
      case "Increasing Term Assurance":
        planCode = "SHIELD2D";
        break;
    }
    let staffDiscount = "";
    if (this.formData.staffDiscount.value === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }

    this.formInputsByUser = {
      staffDiscount: staffDiscount,
      smokerType: this.formData.smoker.value,
      proposerName: "-",
      age: this.age(),
      gender: this.formData.gender.value,
      policyTerm: this.formData.policyTerm.value,
      premiumFrequency: this.formData.frequency.value,
      sumAssured: this.formData.sumAssured.value,
      planOption: this.formData.plan.value,
      isCC13Rider: false,
      quotationNumber: "",
      PlanName: this.formData.staffDiscount.value,
      LaDOB: this.age(),
      ProposerDOB: "",
      BasicSA: this.formData.sumAssured.value,
      PlanCode: planCode,
      TotalPremAmt: "",
      KFC: "N",
    };

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
    };
    this.premiumCalc
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.errormsg.emit("Something went wrong. Please try again later.");
          return;
        } else if (typeof response === "object") {
          this.showSuccess = true;
          this.obj = {
            showSuccess: this.showSuccess,
            formInputsByUser: this.formInputsByUser,
            productDetails: this.productDetails,
            productCode: this.productDetails.productCode,
            successJson: response,
          };

          this.productObject.emit(this.obj);
          if (this.isMobile) {
            this.scrollDown.emit();
          } else {
            this.scrollTop();
          }
        } else if (typeof response === "string") {
          this.errormsg.emit(response);
        }

        this.onFormChange();
      });
  }
  onFormChange() {
    this.smartShieldForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
