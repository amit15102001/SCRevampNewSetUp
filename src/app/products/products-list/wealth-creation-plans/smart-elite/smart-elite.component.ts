// import { Component, OnInit } from '@angular/core';
import { formatDate } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-elite",
    templateUrl: "./smart-elite.component.html",
    styleUrls: ["./smart-elite.component.css"],
    standalone: false
})
export class SmartEliteComponent implements OnInit {
  productCat: any;
  productDetails: any;
  moment = moment;
  minPremiumAmt: any = 250000;
  OnlyNumber: any = "2,50,000";
  age: any;

  minPolicyTerm = 5;
  maxPolicyTerm = 30;
  minAgeLimit = 18;
  maxAgeLimit = 60;

  minPT = 5;
  maxPT = 30;
  divPremPayingTerm = false;
  divPremFreqMode = false;
  sfinFundDetails = false;
  smartEliteYearElapsedDiv = false;

  premiumAmtLabel = "";
  samfErrId = "";
  yearElapsedErrId = "";
  fundErrId = "";
  pptErrId = "";
  policyTermErrId = "";
  policyTermList = new Array();

  premiumFrequencyList = [
    {
      title: "Single",
      showPremiumFrequencyModeList: false,
      minPremiumAmount: 250000,
    },
    {
      title: "Limited",
      showPremiumFrequencyModeList: true,
      minPremiumAmount: 250000,
    },
  ];
  planOptionList = ["GOLD", "PLATINUM"];
  premPayingTermList = [7, 10, 12];

  premFreqModeList = [
    {
      title: "Yearly",
      minPremiumAmount: 250000,
    },
    {
      title: "Half Yearly",
      minPremiumAmount: 125000,
    },
    {
      title: "Quarterly",
      minPremiumAmount: 62500,
    },
    {
      title: "Monthly",
      minPremiumAmount: 21000,
    },
  ];

  keralaResident: any = "No";
  matchingProducts = new Array();

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  public smartEliteForm = new FormGroup(
    {
      smartEliteStaffDiscount: new FormControl("false", Validators.required),
      keralaResident: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      policyTerm: new FormControl("5", Validators.required),
      premiumPaymentFrequency: new FormControl("Single", Validators.required),
      premiumPayingTerm: new FormControl(7),
      premiumFrequencyMode: new FormControl("Yearly"),
      planOption: new FormControl("Gold", Validators.required),
      smartEliteYearElapsed: new FormControl(0),
      equityFund: new FormControl(),
      balancedFund: new FormControl(),
      bondFund: new FormControl(),
      purefund: new FormControl(),
      midcapfund: new FormControl(),
      bondoptimiserfund: new FormControl(),
      moneyMarketFund: new FormControl(),
      corporateBondFund: new FormControl(),
      sfinFund: new FormControl(false),
      premiumAmountText: new FormControl(this.OnlyNumber, [
        Validators.required,
        this.mutipleof.bind(this),
      ]),
      premiumAmount: new FormControl(this.minPremiumAmt, Validators.required),
      dob: new FormControl("", [
        Validators.required,
        this.calculateAge.bind(this),
      ]),
    },
    {
      validators: [
        this.valPolicyTerm.bind(this),
        this.valMaturityAge.bind(this),
      ],
    },
  );

  constructor(
    public apiServiceService: ApiServiceService,
    private serviceListService: ServiceListService,
    private productData: ProductDataService,
    private premiumCalculatorService: PremiumCalculatorService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "53",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.initalArray();
    this.smartEliteForm.controls.premiumFrequencyMode.valueChanges.subscribe(
      (value) => {
        let selectedMode = this.premFreqModeList.find(
          (mode) => mode.title == value,
        );
        this.minPremiumAmt = selectedMode?.minPremiumAmount;
        this.smartEliteForm.controls.premiumAmount.patchValue(
          this.minPremiumAmt,
        );
      },
    );
    this.smartEliteForm.controls.premiumPaymentFrequency.valueChanges.subscribe(
      (value) => {
        let selectedMode = this.premiumFrequencyList.find(
          (mode) => mode.title == value,
        );
        this.minPremiumAmt = selectedMode?.minPremiumAmount;
        this.smartEliteForm.controls.premiumAmount.patchValue(
          this.minPremiumAmt,
        );
      },
    );
    this.smartEliteForm.controls.premiumAmount.valueChanges.subscribe(
      (value) => {},
    );
  }

