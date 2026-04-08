// import { Component, OnInit } from '@angular/core';
import { formatDate } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { Router } from "@angular/router";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-retire-smart",
    templateUrl: "./retire-smart.component.html",
    styleUrls: ["./retire-smart.component.css"],
    standalone: false
})
export class RetireSmartComponent implements OnInit {
  
  productCat: any;
  productDetails: any;
  moment = moment;
  policyTermList: any;
  premPayTermList: any;

  sliderMin: any = 2500;
  OnlyNumber: any = "2,500";
  age: any;
  keralaResident: any = "No";
  minAgeLimit = 30;
  maxAgeLimit = 60;
  minPolicyTermLimit = 10;
  maxPolicyTermLimit = 35;
  minPremiumPayingTermLimit = 5;
  maxPremiumPayingTermLimit = 35;
  minSinglePremiumAmount = 100000;

  minPT: any;
  maxPT: any;
  premiumPayingErrId = "";
  premiumAmountTitle = "";
  policyTermTitle = "";
  premiumAmountErr = "";

  payingTermTitle = "";

  premiumFreqModeDiv = true;
  premiumPayingTermDiv = true;

  premiumFrequencyModeList = [
    {
      value: 0,
      title: "Monthly",
      minRegularPremiumAmount: 2500,
      minLPPTPremiumAmount: 5000,
    },
    {
      value: 1,
      title: "Quarterly",
      minRegularPremiumAmount: 7500,
      minLPPTPremiumAmount: 10000,
    },
    {
      value: 2,
      title: "Half Yearly",
      minRegularPremiumAmount: 15000,
      minLPPTPremiumAmount: 20000,
    },
    {
      value: 3,
      title: "Yearly",
      minRegularPremiumAmount: 24000,
      minLPPTPremiumAmount: 40000,
    },
  ];

  premiumPaymentOptionList = ["Regular", "LPPT", "Single"];

