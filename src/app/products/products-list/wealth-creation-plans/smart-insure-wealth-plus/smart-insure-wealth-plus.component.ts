import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { formatDate } from "@angular/common";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-insure-wealth-plus",
    templateUrl: "./smart-insure-wealth-plus.component.html",
    styleUrls: ["./smart-insure-wealth-plus.component.css"],
    standalone: false
})
export class SmartInsureWealthPlusComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  minPremAmt = 4000;
  maxPremAmt = 10000000;
  minAgeAllowed = 0;
  maxAgeAllowed = 55;
  proposerAgeMax = 55;
  OnlyNumber: any = "4,000";
  sum: any = 4000;
  showProposer = false;
  showFunds = true;

  planTypeList = ["Regular"];
  policyTermList = ["10", "15", "20", "25"];
  premFreqList = ["Monthly"];

  public smartInsureWealthPlus = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      proposerGender: new FormControl("Male", Validators.required),
      proposerDOB: new FormControl("", [this.valProposerAge.bind(this)]),
      plan: new FormControl("Regular", [Validators.required]),
      premiumFrequency: new FormControl("Monthly", [Validators.required]),
      policyTerm: new FormControl("10", [Validators.required]),
      premiumAmount: new FormControl("4000", [Validators.required]),
      premiumAmountText: new FormControl("4,000", [
        Validators.required,
        this.mutipleof,
      ]),
      investmentStrategy: new FormControl("smartChoice", [Validators.required]),

      equityFund: new FormControl(0),
      equityOptimiserFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      corporateBondFund: new FormControl(0),
      midcapFund: new FormControl(0),
      bondOptimiserFund: new FormControl(0),
      pureFund: new FormControl(0),
      moneyMarketFund: new FormControl(0),
      viewSFINFunds: new FormControl(false),
    },
    {
      validators: [this.valMaturity.bind(this), this.valTotalAllocation],
    },
  );
  policyTermStartingAge: any;
  policyTermEndingAge: any;
  policyTermMessage: string;

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2J",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartInsureWealthPlus.controls.investmentStrategy.valueChanges.subscribe(
      (value) => {
        if (value == "smartChoice") {
          this.showFunds = true;
          this.smartInsureWealthPlus.setValidators([
            this.valTotalAllocation,
            this.valMaturity.bind(this),
          ]);
          this.smartInsureWealthPlus.updateValueAndValidity();
        } else {
          this.showFunds = false;
          this.smartInsureWealthPlus.removeValidators(this.valTotalAllocation);
          this.smartInsureWealthPlus.updateValueAndValidity();
        }
      },
    );
  }

  valAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");
    if (age < this.minAgeAllowed || age > this.maxAgeAllowed || age == null) {
      return { dobErr: true };
    } else if (age < 18) {
      this.showProposer = true;
      return null;
    } else {
      this.showProposer = false;
      return null;
    }
  }

  valProposerAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");
    if (age < 18 || age > this.proposerAgeMax || age == null) {
      return { proposerDOBErr: true };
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

  //-------------------- summassured --------------------//
  minmax(val: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < this.minPremAmt || numberValue > this.maxPremAmt) {
        this.OnlyNumber = this.showText(this.minPremAmt);
        this.sum = this.minPremAmt;
      } else {
        this.sum = numberValue;
        this.smartInsureWealthPlus.controls.premiumAmount.setValue(this.sum);
      }
    } else {
      this.OnlyNumber = this.showText(this.minPremAmt);
      this.sum = this.minPremAmt;
    }
  }
  //Only Number block
  showText(val: any) {
    this.sum = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    return this.OnlyNumber;
  }

  valMaturity(group: AbstractControl) {
    let age = moment().diff(group.value.dob, "years");
    const maturityAge = age + parseInt(group.value.policyTerm);

    age = moment().diff(group.value.proposerDOB, "years");
    if (age < 18 || age > this.proposerAgeMax || age == null) {
      return { proposerDOBErr: true };
    }
    if (maturityAge < 18 || maturityAge > 65) {
      return { maturityErr: true };
    }
    return null;
  }
  valTotalAllocation(group: AbstractControl) {
    let equityFund = group.value.equityFund;
    let equityOptimiserFund = group.value.equityOptimiserFund;
    let growthFund = group.value.growthFund;
    let balancedFund = group.value.balancedFund;
    let moneyMarketFund = group.value.moneyMarketFund;
    let bondOptiFund = group.value.bondOptimiserFund;
    let corpFund = group.value.corporateBondFund;
    let midcapFund = group.value.midcapFund;
    let pureFund = group.value.pureFund;

    if (
      equityFund +
        equityOptimiserFund +
        growthFund +
        balancedFund +
        moneyMarketFund +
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
    this.smartInsureWealthPlus.controls.dob.markAsDirty();
    this.smartInsureWealthPlus.controls.equityFund.markAsDirty();
    this.smartInsureWealthPlus.markAllAsTouched();

    if (this.smartInsureWealthPlus.valid) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    // self.showLoader();
    const age = moment().diff(this.smartInsureWealthPlus.value.dob, "years");
    const proposerGender = this.smartInsureWealthPlus.value?.proposerGender;
    const proposerAge = moment().diff(
      this.smartInsureWealthPlus.value.proposerDOB,
      "years",
    );
    let xmlBodyParam = `<getPremiumSmartInsureWealthPlus xmlns="http://tempuri.org/">
    <isStaff>${
      this.smartInsureWealthPlus.value.staffDiscount == "true"
        ? "Staff"
        : "Non-Staff"
    }</isStaff>
    <age>${age}</age>
    <gender>${this.smartInsureWealthPlus.value.gender}</gender>
    <plan>${this.smartInsureWealthPlus.value.plan}</plan>
    <premFreqMode>${
      this.smartInsureWealthPlus.value.premiumFrequency
    }</premFreqMode>
    <proposerAge>${this.showProposer ? proposerAge : 0}</proposerAge>
    <policyTerm>${this.smartInsureWealthPlus.value.policyTerm}</policyTerm>
    <premiumAmount>${
      this.smartInsureWealthPlus.value.premiumAmount
    }</premiumAmount>
    <triggerStrategy>${
      this.smartInsureWealthPlus.value.investmentStrategy == "trigger"
        ? true
        : false
    }</triggerStrategy>
    <autoAssetAllocationStrategy>${
      this.smartInsureWealthPlus.value.investmentStrategy == "allocation"
        ? true
        : false
    }</autoAssetAllocationStrategy>
    <perInvEquityFund>${
      this.smartInsureWealthPlus.value.equityFund
    }</perInvEquityFund>
    <perInvEquityOptimiserFund>${
      this.smartInsureWealthPlus.value.equityOptimiserFund
    }</perInvEquityOptimiserFund>
    <perInvgrowthFund>${
      this.smartInsureWealthPlus.value.growthFund
    }</perInvgrowthFund>
    <perInvBalancedFund>${
      this.smartInsureWealthPlus.value.balancedFund
    }</perInvBalancedFund>
    <PureFund>${this.smartInsureWealthPlus.value.pureFund}</PureFund>
    <MidCapFund>${this.smartInsureWealthPlus.value.midcapFund}</MidCapFund>
    <BondOptimiser>${
      this.smartInsureWealthPlus.value.bondOptimiserFund
    }</BondOptimiser>
    <CorpBond>${this.smartInsureWealthPlus.value.corporateBondFund}</CorpBond>
    <moneyMarketFund>${
      this.smartInsureWealthPlus.value.moneyMarketFund
    }</moneyMarketFund>
    <KFC>false</KFC>
  </getPremiumSmartInsureWealthPlus>`;

    let formInputsByUser = {
      staffDiscount: this.smartInsureWealthPlus.value.staffDiscount,
      age: age,
      gender: this.smartInsureWealthPlus.value.gender,
      planOption: this.smartInsureWealthPlus.value.plan,
      premiumFrequency: this.smartInsureWealthPlus.value.premiumFrequency,
      proposerAge: this.showProposer ? proposerAge : age,
      proposerGender: this.showProposer
        ? proposerGender
        : this.smartInsureWealthPlus.value?.proposerGender,
      policyTerm: this.smartInsureWealthPlus.value.policyTerm,
      premiumAmount: this.smartInsureWealthPlus.value.premiumAmount,
      triggerStrategy:
        this.smartInsureWealthPlus.value.investmentStrategy == "trigger"
          ? true
          : false,
      autoAssetAllocationStrategy:
        this.smartInsureWealthPlus.value.investmentStrategy == "allocation"
          ? true
          : false,
      perInvEquityFund: this.smartInsureWealthPlus.value.equityFund,
      perInvEquityOptimiserFund:
        this.smartInsureWealthPlus.value.equityOptimiserFund,
      perInvgrowthFund: this.smartInsureWealthPlus.value.growthFund,
      perInvBalancedFund: this.smartInsureWealthPlus.value.balancedFund,
      perInvPureFund: this.smartInsureWealthPlus.value.pureFund,
      perInvMidCapFund: this.smartInsureWealthPlus.value.midcapFund,
      bondOptimiser: this.smartInsureWealthPlus.value.bondOptimiserFund,
      corpBond: this.smartInsureWealthPlus.value.corporateBondFund,
      moneyMarketFund: this.smartInsureWealthPlus.value.moneyMarketFund,
      quotationNumber: "",
      planName: this.productDetails.productName,
      laDOB: formatDate(
        this.smartInsureWealthPlus.value.dob!,
        "dd/MM/yyyy",
        "en",
      ),
      proposerDOB: this.showProposer
        ? formatDate(
            this.smartInsureWealthPlus.value.proposerDOB!,
            "dd/MM/yyyy",
            "en",
          )
        : "",
      totalPremAmt: this.smartInsureWealthPlus.value.premiumAmount,
      PremPayingTerm: "0",
      PlanCode: "2J",
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartInsureWealthPlus,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