  initalArray() {
    for (let i = this.minPT; i <= this.maxPT; i++) {
      this.policyTermList.push(i.toString());
    }

    this.smartEliteForm.get("sfinFund")?.valueChanges.subscribe((value) => {
      this.displaySIFNFundDetails(value);
    });

    this.smartEliteForm
      .get("premiumPaymentFrequency")
      ?.valueChanges.subscribe((value) => {
        this.freqChange(value);
      });
  }

  freqChange(value: any) {
    if (value == "Limited") {
      this.maxAgeLimit = 55;
    } else {
      this.maxAgeLimit = 60;
    }
  }

  displaySIFNFundDetails(value: any) {
    if (value == true) {
      this.sfinFundDetails = true;
    } else {
      this.sfinFundDetails = false;
    }
  }

  onPremFreqChange() {
    if (this.smartEliteForm.value.premiumPaymentFrequency === "Single") {
      this.divPremPayingTerm = false;
      this.divPremFreqMode = false;
    } else if (
      this.smartEliteForm.value.premiumPaymentFrequency === "Limited"
    ) {
      this.divPremPayingTerm = true;
      this.divPremFreqMode = true;
    }
  }

  calculateAge(group: AbstractControl) {
    const year = moment.duration(moment().diff(group.value)).years();

    if (group.value == "" || group.value == undefined) {
      return { dobErr: true };
    }

    if (year < this.minAgeLimit || year > this.maxAgeLimit) {
      return { dobErr: true };
    } else {
      return null;
    }
  }