  maturityOption = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    "Life Annuity with Return of Balance Purchase Price",
    "Life Annuity with Annual Simple Increase of 3%",
    "Life Annuity with Annual Simple Increase of 5%",
    "Life Annuity with Certain Period of 10 Years",
    "Life Annuity with Certain Period of 20 Years",
    "Life Annuity with Annual Compound Increase of 3%",
    "Life Annuity with Annual Compound Increase of 5%",
    "Deferred Life Annuity with Return of Purchase Price",
    "Life and Last Survivor  - 100% Annuity",
    "Life and Last Survivor - 100% Annuity with Return of Purchase Price",
    "Deferred Life and Last Survivor - 100% Annuity with Return of Purchase Price",
  ];

  maturityAnnuityOptionFreqList = [
    "Yearly",
    "Half Yearly",
    "Quarterly",
    "Monthly",
  ];

  public retireSmartForm = new FormGroup(
    {
      staff_discount: new FormControl("false", Validators.required),
      // keralaResident :  new FormControl('false'),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [
        Validators.required,
        this.calculateAge.bind(this),
      ]), // 30-70
      //'', [Validators.required, this.valAge]
      retireSmartPolicyTerm: new FormControl(10, Validators.required),
      premiumFrqMode: new FormControl("Monthly", Validators.required),
      // sumAssured add later
      retireSmartPayingOption: new FormControl("Regular"),
      retireSmartPayingTerm: new FormControl(5),
      maturityAnnuityOtherOption: new FormControl("Life Annuity"),
      sfinFundDetails: new FormControl(),
      premiumAmount: new FormControl("2,500", Validators.required),
      sumAssured: new FormControl(2500, Validators.required),
    },
    {
      validators: [this.valPolicyTerm.bind(this)],
    },
  );

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  constructor(
    public apiServiceService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private serviceListService: ServiceListService,
    private premiumCalculatorService: PremiumCalculatorService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Retirement Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "1H",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.arrayList();
    this.setPremiumAmountTitle();
    this.setTimeElapsedAndPayingTermTitle();
    this.setPremiumAmountTitleForRegular();
    this.setPremiumAmountTitleForLPPT();
    this.policyTermTitle = `Policy Term (${this.minPolicyTermLimit} to ${this.maxPolicyTermLimit})`;
  }

  arrayList() {
    this.policyTermList = new Array<string>();
    for (let i = this.minPolicyTermLimit; i <= this.maxPolicyTermLimit; i++) {
      this.policyTermList.push(i.toString());
    }

    this.premPayTermList = new Array<string>();
    for (
      let i = this.minPremiumPayingTermLimit;
      i <= this.maxPremiumPayingTermLimit;
      i++
    ) {
      this.premPayTermList.push(i.toString());
    }
  }

  get f() {
    return this.retireSmartForm.controls;
  }

  minmax(val: any, max: any) {
    // removing commas from number
    var min = this.sliderMin;
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    // let amount = (this.getMinAnnuityAmount())

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.f.premiumAmount.setValue(this.ShowText(min));
        this.f.sumAssured.setValue(min);
      } else {
        this.f.premiumAmount.setValue(this.ShowText(numberValue));
        this.f.sumAssured.setValue(numberValue);
      }
    } else {
      this.f.premiumAmount.setValue(this.ShowText(min));
      this.f.sumAssured.setValue(min);
    }
  }

  //Only Number block
  ShowText(val: any) {
    this.f.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    this.f.premiumAmount.setValue(this.OnlyNumber);
    return this.OnlyNumber;
  }

  calculateAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    console.log(year);

    if (control.value == 0 || Number.isNaN(control.value)) {
      return { dobErr: true };
    }
    if (year < this.minAgeLimit || year > this.maxAgeLimit) {
      return { dobErr: true };
    } else {
      return null;
    }
  }

  valPremiumAmount() {
    let errorFlag = "";
    var minPremiumAmount = this.setPremiumAmountTitle();
    let freqMode = this.retireSmartForm.value.premiumFrqMode;

    var sliderVal = 0;
    if (
      Number(this.retireSmartForm.value.sumAssured) < Number(minPremiumAmount)
    )
      //parsing for null value
      sliderVal = Number(minPremiumAmount);
    else sliderVal = Number(this.retireSmartForm.value.sumAssured);

    // var premiumAmount = Number(this.retireSmartForm.value.sumAssured);
    // var modeIndex = this.retireSmartForm.value.premiumFrqMode;

    if (
      this.retireSmartForm.value.sumAssured == null ||
      this.retireSmartForm.value.sumAssured == 0
    ) {
      // check for '' stm also  premiumAmtErrId is in slider
      errorFlag = "Null";
      this.premiumAmountErr = this.valPremiumAmountErr(
        errorFlag,
        freqMode,
        minPremiumAmount,
      );
    } else if (this.retireSmartForm.value.sumAssured % 100 != 0) {
      errorFlag = "MuiltipleSA";

      this.premiumAmountErr = this.valPremiumAmountErr(
        errorFlag,
        freqMode,
        minPremiumAmount,
      );
    } else {
      if (this.retireSmartForm.value.sumAssured < Number(minPremiumAmount)) {
        errorFlag = "MinMaxSA";

        this.premiumAmountErr = this.valPremiumAmountErr(
          errorFlag,
          freqMode,
          minPremiumAmount,
        );
      } else {
        this.premiumAmountErr = "";
        return true;
      }
    }
    return ""; //change this
  }

  setPremiumAmountTitle() {
    if (this.retireSmartForm.value.retireSmartPayingOption == "Regular") {
      return this.setPremiumAmountTitleForRegular();
    } else if (this.retireSmartForm.value.retireSmartPayingOption == "LPPT") {
      return this.setPremiumAmountTitleForLPPT();
    } else {
      this.premiumAmountTitle = this.setPremiumAmountTitleShow(
        this.minSinglePremiumAmount,
      );
    }
    return "";
  }

  valPolicyTerm(group: AbstractControl) {
    this.minPT = 10;
    this.maxPT = Math.min(35, Math.max(10, 80 - this.age));
    if (
      group.value.retireSmartPolicyTerm < this.minPT ||
      group.value.retireSmartPolicyTerm > this.maxPT
    ) {
      return { retireSmartPolicyTermErr: true };
    } else {
      // document.getElementById("policyTermErrId").style.display = "none";
      // var policyTerm = document.forms["retireSmartForm"]["retireSmartPolicyTerm"].value;
      // document.getElementById('timeElapsed').value = policyTerm;

      //(what is timeElapsed???)
      return null;
    }
  }

  valPremiumPayingTerm() {
    let errorFlag = "";
    let policyTerm = this.retireSmartForm.value.retireSmartPolicyTerm;
    if (this.retireSmartForm.value.retireSmartPayingOption == "Regular") {
      if (this.retireSmartForm.value.retireSmartPayingTerm != policyTerm) {
        errorFlag = "Regular";
        this.premiumPayingErrId = this.valPremiumPayingTermErr(
          errorFlag,
          policyTerm,
        );

        return false;
      } else {
        this.premiumPayingErrId = "";

        return true;
      }
    } else if (this.retireSmartForm.value.retireSmartPayingOption == "LPPT") {
      if (policyTerm == 10) {
        if (
          this.retireSmartForm.value.retireSmartPayingTerm != 5 &&
          this.retireSmartForm.value.retireSmartPayingTerm != 8
        ) {
          errorFlag = "LPPT";
          this.premiumPayingErrId = this.valPremiumPayingTermErr(
            errorFlag,
            policyTerm,
          );

          return false;
        } else {
          this.premiumPayingErrId = "";

          return true;
        }
      } else if (Number(policyTerm) > 10) {
        if (
          this.retireSmartForm.value.retireSmartPayingTerm != 5 &&
          this.retireSmartForm.value.retireSmartPayingTerm != 8 &&
          this.retireSmartForm.value.retireSmartPayingTerm != 10 &&
          this.retireSmartForm.value.retireSmartPayingTerm != 15
        ) {
          errorFlag = "PTGreaterThen10";
          this.premiumPayingErrId = this.valPremiumPayingTermErr(
            errorFlag,
            policyTerm,
          );

          return false;
        } else {
          this.premiumPayingErrId = "";
          return true;
        }
      }
    }
    return true;
  }

  setPremiumAmountTitleForRegular() {
    switch (this.retireSmartForm.value.premiumFrqMode) {
      case "Monthly":
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[0].minRegularPremiumAmount,
        );
        return this.premiumFrequencyModeList[0].minRegularPremiumAmount;

      case "Quarterly":
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[1].minRegularPremiumAmount,
        );
        return this.premiumFrequencyModeList[1].minRegularPremiumAmount;

      case "Half Yearly":
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[2].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[2].minRegularPremiumAmount;

      case "Yearly":
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[3].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[3].minRegularPremiumAmount;

      default:
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[0].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[0].minRegularPremiumAmount;
    }
    return;
  }

  setPremiumAmountTitleForLPPT() {
    switch (this.retireSmartForm.value.premiumFrqMode) {
      case "Monthly":
        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${premiumFrequencyModeList[0].minLPPTPremiumAmount})`;
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[0].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[0].minLPPTPremiumAmount;
      case "Quarterly":
        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${this.premiumFrequencyModeList[1].minLPPTPremiumAmount})`;
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[1].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[1].minLPPTPremiumAmount;
      case "Half Yearly":
        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${this.premiumFrequencyModeList[2].minLPPTPremiumAmount})`;
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[2].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[2].minLPPTPremiumAmount;
      case "Yearly":
        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${this.premiumFrequencyModeList[3].minLPPTPremiumAmount})`;
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[3].minRegularPremiumAmount,
        );

        return this.premiumFrequencyModeList[3].minLPPTPremiumAmount;
      default:
        this.premiumAmountTitle = this.setPremiumAmountTitleForRegularShow(
          this.premiumFrequencyModeList[0].minRegularPremiumAmount,
        );

        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${this.premiumFrequencyModeList[0].minLPPTPremiumAmount})`;
        return this.premiumFrequencyModeList[0].minLPPTPremiumAmount;
    }
    return;
  }

  setTimeElapsedAndPayingTermTitle() {
    let errorFlag = "";

    let policyTerm = this.retireSmartForm.value.retireSmartPolicyTerm;
    if (this.retireSmartForm.value.retireSmartPayingOption == "Regular") {
      errorFlag = "Regular";
      this.payingTermTitle = this.setTimeElapsedAndPayingTermTitleShow(
        errorFlag,
        policyTerm,
      );
    } else if (this.retireSmartForm.value.retireSmartPayingOption == "LPPT") {
      if (this.retireSmartForm.value.retireSmartPolicyTerm == 10) {
        errorFlag = "LPPT";
        this.payingTermTitle = this.setTimeElapsedAndPayingTermTitleShow(
          errorFlag,
          policyTerm,
        );
      } else {
        this.payingTermTitle = this.setTimeElapsedAndPayingTermTitleShow(
          errorFlag,
          policyTerm,
        );
      }
    }
  }

  onChangePremiumPayingOption() {
    switch (this.retireSmartForm.value.retireSmartPayingOption) {
      case "Regular":
      case "LPPT":
        this.premiumFreqModeDiv = true;
        this.premiumPayingTermDiv = true;

        break;
      case "Single":
        this.premiumFreqModeDiv = false;
        this.premiumPayingTermDiv = false;

        break;
      default:
        break;
    }
  }

  // getMaturityAnnuityOption() {
  //   var annVal = this.retireSmartForm.value.maturityAnnuityOtherOption

  //   if (annVal == "Option 1.1 Lifetime Income") {
  //     return "Lifetime Income";
  //   } else if (annVal == "Option 1.2 Lifetime Income with Capital Refund") {
  //     return "Lifetime Income with Capital Refund";
  //   } else if (annVal == "Option 1.3 Lifetime Income with Capital refund in parts") {
  //     return "Lifetime Income with Capital Refund in Parts";
  //   } else if (annVal == "Option 1.4 Lifetime Income with Balance Capital Refund") {
  //     return "Lifetime Income with Balance Capital Refund";
  //   } else if (annVal == "Option 1.5 Lifetime income with Annual Increase of 3%") {
  //     return "Lifetime Income with Annual Increase of 3%";
  //   } else if (annVal == "Option 1.6 Lifetime income with Annual Increase of 5%") {
  //     return "Lifetime Income with Annual Increase of 5%";
  //   } else if (annVal == "Option 1.7 Lifetime income with certain period of 5 years") {
  //     return "Lifetime Income with Certain Period of 5 Years";
  //   } else if (annVal == "Option 1.8 Lifetime income with certain period of 10 years") {
  //     return "Lifetime Income with Certain Period of 10 Years";
  //   } else if (annVal == "Option 1.9 Lifetime income with certain period of 15 years") {
  //     return "Lifetime Income with Certain Period of 15 Years";
  //   } else if (annVal == "Option 1.10 Lifetime income with certain period of 20 years") {
  //     return "Lifetime Income with Certain Period of 20 Years";
  //   } else if (annVal == "Option 2.1 Life and Last  Survivor - 50% Income") {
  //     return "Life and Last  Survivor - 50% Income";
  //   } else if (annVal == "Option 2.2 Life and Last  Survivor - 100% Income") {
  //     return "Life and Last  Survivor - 100% Income";
  //   } else if (annVal == "Option 2.3 Life and Last  Survivor - 50% Income with Capital Refund") {
  //     return "Life and Last  Survivor - 50% Income with Capital Refund";
  //   } else if (annVal == "Option 2.4 Life and Last  Survivor - 100% Income with Capital Refund") {
  //     return "Life and Last  Survivor - 100% Income with Capital Refund";
  //   }
  //   return;
  // }

  //  unused functions

  // valYearsElapsedSinceInception() {

  //   if (getYearElapsed() == ("") || getYearElapsed() == null) {
  //       document.getElementById("timeElapsedErrId").style.display = "block";
  //       document.getElementById("timeElapsedErrId").innerHTML = "Enter No. of Years Elapsed Since Inception.";
  //       return false;
  //   } else if (getYearElapsed() < 5) {
  //       document.getElementById("timeElapsedErrId").style.display = "block";
  //       document.getElementById("timeElapsedErrId").innerHTML = "No. of Years Elapsed Since Inception should not be less than 5 Years ";
  //       return false;
  //   } else if (getYearElapsed() > getPolicyTerm()) {
  //       document.getElementById("timeElapsedErrId").style.display = "block";
  //       document.getElementById("timeElapsedErrId").innerHTML = "Please enter no. of Years in the range of 5 to " +
  //           getPolicyTerm() + " Years.";
  //       return false;
  //   } else {
  //       document.getElementById("timeElapsedErrId").style.display = "none";
  //       return true;
  //   }
  // }

  hideAndShowSFINDetails() {}

  // unused functions

  // onChangeMaturityAnnuityOption(){

  // }

  isDifferedAnnuitySelected() {
    return "";
  }

  getDeferredPeriod() {
    return "";
  }

  // validateMaturityAge(){

  // }
  getIsKeralaResident() {
    this.keralaResident = this.keralaResident == "Yes" ? true : false;
    return this.keralaResident;
  }

  validateForm() {
    this.retireSmartForm.get("dob")!.markAsDirty();

    this.retireSmartForm.markAllAsTouched();
    if (
      this.retireSmartForm.status == "VALID" &&
      this.valPremiumAmount() &&
      this.valPremiumPayingTerm()
    ) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var DOB = this.retireSmartForm.value.dob;
    // var formattedDOB = formatDate(DOB!, "dd-MMM-yyyy", "en-US");
    DOB = moment(DOB, "DD-MM-YYYY").toString();
    this.age = moment().diff(DOB, "years");

    let premiumFreq = "";
    let premPayingTerm: any;

    if (this.retireSmartForm.value.retireSmartPayingOption == "Single") {
      premiumFreq = "Single";
      premPayingTerm = 1;
    } else {
      premiumFreq = String(this.retireSmartForm.value.premiumFrqMode);
      premPayingTerm = this.retireSmartForm.value.retireSmartPayingTerm;
    }

    let serviceName = this.serviceListService.apiNameList.retireSmart;

    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <isStaff>${this.retireSmartForm.value.staff_discount}</isStaff>
    <age>${this.age}</age>
    <gender>${this.retireSmartForm.value.gender}</gender>
    <policyTerm>${this.retireSmartForm.value.retireSmartPolicyTerm}</policyTerm>
    <premFreqMode>${this.retireSmartForm.value.retireSmartPayingOption == "Single" ? "Yearly" : this.retireSmartForm.value.premiumFrqMode}</premFreqMode>
    <premiumAmount>${this.retireSmartForm.value.sumAssured}</premiumAmount>
    <premPayingOption>${this.retireSmartForm.value.retireSmartPayingOption == "LPPT" ? "Limited" : this.retireSmartForm.value.retireSmartPayingOption}</premPayingOption>
    <premPayingTerm>${this.retireSmartForm.value.retireSmartPayingOption == "Single" ? "1" : premPayingTerm}</premPayingTerm>
    <noOfYrElapsed>0</noOfYrElapsed>
    <fundOption>Advantage Plan</fundOption>
    <perInvEquityPensionFund></perInvEquityPensionFund>
    <perInvEquityOptPensionFund></perInvEquityOptPensionFund>
    <perInvGrowthPensionFund></perInvGrowthPensionFund>
    <perInvBondPensionFund></perInvBondPensionFund>
    <perInvMoneyMarketPensionFund></perInvMoneyMarketPensionFund>
    <KFC>${this.getIsKeralaResident()}</KFC>
    <annuityOption>${this.retireSmartForm.value.maturityAnnuityOtherOption}</annuityOption>
    <proposalDate>${this.getTodayInMMDDYYYYWithSlash()}</proposalDate>
    <deferredPeroid>${this.isDifferedAnnuitySelected() ? this.getDeferredPeriod() : "0"}</deferredPeroid>
  </${serviceName}>`;

    let planCode = "";

    if (this.retireSmartForm.value.retireSmartPayingOption === "Regular")
      planCode = "SRSRP0";
    else planCode = "SRSLP0";

    let formInputsByUser = {
      staffDiscount: this.retireSmartForm.value.staff_discount,
      gender: this.retireSmartForm.value.gender,
      ageEntry: this.age,
      policyTerm: this.retireSmartForm.value.retireSmartPolicyTerm,
      frequencyMode: this.retireSmartForm.value.premiumFrqMode,
      premiumAmount: this.retireSmartForm.value.sumAssured,
      premiumPayingOption: this.retireSmartForm.value.retireSmartPayingOption,
      premiumPayingTerm: this.retireSmartForm.value.retireSmartPayingTerm,
      numberOfYear: "",
      quotationNumber: "",
      PlanName: this.productDetails.productName,
      LaDOB: this.retireSmartForm.value.dob,
      ProposerDOB: "",
      BasicSA: "0",
      TotalPremAmt: this.retireSmartForm.value.sumAssured,
      Frequency: this.retireSmartForm.value.premiumFrqMode,
      PolicyTerm: this.retireSmartForm.value.retireSmartPolicyTerm,
      PremPayingTermPDF: this.retireSmartForm.value.retireSmartPayingTerm,
      PlanCode: planCode,
      KFC: "N",
      userType: "",
      modeOrFreqOfPremiumpayment: "",
      maturityAnnuityoption:
        this.retireSmartForm.value.maturityAnnuityOtherOption,
      PremPayingTerm: 0,
      illustrationPurposeText: "",
    };

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
    };
    this.premiumCalculatorService
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response) => {
        if (response == undefined || response == null) {
          this.displayError.showPopUp(
            "Something went wrong. Please try again later.",
          );
          return;
        } else {
          this.displayError.showPopUp(response);
        }
      });
  }

  getTodayInMMDDYYYYWithSlash() {
    var today = new Date();
    var dd = today.getDate();
    var mm = today.getMonth() + 1;

    var yyyy = today.getFullYear();
    if (dd < 10) {
      dd = 0 + dd;
    }
    if (mm < 10) {
      mm = 0 + mm;
    }
    return mm + "/" + dd + "/" + yyyy;
  }

  valPremiumAmountErr(errorFlag: any, freqMode: any, minAmt: any) {
    switch (errorFlag) {
      case "Null":
        return "Please Enter Premium Amount in Rs. ";
        break;

      case "MuiltipleSA":
        return "Please enter Premium Amount in multiple of 100";
        break;

      case "MinMaxSA":
        return `For  ${freqMode} mode minimum Premium Amount is Rs.${minAmt} `;

        break;
    }
    return "";
  }
  setPremiumAmountTitleShow(minSinglePremiumAmount: any) {
    return minSinglePremiumAmount;
  }

  setPremiumAmountTitleForRegularShow(minRegularAmount: any) {
    return minRegularAmount;
  }

  setTimeElapsedAndPayingTermTitleShow(errorFlag: any, policyTerm: any) {
    if (errorFlag == "Regular") {
      return `Premium Paying Term (${policyTerm} to ${policyTerm})`;
    } else if (errorFlag == "LPPT") {
      return `Premium Paying Term (5 or 8)`;
    } else {
      return `Premium Paying Term (5,8,10 or 15)`;
    }
  }

  valPremiumPayingTermErr(errorFlag: any, policyTerm: any) {
    switch (errorFlag) {
      case "Regular":
        return `Please enter Premium Paying Term between ${policyTerm} and ${policyTerm}`;
      case "LPPT":
        return "Please enter Premium Paying Term either 5 or 8";

      case "PTGreaterThen10":
        return "Please enter Premium Paying Term 5,8,10 or 15";
    }
    return "";
  }
}
