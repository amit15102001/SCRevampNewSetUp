import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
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
    selector: "app-smart-bachat-plus",
    templateUrl: "./smart-bachat-plus.component.html",
    styleUrl: "./smart-bachat-plus.component.css",
    standalone: false
})
export class SmartBachatPlusComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  isToShowProposerDetails: boolean = false;
  moment = moment;
  productCat: any;
  productDetails: any;
  planOption = ["Option A : Life", "Option B:Life Plus"];
  plans = ["Regular", "LPPT"];
  policyTerm: number[] = [];
  frequency: string[] = ["Yearly", "Half-Yearly", "Monthly"];
  ppt: number[] = [15];
  minAge: number = 3;
  age: number = 0;
  maxSumAssured = 1000000000;
  planCode: string;

  isMobile: boolean;
  showSuccess: boolean = false;
  successJson: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private serviceListService: ServiceListService,
    private deviceVerificationService: DeviceVerificationService,
  ) {}

  smartBachatPlus = new FormGroup(
    {
      staff: new FormControl("false"),
      gender: new FormControl("Male"),
      planOption: new FormControl("Option A : Life"),
      plan: new FormControl("Regular"),
      proposer_dob: new FormControl(""),
      proposerGender: new FormControl("Male"),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      policyTerm: new FormControl(15),
      ppt: new FormControl(15),
      frequency: new FormControl("Yearly"),
      sumAssured: new FormControl("200000"),
      sumAssuredtext: new FormControl(200000, [
        Validators.required,
        this.multipleOf.bind(this),
      ]),
      adtpdSumAssured: new FormControl({ value: 100000, disabled: true }),
    },
    {
      validators: this.maturity.bind(this),
    },
  );

  maturity(control: AbstractControl) {
    const formGroup = control as FormGroup;
    const policyTerm = Number(formGroup.get("policyTerm")?.value);
    if (policyTerm + this.age > 65) {
      console.log("policy Term+ tage", policyTerm + this.age);
      console.log("Maturity err:");
      return {
        maturityErr: "Maximum maturity age of Life Assured is 65 Years.",
      };
    }
    return null;
  }
  //valage
  valage(control: AbstractControl) {
    const age = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    console.log("val age:", age);
    if (age < this.minAge || age > 50 || control.value.length !== 10) {
      return {
        ageError: `Minimum age is ${this.minAge} and maximum age is 50`,
      };
    }
    return null;
  }
  //validation of proposers age
  valpAge(control: AbstractControl) {
    const age = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    console.log("proposer age:", age);
    if (age < 18 || age > 50 || isNaN(age)) {
      return {
        agePErr: `Miniumum age is 18 and maximum age is 50`,
      };
    }
    return null;
  }

  //sum assured should be multiple of 1000 valdiation
  multipleOf(control: AbstractControl) {
    if (control.value < 200000 || control.value > this.maxSumAssured) {
      return {
        minSumAss: `Minimum sum assured is 200000 and maximum sum assured is ${this.maxSumAssured == 15000000 ? "1.5cr" : "100cr"}`,
      };
    }
    return null;
  }

  setPolicyTerm() {
    this.policyTerm.length = 0;
    for (let i = 15; i <= 30; i++) {
      this.policyTerm.push(i);
    }
  }
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "4A",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTerm();
    //set value of sum assured text on vlaue change of sumassured slider
    this.smartBachatPlus.controls.sumAssured.valueChanges.subscribe(
      (sumTxt: string | null) => {
        console.log("sumassuredtext:", sumTxt);
        this.smartBachatPlus.controls.sumAssuredtext.patchValue(
          Number(sumTxt),
          { emitEvent: false },
        );
      },
    );

    this.smartBachatPlus.controls.sumAssuredtext.valueChanges.subscribe(
      (sumSldr: any) => {
        console.log("Sum slider:", sumSldr);
        this.smartBachatPlus.controls.sumAssured.patchValue(sumSldr, {
          emitEvent: false,
        });
      },
    );
    //proposer dob change
    this.smartBachatPlus.controls.proposer_dob.valueChanges.subscribe(
      (pDob: any) => {
        console.log("proposer dob:", pDob);
      },
    );
    //on dob change
    this.smartBachatPlus.controls.dob.valueChanges.subscribe((dob: any) => {
      const age = moment
        .duration(moment().diff(moment(dob, "DD/MM/YYYY")))
        .years();
      this.age = age;
      console.log("dob length", dob.length);
      this.addInsuredForm(dob);
      console.log("age: on dob achage", age);
      console.log("dob:", dob);
    });
    //on plan option change change miminum age
    this.smartBachatPlus.controls.planOption.valueChanges.subscribe(
      (planOption: string | null) => {
        if (planOption == "Option A : Life") {
          this.maxSumAssured = 1000000000;
          this.minAge = 3;
          if (this.age >= 3 && this.age < 18) {
            this.isToShowProposerDetails = true;
            this.addInsuredForm(this.smartBachatPlus.controls.dob.value!);
          }
        } else {
          this.maxSumAssured = 15000000;
          this.smartBachatPlus.controls.adtpdSumAssured.patchValue(
            this.smartBachatPlus.controls.sumAssuredtext.value,
          );
          this.minAge = 18;
          this.isToShowProposerDetails = false;
          this.smartBachatPlus.controls.dob.updateValueAndValidity();
          if (this.smartBachatPlus.controls.proposer_dob) {
            this.smartBachatPlus.controls.proposer_dob.removeValidators([
              Validators.required,
              this.valpAge,
            ]);
            this.smartBachatPlus.controls.proposer_dob.updateValueAndValidity();
          }
        }
      },
    );
    //on plan change set ppt
    this.smartBachatPlus.controls.plan.valueChanges.subscribe(
      (plan: string | undefined | null) => {
        console.log("Plan:", plan);
        this.setPolicyTerm();
        if (plan == "Regular") {
          this.ppt.length = 0;
          this.ppt.push(this.smartBachatPlus.controls.policyTerm.value!);
        }
        if (plan == "LPPT") {
          this.ppt = [7, 10, 15];
          this.smartBachatPlus.controls.ppt.setValue(7);
        }
      },
    );
    //on ppt change set policy term
    this.smartBachatPlus.controls.ppt.valueChanges.subscribe(
      (ppt: number | null) => {
        //if plan is LPPT and PPT is 10 or 15 min policy term will change to 20 instead of 15
        if (
          this.smartBachatPlus.controls.plan.value == "LPPT" &&
          (ppt == 10 || ppt == 15)
        ) {
          this.policyTerm.length = 0;
          for (let i = 20; i <= 30; i++) {
            this.policyTerm.push(i);
          }
        } else {
          this.setPolicyTerm();
        }
      },
    );
    //on policy term change ppt in regular case
    this.smartBachatPlus.controls.policyTerm.valueChanges.subscribe(() => {
      if (this.smartBachatPlus.controls.plan.value == "Regular") {
        this.ppt.length = 0;
        this.ppt.push(this.smartBachatPlus.controls.policyTerm.value!);
        this.smartBachatPlus.controls.ppt.patchValue(
          this.smartBachatPlus.controls.policyTerm.value!,
        );
      }
    });
  }

  addInsuredForm(dob: string) {
    if (
      this.smartBachatPlus.controls.planOption.value == "Option A : Life" &&
      this.age >= this.minAge &&
      this.age < 18 &&
      dob.length == 10
    ) {
      this.isToShowProposerDetails = true;
      this.smartBachatPlus.controls.proposer_dob.addValidators([
        Validators.required,
        this.valpAge.bind(this),
      ]);
    } else {
      this.isToShowProposerDetails = false;
      this.smartBachatPlus.controls.proposer_dob.clearValidators();
      this.smartBachatPlus.controls.proposer_dob.updateValueAndValidity();
    }
  }
  getplan() {
    if (this.smartBachatPlus.controls.planOption.value == "Option A : Life")
      this.planCode = "2DSBPA";
    else this.planCode = "2DSBPB";
  }

  onSubmit() {
    this.smartBachatPlus.markAllAsTouched();
    if (this.smartBachatPlus.valid) {
      const plan = this.smartBachatPlus.value.plan?.replace(/&/g, "&amp;");
      this.age = moment
        .duration(
          moment().diff(
            moment(this.smartBachatPlus.controls.dob.value, "DD/MM/YYYY"),
          ),
        )
        .years();
      let proposerAge = moment
        .duration(
          moment().diff(
            moment(
              this.smartBachatPlus.controls.proposer_dob.value,
              "DD/MM/YYYY",
            ),
          ),
        )
        .years();
      const xmlBodyParam = ` <getPremiumSmartBachatPlus xmlns="http://tempuri.org/">
                              <isStaff>${this.smartBachatPlus.controls.staff.value}</isStaff>
                              <isJKResident>false</isJKResident>
                              <age>${this.age}</age>
                              <gender>${this.smartBachatPlus.controls.gender.value}</gender>
                              <laAge>${this.age}</laAge>
                              <policyTerm>${this.smartBachatPlus.value.policyTerm}</policyTerm>
                              <premPayingTerm>${this.smartBachatPlus.value.ppt}</premPayingTerm>
                              <premFreq>${this.smartBachatPlus.value.frequency}</premFreq>
                              <sumAssured>${this.smartBachatPlus.controls.sumAssuredtext.value}</sumAssured>
                              <plan>${this.smartBachatPlus.controls.planOption.value}</plan>
                              <planOption>${plan}</planOption>
                              <adtpdval>${this.smartBachatPlus.controls.planOption.value == "Option A:Life" ? 0 : this.smartBachatPlus.controls.sumAssuredtext.value}</adtpdval>
                              <IsBackdate>false</IsBackdate>
                              <Backdate></Backdate>
                              <IsMines>false</IsMines>
                              <KFC>false</KFC>
                            </getPremiumSmartBachatPlus>`;

      const formInputsByUser = {
        plan: this.smartBachatPlus.controls.plan.value,
        age: this.age,
        proposerAge: this.age >= 18 ? this.age : proposerAge,
        gender: this.smartBachatPlus.value.gender,
        premiumFrequency: this.smartBachatPlus.value.frequency,
        policyTerm: this.smartBachatPlus.value.policyTerm,
        premiumPayingTerm: this.smartBachatPlus.value.ppt,
        staffDiscount:
          this.smartBachatPlus.value.staff == "true" ? "Yes" : "No",
        LaDOB:
          this.smartBachatPlus.controls.proposer_dob.value !== undefined
            ? this.smartBachatPlus.controls.proposer_dob.value
            : this.smartBachatPlus.controls.dob.value,
        ProposerDOB: this.smartBachatPlus.value.proposer_dob,
        Frequency: this.smartBachatPlus.value.frequency,
        PolicyTerm: this.smartBachatPlus.value.policyTerm,
        PremPayingTerm: "0",
        PlanCode: this.planCode,
        KFC: "n",
        planOption: this.smartBachatPlus.value.planOption,
        sumAssured: this.smartBachatPlus.value.sumAssured,
        quotationNumber: "",
        backDating: "",
        TotalPremAmt: "",
        proposer_Is_Same_As_Life_Assured: "Y",
        userType: "",
        adtpRiderSumAssured:
          this.smartBachatPlus.controls.planOption.value == "Option A:Life"
            ? "NA"
            : this.smartBachatPlus.controls.sumAssuredtext.value,
      };
      const inputObj = {
        formInputsByUser: formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.serviceListService.apiNameList.smartBachatPlus,
        )
        .then((response) => {
          if (response == undefined || response == null) {
            this.errormsg.emit("Something went wrong. Please try again later.");
            return;
          } else if (typeof response === "object") {
            this.showSuccess = true;
            this.obj = {
              showSuccess: this.showSuccess,
              formInputsByUser: formInputsByUser,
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

  onFormChange() {
    this.smartBachatPlus.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
