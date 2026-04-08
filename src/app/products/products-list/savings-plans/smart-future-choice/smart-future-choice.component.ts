import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { toHexString } from "pdf-lib";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";

@Component({
    selector: "app-smart-future-choice",
    templateUrl: "./smart-future-choice.component.html",
    styleUrls: ["./smart-future-choice.component.css"],
    standalone: false
})
export class SmartFutureChoiceComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  year: any;
  OnlyNumber: any = "1,00,000";
  sum: any = 200000;
  maturity: any;
  api: any;
  premiumFrequencyOptionList = ["Yearly", "Half-Yearly", "Monthly"];
  policyTermOptionList = ["12", "15", "20", "25", "30"];
  premiumPayingTermOptionList = ["7"];
  bonusOptionList = ["Cash Bonus", "Deferred Cash Bonus"];
  benefitOptionList = ["Classic Choice", "Flexi Choice"];
  minAgeLimit = 18;
  maxAgeLimit = 50;
  minTermLimit = 10;
  maxMaturityAge = 70;
  ptaRiderTermErrId = "";
  PPM: any;
  maxTermLimit = 30;
  policyTermErrId = "";
  ptaSumAssuredErrorId = "";
  adbRiderTermId = "";
  adbSumAssuredErrorId = "";
  dobErr = "";
  atpdbTermErrId = "";
  atpdbSumAssuredErrorId = "";
  isMobile: any;

  public smartFutureChoice = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    gender: new FormControl("Male", Validators.required),
    dob: new FormControl("", [Validators.required]),
    age: new FormControl<number>(0, this.validateAge.bind(this)),
    benefitOption: new FormControl("Classic Choice", [Validators.required]),
    bonusOption: new FormControl("Cash Bonus", [Validators.required]),
    policyTerm: new FormControl("12", [Validators.required]),
    PPT: new FormControl("7", [Validators.required]),
    PPM: new FormControl("Yearly"),
    AnnulisedPremium: new FormControl("100000", [Validators.required]),
    AnnulisedPremiumText: new FormControl("1,00,000", [
      Validators.required,
      this.mutipleof,
    ]),
    maturityAge: new FormControl(0, this.validateMaturityAge.bind(this)),
  });

  constructor(
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private ProductDataService: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  ngOnInit(): void {
    this.productCat = this.ProductDataService.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2M",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartFutureChoice
      .get("policyTerm")
      ?.valueChanges.subscribe((value: any) => {
        this.smartFutureChoice.controls.maturityAge.patchValue(
          this.smartFutureChoice.value.age! + parseInt(value),
        );
        this.updatePremiumPayingTerm(value);
      });

    this.smartFutureChoice.controls.dob.valueChanges.subscribe((value) => {
      this.smartFutureChoice.controls.age.patchValue(
        moment.duration(moment().diff(value)).years(),
      );
    });

    this.smartFutureChoice.controls.age.valueChanges.subscribe((value) => {
      this.smartFutureChoice.controls.maturityAge.patchValue(
        value! + parseInt(this.smartFutureChoice.value.policyTerm!),
      );
    });

    this.smartFutureChoice
      .get("AnnulisedPremiumText")
      ?.valueChanges.subscribe((response) => {
        const value: any = this.minmax(response, 100000, 500000000);
        this.form.AnnulisedPremium.setValue(value);
      });
  }

  validateMaturityAge(control: AbstractControl) {
    if (control.value > this.maxMaturityAge) {
      return { maturityErr: true };
    }
    return null;
  }

  validateAge(control: AbstractControl) {
    if (
      control.value < this.minAgeLimit ||
      control.value > this.maxAgeLimit ||
      control.value == null
    ) {
      this.dobErr =
        "Minimum Age should be 18 yrs and Maximum Age should be " +
        this.maxAgeLimit;
      return { dobErr: true };
    }
    return null;
  }

  get form() {
    return this.smartFutureChoice.controls;
  }

  updatePremiumPayingTerm(policyTerm: any) {
    if (policyTerm == 12) this.premiumPayingTermOptionList = ["7"];
    else if (policyTerm == 15) {
      this.premiumPayingTermOptionList = ["7", "10"];
    } else if (policyTerm == 20 || policyTerm == 25) {
      this.premiumPayingTermOptionList = ["7", "10", "12", "15"];
    } else if (policyTerm == 30) {
      this.premiumPayingTermOptionList = ["10", "12", "15"];
    }
    this.smartFutureChoice.controls.PPT.patchValue(
      this.premiumPayingTermOptionList[0],
    );
    return null;
  }

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 1000 != 0 || numberValue == 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  validateForm() {
    this.smartFutureChoice.markAllAsTouched();
    if (this.smartFutureChoice.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let xmlBodyParam = `<getPremiumSmartFutureChoices xmlns="http://tempuri.org/">
  <isStaff>${this.smartFutureChoice.value.staffDiscount}</isStaff>
  <BenefitChoice>${this.smartFutureChoice.value.benefitOption}</BenefitChoice>
  <age>${moment
    .duration(moment().diff(this.smartFutureChoice.value.dob))
    .years()}</age>
  <gender>${this.smartFutureChoice.value.gender}</gender>
  <policyTerm>${this.smartFutureChoice.value.policyTerm}</policyTerm>
  <premiumPayingTerm>${this.smartFutureChoice.value.PPT}</premiumPayingTerm>
  <premFreq>${this.smartFutureChoice.value.PPM}</premFreq>
  <AnnualPremium>${
    this.smartFutureChoice.value.AnnulisedPremium
  }</AnnualPremium>
  <BonusOption>${this.smartFutureChoice.value.bonusOption}</BonusOption>
  <IsBackdate>false</IsBackdate>
  <Backdate></Backdate>
  <IsMines>false</IsMines>
  <KFC>false</KFC>
  </getPremiumSmartFutureChoices>`;

    let staffDiscount = "";

    if (this.smartFutureChoice.value.staffDiscount == "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }
    let formInputsByUser = {
      proposerName: "",
      age: moment
        .duration(moment().diff(this.smartFutureChoice.value.dob))
        .years(),
      gender: this.smartFutureChoice.value.gender,
      premiumFrequency: this.smartFutureChoice.value.PPM,
      policyTerm: this.smartFutureChoice.value.policyTerm,
      premiumPayingTerm: this.smartFutureChoice.value.PPT,
      premiumAmount: this.smartFutureChoice.value.AnnulisedPremium,
      benefitOption: this.smartFutureChoice.value.benefitOption,
      bonusOption: this.smartFutureChoice.value.bonusOption,
      quotationNumber: "",
      staffDiscount: staffDiscount,
      CustTitle: "",
      CustFirstName: "",
      CustMiddleName: "",
      CustLastName: "",
      CustMobile: "",
      CustEmailID: "",
      PlanName: "",
      ProposerDOB: "",
      BasicSA: "0",
      PlanCode: "2M",
      KFC: "N",
      userType: "",
    };

    var inputObj: any = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    // this.showLoader();
    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartFutureChoice,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }

  minmax(value: any, min: any, max: any) {
    var parts = value.toString().split(",");
    var val = parts.join("");
    if (parseFloat(val) < min || isNaN(parseFloat(val))) {
      return min;
    } else if (parseFloat(val) > max) {
      return max;
    } else {
      value = Number(val);
      return value;
    }
  }

  //Only Number block
  ShowText(val: any, type: any) {
    var number;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    number = str2.concat("," + str1);
    switch (type) {
      case "sum":
        this.form.AnnulisedPremiumText.setValue(number);
        break;
    }
  }
}