  setPremiumAmountLable() {
    let errorFlag = "";

    if (this.smartEliteForm.value.premiumPaymentFrequency === "Single") {
      errorFlag = "Single";
      this.premiumAmtLabel = this.setPremiumAmountLableErr(
        errorFlag,
        this.premiumFrequencyList[0].minPremiumAmount,
      );
    } else if (
      this.smartEliteForm.value.premiumPaymentFrequency === "Limited"
    ) {
      if (this.smartEliteForm.value.premiumFrequencyMode === "Yearly") {
        errorFlag = "Yearly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[0].minPremiumAmount,
        );
      } else if (
        this.smartEliteForm.value.premiumFrequencyMode === "Half Yearly"
      ) {
        errorFlag = "Half Yearly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[1].minPremiumAmount,
        );
      } else if (
        this.smartEliteForm.value.premiumFrequencyMode == "Quarterly"
      ) {
        errorFlag = "Quarterly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[2].minPremiumAmount,
        );
      } else if (this.smartEliteForm.value.premiumFrequencyMode == "Monthly") {
        errorFlag = "Monthly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[3].minPremiumAmount,
        );
      }
    }
  }

  validateSAMF() {
    var maxSAMFforSingleFreq = 0,
      minSAMFforSinglefreq = 0,
      minSAMFforLPPTfreq = 0,
      maxSAMFforLPPTfreq = 0;

    let errorFlag = "";
    var samf = parseFloat(this.getSAMF());

    if (this.getSAMF() == null) {
      // getSAMF == ''
      errorFlag = "Null";
      this.samfErrId = this.getValidateSAMFErr(
        errorFlag,
        minSAMFforSinglefreq,
        maxSAMFforSingleFreq,
        minSAMFforLPPTfreq,
        maxSAMFforLPPTfreq,
      );
      return false;
    } else if (this.smartEliteForm.value.premiumPaymentFrequency == "Single") {
      minSAMFforSinglefreq = 1.25;
      maxSAMFforSingleFreq = 1.25;

      if (samf < minSAMFforSinglefreq || samf > maxSAMFforSingleFreq) {
        errorFlag = "SingleSAMF";
        this.samfErrId = this.getValidateSAMFErr(
          errorFlag,
          minSAMFforSinglefreq,
          maxSAMFforSingleFreq,
          minSAMFforLPPTfreq,
          maxSAMFforLPPTfreq,
        );
        return false;
      }
    }
    // For Regular Frequency Mode
    else {
      minSAMFforLPPTfreq = 7;
      maxSAMFforLPPTfreq = 7;

      if (samf < minSAMFforLPPTfreq || samf > maxSAMFforLPPTfreq) {
        errorFlag = "LPPTSAMF";
        this.samfErrId = this.getValidateSAMFErr(
          errorFlag,
          minSAMFforSinglefreq,
          maxSAMFforSingleFreq,
          minSAMFforLPPTfreq,
          maxSAMFforLPPTfreq,
        );

        return false;
      }
    }
    this.samfErrId = "";
    return true;
  }

  getSAMF() {
    if (this.smartEliteForm.value.premiumPaymentFrequency == "Single")
      return "1.25";
    else return "7";
  }

  validateYearsElapsedSinceInception() {
    let policyTerm = Number(this.smartEliteForm.value.policyTerm);
    if (
      this.getNoOfYearsElapsed() == 0 ||
      this.getNoOfYearsElapsed() < 5 ||
      this.getNoOfYearsElapsed() > policyTerm
    ) {
      this.yearElapsedErrId = `Enter No. of Years Elapsed Since Inception between 5 to ${policyTerm} Years`;
      return false;
    }
    this.yearElapsedErrId = "";
    return true;
  }

  getNoOfYearsElapsed() {
    if (
      isNaN(Number(this.smartEliteForm.value.smartEliteYearElapsed)) ||
      this.smartEliteForm.value.smartEliteYearElapsed == null
    ) {
      //years == '' ||
      return 0;
    }
    return this.smartEliteForm.value.smartEliteYearElapsed;
  }

  validateTotalAllocation() {
    var equityEliteIIFund,
      balancedFund,
      bondFund,
      moneyMarketFund,
      PureFund,
      MidcapFund,
      BondOptimiserFund,
      corporateBondFund;

    equityEliteIIFund = this.getEquityFund();
    balancedFund = this.getBalancedFund();
    bondFund = this.getBondFund();
    moneyMarketFund = this.getMoneyMarketFund();
    PureFund = this.getPureFund();
    MidcapFund = this.getMidcapFund();
    BondOptimiserFund = this.getBondOptimiserFund();
    corporateBondFund = this.getCorporateBondFund();

    var totalFund =
      equityEliteIIFund +
      balancedFund +
      bondFund +
      moneyMarketFund +
      PureFund +
      MidcapFund +
      +BondOptimiserFund +
      corporateBondFund;
    if (totalFund != 100) {
      this.fundErrId =
        "Total sum of % to be invested for all fund should be equal to 100%";
      return false;
    } else {
      this.fundErrId = "";
      return true;
    }
  }

  valPPT() {
    let ppt = this.smartEliteForm.value.premiumPayingTerm;
    let errorFlag = "";

    if (
      Number(this.smartEliteForm.value.premiumPayingTerm) >
      Number(this.smartEliteForm.value.policyTerm)
    ) {
      if (this.smartEliteForm.value.premiumPaymentFrequency == "Limited") {
        errorFlag = "pptErr";
        this.pptErrId = this.getValPPTErr(errorFlag, ppt);

        return false;
      } else {
        return true;
      }
    } else if (
      this.smartEliteForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartEliteForm.value.premiumPayingTerm == 7 &&
      Number(this.smartEliteForm.value.policyTerm) < 10
    ) {
      errorFlag = "pt10to30Err";
      this.pptErrId = this.getValPPTErr(errorFlag, ppt);

      return false;
    } else if (
      this.smartEliteForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartEliteForm.value.premiumPayingTerm == 10 &&
      Number(this.smartEliteForm.value.policyTerm) < 12
    ) {
      errorFlag = "pt12to30Err";
      this.pptErrId = this.getValPPTErr(errorFlag, ppt);

      return false;
    } else if (
      this.smartEliteForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartEliteForm.value.premiumPayingTerm == 12 &&
      Number(this.smartEliteForm.value.policyTerm) < 15
    ) {
      errorFlag = "pt15to30Err";
      this.pptErrId = this.getValPPTErr(errorFlag, ppt);

      return false;
    } else {
      this.pptErrId = "";
      return true;
    }
  }

  valPolicyTerm(group: AbstractControl) {
    const year = moment.duration(moment().diff(group.value.dob)).years();
    let errorFlag = "";

    if (group.value.premiumPaymentFrequency == "Single") {
      this.minPolicyTerm = 5;
    } else {
      this.minPolicyTerm = 10;
    }

    this.maxPolicyTerm = Math.min(30, 65 - year);
    if (
      Number(group.value.policyTerm) > this.maxPolicyTerm ||
      (Number(group.value.policyTerm) < 5 &&
        group.value.premiumPaymentFrequency == "Single") ||
      (Number(group.value.policyTerm) < 10 &&
        group.value.premiumPaymentFrequency == "Limited")
    ) {
      return { policyTermErr: true };
    } else if (
      Number(group.value.policyTerm) < 10 &&
      group.value.premiumPaymentFrequency == "Limited"
    ) {
      return { policyTermErr: true };
    } else {
      return null;
    }
  }

  valMaturityAge(group: AbstractControl) {
    const year = moment.duration(moment().diff(group.value.dob)).years();

    if (Number(group.value.policyTerm) + year > 65) {
      return { premiumPayingTermErr: true };
    }
    return null;
  }

  setYearElapsedLable() {
    this.yearElapsedErrId =
      "No. of Years Elapsed Since Inception: (5 to " +
      this.smartEliteForm.value.policyTerm +
      " years)";
  }

  getEquityFund() {
    if (
      isNaN(this.smartEliteForm.value.equityFund) ||
      this.smartEliteForm.value.equityFund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.equityFund;
  }

  getBalancedFund() {
    if (
      isNaN(this.smartEliteForm.value.balancedFund) ||
      this.smartEliteForm.value.balancedFund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.balancedFund;
  }

  getBondFund() {
    if (
      isNaN(this.smartEliteForm.value.bondFund) ||
      this.smartEliteForm.value.bondFund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.bondFund;
  }

  getPureFund() {
    if (
      isNaN(this.smartEliteForm.value.purefund) ||
      this.smartEliteForm.value.purefund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.purefund;
  }

  getMidcapFund() {
    if (
      isNaN(this.smartEliteForm.value.midcapfund) ||
      this.smartEliteForm.value.midcapfund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.midcapfund;
  }

  getBondOptimiserFund() {
    if (
      isNaN(this.smartEliteForm.value.bondoptimiserfund) ||
      this.smartEliteForm.value.bondoptimiserfund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.bondoptimiserfund;
  }

  getMoneyMarketFund() {
    if (
      isNaN(this.smartEliteForm.value.moneyMarketFund) ||
      this.smartEliteForm.value.moneyMarketFund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.moneyMarketFund;
  }

  getCorporateBondFund() {
    if (
      isNaN(this.smartEliteForm.value.corporateBondFund) ||
      this.smartEliteForm.value.corporateBondFund == null
    ) {
      return 0.0;
    }
    return this.smartEliteForm.value.corporateBondFund;
  }

  getEffectivePremium() {
    var mode = this.smartEliteForm.value.premiumFrequencyMode;
    var PF = 0;
    if (this.smartEliteForm.value.premiumPaymentFrequency == "Single") {
      PF = 1;
    } else {
      if (mode == "Yearly") {
        PF = 1;
      } else if (mode == "Half Yearly") {
        PF = 2;
      } else if (mode == "Quarterly") {
        PF = 4;
      } else if (mode == "Monthly") {
        PF = 12;
      }
    }

    if (
      this.smartEliteForm.value.premiumPaymentFrequency == "Single" &&
      Number(this.smartEliteForm.value.premiumAmount) != 0
    ) {
      return Number(this.smartEliteForm.value.premiumAmount);
    }
    //For Mode=LPPT
    else {
      if (Number(this.smartEliteForm.value.premiumAmount) != 0) {
        if ((Number(this.smartEliteForm.value.premiumAmount) * PF) % 100 == 0) {
          return Number(this.smartEliteForm.value.premiumAmount) * PF;
        } else {
          return (
            Number(this.smartEliteForm.value.premiumAmount) * PF -
            ((Number(this.smartEliteForm.value.premiumAmount) * PF) % 100)
          );
        }
      } else {
        return 0;
      }
    }
  }

  minmax(val: any, max: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    var sum;
    // Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < this.minPremiumAmt || numberValue > max) {
        this.OnlyNumber = this.ShowText(this.minPremiumAmt);
        sum = this.minPremiumAmt;
      } else {
        sum = numberValue;
      }
    } else {
      this.OnlyNumber = this.ShowText(this.minPremiumAmt);
      sum = this.minPremiumAmt;
    }
    this.smartEliteForm.controls.premiumAmount.patchValue(sum);
  }

  ShowText(val: any) {
    // this.f.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    this.f.premiumAmountText.setValue(val == 0 ? 0 : this.OnlyNumber);
    return this.OnlyNumber;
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
  get f() {
    return this.smartEliteForm.controls;
  }

  onSubmitForm() {
    this.smartEliteForm.get("dob")!.markAsDirty();
    this.smartEliteForm.get("premiumAmount")!.markAsDirty();
    this.smartEliteForm.get("equityFund")!.markAsDirty();

    if (this.valPPT() && this.validateTotalAllocation()) {
      this.smartEliteForm.markAllAsTouched();
      if (this.smartEliteForm.status == "VALID") {
        this.calculatePremiumAPICall();
      }
    }
  }

  calculatePremiumAPICall() {
    var DOB = this.smartEliteForm.value.dob;
    var formattedDOB = formatDate(DOB!, "dd-MMM-yyyy", "en-US");
    this.age = moment().diff(DOB, "years");

    if (this.smartEliteForm.value.premiumPaymentFrequency == "Single") {
      this.smartEliteForm.controls.premiumPayingTerm.setValue(1);
    }

    let serviceName = this.serviceListService.apiNameList.smartElite;

    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.smartEliteForm.value.smartEliteStaffDiscount}</isStaff>
    <isBancAssuranceDisc>false</isBancAssuranceDisc>
    <age>${this.age}</age>
    <gender>${this.smartEliteForm.value.gender}</gender>
    <policyTerm>${this.smartEliteForm.value.policyTerm}</policyTerm>
    <planType>${this.smartEliteForm.value.premiumPaymentFrequency}</planType>
    <planOption>${this.smartEliteForm.value.planOption}</planOption>
    <premFreqMode>${
      this.smartEliteForm.value.premiumPaymentFrequency == "Single"
        ? "Yearly"
        : this.smartEliteForm.value.premiumFrequencyMode
    }</premFreqMode>
    <premPayingTerm>${
      this.smartEliteForm.value.premiumPayingTerm
    }</premPayingTerm>
    <effectivePremium>${
      this.getEffectivePremium() == 0 ? "" : this.getEffectivePremium()
    }</effectivePremium>
    <premiumAmount>${this.smartEliteForm.value.premiumAmount}</premiumAmount>
    <SAMF>${this.getSAMF()}</SAMF>
    <noOfYrElapsed>${this.getNoOfYearsElapsed()}</noOfYrElapsed>
    <perInvEquityEliteIIFund>${this.getEquityFund()}</perInvEquityEliteIIFund>
    <perInvBondFund>${this.getBondFund()}</perInvBondFund>
    <perInvBalancedFund>${this.getBalancedFund()}</perInvBalancedFund>
    <perInvMoneyMarketFund>${this.getMoneyMarketFund()}</perInvMoneyMarketFund>
    <perInvBondOptimiserFund>${this.getBondOptimiserFund()}</perInvBondOptimiserFund>
    <perInvMidcapFund>${this.getMidcapFund()}</perInvMidcapFund>
    <perInvPureFund>${this.getPureFund()}</perInvPureFund>
    <perInvCorpBondFund>${this.getCorporateBondFund()}</perInvCorpBondFund>
    <KFC>false</KFC>
  </${serviceName}>`;

    const basicSA =
      parseInt(String(this.smartEliteForm.value.premiumAmount)) *
      parseInt(this.getSAMF());

    let planCode = "";
    if (this.smartEliteForm.value.planOption === "Gold") {
      planCode = "UPE3PGC0";
    } else {
      planCode = "UPE3PPC0";
    }

    let formInputsByUser = {
      age: this.age,
      gender: this.smartEliteForm.value.gender,
      premiumFrequency: this.smartEliteForm.value.premiumPaymentFrequency,
      premiumPayingTerm: this.smartEliteForm.value.premiumPayingTerm,
      premiumfrequencymode: this.smartEliteForm.value.premiumFrequencyMode,
      planOption: this.smartEliteForm.value.planOption,
      percentBalancedFund: this.getBalancedFund(),
      percentBondFund: this.getBondFund(),
      percentMoneyMarketFund: this.getMoneyMarketFund(),
      percentEquityEliteiiFund: this.getEquityFund(),
      perInvPureFund: this.getPureFund(),
      perInvMidcapFund: this.getMidcapFund(),
      perInvBondOptimiserFund: this.getBondOptimiserFund(),
      perInvCorporateBondFund: this.getCorporateBondFund(),
      premiumAmount: this.smartEliteForm.value.premiumAmount,
      policyTerm: this.smartEliteForm.value.policyTerm,
      numberOfElapsed: this.getNoOfYearsElapsed(),
      quotationNumber: "",
      staffDiscount: this.smartEliteForm.value.smartEliteStaffDiscount,
      // PlanName: this.productDetails.productName,
      // LaDOB: this.smartEliteForm.value.dob,
      // ProposerDOB: "",
      // BasicSA: basicSA,
      // TotalPremAmt: this.smartEliteForm.value.sumAssured,
      // Frequency: this.smartEliteForm.value.premiumPaymentFrequency,
      // PolicyTerm: this.smartEliteForm.value.policyTerm,
      // PremPayingTerm: this.smartEliteForm.value.premiumPayingTerm,
      PlanCode: planCode,
      userType: "",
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

  getvalidatePremiumAmt(
    errorFlag: any,
    minPremAmtSingle: any,
    minPremAmtRegular: any,
  ) {
    switch (errorFlag) {
      case "null":
        return "Please enter Premium Amount in Rs. ";

      case "multipleSA":
        return "Premium Amount should be multiple of 100";

      case "singleFreq":
        return `Premium Amount should not be less than Rs. ${new Intl.NumberFormat(
          "en-IN",
        ).format(minPremAmtSingle)}`;

      case "regularFreq":
        return (
          "Premium Amount should not be less than Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmtRegular)
        );
    }
    return "OutOfSwitch";
  }

  setPremiumAmountLableErr(errorFlag: any, minPremAmount: any) {
    switch (errorFlag) {
      case "Single":
        // return "Premium Amount (Min. Rs. " + new Intl.NumberFormat('en-IN').format(minPremAmount) + ")"
        return (
          " (Min. Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmount) +
          ")"
        );
      case "Yearly":
        return (
          " (Min. Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmount) +
          ")"
        );
      case "Half Yearly":
        return (
          " (Min. Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmount) +
          ")"
        );
      case "Quarterly":
        return (
          " (Min. Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmount) +
          ")"
        );
      case "Monthly":
        return (
          " (Min. Rs. " +
          new Intl.NumberFormat("en-IN").format(minPremAmount) +
          ")"
        );
    }
    return "";
  }
  getValidateSAMFErr(
    errorFlag: any,
    minSAMFforSinglefreq: any,
    maxSAMFforSingleFreq: any,
    minSAMFforLPPTfreq: any,
    maxSAMFforLPPTfreq: any,
  ) {
    switch (errorFlag) {
      case "Null":
        return "Please enter Sum Assured Multiple Factor (SAMF)";

      case "SingleSAMF":
        return (
          "Sum Assured Multiple Factor (SAMF) should be in the range of " +
          minSAMFforSinglefreq +
          " to " +
          maxSAMFforSingleFreq +
          " for Single Frequency Mode"
        );

      case "LPPTSAMF":
        return (
          "Sum Assured Multiple Factor (SAMF) should be in the range of " +
          minSAMFforLPPTfreq +
          " to " +
          maxSAMFforLPPTfreq +
          " for LPPT Frequency Mode"
        );
    }
    return "";
  }

  getValPPTErr(errorFlag: any, ppt: any) {
    switch (errorFlag) {
      case "pptErr":
        return "Premium Paying Term should be less than or equal to Policy Term";
        break;
      case "pt10to30Err":
        return `For PPT ${ppt}  Applicable Policy Term is from 10 to 30`;
        break;

      case "pt12to30Err":
        return `For PPT ${ppt}  Applicable Policy Term is from 12 to 30`;
        break;

      case "pt15to30Err":
        return `For PPT ${ppt}  Applicable Policy Term is from 15 to 30`;
        break;
    }
    return "";
  }
}
