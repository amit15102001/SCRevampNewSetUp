import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { formatDate } from "@angular/common";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-saral-insure-wealth-plus",
    templateUrl: "./saral-insure-wealth-plus.component.html",
    styleUrls: ["./saral-insure-wealth-plus.component.css"],
    standalone: false
})
export class SaralInsureWealthPlusComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails: any;

  moment = moment;
  minPremAmt = 8000;
  maxPremAmt = 10000000;
  minAgeAllowed = 30;
  maxAgeAllowed = 55;
  proposerAgeMax = 100;
  OnlyNumber: any = "4,000";
  sum: any = 8000;
  showProposer = false;
  showFunds = true;

  planTypeList = ["Regular"];
  policyTermList = ["10", "15", "20", "25"];
  premFreqList = ["Monthly"];

  public saralInsureWealthPlusForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      proposerDOB: new FormControl(""),
      proposerGender: new FormControl("Male"),
      plan: new FormControl({ value: "Regular", disabled: true }, [
        Validators.required,
      ]),
      premiumPaymentMode: new FormControl(
        { value: "Monthly", disabled: true },
        [Validators.required],
      ),
      policyTerm: new FormControl(this.policyTermList[0], [
        Validators.required,
      ]),
      premiumAmount: new FormControl(this.minPremAmt, [Validators.required]),
      premiumAmountText: new FormControl(this.showText(this.minPremAmt), [
        Validators.required,
        this.mutipleof,
      ]),

      equityFund: new FormControl(0),
      equityOptimiserFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      corporateBondFund: new FormControl(0),
      midcapFund: new FormControl(0),
      bondOptimiserFund: new FormControl(0),
      pureFund: new FormControl(0),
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
      (product: any) => product.productCode == "2H",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.saralInsureWealthPlusForm.controls.dob.valueChanges.subscribe(
      (val) => {
        this.saralInsureWealthPlusForm.get("proposerDOB")?.clearValidators();
        var age = moment().diff(val, "years");
        if (age < 18) {
          this.showProposer = true;
          this.saralInsureWealthPlusForm
            .get("proposerDOB")
            ?.setValidators([
              Validators.required,
              this.valProposerAge.bind(this),
            ]);
        } else {
          this.showProposer = false;
        }
        this.saralInsureWealthPlusForm
          .get("proposerDOB")
          ?.updateValueAndValidity();
      },
    );
  }

  valAge(control: AbstractControl) {
    const age = moment().diff(control.value, "years");
    const days = moment().diff(control.value, "days");

    if ((days < 30 && age < 1) || age > this.maxAgeAllowed || age == null) {
      return { dobErr: true };
    }
    return null;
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
      }
    } else {
      this.OnlyNumber = this.showText(this.minPremAmt);
      this.sum = this.minPremAmt;
    }
    this.saralInsureWealthPlusForm.controls.premiumAmount.patchValue(this.sum);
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
    let bondOptiFund = group.value.bondOptimiserFund;
    let corpFund = group.value.corporateBondFund;
    let midcapFund = group.value.midcapFund;
    let pureFund = group.value.pureFund;

    if (
      equityFund +
        equityOptimiserFund +
        growthFund +
        balancedFund +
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
    this.saralInsureWealthPlusForm.controls.dob.markAsDirty();
    this.saralInsureWealthPlusForm.controls.equityFund.markAsDirty();
    this.saralInsureWealthPlusForm.markAllAsTouched();

    if (this.saralInsureWealthPlusForm.valid) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var form = this.saralInsureWealthPlusForm.value;
    let LADOB = formatDate(form.dob!, "dd/MM/yyyy", "en");
    var age = moment().diff(form.dob, "years");
    let proposerDOB =
      age < 18 ? formatDate(form.proposerDOB!, "dd/MM/yyyy", "en") : LADOB;
    var proposerAge = age < 18 ? moment().diff(form.proposerDOB, "years") : age;
    var serviceName = this.servList.apiNameList.saralInsureWealthPlus;

    let xmlBodyParam = `<${serviceName} xmlns="http://tempuri.org/">
      <isStaff>${form.staffDiscount == "true" ? "Staff" : "Non-Staff"}</isStaff>
      <KFC>false</KFC>
      <isJKResident>false</isJKResident>
      <age>${age}</age>
      <gender>${form.gender}</gender>
      <plan>Regular</plan>
      <premFreqMode>Monthly</premFreqMode>
      <proposerAge>${proposerAge}</proposerAge>
      <policyTerm>${form.policyTerm}</policyTerm>
      <premiumAmount>${form.premiumAmount}</premiumAmount>

      <perInvEquityFund>${form.equityFund}</perInvEquityFund>
      <perInvEquityOptimiserFund>${
        form.equityOptimiserFund
      }</perInvEquityOptimiserFund>
      <perInvgrowthFund>${form.growthFund}</perInvgrowthFund>
      <perInvBalancedFund>${form.balancedFund}</perInvBalancedFund>
      <PureFund>${form.pureFund}</PureFund>
      <MidCapFund>${form.midcapFund}</MidCapFund>
      <BondOptimiser>${form.bondOptimiserFund}</BondOptimiser>
      <CorpBond>${form.corporateBondFund}</CorpBond>
    </${serviceName}>`;

    let formInputsByUser = {
      LaDOB: LADOB,
      ProposerDOB: proposerDOB,
      age: age,
      proposerAge: proposerAge,
      gender: form.gender,
      proposerGender: age < 18 ? form.proposerGender : form.gender,
      premiumAmount: form.premiumAmount,
      planOption: "Regular",
      policyTerm: form.policyTerm,
      PlanName: this.productDetails.productName,
      premiumPaymentMode: "Monthly",
      totalPremAmt: form.premiumAmount,

      equityFund: form.equityFund,
      equityOptFund: form.equityOptimiserFund,
      growthFund: form.growthFund,
      balancedFund: form.balancedFund,
      pureFund: form.pureFund,
      midcapFund: form.midcapFund,
      bondOptimiser: form.bondOptimiserFund,
      corpBond: form.corporateBondFund,
      PlanCode: this.productDetails.productCode,
      quotationNumber: "",
      staffDiscount: form.staffDiscount == "true" ? "Yes" : "No",
      isSameAsProposer: age < 18 ? false : true,
      KFC: false,
      userType: "",
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.saralInsureWealthPlus,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
