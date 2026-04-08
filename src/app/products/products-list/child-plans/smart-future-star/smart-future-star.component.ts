import {
  Component,
  EventEmitter,
  HostListener,
  Output,
  ViewChild,
} from "@angular/core";
import moment from "moment";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-future-star",
  standalone: false,
  templateUrl: "./smart-future-star.component.html",
  styleUrl: "./smart-future-star.component.css",
})
export class SmartFutureStarComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails: any;
  moment = moment;
  productName: any;
  productCode: any;
  uin: any;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();
  maxAgeLimit = 15;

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
    private apiServ: ApiServiceService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    private deviceVerificationService: DeviceVerificationService,
  ) {}

  age: any;
  pAge: any;
  showFunds = false;
  minPolicyTerm = 15;
  maxPolicyTerm = 25;
  policyTermList: any;
  minPremiumAmount = 400000;
  isMobile: any;
  PPTList = [7, 10, 12];
  premiumFreqList = ["Yearly", "Half Yearly", "Monthly"];
  todate = new Date();
  //--------------------Form Controls ----------------------------//

  public smartFutureStarForm = new FormGroup(
    {
      staffDiscount: new FormControl("No"),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      policyTerm: new FormControl(15, [
        Validators.required,
        this.valPolicyTerm.bind(this),
      ]),
      premiumFreq: new FormControl("Yearly", [Validators.required]),
      PPT: new FormControl(7),
      premiumPaymentTerm: new FormControl(7, [Validators.required]),
      lifeAssured_dob: new FormControl("", [
        Validators.required,
        this.valpAge.bind(this),
      ]),
      lifeAssured_gender: new FormControl("Male", Validators.required),
      premiumAmount: new FormControl(400000, this.valPremiumAmount.bind(this)),
      premiumAmountTxt: new FormControl("4,00,000", [
        Validators.required,
        this.valPremiumAmountTxt.bind(this),
      ]),
    },
    {
      validators: [this.validateMaturityAge.bind(this)],
    },
  );

  get form() {
    return this.smartFutureStarForm.controls;
  }

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Child Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3X",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTerm(25, 15);
    // this.smartFutureStarForm.controls.premiumAmountTxt.valueChanges.subscribe((premTxt:any)=>{

    //   let premtxts=premTxt.replace(',','');

    //   this.smartFutureStarForm.controls.premiumAmount.setValue(premtxts);
    // })
    this.smartFutureStarForm.get("dob")?.valueChanges.subscribe((value) => {
      this.age = moment().diff(moment(value, "DD-MM-YYYY"), "years");

      // this.minPolicyTerm = Math.max(18 - this.age, 8);
      // this.maxPolicyTerm = 25 - this.age;

      // if (!isNaN(this.maxPolicyTerm) && !isNaN(this.minPolicyTerm)) {
      //   this.setPolicyTerm(this.maxPolicyTerm, this.minPolicyTerm);
      // }
    });

    this.smartFutureStarForm
      .get("lifeAssured_dob")
      ?.valueChanges.subscribe((value) => {
        this.pAge = moment().diff(moment(value, "DD-MM-YYYY"), "years");
        // this.minPolicyTerm = Math.max(18 - this.age, 8);
        // this.maxPolicyTerm = Math.max(
        //   Math.min(25 - this.age, 65 - this.pAge),
        //   this.minPolicyTerm,
        // );
        // if (!isNaN(this.maxPolicyTerm) && !isNaN(this.minPolicyTerm)) {
        //   this.setPolicyTerm(this.maxPolicyTerm, this.minPolicyTerm);
        // }
      });

    // this.smartFutureStarForm
    //   .get("premiumPaymentTerm")
    //   ?.valueChanges.subscribe((response: any) => {
    //     this.getMinPremiumAmount();
    //   });
    // this.smartFutureStarForm
    //   .get("premiumPaymentMode")
    //   ?.valueChanges.subscribe((response: any) => {
    //     this.getMinPremiumAmount();
    //   });
  }

  //-------------------------validations -------------------------//
  valage(control: AbstractControl) {
    const a = moment();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 65) {
      return { ageErr1: true };
    }
    return null;
  }

  valpAge(control: AbstractControl) {
    const a = moment();
    const selectedDate = moment(control.value, "DD/MM/YYYY");
    const days = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .days();

    const month = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .months();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (selectedDate.isAfter(a, "day")) {
      return { pAge: true };
    }
    if ((days < 30 && month == 0 && year == 0) || year > 15) {
      return { pAge: true };
    }
    return null;
  }

  valPolicyTerm(control: AbstractControl) {
    if (
      control.value > this.maxPolicyTerm ||
      control.value < this.minPolicyTerm
    ) {
      return { policyTermError: true };
    }
    return null;
  }

  valPremiumAmount(control: AbstractControl) {
    return null;
  }
  valPremiumAmountTxt(control: AbstractControl) {
    let num = control.value.replace(",", "");
    num = Number(num);
    return null;
  }

  validateMaturityAge(group: AbstractControl) {
    var policyHolderAgeSelected = this.age;
    var lifeAssuredgeSelected = this.pAge;
    var policyTermSelected = Number(group.get("policyTerm")?.value);

    if (
      lifeAssuredgeSelected + policyTermSelected > 35 ||
      lifeAssuredgeSelected + policyTermSelected < 18
    ) {
      return { matError: true };
    }
    return null;
  }

  setPolicyTerm(max: any, min: any) {
    this.policyTermList = [];
    for (let index = min; index <= max; index++) {
      this.policyTermList.push(index);
    }
    this.smartFutureStarForm.controls.policyTerm.setValue(
      this.policyTermList[0],
    );
  }

  // getMinPremiumAmount() {
  //   var paymentMode = this.form.premiumFreq.value;
  //   switch (paymentMode) {
  //     case "Yearly":
  //       this.minPremiumAmount = 50000;
  //       this.showText(this.minPremiumAmount);
  //       this.form.premiumAmount.setValue(this.minPremiumAmount);

  //       // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForYearly_PPTlessThan8})`;
  //       break;
  //     case "Half Yearly":
  //       this.minPremiumAmount = 25000;
  //       this.showText(this.minPremiumAmount);
  //       this.form.premiumAmount.setValue(this.minPremiumAmount);

  //       // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForHalfYearly_PPTlessThan8})`;
  //       break;

  //     case "Monthly":
  //       this.minPremiumAmount = 5500;
  //       this.showText(this.minPremiumAmount);
  //       this.form.premiumAmount.setValue(this.minPremiumAmount);

  //       // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForMonthly_PPTlessThan8})`;
  //       break;
  //     default:
  //       this.minPremiumAmount = 75000;
  //       break;
  //   }

  //   // this.smartFutureStarForm.controls.premiumAmount.setValue(
  //   //   Number(this.minPremiumAmount)
  //   // );
  //   this.smartFutureStarForm.controls.premiumAmountTxt.setValue(
  //     this.showText(this.minPremiumAmount),
  //   );
  // }
  //-------------------- summassured --------------------//

  minmax(val: any) {
    var min = Number(this.minPremiumAmount);
    var max = 999900000;
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.premiumAmountTxt.setValue("4,00,000");
        this.form.premiumAmount.setValue(400000);
      } else {
        this.form.premiumAmount.setValue(numberValue);
        this.form.premiumAmountTxt.setValue(this.showText(numberValue));
      }
    } else {
      this.form.premiumAmountTxt.setValue("4,00,000");
      this.form.premiumAmount.setValue(400000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartFutureStarForm.value.premiumAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.premiumAmountTxt.setValue(OnlyNumber);
    return OnlyNumber;
  }

  onSubmit() {
    this.smartFutureStarForm.markAllAsTouched();
    if (this.smartFutureStarForm.valid) {
      let serviceTag = this.servList.apiNameList.smartFutureStar;
      let xmlBodyParam = `
    <${serviceTag} xmlns="http://tempuri.org/">
    <isStaff>${
      this.smartFutureStarForm.controls.staffDiscount.value == "Yes"
        ? true
        : false
    }</isStaff>
        <isJKResident></isJKResident>
    <childAge>${this.pAge}</childAge>
    <laAge>${this.age}</laAge>
    <gender>${this.form.gender.value}</gender>
    <policyTerm>${Number(this.form.policyTerm.value)}</policyTerm>
    <premiumPayingTerm>${Number(this.form.PPT.value)}</premiumPayingTerm>
    <premFreq>${this.form.premiumFreq.value}</premFreq>
    <sumAssured>${this.form.premiumAmount.value}</sumAssured>
    <IsBackdate></IsBackdate>
    <Backdate></Backdate>
    <IsMines></IsMines>
    <KFC></KFC>
    </${serviceTag}>`;
      // <perInvIndexFund>0</perInvIndexFund>
      // <perInvPEManagedFund>0</perInvPEManagedFund>
      this.apiServ.callServiceHits("getPremiumSmartFuture", "", "");
      this.formInputsByUser = {
        staffDiscount:
          this.smartFutureStarForm.controls.staffDiscount.value == "Yes"
            ? true
            : false,
        childAgeEntry: this.age,
        lifeAssuredAgeEntry: this.pAge,
        gender: this.form.gender.value,
        laGender: this.form.lifeAssured_gender.value,
        premiumPayingTerm: Number(this.form.PPT.value),
        premiumAmount: this.form.premiumAmount.value,
        PlanName: this.productDetails.productName,
        ChildDOB: moment(this.form.dob.value).format("DD-MM-YYYY"),
        lifeAssuredDOB: moment(this.form.lifeAssured_dob.value).format(
          "DD-MM-YYYY",
        ),
        TotalPremAmt: this.form.premiumAmount.value,
        PolicyTerm: Number(this.form.policyTerm.value),
        PlanCode: this.productDetails.productCode,
        premiumFrequency: this.form.premiumFreq.value,
        KFC: "N",
      };
      console.log(this.formInputsByUser);
      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(inputObj, serviceTag)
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
  }
  onFormChange() {
    this.smartFutureStarForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
