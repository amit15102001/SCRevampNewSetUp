import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
  ViewEncapsulation,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { log } from "@tensorflow/tfjs-core/dist/log";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-platina-supreme",
  templateUrl: "./smart-platina-supreme.component.html",
  styleUrl: "./smart-platina-supreme.component.css",
  standalone: false,
})
export class SmartPlatinaSupremeComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();

  productCat: any;
  productDetails: any;
  moment = moment;

  age: any;
  proposerAge: any;
  year: any;
  month: any;
  isToShowProposerDetails: any;
  showProposer = false;
  terms: any = [];
  PPlist: any = [15, 20, 25, 30];
  pptHidden = false;
  ppt: any = [7, 8, 10];
  payings: any = [5, 10, 15];
  planCode: any;
  api: any;
  incomePlanTypeList = [
    "Level Guaranteed Income",
    "Increasing Guaranteed Income",
  ];
  minPolicyTerm = 8;
  maxPolicyTerm = 12;
  adbRiderTermId: any;
  adbSumAssuredErrorId: any;
  APPDTermErrId: any;
  appdSumAssuredErrorId: any;
  appdbRiderTermList = [8];
  adbRiderTermList = [8];
  minMaturityAge = 18;
  maxMaturityAge = 75;

  showSuccess: boolean = false;
  successJson: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;

  //--------------------Form Controls ----------------------------//

  public smartPlatinaSupreme = new FormGroup(
    {
      staff_discount: new FormControl("false"),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      age: new FormControl({ value: 0, disabled: true }),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl(""),
      proposerAge: new FormControl({ value: 0, disabled: true }),
      policyTerm: new FormControl("", [Validators.required]),
      incomePlan: new FormControl("Level Guaranteed Income", [
        Validators.required,
      ]),
      payoutPeriods: new FormControl("15", [Validators.required]),
      premiumFrequency: new FormControl("Yearly", [Validators.required]),
      incomeFrequency: new FormControl("Yearly", [Validators.required]),
      ppt: new FormControl(7),
      sumAmount: new FormControl(50000),
      sumAmounttext: new FormControl("50,000", [
        Validators.required,
        // this.mutipleof,
      ]),
      showADB: new FormControl(false),
      ADBTerm: new FormControl(8),
      ADBSA: new FormControl(),
      showAPPD: new FormControl(false),
      APPDTerm: new FormControl(8),
      APPDSA: new FormControl(),
    },
    {
      validators: [
        this.validateMaturity.bind(this),
        this.validatesumAmount.bind(this),
        this.validateADBRiderSumAssured.bind(this),
        this.validateAPPDRiderSumAssured.bind(this),
      ],
    },
  );

  constructor(
    private productDataService: ProductDataService,
    private premCalculatorService: PremiumCalculatorService,
    public deviceVerificationService: DeviceVerificationService,
    private servList: ServiceListService,
    private apiServ: ApiServiceService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productDataService.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3G",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTermOnLPPTChange("");

    this.smartPlatinaSupreme
      .get("policyTerm")
      ?.valueChanges.subscribe((policyTerm) => {
        this.setRiderTermsOnPolicyTermLPPTChange(policyTerm);
      });

    this.smartPlatinaSupreme.get("ppt")?.valueChanges.subscribe((ppt) => {
      this.setPolicyTermOnLPPTChange(ppt);
    });

    this.smartPlatinaSupreme.get("dob")?.valueChanges.subscribe((dob) => {
      this.age = moment().diff(moment(dob, "DD/MM/YYYY"), "years");

      this.smartPlatinaSupreme.controls.age.setValue(
        Number(Number.isNaN(this.age) ? 0 : this.age),
      );

      if (this.age < 18) {
        this.showProposer = true;

        this.smartPlatinaSupreme.controls.proposerDOB.setValidators([
          Validators.required,
          this.valProposerAge.bind(this),
        ]);
      } else {
        this.showProposer = false;
        this.smartPlatinaSupreme.controls.proposerDOB.clearValidators();
      }
      this.smartPlatinaSupreme.controls.proposerDOB.updateValueAndValidity();
    });
    this.smartPlatinaSupreme.controls.proposerDOB.valueChanges.subscribe(
      (val) => {
        var age = moment
          .duration(moment().diff(moment(val, "DD/MM/YYYY")))
          .years();
        this.smartPlatinaSupreme.controls.proposerAge.setValue(
          Number(Number.isNaN(age) ? 0 : age),
        );
      },
    );
  }
  //-------------------validation-----------------------//
  valage(control: AbstractControl) {
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    this.age = year;
    //change validation of age from 65 to 55
    if (year < 3 || year > 60) {
      return { ageErr1: true };
    }
    return null;
  }

  setRiderTermsOnPolicyTermLPPTChange(policyTerm: any) {
    if (this.form.ppt.value == 7) {
      this.setRiderTerm(8, policyTerm);
    }
    if (this.form.ppt.value == 8) {
      this.setRiderTerm(9, policyTerm);
    }
    if (this.form.ppt.value == 10) {
      this.setRiderTerm(11, policyTerm);
    }
  }

  setRiderTerm(min: any, max: any) {
    this.adbRiderTermList = [];
    this.appdbRiderTermList = [];

    for (let index = min; index <= max; index++) {
      this.adbRiderTermList.push(index);
      this.appdbRiderTermList.push(index);
    }
    this.smartPlatinaSupreme.controls.ADBTerm.setValue(
      this.adbRiderTermList[0],
    );

    this.smartPlatinaSupreme.controls.APPDTerm.setValue(
      this.appdbRiderTermList[0],
    );
  }

  setPolicyTermOnLPPTChange(ppt: any) {
    this.terms = [];

    if (ppt == 7) {
      this.minPolicyTerm = 8;
      this.maxPolicyTerm = 12;
      this.setRiderTerm(8, this.form.policyTerm.value);
    } else if (ppt == 8) {
      this.minPolicyTerm = 9;
      this.maxPolicyTerm = 13;
      this.setRiderTerm(9, this.form.policyTerm.value);
    } else if (ppt == 10) {
      this.minPolicyTerm = 11;
      this.maxPolicyTerm = 15;
      this.setRiderTerm(11, this.form.policyTerm.value);
    } else if (ppt == "") {
      this.minPolicyTerm = 8;
      this.maxPolicyTerm = 12;
    }
    for (let i = this.minPolicyTerm; i <= this.maxPolicyTerm; i++) {
      this.terms.push(i);
    }
    this.form.policyTerm.setValue(this.terms[0]);
  }

  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      var adbSumAssured = group.get("ADBSA")?.value;
      var sumAssured = group.get("sumAmount")?.value;
      sumAssured = sumAssured * 33;
      if (
        isNaN(adbSumAssured) ||
        adbSumAssured === undefined ||
        adbSumAssured === null ||
        adbSumAssured === ""
      ) {
        this.adbSumAssuredErrorId = `Please enter ADB Rider Sum Assured.`;
        return { adbSumAssuredErrorId: true };
      } else if (
        adbSumAssured < 50000 ||
        adbSumAssured > Math.min(20000000, sumAssured)
      ) {
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB Rider between ${new Intl.NumberFormat("en-IN").format(50000)} and ${new Intl.NumberFormat("en-IN").format(Math.min(20000000, sumAssured))}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  valProposerAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    console.log("yearaa", year);

    if (year < 18 || year == null || isNaN(year) || !inputDate.isValid()) {
      return { proposerDOBErr: true };
    }
    return null;
  }
  validateAPPDRiderSumAssured(group: AbstractControl) {
    if (group.value.showAPPD) {
      var appdSumAssured = group.get("APPDSA")?.value;
      var sumAssured = group.get("sumAmount")?.value;
      sumAssured = sumAssured * 11;
      if (
        isNaN(appdSumAssured) ||
        appdSumAssured === undefined ||
        appdSumAssured === null ||
        appdSumAssured === ""
      ) {
        this.appdSumAssuredErrorId = `Please enter ATPDB Rider Sum Assured.`;
        return { appdSumAssuredErrorId: true };
      } else if (
        appdSumAssured < 50000 ||
        appdSumAssured > Math.min(15000000, sumAssured)
      ) {
        this.appdSumAssuredErrorId = `Enter Sum assured for APPD Rider between ${new Intl.NumberFormat("en-IN").format(50000)} and ${new Intl.NumberFormat("en-IN").format(Math.min(15000000, sumAssured))}.`;
        return { appdSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = moment(group.get("dob")?.value, "DD/MM/YYYY");
    const year = moment.duration(moment().diff(date)).years();
    const plan = group.get("plan")?.value;
    const ppt = group.get("ppt")?.value;
    const maturity = year + Number(policyTerm);
    if (maturity < this.minMaturityAge || maturity > this.maxMaturityAge) {
      return { matErr: true };
    }

    return null;
  }

  validatesumAmount(group: AbstractControl) {
    var sumAssured = group.get("sumAmount")?.value;
    var txt = group.get("sumAmount")?.value;
    var parts = txt.toString().split(",");
    txt = parts.join("");
    if (txt == sumAssured) {
      if (sumAssured < 50000) {
        //  this.form.sumAmounttext.setValue('5,0000');
        this.form.sumAmount.setValue(50000);
        return { minSumError: true };
      }
    } else {
      if (txt < 50000) {
        // this.form.sumAmounttext.setValue('2500000');
        // this.form.sumAmount.setValue(2500000);
        return { minSumError: true };
      }
    }

    return null;
  }

  // mutipleof(control: AbstractControl) {
  //   //removing commas from number
  //   var parts = control.value.toString().split(",");
  //   var val = parts.join("");
  //   //Min max logic
  //   if (!isNaN(Number(val))) {
  //     var numberValue = Number(val);
  //     if (numberValue % 1000 != 0) {
  //       return { multipleErr: true };
  //     }
  //     return null;
  //   }
  //   return { invalidInput: true };
  // }

  //---------------------------------------

  get form() {
    return this.smartPlatinaSupreme.controls;
  }

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.sumAmounttext.setValue("5,0000");
        this.form.sumAmount.setValue(50000);
      } else {
        this.form.sumAmount.setValue(numberValue);
        this.form.sumAmounttext.setValue(this.showText(numberValue));
      }
    } else {
      this.form.sumAmounttext.setValue("5,0000");
      this.form.sumAmount.setValue(50000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartPlatinaSupreme.value.sumAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.sumAmounttext.setValue(OnlyNumber);
    return OnlyNumber;
  }

  //-------------------- summassured --------------------//

  onSubmit() {
    this.smartPlatinaSupreme.markAllAsTouched();
    if (this.smartPlatinaSupreme.valid) {
      var xmlBodyParam = `<getPremSmartPlatinaSupreme3 xmlns="http://tempuri.org/">
    <isStaff>${this.form.staff_discount.value}</isStaff>
    <channelType></channelType>
    <age>${this.age}</age>
    <gender>${this.form.gender.value}</gender>
    <policyholderAge>${this.age}</policyholderAge>
    <policyholderGender>${this.form.gender.value}</policyholderGender>
     <ppt>${this.form.ppt.value}</ppt>
    <policy_Term>${this.form.policyTerm.value}</policy_Term>    
   <payout_period>${this.form.payoutPeriods.value}</payout_period>
    <premiumAmt>${this.form.sumAmount.value}</premiumAmt>
    <premFreqMode>${this.form.premiumFrequency.value}</premFreqMode>
    <income_plan>${this.form.incomePlan.value}</income_plan>
    <gauranteed_income_freq>${this.form.incomeFrequency.value}</gauranteed_income_freq>
    <isadb>${this.smartPlatinaSupreme.value.showADB}</isadb>
    <adbterm>${this.smartPlatinaSupreme.value.showADB ? this.smartPlatinaSupreme.value.ADBTerm : 0}</adbterm>
    <adbsumassured>${
      this.smartPlatinaSupreme.value.showADB
        ? this.smartPlatinaSupreme.value.ADBSA
        : 0
    }</adbsumassured>
    <isatpdb>${this.smartPlatinaSupreme.value.showAPPD}</isatpdb>
    <atpdbterm>${this.smartPlatinaSupreme.value.showAPPD ? this.smartPlatinaSupreme.value.APPDTerm : 0}</atpdbterm>
    <atpdbsumassured>${
      this.smartPlatinaSupreme.value.showAPPD
        ? this.smartPlatinaSupreme.value.APPDSA
        : 0
    }</atpdbsumassured>
     <IsBackdate>false</IsBackdate>
    <Backdate></Backdate>
    <cashierDate></cashierDate>
    <IsMines></IsMines>
  </getPremSmartPlatinaSupreme3>`;

      //move to call api service hit

      this.apiServ.callServiceHits("getPremSmartPlatinaSupreme3", "", "");

      let formInputsByUser = {
        staff: this.form.staff_discount.value,
        proposerName: "-",
        age: this.age,
        gender: this.form.gender.value,
        proposerAgeEntry: this.form.proposerAge.value,
        proposerGender:
          this.age < 18
            ? this.form.proposerGender.value
            : this.form.gender.value,
        premiumFrequency: this.form.premiumFrequency.value,
        sumAssured: this.form.sumAmount.value,
        viewOfADBRiderOption: this.smartPlatinaSupreme.value.showADB,
        adbRiderDetails: {
          adbTerm: this.smartPlatinaSupreme.value.ADBTerm,
          adbSumAssured: this.smartPlatinaSupreme.value.ADBSA,
        },
        viewOfappdRiderOption: this.smartPlatinaSupreme.value.showAPPD,
        appdRiderDetails: {
          appdTerm: this.smartPlatinaSupreme.value.APPDTerm,
          appdSumAssured: this.smartPlatinaSupreme.value.APPDSA,
        },
        incomePlan: this.smartPlatinaSupreme.value.incomePlan,
        policyTerm: this.smartPlatinaSupreme.value.policyTerm,
        payoutPeriods: this.smartPlatinaSupreme.value.payoutPeriods,
        quotationNumber: "",
        PlanName: this.productDetails.productName,
        LaDOB: moment(this.form.dob.value).format("DD/MM/YYYY"),

        ProposerDOB: "",
        BasicSA: "",
        TotalPremAmt: this.form.sumAmount.value,
        incomeFrequency: this.form.incomeFrequency.value,
        PremPayingTerm: this.form.ppt.value,
        PlanCode: "SSWAP",
        KFC: "N",
        plans: "",
        userType: "",
      };

      var inputObj = {
        formInputsByUser: formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      console.log(inputObj);

      this.premCalculatorService
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartPlatinaSupreme,
        )
        .then((response) => {
          console.log(response);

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
    this.smartPlatinaSupreme.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
