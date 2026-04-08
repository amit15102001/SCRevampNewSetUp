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
    selector: "app-smart-power-insurance",
    templateUrl: "./smart-power-insurance.component.html",
    styleUrls: ["./smart-power-insurance.component.css"],
    standalone: false
})
export class SmartPowerInsuranceComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;

  proposerAgeMin = 18;
  minAgeAllowed = 18;
  maxAgeAllowed = 45;
  minPolicyTerm = 10;
  maxPolicyTerm = 30;
  minPremiumAmount = 2000;
  maxPremiumAmount = 83300;
  maxSA: number = 5000000;
  minSAMF = 10;
  maxSAMF = 10;

  OnlyNumber: any = "2,00,000";
  sum: any = 200000;

  policyTermList: number[] = [];

  premiumFrequencyList = ["Monthly", "Quarterly", "Half-Yearly", "Yearly"];

  fundList = ["Trigger Fund", "Smart Fund"];
  increasingCoverOptionList = ["Yes", "No"];

  isMobile: any;
  public smartPowerInsuranceForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl(""),
      plan: new FormControl("Single", [Validators.required]),
      premiumFrequency: new FormControl("Monthly", [Validators.required]),
      policyTerm: new FormControl(10, [Validators.required]),
      premiumAmount: new FormControl(2000, [Validators.required]),
      premiumAmountText: new FormControl("2,000", [
        Validators.required,
        this.mutipleof,
      ]),
      SAMF: new FormControl("10", [
        Validators.required,
        this.validateSAMF.bind(this),
      ]),
      fund: new FormControl("Trigger Fund", [Validators.required]),
      increasingCoverOption: new FormControl("Yes", [Validators.required]),

      equityFund: new FormControl(0),
      equityOptimiserFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      bondFund: new FormControl(0),
      moneyMarketFund: new FormControl(0),
      top300Fund: new FormControl(0),
      bondOptimiserFund: new FormControl(0),
      pureFund: new FormControl(0),
      corporateBondFund: new FormControl(0),
      viewSFINFunds: new FormControl(false),
    },
    { validators: [this.validateMaturity.bind(this)] },
  );

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}
  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = group.get("dob")?.value;
    const a = moment();
    const year = moment.duration(a.diff(date)).years();
    const maturity = year + Number(policyTerm);
    if (maturity > 65) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  validateSAMF(control: AbstractControl) {
    if (
      Number(control.value) < this.minSAMF ||
      Number(control.value) > this.maxSAMF
    ) {
      return { samfErr: true };
    }
    return null;
  }
  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "1C",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    for (let i = this.minPolicyTerm; i <= this.maxPolicyTerm; i++) {
      this.policyTermList.push(i);
    }

    this.smartPowerInsuranceForm.controls.premiumFrequency.valueChanges.subscribe(
      (val) => {
        switch (val) {
          case "Monthly":
            this.minPremiumAmount = 2000;
            this.maxPremiumAmount = 83300;
            break;
          case "Quarterly":
            this.minPremiumAmount = 5500;
            this.maxPremiumAmount = 249900;
            break;

          case "Half-Yearly":
            this.minPremiumAmount = 9500;
            this.maxPremiumAmount = 499900;
            break;
          case "Yearly":
            this.minPremiumAmount = 15000;
            this.maxPremiumAmount = 999900;
            break;
        }
        this.smartPowerInsuranceForm.controls.premiumAmount?.setValue(
          this.minPremiumAmount,
        );
        this.smartPowerInsuranceForm.controls.premiumAmountText?.setValue(
          this.showText(this.minPremiumAmount),
        );
      },
    );
    this.smartPowerInsuranceForm.controls.fund.valueChanges.subscribe(
      (value) => {
        if (value == "Smart Fund") {
          this.smartPowerInsuranceForm.setValidators(this.valTotalAllocation);
        } else {
          this.smartPowerInsuranceForm.clearValidators();
        }
      },
    );
  }

  valAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");
    if (age < this.minAgeAllowed || age > this.maxAgeAllowed || age == null) {
      return { dobErr: true };
    } else {
      return null;
    }
  }

  valProposerAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");

    if (age < 18 || age == null) {
      return { proposerDOBErr: true };
    }
    return null;
  }

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    var frequency = control.parent?.get("premiumFrequency")?.value;

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (frequency == "Monthly" && numberValue < 2000) {
        return {
          customValid: {
            miniErr: true,
            minValue: "For Monthly mode minimum Premium Amount is Rs.2000",
          },
        };
      } else if (frequency == "Yearly" && numberValue < 15000) {
        return {
          customValid: {
            miniErr: true,
            minValue: "For Yearly mode minimum Premium Amount is Rs.15000",
          },
        };
      } else if (frequency == "Quarterly" && numberValue < 5500) {
        return {
          customValid: {
            miniErr: true,
            minValue: "For Quarterly mode minimum Premium Amount is Rs.5500",
          },
        };
      } else if (frequency == "Half-Yearly" && numberValue < 9500) {
        return {
          customValid: {
            miniErr: true,
            minValue:
              "For Half-Yearly mode minimum Premium Amount is Rs. 9,500",
          },
        };
      } else {
        if (numberValue % 100 != 0 || numberValue == 0) {
          return { multipleErr: true };
        }
      }

      return null;
    }

    return { invalidInput: true };
  }

  minmax(val: any) {
    var parts = val.toString().split(",");
    val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minPremiumAmount ||
        numberValue > this.maxPremiumAmount
      ) {
        this.smartPowerInsuranceForm.controls.premiumAmount.setValue(
          this.minPremiumAmount,
        );
        this.smartPowerInsuranceForm.controls.premiumAmountText.setValue(
          this.minPremiumAmount.toString(),
        );
        this.OnlyNumber = this.showText(this.minPremiumAmount);
        this.sum = this.minPremiumAmount;
      } else {
        this.sum = numberValue;
      }
    } else {
      this.OnlyNumber = this.showText(this.minPremiumAmount);
      this.sum = this.minPremiumAmount;
    }
    this.smartPowerInsuranceForm.controls.premiumAmount.patchValue(this.sum);
  }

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
        pureFund !=
      100
    ) {
      return { totalAllocationError: true };
    }

    return null;
  }
  validateSA() {
    let form = this.smartPowerInsuranceForm.value;
    let SA = form.premiumAmount! * parseInt(form.SAMF!);
    if (SA > this.maxSA) {
      this.displayPopUp.showPopUp(
        "Please choose the Premium or SAMF such that the SA is less than or equal to 50 lakh",
      );
      return false;
    }
    return true;
  }

  validateForm() {
    this.smartPowerInsuranceForm.controls.dob.markAsDirty();
    this.smartPowerInsuranceForm.markAllAsTouched();
    if (this.smartPowerInsuranceForm.valid && this.validateSA()) {
      this.calculatePremiumAPICall();
    }
  }
  calculatePremiumAPICall() {
    const age = moment().diff(this.smartPowerInsuranceForm.value.dob, "years");

    let xmlBodyParam = `<getPremiumSmartPowerInsurance xmlns="http://tempuri.org/">
    <isStaff>${this.smartPowerInsuranceForm.value.staffDiscount}</isStaff>
    <age>${age}</age>
    <gender>${this.smartPowerInsuranceForm.value.gender}</gender>
    <policyTerm>${this.smartPowerInsuranceForm.value.policyTerm}</policyTerm>
    <premFreqMode>${this.smartPowerInsuranceForm.value.premiumFrequency}</premFreqMode>
    <premiumAmount>${this.smartPowerInsuranceForm.value.premiumAmount}</premiumAmount>
    <SAMF>${this.smartPowerInsuranceForm.value.SAMF}</SAMF>
    <increasingCoverOption>${this.smartPowerInsuranceForm.value.increasingCoverOption}</increasingCoverOption>
    <noOfYrElapsed>5</noOfYrElapsed>
    <fundOption>${this.smartPowerInsuranceForm.value.fund}</fundOption>
    <equityFund>${this.smartPowerInsuranceForm.value.equityFund}</equityFund>
    <bondFund>${this.smartPowerInsuranceForm.value.bondFund}</bondFund>
    <top300Fund>${this.smartPowerInsuranceForm.value.top300Fund}</top300Fund>
    <equityOptimiserFund>${this.smartPowerInsuranceForm.value.equityOptimiserFund}</equityOptimiserFund>
    <growthFund>${this.smartPowerInsuranceForm.value.growthFund}</growthFund>
    <balancedFund>${this.smartPowerInsuranceForm.value.balancedFund}</balancedFund>
    <moneyMarketFund>${this.smartPowerInsuranceForm.value.moneyMarketFund}</moneyMarketFund>
    <bondOptimiserFund>${this.smartPowerInsuranceForm.value.bondOptimiserFund}</bondOptimiserFund>
    <pureFund>${this.smartPowerInsuranceForm.value.pureFund}</pureFund>
    <corpBondFund>${this.smartPowerInsuranceForm.value.corporateBondFund}</corpBondFund>
    <KFC>false</KFC>
  </getPremiumSmartPowerInsurance>`;

    var staffDiscount;
    if (this.smartPowerInsuranceForm.value.staffDiscount) {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }

    let planCode = "";

    if (
      this.smartPowerInsuranceForm.value.increasingCoverOption === "Yes" &&
      this.smartPowerInsuranceForm.value.fund === "Smart Fund"
    ) {
      planCode = "UPSPWICS";
    } else if (
      this.smartPowerInsuranceForm.value.increasingCoverOption === "Yes" &&
      this.smartPowerInsuranceForm.value.fund === "Trigger Fund"
    ) {
      planCode = "UPSPWICT";
    } else if (
      this.smartPowerInsuranceForm.value.increasingCoverOption === "No" &&
      this.smartPowerInsuranceForm.value.fund === "Smart Fund"
    ) {
      planCode = "UPSPWLCS";
    } else if (
      this.smartPowerInsuranceForm.value.increasingCoverOption === "No" &&
      this.smartPowerInsuranceForm.value.fund === "Trigger Fund"
    ) {
      planCode = "UPSPWLCT";
    }

    let formInputsByUser = {
      age: age,
      gender: this.smartPowerInsuranceForm.value.gender,
      policyTerm: this.smartPowerInsuranceForm.value.policyTerm,
      premiumFrequency: this.smartPowerInsuranceForm.value.premiumFrequency,
      premiumAmount: this.smartPowerInsuranceForm.value.premiumAmount,
      SAMF: this.smartPowerInsuranceForm.value.SAMF,
      yearElapsed: 0,
      fundType: this.smartPowerInsuranceForm.value.fund,
      increaseCoverOption:
        this.smartPowerInsuranceForm.value.increasingCoverOption,
      equityFund: this.smartPowerInsuranceForm.value.equityFund,
      equityOptimiserFund:
        this.smartPowerInsuranceForm.value.equityOptimiserFund,
      growthFund: this.smartPowerInsuranceForm.value.growthFund,
      balancedFund: this.smartPowerInsuranceForm.value.balancedFund,
      bondFund: this.smartPowerInsuranceForm.value.bondFund,
      moneyMarketFund: this.smartPowerInsuranceForm.value.moneyMarketFund,
      top300Fund: this.smartPowerInsuranceForm.value.top300Fund,
      bondOptimiserFund: this.smartPowerInsuranceForm.value.bondOptimiserFund,
      corporateBondFund: this.smartPowerInsuranceForm.value.corporateBondFund,
      pureFund: this.smartPowerInsuranceForm.value.pureFund,
      quotationNumber: "",
      staffDiscount: staffDiscount,
      PlanCode: planCode,
      PlanName: "Smart Power Insurance",
      laDOB: formatDate(
        this.smartPowerInsuranceForm.value.dob!,
        "dd/MM/yyyy",
        "en",
      ),
      premPayingTerm: "0",
      KFC: "N",
      userType: "",
    };

    // showLoader();
    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartPowerInsurance,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
