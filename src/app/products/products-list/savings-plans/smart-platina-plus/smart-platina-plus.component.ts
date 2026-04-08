import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { __values } from "tslib";
import { SmartPlatinaPlusProperties } from "./smart-platina-plus-properties";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-platina-plus",
  templateUrl: "./smart-platina-plus.component.html",
  styleUrls: ["./smart-platina-plus.component.css"],
  standalone: false,
})
export class SmartPlatinaPlusComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;

  adbRiderTermErrId = "";
  adbRiderSumAssuredErrText = "";
  atpdbRiderTerm: any | undefined;
  maturityAgeErrId = "";
  atpdbSumAssuredErrId = "";
  atpdbRiderTermErrId = "";
  policyTerm: any;
  sumAssuredErrId = "";

  policyTermList!: string[];
  adbRiderTermList!: string[];
  atpdbRiderTermList!: string[];
  smartplatinaPlus = new SmartPlatinaPlusProperties();

  age: any;
  year: any;
  month: any;
  isToShowProposerDetails: any;
  atpdbDiv: any;
  premiumFrequencyList: any = ["Yearly", "Half-Yearly", "Monthly"];
  guranteedIncomeFreqList: any = [
    "Yearly",
    "Half-Yearly",
    "Quarterly",
    "Monthly",
  ];
  payings: any = [7, 8, 10];
  payOutList: any = [15, 20, 25, 30];
  maxvalue: any;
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
  //--------------------Form Controls ----------------------------//

  public smartPlatinaPlusForm = new FormGroup(
    {
      staff_discount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      policyTerm: new FormControl(12, [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      premiumPayingTerm: new FormControl(7),
      guranteedIncomeFreq: new FormControl("Yearly"),
      payoutPeriod: new FormControl(15),
      incomePlan: new FormControl("Life Income"),
      proposer_dob: new FormControl(""),
      sumAssured: new FormControl(50000),
      proposerGender: new FormControl("Male"),
      adbRiderChosen: new FormControl(false),
      adbSumAssured: new FormControl(),
      ATPDBRiderChosen: new FormControl(false),
      atpdbRiderTerm: new FormControl("7"),
      atpdbSumAssured: new FormControl(),
      adbRiderTerm: new FormControl("7"),
      sumAssuredtext: new FormControl("50,000", [
        Validators.required,
        this.mutipleof,
      ]),
    },
    {
      validators: [
        this.validateMaturity,
        this.validateAbSumAssured.bind(this),
        this.validateAtpSumAssured.bind(this),
      ],
    },
  );

  constructor(
    private apiServ: ApiServiceService,
    private productData: ProductDataService,
    private stringConstantService: StringConstantService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2X",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTerm();
    this.smartPlatinaPlusForm
      .get("adbRiderChosen")
      ?.valueChanges.subscribe((adbSumAssured) => {
        if (adbSumAssured == true) {
          this.smartPlatinaPlusForm
            .get("adbSumAssured")
            ?.setValidators([Validators.required]);
          this.smartPlatinaPlusForm.get("adbSumAssured")?.markAsUntouched();
        } else {
          this.smartPlatinaPlusForm.get("adbSumAssured")?.clearValidators();
          this.smartPlatinaPlusForm.get("adbSumAssured")?.markAsUntouched();
        }
        this.smartPlatinaPlusForm
          .get("adbSumAssured")
          ?.updateValueAndValidity();
      });
    this.smartPlatinaPlusForm
      .get("ATPDBRiderChosen")
      ?.valueChanges.subscribe((atpdSumAssured) => {
        if (atpdSumAssured == true) {
          this.smartPlatinaPlusForm
            .get("atpdbSumAssured")
            ?.setValidators([Validators.required]);
          this.smartPlatinaPlusForm.get("adbSumAssured")?.markAsUntouched();
        } else {
          this.smartPlatinaPlusForm.get("atpdbSumAssured")?.clearValidators();
          this.smartPlatinaPlusForm.get("atpdbSumAssured")?.markAsUntouched();
        }
        this.smartPlatinaPlusForm
          .get("atpdbSumAssured")
          ?.updateValueAndValidity();
      });
    this.smartPlatinaPlusForm.get("dob")?.valueChanges.subscribe((value) => {
      this.smartPlatinaPlusForm.get("proposer_dob")?.clearValidators();
      this.age = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();

      this.setPolicyTerm();
      if (this.age < 18 && this.age >= 0) {
        this.isToShowProposerDetails = true;
        this.smartPlatinaPlusForm
          .get("proposer_dob")
          ?.setValidators([Validators.required, this.valpAge]);
        this.smartPlatinaPlusForm.controls.adbRiderChosen.patchValue(false);
        this.smartPlatinaPlusForm.controls.ATPDBRiderChosen.patchValue(false);
      } else {
        this.isToShowProposerDetails = false;
      }
      this.smartPlatinaPlusForm.get("proposer_dob")?.updateValueAndValidity();
    });

    this.smartPlatinaPlusForm
      .get("premiumPayingTerm")
      ?.valueChanges.subscribe((value) => {
        value = Number(value);
        if (value == 10) {
          this.payOutList = [15, 20, 25];
        } else if (value == 7 || value == 8) {
          this.payOutList = [15, 20, 25, 30];
        }
        this.form.payoutPeriod.setValue(15);
        this.setPolicyTerm();
      });

    this.smartPlatinaPlusForm
      .get("payoutPeriod")
      ?.valueChanges.subscribe((value) => {
        this.setPolicyTerm();
      });
  }

  validateAbSumAssured(group: AbstractControl) {
    const adbSumAssured = group.get("adbSumAssured")?.value;
    this.smartplatinaPlus.maxADBRiderSumAssuredLimit = Math.min(
      group.get("sumAssured")?.value * 11 * 3,
      20000000,
    );
    if (
      group.get("adbRiderChosen")?.value &&
      group.get("adbSumAssured")?.dirty
    ) {
      if (
        isNaN(adbSumAssured) ||
        adbSumAssured < this.smartplatinaPlus.minADBRiderSumAssuredLimit ||
        adbSumAssured > this.smartplatinaPlus.maxADBRiderSumAssuredLimit
      ) {
        const errorFlag = "nullOrMinSA";
        this.adbRiderSumAssuredErrText =
          this.stringConstantService.getABDRiderSumAssuredErr(
            errorFlag,
            this.smartplatinaPlus.minADBRiderSumAssuredLimit,
            this.smartplatinaPlus.maxADBRiderSumAssuredLimit,
            this.smartplatinaPlus.multipleADBRider,
          );
        return { adbRiderSAErr: true };
      }
    }
    return null;
  }

  validateAtpSumAssured(group: AbstractControl) {
    const atpdbSumAssured = group.get("atpdbSumAssured")?.value;
    this.smartplatinaPlus.maxATPDBRiderSumAssuredLimit = Math.min(
      group.get("sumAssured")?.value * 11,
      15000000,
    );
    if (group.get("ATPDBRiderChosen") && group.get("atpdbSumAssured")?.dirty) {
      if (
        isNaN(atpdbSumAssured) ||
        atpdbSumAssured === undefined ||
        atpdbSumAssured === null ||
        atpdbSumAssured < this.smartplatinaPlus.minATPDBRiderSumAssuredLimit ||
        atpdbSumAssured > this.smartplatinaPlus.maxATPDBRiderSumAssuredLimit
      ) {
        const errorFlag = "nullOrMinSA";
        this.atpdbSumAssuredErrId =
          this.stringConstantService.getATPDBRiderSumAssuredErr(
            errorFlag,
            this.smartplatinaPlus.minATPDBRiderSumAssuredLimit,
            this.smartplatinaPlus.maxATPDBRiderSumAssuredLimit,
            this.smartplatinaPlus.multipleATPDBRider,
          );
        return { atpRider: true };
      }
    }
    return null;
  }

  onADBRiderUpdateTerm() {
    this.adbRiderTermList = [];
    var payout = this.form.premiumPayingTerm.value
      ? this.form.premiumPayingTerm.value
      : 7;
    for (let i = payout; i <= this.maxvalue; i++) {
      this.adbRiderTermList.push(i.toString());
    }
    this.smartPlatinaPlusForm.controls.adbRiderTerm.setValue(
      this.adbRiderTermList[0],
    );
  }

  onATPDBRiderUpdateTerm() {
    this.atpdbRiderTermList = [];
    var payout = this.form.premiumPayingTerm.value
      ? this.form.premiumPayingTerm.value
      : 7;
    for (let i = payout; i <= this.maxvalue; i++) {
      this.atpdbRiderTermList.push(i.toString());
    }
    this.smartPlatinaPlusForm.controls.atpdbRiderTerm.setValue(
      this.atpdbRiderTermList[0],
    );
  }

  get form() {
    return this.smartPlatinaPlusForm.controls;
  }

  valage(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);

    const a = moment();
    // const year = moment.duration(a.diff(control.value)).years();
    var year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    // const days = moment.duration(a.diff(control.value)).days();
    var days = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .days();
    // const month = moment.duration(a.diff(control.value)).months();
    var month = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .months();
    if (
      (days < 30 && month == 0 && year == 0) ||
      year > 60 ||
      year < 0 ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { ageErr1: true };
    }
    return null;
  }

  valpAge(control: AbstractControl) {
    const a = moment();
    const inputDate = moment(control.value, "DD/MM/YYYY", true);

    // const year = moment.duration(a.diff(control.value)).years();
    var year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 100 || isNaN(year) || !inputDate.isValid()) {
      return { pAge: true };
    }
    return null;
  }

  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = group.get("dob")?.value;
    const a = moment();
    const year = moment.duration(a.diff(date)).years();
    const maturity = year + Number(policyTerm);

    if (maturity > 99) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 1000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  /////------- Proposer display --------------- //////

  setPolicyTerm() {
    var premiumPayingTerm = this.form.premiumPayingTerm.value;
    var payoutPeriod = this.form.payoutPeriod.value;
    this.policyTerm = Number(premiumPayingTerm) + Number(payoutPeriod) + 1;
    this.form.policyTerm.setValue(this.policyTerm);
    this.maxvalue =
      this.age + this.policyTerm > 75 ? 75 - this.age : this.policyTerm;
    this.onATPDBRiderUpdateTerm();
    this.onADBRiderUpdateTerm();
  }

  //-------------------- summassured --------------------//

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.sumAssuredtext.setValue("50,000");
        this.form.sumAssured.setValue(50000);
      } else {
        this.form.sumAssured.setValue(numberValue);
        this.form.sumAssuredtext.setValue(this.showText(numberValue));
      }
    } else {
      this.form.sumAssuredtext.setValue("50,000");
      this.form.sumAssured.setValue(50000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartPlatinaPlusForm.value.sumAssured = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.sumAssuredtext.setValue(OnlyNumber);

    return OnlyNumber;
  }

  onSubmit() {
    this.smartPlatinaPlusForm.markAllAsTouched();

    if (!this.form.adbRiderChosen.value) {
      this.form.adbSumAssured.markAsUntouched();
    }
    if (!this.form.ATPDBRiderChosen.value) {
      this.form.atpdbSumAssured.markAsUntouched();
    }

    if (this.smartPlatinaPlusForm.valid) {
      var xmlBodyParam = `<getPremiumSmartPlatinaPlus6 xmlns="http://tempuri.org/">
      <isStaff>${this.form.staff_discount.value}</isStaff>
      <age>${this.age}</age>
      <gender>${this.form.gender.value}</gender>
      <guaranteedAge>${
        this.age < 18
          ? moment
              .duration(
                moment().diff(
                  moment(this.form.proposer_dob.value, "DD/MM/YYYY"),
                ),
              )
              .years()
          : this.age
      }</guaranteedAge>
      <guaranteedgender>${
        this.age < 18 ? this.form.proposerGender.value : this.form.gender.value
      }</guaranteedgender>
      <premPayingTerm>${this.form.premiumPayingTerm.value}</premPayingTerm>
      <payoutPeriod>${this.form.payoutPeriod.value}</payoutPeriod>
      <annualPrem>${this.form.sumAssured.value}</annualPrem>
      <premfreq>${this.form.premiumFrequency.value}</premfreq>
      <incomePlan>${this.form.incomePlan.value}</incomePlan>
         <guaranteedpayoutfreq>${
           this.form.guranteedIncomeFreq.value
         }</guaranteedpayoutfreq>
        <IsBackdate>false</IsBackdate>
      <Backdate></Backdate>
      <isADBRider>${this.form.adbRiderChosen.value}</isADBRider>
      <adbTerm>${
        this.form.adbRiderChosen.value ? this.form.adbRiderTerm.value : ""
      }</adbTerm>
      <adbSA>${
        this.form.adbRiderChosen.value ? this.form.adbSumAssured.value : ""
      }</adbSA>
      <isAPPDBRider>${this.form.ATPDBRiderChosen.value}</isAPPDBRider>
      <appdbTerm>${
        this.form.ATPDBRiderChosen.value ? this.form.atpdbRiderTerm.value : ""
      }</appdbTerm>
      <appdbSA>${
        this.form.ATPDBRiderChosen.value ? this.form.atpdbSumAssured.value : ""
      }</appdbSA>
      </getPremiumSmartPlatinaPlus6>`;
      this.apiServ.callServiceHits("getPremiumSmartPlatinaPlus6", "", "");

      this.formInputsByUser = {
        proposerName: "-",
        age: this.age,
        gender: this.form.gender.value,
        proposerAge:
          this.age < 18
            ? moment
                .duration(
                  moment().diff(
                    moment(this.form.proposer_dob.value, "DD/MM/YYYY"),
                  ),
                )
                .years()
            : this.age,
        proposerGender:
          this.age < 18
            ? this.form.proposerGender.value
            : this.form.gender.value,
        premiumFrequency: this.form.premiumFrequency.value,
        policyTerm: this.form.policyTerm.value,
        premiumPayingTerm: this.form.premiumPayingTerm.value,
        premiumAmount: this.form.sumAssured.value,
        quotationNumber: "",
        staffDiscount: this.form.staff_discount.value,

        LaDOB: moment(this.form.dob.value).format("DD-MM-yyyy"),
        PlanName: this.productDetails.productName,
        ProposerDOB: moment(this.form.proposer_dob.value).format("DD-MM-yyyy"),
        BasicSA: "0",
        TotalPremAmt: this.form.sumAssured.value,
        Frequency: this.form.premiumFrequency.value,
        PolicyTerm: this.form.policyTerm.value,
        PremPayingTerm: this.form.premiumPayingTerm.value,
        PlanCode: "2X",
        KFC: "N",
        userType: "",
        payoutPeriod: this.form.payoutPeriod.value,
        incomePlan: this.form.incomePlan.value,
        guranteedpayoutfreq: this.form.guranteedIncomeFreq.value,
        viewOfptaRiderOption: this.form.ATPDBRiderChosen.value,
        viewOfADBRiderOption: this.form.adbRiderChosen.value,
        atpdRiderTerm: this.form.atpdbRiderTerm.value,
        adbRiderTerm: this.form.adbRiderTerm.value,
        atpdSumAssured: this.form.atpdbSumAssured.value,
        adbSumAssured: this.form.adbSumAssured.value,
      };
      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartPlatinaPlus,
        )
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
    this.smartPlatinaPlusForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
