import { Component, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { __values } from "tslib";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-wealth-assure",
    templateUrl: "./smart-wealth-assure.component.html",
    styleUrls: ["./smart-wealth-assure.component.css"],
    standalone: false
})
export class SmartWealthAssureComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  minAgeLimit = 8;
  maxAgeLimit = 60;
  minAgeProposer = 18;
  maxAgeProposer = 65;
  premiumAmountTitle = "";
  OnlyNumber: any = "50,000";
  sum: any = 250000000;
  policyTermOptionList = [
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
  ];
  dobProposorErrortId = "";
  IsProposor = false;
  genderErrId = "";
  smartWealthAssuredADBSumTitle: any;
  wealthAssureSAMFErrId: any;
  yearsElapsedErrId = "";
  year: any;
  isDisplayADBRider = false;
  IssamfLable = true;
  riderBlock = true;
  adbSumErrId = "";
  policyTermErrId = "";
  samfLable = "";
  sfinFundDetails = false;
  yearElapsedTitle = "";
  IsYearElapsedTitle = true;
  minSALimit = 50000;

  maxSALimit = 25000000;

  public smartWealthAssure = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [
        Validators.required,
        this.calculateAge.bind(this),
      ]),
      genderProposor: new FormControl("Male", [Validators.required]),
      dobProposor: new FormControl(""),
      policyTerm: new FormControl("10", [
        Validators.required,
        this.valPolicyTerm.bind(this),
      ]),
      smartWealthAssureADBTerm: new FormControl(
        { value: "10", disabled: true },
        [Validators.required],
      ),
      PFM: new FormControl("Single"),
      smartWealthAssuredADBSumTitle: new FormControl("", [Validators.required]),
      samf: new FormControl("", [Validators.required]),
      yearsElapsed: new FormControl("", [Validators.required]),
      equityFund: new FormControl("0"),
      purePensionFund: new FormControl("0"),
      moneyMarketpensionFund: new FormControl("0"),
      balancedPensionFund: new FormControl("0"),
      bondOptimiserFund: new FormControl("0"),
      bondPensionFund: new FormControl("0"),
      corporateBondFund: new FormControl("0"),
      premiumAmount: new FormControl(50000, [Validators.required]),
      premiumAmountTitle: new FormControl("50,000", [
        Validators.required,
        this.mutipleof,
      ]),

      rider_switch: new FormControl(false),
      sfinFund: new FormControl(false),
    },
    {
      validators: [
        this.valADBsumAssured.bind(this),
        this.updateADBsumAssuredLabel.bind(this),
        this.validateSAMF.bind(this),
        this.valYearsElapsedSinceInception.bind(this),
        this.valTotalAllocation,
      ],
    },
  );

  constructor(
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}
  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "55",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    if (this.smartWealthAssure.value.rider_switch) {
      this.smartWealthAssure
        .get("smartWealthAssureADBTerm")
        ?.setValidators([this.showOrHideRiderSection.bind(this)]);
      this.smartWealthAssure
        .get("smartWealthAssuredADBSumTitle")
        ?.setValidators([this.showOrHideRiderSection.bind(this)]);
    } else {
      this.smartWealthAssure.get("smartWealthAssureADBTerm")?.clearValidators();
      this.smartWealthAssure
        .get("smartWealthAssuredADBSumTitle")
        ?.clearValidators();
    }

    if (this.smartWealthAssure.value.rider_switch) {
      this.smartWealthAssure
        .get("smartWealthAssureADBTerm")
        ?.setValidators([this.showOrHideRiderSection.bind(this)]);
    } else {
      this.smartWealthAssure.get("smartWealthAssureADBTerm")?.clearValidators();
    }
    this.onADBRiderChosenUpdate();
    this.hideAndShowSFINDetails();
    this.smartWealthAssure
      .get("policyTerm")
      ?.valueChanges.subscribe((value: any) => {
        this.smartWealthAssure.patchValue({
          smartWealthAssureADBTerm: Math.min(value, 70 - this.year).toString(),
        });
      });

    this.smartWealthAssure.get("dob")?.valueChanges.subscribe((value: any) => {
      var age: any = moment().diff(value, "years");
      if ((age >= 8 && age < 18) || age == "") {
        this.isDisplayADBRider = false;
        this.riderBlock = false;
        this.smartWealthAssuredADBSumTitle = "";
      } else {
        this.isDisplayADBRider = true;
        this.riderBlock = false;
      }

      this.updateSAMFlabel();

      if (age > 18 || age < 8) {
        this.smartWealthAssure.get("dobProposor")?.clearValidators();
      } else {
        this.smartWealthAssure
          .get("dobProposor")
          ?.setValidators([
            Validators.required,
            this.calculateProposerAge.bind(this),
          ]);
      }
    });

    this.smartWealthAssure
      .get("policyTerm")
      ?.valueChanges.subscribe((value: any) => {
        this.setYearElapsedLable(value);
      });
  }

  //Only Number block
  //   showText(val: any) {
  //     this.sum = val;
  //     var parts = val.toString().split('.');
  //     var len = parts[0].length;
  //     var str1 = parts[0].substring(len - 3, len);
  //     var str2 = parts[0].substring(0, len - 3);
  //     str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  //     this.OnlyNumber = str2.concat(',' + str1);
  //     return this.OnlyNumber;
  //   }

  //   minmax(value:any, min:any, max:any) {
  //     if (parseFloat(value) < min || isNaN(parseFloat(value)))
  //         return min;
  //     else if (parseFloat(value) > max)
  //         return max;
  //     else
  //         return value;
  // }

  // -------------------Added by soujanya ----------------//
  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.smartWealthAssure.controls.premiumAmountTitle.setValue("50,000");
        this.smartWealthAssure.controls.premiumAmount.setValue(50000);
      } else {
        this.smartWealthAssure.controls.premiumAmountTitle.setValue(
          this.showText(numberValue),
        );
        this.smartWealthAssure.controls.premiumAmount.setValue(numberValue);
      }
    } else {
      this.smartWealthAssure.controls.premiumAmountTitle.setValue("50,000");
      this.smartWealthAssure.controls.premiumAmount.setValue(50000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartWealthAssure.value.premiumAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.smartWealthAssure.controls.premiumAmountTitle.setValue(OnlyNumber);
    return OnlyNumber;
  }
  //------------------ends here------------------------

  calculateAge(control: AbstractControl) {
    this.year = moment().diff(control.value, "years");
    if (this.year > 8 && this.year < 18) {
      this.IsProposor = true;
    }
    if (
      this.year < this.minAgeLimit ||
      this.year > this.maxAgeLimit ||
      this.year == null
    ) {
      return { dobErr: true };
    }
    return null;
  }

  calculateProposerAge(control: AbstractControl) {
    var age = moment().diff(control.value, "years");
    var LAage = this.year;
    if (LAage < 18) {
      if (age < this.minAgeProposer || age > this.maxAgeProposer) {
        this.dobProposorErrortId = `Age should be between ${this.minAgeProposer} and ${this.maxAgeProposer}.`;
        return { dobProposorErrortId: true };
      }
    }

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

  hideAndShowSFINDetails() {
    this.smartWealthAssure.get("sfinFund")?.valueChanges.subscribe((value) => {
      if (value) {
        this.sfinFundDetails = true;
      } else {
        this.sfinFundDetails = false;
      }
    });
  }

  valPolicyTerm(control: AbstractControl) {
    var policyterm = control.value;
    let minPolicyTerm = 10;
    var maxPolicyTerm = Math.min(Math.max(10, 70 - this.year), 30);
    var minPT = minPolicyTerm;
    if (policyterm < minPT || policyterm > maxPolicyTerm) {
      this.policyTermErrId =
        "Policy Term should be in the range of " +
        minPT +
        " Years to " +
        maxPolicyTerm +
        " years";
      return { policyTermErrId: true };
    }
    return null;
  }

  //  setADBTermRiderValue(group:AbstractControl) {
  //   var policyTerm : any = group.value.policyTerm;

  //   group.patchValue({smartWealthAssureADBTerm: Math.min(policyTerm, 70 - this.year).toString()})
  //   // this.smartWealthAssureADBTerm.disabled = true;
  //   return null
  // }

  valTotalAllocation(group: AbstractControl) {
    var equityFund = group.get("equityFund")?.value;
    var purePensionFund = group.get("purePensionFund")?.value;
    var moneyMarketpensionFund = group.get("moneyMarketpensionFund")?.value;
    var balancedPensionFund = group.get("balancedPensionFund")?.value;
    var bondOptimiserFund = group.get("bondOptimiserFund")?.value;
    var bondPensionFund = group.get("bondPensionFund")?.value;
    var corporateBondFund = group.get("corporateBondFund")?.value;
    var sumOfAllFund =
      Number(equityFund) +
      Number(purePensionFund) +
      Number(moneyMarketpensionFund) +
      Number(balancedPensionFund) +
      Number(bondOptimiserFund) +
      Number(bondPensionFund) +
      Number(corporateBondFund);
    if (sumOfAllFund != 100) {
      return { fundErrId: true };
    }
    return null;
  }

  getPremiumAmount() {
    var sum: any = this.smartWealthAssure.value.premiumAmountTitle;
    sum = sum.replace(/,/g, "");
    sum = Number(sum);
    return parseInt(sum, 10);
  }

  updateADBsumAssuredLabel(group: AbstractControl) {
    var samf = group.value.samf;
    var premiumAmount: any = group.value.premiumAmount;
    var ADBSumAssured = group.value.smartWealthAssuredADBSumTitle;
    if (Number(premiumAmount) != 0 && samf != 0) {
      var new_maxADB_SA = 0;
      var minADBsumAssured = Math.max(
        Math.min(25000.0, Number(premiumAmount), 25000.0),
      );
      var a = 0;
      if (Number(premiumAmount) * samf == 0) {
        a = 5000000;
      } else {
        a = Number(premiumAmount) * samf;
      }
      var maxADBsumAssured = Math.min(5000000.0, a);
      if (maxADBsumAssured % 1000 != 0) {
        var remainder = maxADBsumAssured % 1000;
        new_maxADB_SA = maxADBsumAssured - remainder;
      } else {
        new_maxADB_SA = maxADBsumAssured;
      }
      if (group.value.rider_switch) {
        if (
          Number(ADBSumAssured) > new_maxADB_SA ||
          Number(ADBSumAssured) < minADBsumAssured
        ) {
          this.adbSumErrId =
            "ADB Sum Assured (Rs. " +
            new Intl.NumberFormat("en-IN").format(minADBsumAssured) +
            " to Rs. " +
            new Intl.NumberFormat("en-IN").format(new_maxADB_SA) +
            ")";
          return { adbSumErrId: true };
        }
      }
    }
    return null;
  }

  validateSAMF(group: AbstractControl) {
    var samf = group.get("samf")?.value;

    var minSAMFforSingleFreq = 1.25,
      maxSAMFforSingleFreq = 1.25;

    if (
      samf == 0 ||
      samf < minSAMFforSingleFreq ||
      samf > maxSAMFforSingleFreq
    ) {
      this.wealthAssureSAMFErrId =
        "Sum Assured Multiple Factor (SAMF) should be in the range of " +
        minSAMFforSingleFreq +
        " to " +
        maxSAMFforSingleFreq;
      return { wealthAssureSAMFErrId: true };
    }

    return null;
  }

  showOrHideRiderSection(control: AbstractControl) {
    var LAage = control.value;
    if ((LAage >= 8 && LAage < 18) || LAage == "") {
      this.isDisplayADBRider = false;
      this.riderBlock = false;
      this.smartWealthAssuredADBSumTitle = "";
    } else {
      this.isDisplayADBRider = true;
    }
    return null;
  }

  onADBRiderChosenUpdate() {
    this.smartWealthAssure
      .get("rider_switch")
      ?.valueChanges.subscribe((value) => {
        if (value) {
          this.riderBlock = true;
        } else {
          this.riderBlock = false;
        }
      });
  }

  updateSAMFlabel() {
    var minSAMFforSingleFreq = 1.25,
      maxSAMFforSingleFreq = 1.25;
    this.IssamfLable = false;
    this.samfLable =
      "Sum Assured multiple factors (SAMF)(" +
      minSAMFforSingleFreq +
      " to " +
      maxSAMFforSingleFreq +
      ")";

    return { samfLable: true };
  }

  valYearsElapsedSinceInception(group: AbstractControl) {
    var yearsElapsed = group.get("yearsElapsed")?.value;
    var policyTerm: any = group.get("policyTerm")?.value;
    if (yearsElapsed == 0 || yearsElapsed < 5 || yearsElapsed > policyTerm) {
      this.yearsElapsedErrId =
        "Enter No. of Years Elapsed Since Inception between 5 to " +
        policyTerm +
        " Years";
      return { yearsElapsedErrId: true };
    }
    return null;
  }

  setYearElapsedLable(policyTerm: any) {
    this.IsYearElapsedTitle = false;
    this.yearElapsedTitle =
      "No of Years Elapsed Since Inception ( 5 to " + policyTerm + " years)";
    return { yearElapsedTitle: true };
  }

  validateForm() {
    this.smartWealthAssure.get("dob")?.markAsDirty();
    this.smartWealthAssure.get("samf")?.markAsDirty();
    this.smartWealthAssure.get("yearsElapsed")?.markAsDirty();
    this.smartWealthAssure.markAllAsTouched();
    if (this.smartWealthAssure.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let xmlBodyParam = ` <getPremiumSmartWealthAssure xmlns="http://tempuri.org/">
  <isStaff>${this.smartWealthAssure.value.staffDiscount}</isStaff>
  <KFC>false</KFC>
  <isBancAssuranceDisc>false</isBancAssuranceDisc>
  <age>${moment().diff(this.smartWealthAssure.value.dob, "years")}</age>
  <gender>${this.smartWealthAssure.value.gender}</gender>
  <policyTerm>${this.smartWealthAssure.value.policyTerm}</policyTerm>
  <effectivePremium>${
    this.smartWealthAssure.value.premiumAmount
  }</effectivePremium>
  <premiumAmount>${this.smartWealthAssure.value.premiumAmount}</premiumAmount>
  <SAMF>${this.smartWealthAssure.value.samf}</SAMF>
  <noOfYrElapsed>${this.smartWealthAssure.value.yearsElapsed}</noOfYrElapsed>
  <premPayingTerm>1</premPayingTerm>
  <isADBRider>${this.smartWealthAssure.value.rider_switch}</isADBRider>
  <adbTerm>${
    this.smartWealthAssure.getRawValue().smartWealthAssureADBTerm == ""
      ? 0
      : this.smartWealthAssure.getRawValue().smartWealthAssureADBTerm
  }</adbTerm>
  <adbSA>${
    this.smartWealthAssure.value.smartWealthAssuredADBSumTitle == ""
      ? 0
      : this.smartWealthAssure.value.smartWealthAssuredADBSumTitle
  }</adbSA>
  <perInvEquityFund>${
    this.smartWealthAssure.value.equityFund
  }</perInvEquityFund>
  <perInvBondFund>${
    this.smartWealthAssure.value.bondPensionFund
  }</perInvBondFund>
  <perInvBalancedFund>${
    this.smartWealthAssure.value.balancedPensionFund
  }</perInvBalancedFund>
  <perInvBondOptimiserFund>${
    this.smartWealthAssure.value.bondOptimiserFund
  }</perInvBondOptimiserFund>
  <perInvMoneyMarketFund>${
    this.smartWealthAssure.value.moneyMarketpensionFund
  }</perInvMoneyMarketFund>
  <perInvCorpBondFund>${
    this.smartWealthAssure.value.corporateBondFund
  }</perInvCorpBondFund>
  <perInvPureFund>${
    this.smartWealthAssure.value.purePensionFund
  }</perInvPureFund>
</getPremiumSmartWealthAssure>`;

    let staffDiscount = "";
    if (this.smartWealthAssure.value.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }
    var planCode = "SSW0";

    let formInputsByUser = {
      proposerName: "",
      age: moment().diff(this.smartWealthAssure.value.dob, "years"),
      gender: this.smartWealthAssure.value.gender,
      proposerAge:
        moment().diff(this.smartWealthAssure.value.dob, "years") < 18
          ? moment().diff(this.smartWealthAssure.value.dobProposor, "years")
          : "",
      policyTerm: this.smartWealthAssure.value.policyTerm,
      premiumFrequency: this.smartWealthAssure.value.PFM,
      premiumAmount: this.smartWealthAssure.value.premiumAmount,
      SAMF: this.smartWealthAssure.value.samf,
      numberOfElapsed: this.smartWealthAssure.value.yearsElapsed,
      percentEquityFund: this.smartWealthAssure.value.equityFund,
      percentBondFund: this.smartWealthAssure.value.bondPensionFund,
      perInvBalancedFund: this.smartWealthAssure.value.balancedPensionFund,
      perInvbondOptimiserFund2: this.smartWealthAssure.value.bondOptimiserFund,
      perInvMoneyMarketFundII:
        this.smartWealthAssure.value.moneyMarketpensionFund,
      perInvCorporateBondFund: this.smartWealthAssure.value.corporateBondFund,
      perInvPureFund: this.smartWealthAssure.value.purePensionFund,
      IsADBRiderActive: this.smartWealthAssure.value.rider_switch,
      ADBTerm: this.smartWealthAssure.getRawValue().smartWealthAssureADBTerm,
      ADBRiderSum: this.smartWealthAssure.value.smartWealthAssuredADBSumTitle,
      quotationNumber: "",
      PremPayingTerm: 0,
      PlanCode: planCode,
      KFC: "N",
      userType: "",
    };

    var inputObj: any = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartWealthAssure,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }

  valADBsumAssured(group: AbstractControl) {
    var premiumAmount: any = group.value.premiumAmount;
    var samf: any = group.value.premiumAmount;
    var ADBSumAssured: any = group.value.smartWealthAssuredADBSumTitle;

    if (group.value.rider_switch) {
      var minADBsumAssured = Math.max(
        Math.min(25000.0, premiumAmount),
        25000.0,
      );
      var a = 0;
      if (premiumAmount * samf == 0) {
        a = 5000000;
      } else {
        a = premiumAmount * samf;
      }
      var maxADBsumAssured = Math.min(5000000.0, a);
      if (ADBSumAssured == 0) {
        this.adbSumErrId =
          "Please enter Accidental Death Benefit Option Sum Assured.";
        return { adbSumErrId: true };
      } else if (ADBSumAssured % 1000 != 0) {
        this.adbSumErrId =
          "Accidental Death Benefit (ADB) Option Sum Assured should be in multiple of 1000.";
        return { adbSumErrId: true };
      } else if (
        ADBSumAssured < minADBsumAssured ||
        ADBSumAssured > maxADBsumAssured
      ) {
        this.adbSumErrId =
          "Accidental Death Benefit (ADB) Option Sum Assured should be in the range of " +
          new Intl.NumberFormat("en-IN").format(minADBsumAssured) +
          " Rs. to " +
          new Intl.NumberFormat("en-IN").format(maxADBsumAssured) +
          " Rs.";
        return { adbSumErrId: true };
      }
    }
    return null;
  }
}
