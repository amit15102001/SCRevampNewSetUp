import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { ServiceListService } from "src/app/app-string/service-list.service";
import moment from "moment";
import { PremiumCalculatorService } from "src/app/products/services/premium-calculator/premium-calculator.service";
import { DisplayPopUpComponent } from "src/app/shared/display-pop-up/display-pop-up.component";
import { ProductDataService } from "src/app/app-string/product-data.service";
import { DeviceVerificationService } from "src/app/services/device-verification/device-verification.service";

@Component({
    selector: "app-smart-privilege",
    templateUrl: "./smart-privilege.component.html",
    styleUrls: ["./smart-privilege.component.css"],
    standalone: false
})
export class SmartPrivilegeComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any = this.productData.allProductList.filter(
    (product) => product.productCategory == "Wealth Creation Plans",
  )[0];
  productDetails = this.productCat.products.filter(
    (product: any) => product.productCode == "2B",
  )[0];
  moment = moment;
  minAgeLimit = 8;
  maxAgeLimit = 55;
  proposerAgeMin = 18;
  proposerAgeMax = 100;
  minPolicyTerm = 5;
  maxPolicyTerm = 30;
  minPremiumPayingTerm = 5;
  maxPremiumPayingTerm = 10;
  minPremiumAmt = 600000;
  maxPremiumAmt = 250000000;
  onlyNumber: any = "6,00,000";
  sum: any = 600000;

  showProposer = false;
  showPF = false;
  showPPT = false;

  planTypeList = ["Single", "Regular", "Limited"];
  policyTermList: any[] = [
    5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
    25, 26, 27, 28, 29, 30,
  ];
  PPTList: any[] = [];
  premFreqList = ["Yearly", "Half Yearly", "Quarterly", "Monthly"];

  public smartPrivilegeForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl(""),
      plan: new FormControl("Single", [Validators.required]),
      policyTerm: new FormControl(5, [Validators.required]),
      premiumAmountText: new FormControl(this.onlyNumber, [
        Validators.required,
        this.mutipleof,
      ]),
      premiumAmount: new FormControl(this.minPremiumAmt, [Validators.required]),
      SAMF: new FormControl(1.25),
      premiumFrequency: new FormControl("Yearly"),
      premiumPayingTerm: new FormControl(this.PPTList[0]),

      equityFund: new FormControl(0),
      equityOptimiserFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      bondFund: new FormControl(0),
      top300Fund: new FormControl(0),
      pureFund: new FormControl(0),
      midcapFund: new FormControl(0),
      bondOptimiserFund: new FormControl(0),
      moneyMarketFund: new FormControl(0),
      corporateBondFund: new FormControl(0),
      viewSFINFunds: new FormControl(false),
    },
    {
      validators: [
        this.valMaturity.bind(this),
        this.valTotalAllocation,
        this.valPolicyTerm.bind(this),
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
    for (let i = 5; i <= 30; i++) {
      this.policyTermList.push(i);
    }

    for (
      let i = this.minPremiumPayingTerm;
      i <= this.maxPremiumPayingTerm;
      i++
    ) {
      this.PPTList.push(i);
    }

    this.smartPrivilegeForm.controls.dob.valueChanges.subscribe((val) => {
      this.smartPrivilegeForm.get("proposerDOB")?.clearValidators();
      var age = moment().diff(val, "years");
      if (age < 18) {
        this.showProposer = true;
        this.smartPrivilegeForm
          .get("proposerDOB")
          ?.setValidators([
            Validators.required,
            this.valProposerAge.bind(this),
          ]);
      } else {
        this.showProposer = false;
      }
      this.smartPrivilegeForm.get("proposerDOB")?.updateValueAndValidity();
    });

    this.smartPrivilegeForm.controls.plan.valueChanges.subscribe((val) => {
      if (val == "Single") {
        this.minAgeLimit = 13;
        this.smartPrivilegeForm.controls.dob.markAsDirty();
        this.showPF = false;
        this.showPPT = false;
        this.smartPrivilegeForm.controls.premiumFrequency.clearValidators();
        this.smartPrivilegeForm.controls.premiumPayingTerm.clearValidators();
        this.smartPrivilegeForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegeForm.controls.premiumPayingTerm.updateValueAndValidity();
        this.smartPrivilegeForm.controls.SAMF.patchValue(1.25);
      } else if (val == "Regular") {
        this.showPF = true;
        this.showPPT = false;
        this.smartPrivilegeForm.controls.premiumFrequency.setValidators(
          Validators.required,
        );
        this.smartPrivilegeForm.controls.premiumPayingTerm.clearValidators();
        this.smartPrivilegeForm.controls.SAMF.patchValue(7);
        this.smartPrivilegeForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegeForm.controls.premiumPayingTerm.updateValueAndValidity();
      } else {
        this.showPF = true;
        this.showPPT = true;
        this.smartPrivilegeForm.controls.premiumFrequency.setValidators(
          Validators.required,
        );
        this.smartPrivilegeForm.controls.premiumPayingTerm.setValidators(
          Validators.required,
        );
        this.smartPrivilegeForm.controls.premiumPayingTerm.setValue(
          this.PPTList[0],
        );
        this.smartPrivilegeForm.controls.SAMF.patchValue(7);
        this.smartPrivilegeForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegeForm.controls.premiumPayingTerm.updateValueAndValidity();
      }
    });
    this.smartPrivilegeForm.controls.premiumFrequency.valueChanges.subscribe(
      (val) => {
        var plan = this.smartPrivilegeForm.controls.plan.value;
        if (plan == "Single") {
          this.minPremiumAmt = 600000;
        } else {
          if (val == "Yearly") {
            this.minPremiumAmt = 600000;
          } else if (val == "Half Yearly") {
            this.minPremiumAmt = 300000;
          } else if (val == "Quarterly") {
            this.minPremiumAmt = 150000;
          } else {
            this.minPremiumAmt = 50000;
          }
        }
        this.smartPrivilegeForm.patchValue({
          premiumAmount: this.minPremiumAmt,
          premiumAmountText: this.showText(this.minPremiumAmt),
        });
        this.smartPrivilegeForm.controls.premiumAmountText.markAsDirty();
      },
    );
  }

  valAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");
    if (age < this.minAgeLimit || age > this.maxAgeLimit || age == null) {
      return { dobErr: true };
    }
    return null;
  }

  valProposerAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");

    if (age < this.proposerAgeMin || age > this.proposerAgeMax || age == null) {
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
    var parts = val.toString().split(",");
    val = parts.join("");
    this.minPremiumAmt.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minPremiumAmt ||
        numberValue > this.maxPremiumAmt
      ) {
        this.smartPrivilegeForm.patchValue({
          premiumAmount: this.minPremiumAmt,
          premiumAmountText: this.showText(this.minPremiumAmt),
        });
      } else {
        this.smartPrivilegeForm.patchValue({
          premiumAmount: numberValue,
          premiumAmountText: this.showText(numberValue),
        });
      }
    } else {
      this.smartPrivilegeForm.patchValue({
        premiumAmount: this.minPremiumAmt,
        premiumAmountText: this.showText(this.minPremiumAmt),
      });
    }
  }

  //Only Number block
  showText(val: any) {
    this.sum = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var onlyNumber = str2.concat("," + str1);
    this.smartPrivilegeForm.controls.premiumAmountText.patchValue(onlyNumber);
    return onlyNumber;
  }

  valMaturity(group: AbstractControl) {
    const age = moment().diff(group.value.dob, "years");
    const maturityAge = age + parseInt(group.value.policyTerm);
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
    let bondFund = group.value.bondFund;
    let top300Fund = group.value.top300Fund;
    let pureFund = group.value.pureFund;
    let midcapFund = group.value.midcapFund;
    let bondOptiFund = group.value.bondOptimiserFund;
    let moneyMarketFund = group.value.moneyMarketFund;
    let corpFund = group.value.corporateBondFund;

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

  valPolicyTerm(group: AbstractControl) {
    const age = moment().diff(group.value.dob, "years");
    if (group.value.plan == "Regular" || group.value.plan == "Limited") {
      this.minPolicyTerm = Math.max(10, 18 - age);
    } else {
      this.minPolicyTerm = Math.max(5, 18 - age);
    }
    this.maxPolicyTerm = Math.min(70 - age, 30);

    if (
      group.value.policyTerm < this.minPolicyTerm ||
      group.value.policyTerm > this.maxPolicyTerm ||
      group.value.policyTerm == null
    ) {
      return { policyTermErr: true };
    }
    return null;
  }

  validateForm() {
    this.smartPrivilegeForm.controls.dob.markAsDirty();
    if (this.smartPrivilegeForm.valid) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var form = this.smartPrivilegeForm.value;
    const age = moment().diff(form.dob, "years");
    const proposerAge = moment().diff(form.proposerDOB, "years");
    var serviceTag = this.servList.apiNameList.smartPrivilege;

    let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">
    <isStaff>${form.staffDiscount}</isStaff>
    <age>${age}</age>
    <gender>${form.gender}</gender>
    <plan>${form.plan}</plan>
    <premFreqMode>${
      form.plan !== "Single" ? form.premiumFrequency : ""
    }</premFreqMode>
    <premPayingTerm>${
      form.plan === "Limited" ? form.premiumPayingTerm : ""
    }</premPayingTerm>
    <proposerAge>${age < 18 ? proposerAge : ""}</proposerAge>
    <policyTerm>${form.policyTerm}</policyTerm>
    <premiumAmount>${form.premiumAmount}</premiumAmount>
    <SAMF>${this.smartPrivilegeForm.getRawValue().SAMF}</SAMF>
    <perInvEquityFund>${form.equityFund}</perInvEquityFund>
    <perInvEquityOptimiserFund>${
      form.equityOptimiserFund
    }</perInvEquityOptimiserFund>
    <perInvgrowthFund>${form.growthFund}</perInvgrowthFund>
    <perInvBalancedFund>${form.balancedFund}</perInvBalancedFund>
    <perInvBondFund>${form.bondFund}</perInvBondFund>
    <perInvMidCapFund>${form.midcapFund}</perInvMidCapFund>
    <perInvPureFund>${form.pureFund}</perInvPureFund>
    <perInvTop300Fund>${form.top300Fund}</perInvTop300Fund>
    <KFC>false</KFC>
    <perInvBondOptimiserFundII>${
      form.bondOptimiserFund
    }</perInvBondOptimiserFundII>
    <perInvMoneyMarketFundII>${form.moneyMarketFund}</perInvMoneyMarketFundII>
    <perInvCorpBondFund>${form.corporateBondFund}</perInvCorpBondFund>
  </${serviceTag}>`;

    let formInputsByUser = {
      staffDiscount: form.staffDiscount,
      age: age,
      gender: form.gender,
      plan: form.plan,
      PF: form.plan !== "Single" ? form.premiumFrequency : "",
      PPT: form.plan === "Limited" ? form.premiumPayingTerm : "",
      proposerAge: age < 18 ? proposerAge : age,
      policyTerm: form.policyTerm,
      proposerGender: form.proposerGender,
      premiumAmount: form.premiumAmount,
      SAMF: this.smartPrivilegeForm.getRawValue().SAMF,
      perInvEquityFund: form.equityFund,
      perInvEquityOptimiserFund: form.equityOptimiserFund,
      perInvgrowthFund: form.growthFund,
      perInvBalancedFund: form.balancedFund,
      perInvBondFund: form.bondFund,
      perInvMidCapFund: form.midcapFund,
      perInvPureFund: form.pureFund,
      perInvTop300Fund: form.top300Fund,
      perInvbondOptimiserFund2: form.bondOptimiserFund,
      perInvMoneyMarketFundII: form.moneyMarketFund,
      perInvCorporateBondFund: form.corporateBondFund,
      quotationNumber: "",
      PremPayingTerm: "0",
      KFC: "N",
    };

    if (form.plan == "Single") formInputsByUser.PPT = "1";
    else if (form.plan == "Regular") formInputsByUser.PPT = form.policyTerm;
    else if (form.plan == "Limited")
      formInputsByUser.PPT = form.premiumPayingTerm;

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartPrivilege,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
