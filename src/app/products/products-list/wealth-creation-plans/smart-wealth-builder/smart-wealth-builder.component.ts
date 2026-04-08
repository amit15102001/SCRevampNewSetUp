import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { ServiceListService } from "src/app/app-string/service-list.service";
import moment from "moment";
import { formatDate } from "@angular/common";
import { DisplayPopUpComponent } from "src/app/shared/display-pop-up/display-pop-up.component";
import { PremiumCalculatorService } from "src/app/products/services/premium-calculator/premium-calculator.service";
import { ProductDataService } from "src/app/app-string/product-data.service";
import { DeviceVerificationService } from "src/app/services/device-verification/device-verification.service";

@Component({
    selector: "app-smart-wealth-builder",
    templateUrl: "./smart-wealth-builder.component.html",
    styleUrls: ["./smart-wealth-builder.component.css"],
    standalone: false
})
export class SmartWealthBuilderComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any = this.productData.allProductList.filter(
    (product) => product.productCategory == "Wealth Creation Plans",
  )[0];
  productDetails = this.productCat.products.filter(
    (product: any) => product.productCode == "1K",
  )[0];

  moment = moment;

  policyLimit = "";
  policyErrMsg = "";
  proposerAgeMin = 18;
  minAgeAllowed = 2;
  maxAgeAllowed = 55;
  proposerAgeMax = 100;
  onlyNumber: any = "0";
  sum: any = 0;
  minPremLimit = 65000;
  maxPremLimit = 250000;
  showProposer = false;
  showPFM = false;
  showPPT = false;
  SAMF = 1.25;

  minPolicyTermLimit = 5;
  maxPolicyTermLimit = 30;

  policyTermMessage: any;
  policyTermErr: any;
  planTypeList = ["Single", "Regular", "Limited"];
  policyTermList: any[] = [];
  premFreqList = ["Yearly"];
  PPTList = ["7", "10", "12"];
  minPolicyterm: any;
  maxPolicyterm: any;

  public smartWealthBuilderForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl("", [this.valProposerAge]),
      planType: new FormControl("Single", [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      PPT: new FormControl("7", [Validators.required]),
      policyTerm: new FormControl("5", [Validators.required]),
      premiumAmount: new FormControl(0, [
        this.valPremium.bind(this),
        Validators.required,
      ]),
      premiumAmountText: new FormControl("0", [
        Validators.required,
        this.mutipleof,
      ]),
      equityFund: new FormControl(0),
      equityOptimiserFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      bondFund: new FormControl(0),
      moneyMarketFund: new FormControl(0),
      top300Fund: new FormControl(0),
      bondOptimiserFund: new FormControl(0),
      corporateBondFund: new FormControl(0),
      midcapFund: new FormControl(0),
      pureFund: new FormControl(0),
      viewSFINFunds: new FormControl(false),
    },
    {
      validators: [
        this.validatePolicyTerm.bind(this),
        this.valMaturity.bind(this),
        this.valTotalAllocation,
      ],
    },
  );

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}
  isMobile: any;
  ngOnInit() {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    for (let i = this.minPolicyTermLimit; i <= this.maxPolicyTermLimit; i++)
      this.policyTermList.push(i.toString());

    this.smartWealthBuilderForm.controls.planType.valueChanges.subscribe(
      (val) => {
        switch (val) {
          case "Single":
            this.minPremLimit = 65000;
            this.showPFM = false;
            this.showPPT = false;
            this.SAMF = 1.25;
            break;
          case "Regular":
            this.minPremLimit = 30000;
            this.showPFM = true;
            this.showPPT = false;
            this.SAMF = 10;
            break;
          case "Limited":
            this.minPremLimit = 40000;
            this.showPFM = true;
            this.showPPT = true;
            this.SAMF = 10;
            break;
        }
      },
    );

    this.smartWealthBuilderForm.controls.policyTerm.valueChanges.subscribe(
      (val) => {
        switch (val) {
          case "7":
            this.minAgeAllowed = 11;
            this.maxAgeAllowed = 58;
            break;
          case "12":
            this.minAgeAllowed = 8;
            this.maxAgeAllowed = 53;
            break;
          case "15":
            this.minAgeAllowed = 8;
            this.maxAgeAllowed = 50;
            break;
        }
      },
    );

    this.smartWealthBuilderForm.controls.dob.valueChanges.subscribe((val) => {
      const age = moment().diff(val, "years");

      if (age < 18) {
        this.showProposer = true;
        this.smartWealthBuilderForm.controls.proposerDOB.setValidators([
          Validators.required,
        ]);
        this.smartWealthBuilderForm.controls.proposerDOB.updateValueAndValidity();
        return null;
      } else {
        this.showProposer = false;
        this.smartWealthBuilderForm.controls.proposerDOB.clearValidators();
        this.smartWealthBuilderForm.controls.proposerDOB.updateValueAndValidity();
        return null;
      }
    });
  }

  valAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");

    if (age < this.minAgeAllowed || age > this.maxAgeAllowed || age == null) {
      return { dobErr: true };
    }
    return null;
  }

  valProposerAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");

    if (age < 18 || age == null) {
      return { proposerDOBErr: true };
    }
    return null;
  }

  valPolicyTerm(group: AbstractControl) {
    const age = moment().diff(group.value.dob, "years");
    let minTemp = 0,
      maxTemp = 18 - age;

    if (group.value.planType == "Single") {
      minTemp = 5;
    } else if (group.value.planType == "Limited") {
      if (group.value.PPT == "7") {
        minTemp = 20;
      } else if (group.value.PPT == "10" || group.value.PPT == "12") {
        minTemp = 15;
      } else {
        minTemp = 12;
      }
    } else {
      minTemp = 12;
    }
    this.minPolicyterm = Math.max(minTemp, maxTemp);
    this.maxPolicyterm = Math.min(30, 70 - age);
    // maxPolicyterm = minPolicyterm + parseInt(group.value.policyTerm);

    if (group.value.planType != "Limited") {
      if (
        group.value.policyTerm < this.minPolicyterm ||
        group.value.policyTerm > this.maxPolicyterm
      ) {
        this.policyTermMessage = `${this.minPolicyterm} to ${this.maxPolicyterm}`;
        if (this.minPolicyterm < 12 && this.maxPolicyterm > 30) {
          return { policyTermErr: true };
        } else if (
          group.value.policyTerm < this.minPolicyterm ||
          group.value.policyTerm > this.maxPolicyterm
        ) {
          return { policyTermErr: true };
        }
        return null;
      }
      return null;
    } else {
      this.policyTermMessage = `${this.minPolicyterm} to ${this.maxPolicyterm}`;
      if (
        group.value.policyTerm >= this.minPolicyterm &&
        group.value.policyTerm <= this.maxPolicyterm
      ) {
        return { policyTermErr: true };
      }
      return null;
    }
  }

  validatePolicyTerm(group: AbstractControl) {
    let minTemp = 0;
    var maxTemp = 0;
    var policyTerm = group.value.policyTerm;
    var age = moment().diff(group.value.dob, "years");

    if (group.value.planType == "Single") {
      minTemp = 5;
    } else {
      if (group.value.planType == "Limited") {
        if (group.value.PPT == "15") {
          minTemp = 20;
        } else if (group.value.PPT == "12" || group.value.PPT == "10") {
          minTemp = 15;
        } else minTemp = 12;
      } else {
        minTemp = 12;
      }
    }

    if (age) {
      maxTemp = 18 - age;
      this.minPolicyterm = Math.max(minTemp, 18 - age);
      this.maxPolicyterm = Math.min(30, 70 - age);
      this.policyLimit = `(${this.minPolicyterm} to ${this.maxPolicyterm} years)`;

      if (
        group.value.planType == "Regular" ||
        group.value.planType == "Limited"
      ) {
        if (
          policyTerm < this.minPolicyterm ||
          policyTerm > this.maxPolicyterm
        ) {
          if (this.minPolicyterm < 12 && this.maxPolicyterm > 30) {
            this.policyErrMsg = `Policy term should be ${this.minPolicyterm} to ${this.maxPolicyterm} Years.`;
            return { policyTermErr: true };
          } else if (
            policyTerm < this.minPolicyterm ||
            policyTerm > this.maxPolicyterm
          ) {
            this.policyErrMsg = `Policy term should be ${this.minPolicyterm} to ${this.maxPolicyterm} Years.`;
            return { policyTermErr: true };
          }
        }
      } else {
        if (
          !(
            policyTerm >= this.minPolicyterm && policyTerm <= this.maxPolicyterm
          )
        ) {
          this.policyErrMsg = `Policy term should be ${this.minPolicyterm} to ${this.maxPolicyterm} Years.`;
          return { policyTermErr: true };
        }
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

      if (numberValue % 100 != 0 || numberValue == 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  minmax(val: any) {
    var parts = this.smartWealthBuilderForm.value
      .premiumAmountText!.toString()
      .split(",");
    val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < this.minPremLimit || numberValue > this.maxPremLimit) {
        this.smartWealthBuilderForm.controls.premiumAmount.setValue(
          this.minPremLimit,
        );
        this.smartWealthBuilderForm.controls.premiumAmountText.setValue(
          this.showText(this.minPremLimit),
        );
      } else {
        this.smartWealthBuilderForm.controls.premiumAmount.setValue(
          numberValue,
        );
        this.smartWealthBuilderForm.controls.premiumAmountText.setValue(
          this.showText(numberValue),
        );
      }
    } else {
      this.smartWealthBuilderForm.controls.premiumAmount.setValue(
        this.minPremLimit,
      );
      this.smartWealthBuilderForm.controls.premiumAmountText.setValue(
        this.showText(this.minPremLimit),
      );
    }
  }

  showText(val: any) {
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.onlyNumber = str2.concat("," + str1);
    this.smartWealthBuilderForm.controls.premiumAmountText.setValue(
      val == 0 ? 0 : this.onlyNumber,
    );

    return val == 0 ? 0 : this.onlyNumber;
  }

  valMaturity(group: AbstractControl) {
    const age = moment().diff(group.value.dob, "years");
    const maturityAge = age + parseInt(group.value.policyTerm);
    if (maturityAge > 70) {
      return { maturityErr: true };
    }
    return null;
  }

  valPremium(control: AbstractControl) {
    if (
      control.value < this.minPremLimit ||
      control.value > this.maxPremLimit
    ) {
      return { premiumErr: true };
    }
    return null;
  }
  valTotalAllocation(group: AbstractControl) {
    let equityFund = group.value.equityFund;
    let equityOptimiserFund = group.value.equityOptimiserFund;
    let growthFund = group.value.growthFund;
    let balancedFund = group.value.balancedFund;
    let bondFund = group.value.bondFund;
    let moneyMarketFund = group.value.moneyMarketFund;
    let top300Fund = group.value.top300Fund;
    let bondOptiFund = group.value.bondOptimiserFund;
    let corpFund = group.value.corporateBondFund;
    let midcapFund = group.value.midcapFund;
    let pureFund = group.value.pureFund;

    if (
      equityFund +
        equityOptimiserFund +
        growthFund +
        balancedFund +
        bondFund +
        moneyMarketFund +
        top300Fund +
        bondOptiFund +
        corpFund +
        midcapFund +
        pureFund !=
      100
    ) {
      return { totalAllocationError: true };
    }

    return null;
  }

  validateForm() {
    this.smartWealthBuilderForm.markAllAsTouched();

    if (this.smartWealthBuilderForm.valid) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    const age = moment().diff(this.smartWealthBuilderForm.value.dob, "years");
    const proposerAge = moment().diff(
      this.smartWealthBuilderForm.value.proposerDOB,
      "years",
    );

    let xmlBodyParam = `
    <getPremiumSmartWealthBuilder xmlns="http://tempuri.org/">
    <isStaff>${this.smartWealthBuilderForm.value.staffDiscount}</isStaff>
    <age>${age}</age>
    <gender>${this.smartWealthBuilderForm.value.gender}</gender>
    <plan>${this.smartWealthBuilderForm.value.planType}</plan>
    <premFreqMode>${
      this.smartWealthBuilderForm.value.planType !== "Single"
        ? this.smartWealthBuilderForm.value.premiumFrequency
        : "Single"
    }</premFreqMode>
    <premPayingTerm>${
      this.smartWealthBuilderForm.value.planType === "Limited"
        ? this.smartWealthBuilderForm.value.PPT
        : 1
    }</premPayingTerm>
    <proposerAge>${age < 18 ? proposerAge : 0}</proposerAge>
    <policyTerm>${this.smartWealthBuilderForm.value.policyTerm}</policyTerm>
    <premiumAmount>${
      this.smartWealthBuilderForm.value.premiumAmount
    }</premiumAmount>
    <SAMF>${this.SAMF}</SAMF>
    <noOfYrElapsed>0</noOfYrElapsed>
    <perInvEquityFund>${
      this.smartWealthBuilderForm.value.equityFund
    }</perInvEquityFund>
    <perInvEquityOptimiserFund>${
      this.smartWealthBuilderForm.value.equityOptimiserFund
    }</perInvEquityOptimiserFund>
    <perInvgrowthFund>${
      this.smartWealthBuilderForm.value.growthFund
    }</perInvgrowthFund>
    <perInvBalancedFund>${
      this.smartWealthBuilderForm.value.balancedFund
    }</perInvBalancedFund>
    <perInvBondFund>${
      this.smartWealthBuilderForm.value.bondFund
    }</perInvBondFund>
    <perInvMoneyMarketFund>${
      this.smartWealthBuilderForm.value.moneyMarketFund
    }</perInvMoneyMarketFund>
    <perInvTop300Fund>${
      this.smartWealthBuilderForm.value.top300Fund
    }</perInvTop300Fund>
    <KFC>false</KFC>
    <perInvBondOptimiserFund>${
      this.smartWealthBuilderForm.value.bondOptimiserFund
    }</perInvBondOptimiserFund>
    <perInvMidcapFund>${
      this.smartWealthBuilderForm.value.midcapFund
    }</perInvMidcapFund>
    <perInvPureFund>${
      this.smartWealthBuilderForm.value.pureFund
    }</perInvPureFund>
    <perInvCorpBondFund>${
      this.smartWealthBuilderForm.value.corporateBondFund
    }</perInvCorpBondFund>
  </getPremiumSmartWealthBuilder>`;

    let staffDiscount = "";
    if (this.smartWealthBuilderForm.value.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }

    const basicSA =
      this.smartWealthBuilderForm.value.premiumAmount! * this.SAMF;

    var planCode = "";

    if (this.smartWealthBuilderForm.value.planType === "Regular")
      planCode = "UPS2RP0";
    else planCode = "UPS2LP0";

    var str_prem_paying_term = "";
    var mode_frequency = "";
    var payingTerm = "";
    var PlanType = "";
    if (this.smartWealthBuilderForm.value.planType === "Single") {
      PlanType = "Amount of Installment Premium ";
      payingTerm = "1 Year";
      str_prem_paying_term = "One time at the inception of the policy";
      mode_frequency = "One time at the inception of the policy";
    } else if (this.smartWealthBuilderForm.value.planType === "Regular") {
      PlanType = "Amount of Installment Premium ";
      payingTerm = this.smartWealthBuilderForm.value.policyTerm + " Years";
      str_prem_paying_term = "One time at the inception of the policy";
      mode_frequency = "One time at the inception of the policy";
    } else {
      PlanType = "Amount of Installment Premium ";
      payingTerm = this.smartWealthBuilderForm.value.PPT + " Years";
      str_prem_paying_term = payingTerm;
      mode_frequency = "Yearly";
    }

    let formInputsByUser = {
      staffDiscount: staffDiscount,
      ageEntry: age,
      gender: this.smartWealthBuilderForm.value.gender,
      premiumPayingTerm:
        this.smartWealthBuilderForm.value.planType == "Limited"
          ? this.smartWealthBuilderForm.value.PPT
          : 1,
      premPayingTerm: 0,
      plan: this.smartWealthBuilderForm.value.planType,
      percentBalancedFund: this.smartWealthBuilderForm.value.balancedFund,
      percentBondFund: this.smartWealthBuilderForm.value.bondFund,
      percentMoneyMarketFund: this.smartWealthBuilderForm.value.moneyMarketFund,
      percentTop300Fund: this.smartWealthBuilderForm.value.top300Fund,
      percentEquityFund: this.smartWealthBuilderForm.value.equityFund,
      percentEquityOptimiserFund:
        this.smartWealthBuilderForm.value.equityOptimiserFund,
      percentGrowthFund: this.smartWealthBuilderForm.value.growthFund,
      percentBondOptimiserFund:
        this.smartWealthBuilderForm.value.bondOptimiserFund,
      percentMidCapFund: this.smartWealthBuilderForm.value.midcapFund,
      percentPureFund: this.smartWealthBuilderForm.value.pureFund,
      percentCorporateBondFund:
        this.smartWealthBuilderForm.value.corporateBondFund,
      premiumAmount: this.smartWealthBuilderForm.value.premiumAmount!,
      policyTerm: this.smartWealthBuilderForm.value.policyTerm,
      numberOfYear: 0,
      LADOB: formatDate(
        this.smartWealthBuilderForm.value.dob!,
        "dd/MM/yyyy",
        "en",
      ),
      proposerDOB: this.showProposer
        ? formatDate(
            this.smartWealthBuilderForm.value.proposerDOB!,
            "dd/MM/yyyy",
            "en",
          )
        : formatDate(
            this.smartWealthBuilderForm.value.dob!,
            "dd/MM/yyyy",
            "en",
          ),
      proposerGender: this.showProposer
        ? this.smartWealthBuilderForm.value.proposerGender
        : this.smartWealthBuilderForm.value.gender,
      proposerAge: this.showProposer ? proposerAge : age,
      quotationNumber: "",
      planName: this.productDetails.productName,
      basicSA: basicSA,
      totalPremAmt: this.smartWealthBuilderForm.value.premiumAmount!,
      frequency:
        this.smartWealthBuilderForm.value.planType !== "Single"
          ? this.smartWealthBuilderForm.value.premiumFrequency
          : "",
      premPayingTermStr: str_prem_paying_term,
      planCode: planCode,
      KFC: "N",
      userType: "",
      planType: PlanType,
      modeFrequency: mode_frequency,
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    // var errorMsg =
    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.wealthBuilder,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
