import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { formatDate } from "@angular/common";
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
  selector: "app-smart-elite-plus",
  templateUrl: "./smart-elite-plus.component.html",
  styleUrls: ["./smart-elite-plus.component.css"],
  standalone: false,
})
export class SmartElitePlusComponent implements OnInit {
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

  divPremPayingTerm = false;
  divPremFreqMode = false;
  sfinFundDetails = false;
  smartEliteYearElapsedDiv = false;
  WaiverRiderTermList = [5];
  WaiverSumAssuredErrorId: any
  wopRiderTermId:any;
  policyTermList = new Array();
  isMobile: any;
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
  fundErrId: any;
  yearElapsedErrId: any;
  samfErrId: any;
  premiumAmtLabel = "";
  pptErrId: any;
  minPT = 5;
  maxPT = 30;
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

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  constructor(
    public apiServiceService: ApiServiceService,
    private serviceListService: ServiceListService,
    private productData: ProductDataService,
    private premiumCalculatorService: PremiumCalculatorService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3S",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.initalArray(this.minPT, this.maxPT);

    this.smartElitePlusForm.controls.premiumPaymentFrequency.valueChanges.subscribe(
      (value) => {
        if (value == "Limited") {
          this.maxAgeLimit = 55;
          this.minPT = 15;
          this.maxPT = 30;
          this.smartElitePlusForm.controls.policyTerm.patchValue("15");
          this.smartElitePlusForm.controls.premiumPayingTerm.patchValue(7);
          this.setWaiverRiderTerm(this.smartElitePlusForm.value.premiumPayingTerm,this.smartElitePlusForm.value.policyTerm)
        } else if ((value = "Single")) {
          this.maxAgeLimit = 60;
          this.minPT = 5;
          this.maxPT = 30;
          this.setWaiverRiderTerm(this.minPT,this.maxPT)
        }
        // this.planOptionList=[]
        this.initalArray(this.minPT, this.maxPT);

        this.smartElitePlusForm.controls.policyTerm.updateValueAndValidity();
        this.smartElitePlusForm.controls.premiumPayingTerm.updateValueAndValidity();
        this.smartElitePlusForm.controls.dob.updateValueAndValidity();
      },
    );
   this.smartElitePlusForm.controls.proposerDOB.valueChanges.subscribe(
      (val) => {
        var age = moment().diff(val, "years");
        this.smartElitePlusForm.controls.proposerAge.setValue(
          Number(Number.isNaN(age) ? 0 : age),
        );
      },
    );
    this.smartElitePlusForm.controls.premiumFrequencyMode.valueChanges.subscribe(
      (value) => {
        let selectedMode = this.premFreqModeList.find(
          (mode) => mode.title == value,
        );
        this.minPremiumAmt = selectedMode?.minPremiumAmount;
        this.smartElitePlusForm.controls.premiumAmount.patchValue(
          this.minPremiumAmt,
        );
        this.smartElitePlusForm.controls.premiumAmountText.patchValue(
          this.minPremiumAmt,
        );
      },
    );
    this.smartElitePlusForm.controls.premiumPaymentFrequency.valueChanges.subscribe(
      (value) => {
        let selectedMode = this.premiumFrequencyList.find(
          (mode) => mode.title == value,
        );
        this.minPremiumAmt = selectedMode?.minPremiumAmount;
        this.smartElitePlusForm.controls.premiumAmount.patchValue(
          this.minPremiumAmt,
        );
        this.smartElitePlusForm.controls.premiumAmountText.patchValue(
          this.minPremiumAmt,
        );
      },
    );

    // this.smartElitePlusForm.controls.dob.valueChanges.subscribe((value) => {
    //   this.age = moment().diff(value, "years");
    //   this.smartElitePlusForm.controls.age.setValue(
    //     Number(Number.isNaN(this.age) ? 0 : this.age),
    //   );
    // });
    this.smartElitePlusForm.controls.dob.valueChanges.subscribe((val) => {
      var years = moment
        .duration(moment().diff(moment(val, "DD/MM/YYYY")))
        .years();
      this.smartElitePlusForm.controls.age.setValue(
        Number(Number.isNaN(years) ? 0 : years),
      );
    });

    this.smartElitePlusForm.get("dob")?.valueChanges.subscribe((dob) => {
      this.age = moment().diff(moment(dob, "DD/MM/YYYY"), "years");
      this.smartElitePlusForm.controls.age.setValue(
        Number(Number.isNaN(this.age) ? 0 : this.age),
      );
    });
this.smartElitePlusForm
      .get("policyTerm")
      ?.valueChanges.subscribe((values) => {
         if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single")
          this.setWaiverRiderTerm(this.minPT, Number(values));
        else
          this.setWaiverRiderTerm(
            Number(this.smartElitePlusForm.value.premiumPayingTerm),
            Number(values),
          );
      });
    this.smartElitePlusForm.get("showWaiver")?.valueChanges.subscribe((values) => {
      if (values) {
        if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single")
          this.setWaiverRiderTerm(this.minPT, Number(this.smartElitePlusForm.value.policyTerm));
        else
          this.setWaiverRiderTerm(
            Number(this.smartElitePlusForm.value.premiumPayingTerm),
            Number(this.smartElitePlusForm.value.policyTerm),
          );
      }
    });

    this.smartElitePlusForm
      .get("premiumPayingTerm")
      ?.valueChanges.subscribe((values) => {
         this.setWaiverRiderTerm(Number(values),this.smartElitePlusForm.value.policyTerm)
      });

  }
  

  public smartElitePlusForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [
        Validators.required,
        this.calculateAge.bind(this),
      ]),
      age: new FormControl({ value: 0, disabled: true }),
        proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl(""),
       proposerAge: new FormControl({ value: 0, disabled: true }),
// SAMF: new FormControl(1.25),
      planOption: new FormControl("Gold", Validators.required),
      premiumPaymentFrequency: new FormControl("Single", Validators.required),
      premiumPayingTerm: new FormControl(1),
      policyTerm: new FormControl("5", Validators.required),
      premiumFrequencyMode: new FormControl("Yearly"),
      equityFund: new FormControl(),
      balancedFund: new FormControl(),
      bondFund: new FormControl(),
      purefund: new FormControl(),
      midcapfund: new FormControl(),
      bondoptimiserfund: new FormControl(),
      moneyMarketFund: new FormControl(),
      corporateBondFund: new FormControl(),
      blueChipFund: new FormControl(),
      sfinFund: new FormControl(false),
      smartEliteYearElapsed: new FormControl(0),
      showWaiver: new FormControl(false),
      WaiverTerm: new FormControl(0),
      WaiverSA: new FormControl(0),
      premiumAmountText: new FormControl(this.OnlyNumber, [
        Validators.required,
      ]),
      premiumAmount: new FormControl(this.minPremiumAmt, Validators.required),
     showAPPDWaiver: new FormControl(false),
      // APPDPPTermWavier: new FormControl(this.ADBPPTListWavier[0]),
      APPDTermWavier: new FormControl(),
      APPDSAWavier: new FormControl(),
      // 
      SAMF: new FormControl(0),

    },
    {
      validators: [
        this.valPolicyTerm.bind(this),
        this.valMaturityAge.bind(this),
        this.validateTotalAllocation,
        this.validateWaiverRiderSumAssured.bind(this)
      ],
    },
  );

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

  initalArray(min: any, max: any) {
    this.policyTermList = [];
    for (let i = min; i <= max; i++) {
      this.policyTermList.push(i.toString());
    }

    this.smartElitePlusForm.get("sfinFund")?.valueChanges.subscribe((value) => {
      this.displaySIFNFundDetails(value);
    });

    this.smartElitePlusForm
      .get("premiumPaymentFrequency")
      ?.valueChanges.subscribe((value) => {
        this.freqChange(value);
      });
  }
  setWaiverRiderTerm(min: any, max: any) {
    // this.adbRiderTermList = [];
    this.WaiverRiderTermList = [];

    for (let index = min; index <= max; index++) {
      // this.adbRiderTermList.push(index);
      this.WaiverRiderTermList.push(index);
    }

    this.smartElitePlusForm.controls.WaiverTerm.setValue(
      this.WaiverRiderTermList[0],
    );
  }
validateWaiverRiderSumAssured(group: AbstractControl) {
    let minRiderSA=10000
    if (group.value.showWaiver) {
      let WaiverSumAssured = group.get("WaiverSA")?.value;
      let premAmount = parseInt(group.get("premiumAmount")?.value);
      let maxSumassured = Math.min(premAmount, 10000000);
      if (
        WaiverSumAssured === undefined ||
        WaiverSumAssured === null ||
        WaiverSumAssured === ""
      ) {
        this.WaiverSumAssuredErrorId = `Please enter WOP Rider Sum Assured.`;
        return { WaiverSumAssuredErrorId: true };
      } else if (
        WaiverSumAssured < minRiderSA ||
        WaiverSumAssured > maxSumassured
      ) {
        this.WaiverSumAssuredErrorId = `Enter Sum assured for WOP Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxSumassured,
        )}.`;
        return { WaiverSumAssuredErrorId: true };
      }
    }
    return null;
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
    if (this.smartElitePlusForm.value.premiumPaymentFrequency === "Single") {
      this.divPremPayingTerm = false;
      this.divPremFreqMode = false;
      this.setWaiverRiderTerm(this.minPT,this.maxPT)
    } else if (
      this.smartElitePlusForm.value.premiumPaymentFrequency === "Limited"
      
    ) {
      this.divPremPayingTerm = true;
      this.divPremFreqMode = true;
      this.setWaiverRiderTerm(this.smartElitePlusForm.value.premiumPayingTerm,this.smartElitePlusForm.value.policyTerm)
    }
  }

  calculateAge(group: AbstractControl) {
    const year = moment
      .duration(moment().diff(moment(group.value, "DD/MM/YYYY")))
      .years();

    if (group.value == "" || group.value == undefined) {
      return { dobErr: true };
    }

    if (year < this.minAgeLimit || year > this.maxAgeLimit) {
      return { dobErr: true };
    } else {
      return null;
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
    } else if (
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Single"
    ) {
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

  validateYearsElapsedSinceInception() {
    let policyTerm = Number(this.smartElitePlusForm.value.policyTerm);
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

  validateTotalAllocation(group: AbstractControl) {
    let equityEliteIIFund = group.value.equityFund;
    let balancedFund = group.value.balancedFund;
    let bondFund = group.value.bondFund;
    let moneyMarketFund = group.value.moneyMarketFund;
    let PureFund = group.value.purefund;
    let MidcapFund = group.value.midcapfund;
    let BondOptimiserFund = group.value.bondoptimiserfund;
    let corporateBondFund = group.value.corporateBondFund;
    let blueChipFund = group.value.blueChipFund;

    // equityEliteIIFund = this.getEquityFund();
    // balancedFund = this.getBalancedFund();
    // bondFund = this.getBondFund();
    // moneyMarketFund = this.getMoneyMarketFund();
    // PureFund = this.getPureFund();
    // MidcapFund = this.getMidcapFund();
    // BondOptimiserFund = this.getBondOptimiserFund();
    // corporateBondFund = this.getCorporateBondFund();
    // blueChipFund = this.getBluechipFund()

    var totalFund =
      equityEliteIIFund +
      balancedFund +
      bondFund +
      moneyMarketFund +
      PureFund +
      MidcapFund +
      +BondOptimiserFund +
      corporateBondFund +
      blueChipFund;
    if (totalFund != 100) {
      return { totalAllocationError: true };
    }
    return null;
  }

  valPPT() {
    let ppt = this.smartElitePlusForm.value.premiumPayingTerm;
    let errorFlag = "";

    // if (
    //   Number(this.smartElitePlusForm.value.premiumPayingTerm) >
    //   Number(this.smartElitePlusForm.value.policyTerm)
    // ) {
    //   if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Limited") {
    //     errorFlag = "pptErr";
    //     this.pptErrId = this.getValPPTErr(errorFlag, ppt);

    //     return false;
    //   } else {
    //     return true;
    //   }
    // } else
    if (
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartElitePlusForm.value.premiumPayingTerm == 7 &&
      Number(this.smartElitePlusForm.value.policyTerm) < 15
    ) {
      errorFlag = "pt10to30Err";
      this.pptErrId = this.getValPPTErr(errorFlag, ppt);

      return false;
    } else if (
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartElitePlusForm.value.premiumPayingTerm == 10 &&
      Number(this.smartElitePlusForm.value.policyTerm) < 15
    ) {
      errorFlag = "pt12to30Err";
      this.pptErrId = this.getValPPTErr(errorFlag, ppt);

      return false;
    } else if (
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Limited" &&
      this.smartElitePlusForm.value.premiumPayingTerm == 12 &&
      Number(this.smartElitePlusForm.value.policyTerm) < 15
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
    const year = moment
      .duration(moment().diff(moment(group.value.dob, "DD/MM/YYYY")))
      .years();
    let errorFlag = "";

    if (group.value.premiumPaymentFrequency == "Single") {
      this.minPolicyTerm = 5;
    } else {
      this.minPolicyTerm = 15;
    }

    this.maxPolicyTerm = Math.min(30, 65 - year);
    if (
      Number(group.value.policyTerm) < 5 &&
      group.value.premiumPaymentFrequency == "Single"
    ) {
      return { policyTermErr: true };
    } else if (
      Number(group.value.policyTerm) < 15 &&
      group.value.premiumPaymentFrequency == "Limited"
    ) {
      return { policyTermErr: true };
    } else {
      return null;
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
    this.smartElitePlusForm.controls.premiumAmount.patchValue(sum);
  }

  ShowText(val: any) {
    // this.f.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    this.smartElitePlusForm.controls.premiumAmountText.setValue(
      val == 0 ? 0 : this.OnlyNumber,
    );
    return this.OnlyNumber;
  }

  valMaturityAge(group: AbstractControl) {
    const year = moment
      .duration(moment().diff(moment(group.value.dob, "DD/MM/YYYY")))
      .years();

    if (Number(group.value.policyTerm) + year > 70) {
      return { maturityErr: true };
    }
    return null;
  }

  setYearElapsedLable() {
    this.yearElapsedErrId =
      "No. of Years Elapsed Since Inception: (5 to " +
      this.smartElitePlusForm.value.policyTerm +
      " years)";
  }

  getEquityFund() {
    if (
      isNaN(this.smartElitePlusForm.value.equityFund) ||
      this.smartElitePlusForm.value.equityFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.equityFund;
  }

  getBalancedFund() {
    if (
      isNaN(this.smartElitePlusForm.value.balancedFund) ||
      this.smartElitePlusForm.value.balancedFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.balancedFund;
  }

  getBondFund() {
    if (
      isNaN(this.smartElitePlusForm.value.bondFund) ||
      this.smartElitePlusForm.value.bondFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.bondFund;
  }

  getPureFund() {
    if (
      isNaN(this.smartElitePlusForm.value.purefund) ||
      this.smartElitePlusForm.value.purefund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.purefund;
  }

  getMidcapFund() {
    if (
      isNaN(this.smartElitePlusForm.value.midcapfund) ||
      this.smartElitePlusForm.value.midcapfund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.midcapfund;
  }

  getBondOptimiserFund() {
    if (
      isNaN(this.smartElitePlusForm.value.bondoptimiserfund) ||
      this.smartElitePlusForm.value.bondoptimiserfund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.bondoptimiserfund;
  }

  getMoneyMarketFund() {
    if (
      isNaN(this.smartElitePlusForm.value.moneyMarketFund) ||
      this.smartElitePlusForm.value.moneyMarketFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.moneyMarketFund;
  }

  getCorporateBondFund() {
    if (
      isNaN(this.smartElitePlusForm.value.corporateBondFund) ||
      this.smartElitePlusForm.value.corporateBondFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.corporateBondFund;
  }

  getBluechipFund() {
    if (
      isNaN(this.smartElitePlusForm.value.blueChipFund) ||
      this.smartElitePlusForm.value.blueChipFund == null
    ) {
      return 0.0;
    }
    return this.smartElitePlusForm.value.blueChipFund;
  }

  get f() {
    return this.smartElitePlusForm.controls;
  }

  getEffectivePremium() {
    var mode = this.smartElitePlusForm.value.premiumFrequencyMode;
    var PF = 0;
    if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single") {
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
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Single" &&
      Number(this.smartElitePlusForm.value.premiumAmount) != 0
    ) {
      return Number(this.smartElitePlusForm.value.premiumAmount);
    }
    //For Mode=LPPT
    else {
      if (Number(this.smartElitePlusForm.value.premiumAmount) != 0) {
        if (
          (Number(this.smartElitePlusForm.value.premiumAmount) * PF) % 100 ==
          0
        ) {
          return Number(this.smartElitePlusForm.value.premiumAmount) * PF;
        } else {
          return (
            Number(this.smartElitePlusForm.value.premiumAmount) * PF -
            ((Number(this.smartElitePlusForm.value.premiumAmount) * PF) % 100)
          );
        }
      } else {
        return 0;
      }
    }
  }

  getNoOfYearsElapsed() {
    if (
      isNaN(Number(this.smartElitePlusForm.value.smartEliteYearElapsed)) ||
      this.smartElitePlusForm.value.smartEliteYearElapsed == null
    ) {
      //years == '' ||
      return 0;
    }
    return this.smartElitePlusForm.value.smartEliteYearElapsed;
  }

  setPremiumAmountLable() {
    let errorFlag = "";

    if (this.smartElitePlusForm.value.premiumPaymentFrequency === "Single") {
      errorFlag = "Single";
      this.premiumAmtLabel = this.setPremiumAmountLableErr(
        errorFlag,
        this.premiumFrequencyList[0].minPremiumAmount,
      );
    } else if (
      this.smartElitePlusForm.value.premiumPaymentFrequency === "Limited"
    ) {
      if (this.smartElitePlusForm.value.premiumFrequencyMode === "Yearly") {
        errorFlag = "Yearly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[0].minPremiumAmount,
        );
      } else if (
        this.smartElitePlusForm.value.premiumFrequencyMode === "Half Yearly"
      ) {
        errorFlag = "Half Yearly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[1].minPremiumAmount,
        );
      } else if (
        this.smartElitePlusForm.value.premiumFrequencyMode == "Quarterly"
      ) {
        errorFlag = "Quarterly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[2].minPremiumAmount,
        );
      } else if (
        this.smartElitePlusForm.value.premiumFrequencyMode == "Monthly"
      ) {
        errorFlag = "Monthly";
        this.premiumAmtLabel = this.setPremiumAmountLableErr(
          errorFlag,
          this.premFreqModeList[3].minPremiumAmount,
        );
      }
    }
  }

  getSAMF() {
    if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single")
      return "1.25";
    else return "7";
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
        return `For PPT ${ppt}  Applicable Policy Term is from 15 to 30`;
        break;

      case "pt12to30Err":
        return `For PPT ${ppt}  Applicable Policy Term is from 15 to 30`;
        break;

      case "pt15to30Err":
        return `For PPT ${ppt}  Applicable Policy Term is from 15 to 30`;
        break;
    }
    return "";
  }

  onSubmitForm() {
    this.smartElitePlusForm.get("dob")!.markAsDirty();
    this.smartElitePlusForm.get("premiumAmount")!.markAsDirty();
    this.smartElitePlusForm.get("equityFund")!.markAsDirty();

    if (this.valPPT()) {
      this.smartElitePlusForm.markAllAsTouched();
      if (this.smartElitePlusForm.status == "VALID") {
        this.calculatePremiumAPICall();
      }
    }
  }

  calculatePremiumAPICall() {
    // var DOB = this.smartElitePlusForm.value.dob;
    // var formattedDOB = formatDate(DOB!, "dd-MMM-yyyy", "en-US");
    // this.age = moment().diff(moment(DOB, "DD/MM/YYYY"), "years");
// let proposerDOB=moment(this.smartElitePlusForm.value.proposerDOB).format("DD/MM/YYYY");
// console.log(proposerDOB)
 var forms = this.smartElitePlusForm.value;

const age = Number(this.smartElitePlusForm.controls.age.getRawValue());
const proposerAge = Number(this.smartElitePlusForm.controls.proposerAge.getRawValue());

const formattedProposalDate = moment(this.smartElitePlusForm.value.proposerDOB).format("DD/MM/YYYY");

    if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single") {
      this.smartElitePlusForm.controls.premiumPayingTerm.setValue(1);
    }

    let serviceName = this.serviceListService.apiNameList.smartEliteplus;

    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.smartElitePlusForm.value.staffDiscount}</isStaff>
    <isBancAssuranceDisc>false</isBancAssuranceDisc>
    <age>${age}</age>
    <proposerGender>${this.smartElitePlusForm.value.proposerGender}</proposerGender>
  <proposerAge>${proposerAge ? proposerAge : this.age}</proposerAge>
    <gender>${this.smartElitePlusForm.value.gender}</gender>
    <policyTerm>${this.smartElitePlusForm.value.policyTerm}</policyTerm>
    <proposalDate>${formattedProposalDate}</proposalDate>
    <planType>${this.smartElitePlusForm.value.premiumPaymentFrequency}</planType>
    <planOption>${this.smartElitePlusForm.value.planOption}</planOption>
    <premFreqMode>${
      this.smartElitePlusForm.value.premiumPaymentFrequency == "Single"
        ? "Yearly"
        : this.smartElitePlusForm.value.premiumFrequencyMode
    }</premFreqMode>
    <premPayingTerm>${
      this.smartElitePlusForm.value.premiumPayingTerm
    }</premPayingTerm>
    <premiumAmount>${this.smartElitePlusForm.value.premiumAmount}</premiumAmount>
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
    <perInvBlueChipFund>${this.getBluechipFund()}</perInvBlueChipFund>
    <channel></channel>
    <KFC>false</KFC>
    <effectivePremium>${
      this.getEffectivePremium() == 0 ? "" : this.getEffectivePremium()
    }</effectivePremium>
    <isWop>${this.smartElitePlusForm.value.showWaiver}</isWop>
    <wopTerm>${this.smartElitePlusForm.value.showWaiver ? this.smartElitePlusForm.value.WaiverTerm : 0}</wopTerm>
  </${serviceName}>`;

    const basicSA =
      parseInt(String(this.smartElitePlusForm.value.premiumAmount)) *
      parseInt(this.getSAMF());

    let planCode = "";
    if (this.smartElitePlusForm.value.planOption === "Gold") {
      planCode = "UPE3PGC0";
    } else {
      planCode = "UPE3PPC0";
    }

    this.formInputsByUser = {
      // proposerAge: this.age,
    age: age,
      gender: this.smartElitePlusForm.value.gender,
      proposerAge:proposerAge,
      // proposalDate:this.smartElitePlusForm.value.proposerDOB,
      proposalDate: moment(this.smartElitePlusForm.value.proposerDOB, "YYYY-MM-DD").format("DD/MM/YYYY"),
      planType: this.smartElitePlusForm.value.premiumPaymentFrequency,
      premiumPayingTerm: this.smartElitePlusForm.value.premiumPayingTerm,
      premiumfrequencymode: this.smartElitePlusForm.value.premiumFrequencyMode,
      planOption: this.smartElitePlusForm.value.planOption,
      percentBalancedFund: this.getBalancedFund(),
      percentBondFund: this.getBondFund(),
      percentMoneyMarketFund: this.getMoneyMarketFund(),
      percentEquityEliteiiFund: this.getEquityFund(),
      perInvPureFund: this.getPureFund(),
      perInvMidcapFund: this.getMidcapFund(),
      perInvBondOptimiserFund: this.getBondOptimiserFund(),
      perInvCorporateBondFund: this.getCorporateBondFund(),
      perInvBlueChipFund: this.getBluechipFund(),
      premiumAmount: this.smartElitePlusForm.value.premiumAmount,
      policyTerm: this.smartElitePlusForm.value.policyTerm,
      numberOfElapsed: this.getNoOfYearsElapsed(),
      // quotationNumber: "",
      SAMF: this.smartElitePlusForm.getRawValue().SAMF,
      KFC: "N",
      staffDiscount: this.smartElitePlusForm.value.staffDiscount,
      proposerGender:this.smartElitePlusForm.value.proposerGender,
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
      showWaiver: this.smartElitePlusForm.value.showWaiver,
      wopTerm: this.smartElitePlusForm.value.showWaiver ? this.smartElitePlusForm.value.WaiverTerm : "",
      APPDSAWavier:this.smartElitePlusForm.value.showWaiver ?this.smartElitePlusForm.value.WaiverSA:""     
      
    };
    console.log("testinggg",this.formInputsByUser )

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
    };
    this.premiumCalculatorService
      .calculatePremiumAPICall(inputObj, serviceName)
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
  onFormChange() {
    this.smartElitePlusForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}





//  calculatePremiumAPICall() {
//     // var DOB = this.smartElitePlusForm.value.dob;
//     // var formattedDOB = formatDate(DOB!, "dd-MMM-yyyy", "en-US");
//     // this.age = moment().diff(moment(DOB, "DD/MM/YYYY"), "years");

//     if (this.smartElitePlusForm.value.premiumPaymentFrequency == "Single") {
//       this.smartElitePlusForm.controls.premiumPayingTerm.setValue(1);
//     }

//     let serviceName = this.serviceListService.apiNameList.smartEliteplus;

//     let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
//     <isStaff>${this.smartElitePlusForm.value.isStaff}</isStaff>
//     <isBancAssuranceDisc>false</isBancAssuranceDisc>
//     <age>${this.age}</age>
//     <proposerGender>${this.smartElitePlusForm.value.proposerGender}</proposerGender>
//     <proposerAge>${this.smartElitePlusForm.value.proposerAge
//     ? this.smartElitePlusForm.value.proposerAge
//     : this.age}</proposerAge>
//     <gender>${this.smartElitePlusForm.value.gender}</gender>
//     <policyTerm>${this.smartElitePlusForm.value.policyTerm}</policyTerm>
//     <proposalDate>${this.smartElitePlusForm.value.proposerDOB}</proposalDate>
//     <planType>${this.smartElitePlusForm.value.premiumPaymentFrequency}</planType>
//     <planOption>${this.smartElitePlusForm.value.planOption}</planOption>
//     <premFreqMode>${
//       this.smartElitePlusForm.value.premiumPaymentFrequency == "Single"
//         ? "Yearly"
//         : this.smartElitePlusForm.value.premiumFrequencyMode
//     }</premFreqMode>
//     <premPayingTerm>${
//       this.smartElitePlusForm.value.premiumPayingTerm
//     }</premPayingTerm>
//     <effectivePremium>${
//       this.getEffectivePremium() == 0 ? "" : this.getEffectivePremium()
//     }</effectivePremium>
//     <premiumAmount>${this.smartElitePlusForm.value.premiumAmount}</premiumAmount>
//     <SAMF>${this.getSAMF()}</SAMF>
//     <noOfYrElapsed>${this.getNoOfYearsElapsed()}</noOfYrElapsed>
//     <perInvEquityEliteIIFund>${this.getEquityFund()}</perInvEquityEliteIIFund>
//     <perInvBondFund>${this.getBondFund()}</perInvBondFund>
//     <perInvBalancedFund>${this.getBalancedFund()}</perInvBalancedFund>
//     <perInvMoneyMarketFund>${this.getMoneyMarketFund()}</perInvMoneyMarketFund>
//     <perInvBondOptimiserFund>${this.getBondOptimiserFund()}</perInvBondOptimiserFund>
//     <perInvMidcapFund>${this.getMidcapFund()}</perInvMidcapFund>
//     <perInvPureFund>${this.getPureFund()}</perInvPureFund>
//     <perInvCorpBondFund>${this.getCorporateBondFund()}</perInvCorpBondFund>
//     <perInvBlueChipFund>${this.getBluechipFund()}</perInvBlueChipFund>
//     <channel></channel>
//     <KFC>false</KFC>
//     <isWop>${this.smartElitePlusForm.value.showWaiver}</isWop>
//     <wopTerm>${this.smartElitePlusForm.value.WaiverTerm ? this.smartElitePlusForm.value.WaiverTerm : 0}</wopTerm>
//   </${serviceName}>`;

//     const basicSA =
//       parseInt(String(this.smartElitePlusForm.value.premiumAmount)) *
//       parseInt(this.getSAMF());

//     let planCode = "";
//     if (this.smartElitePlusForm.value.planOption === "Gold") {
//       planCode = "UPE3PGC0";
//     } else {
//       planCode = "UPE3PPC0";
//     }

//     this.formInputsByUser = {
//       propeoserAge: this.age,
//       age: this.age,
//       gender: this.smartElitePlusForm.value.gender,
      
//       premiumFrequency: this.smartElitePlusForm.value.premiumPaymentFrequency,
//       premiumPayingTerm: this.smartElitePlusForm.value.premiumPayingTerm,
//       premiumfrequencymode: this.smartElitePlusForm.value.premiumFrequencyMode,
//       planOption: this.smartElitePlusForm.value.planOption,
//       percentBalancedFund: this.getBalancedFund(),
//       percentBondFund: this.getBondFund(),
//       percentMoneyMarketFund: this.getMoneyMarketFund(),
//       percentEquityEliteiiFund: this.getEquityFund(),
//       perInvPureFund: this.getPureFund(),
//       perInvMidcapFund: this.getMidcapFund(),
//       perInvBondOptimiserFund: this.getBondOptimiserFund(),
//       perInvCorporateBondFund: this.getCorporateBondFund(),
//       perInvBlueChipFund: this.getBluechipFund(),
//       premiumAmount: this.smartElitePlusForm.value.premiumAmount,
//       policyTerm: this.smartElitePlusForm.value.policyTerm,
//       numberOfElapsed: this.getNoOfYearsElapsed(),
//       quotationNumber: "",
//       isStaff: this.smartElitePlusForm.value.isStaff,
//       // PlanName: this.productDetails.productName,
//       // LaDOB: this.smartEliteForm.value.dob,
//       // ProposerDOB: "",
//       // BasicSA: basicSA,
//       // TotalPremAmt: this.smartEliteForm.value.sumAssured,
//       // Frequency: this.smartEliteForm.value.premiumPaymentFrequency,
//       // PolicyTerm: this.smartEliteForm.value.policyTerm,
//       // PremPayingTerm: this.smartEliteForm.value.premiumPayingTerm,
//       PlanCode: planCode,
//       userType: "",
//       WaiverTerm: this.smartElitePlusForm.value.WaiverTerm,
//       wopTerm: this.smartElitePlusForm.value.showAPPDWaiver ? this.smartElitePlusForm.value.APPDTermWavier : "",
//       APPDSAWavier:this.smartElitePlusForm.value.showAPPDWaiver ?this.smartElitePlusForm.value.APPDSAWavier:""     
      
//     };

//     const inputObj = {
//       requestBody: requestBody,
//       formInputsByUser: this.formInputsByUser,
//       productDetails: this.productDetails,
//     };
//     this.premiumCalculatorService
//       .calculatePremiumAPICall(inputObj, serviceName)
//       .then((response: any) => {
//         if (response == undefined || response == null) {
//           this.errormsg.emit("Something went wrong. Please try again later.");
//           return;
//         } else if (typeof response === "object") {
//           this.showSuccess = true;
//           this.obj = {
//             showSuccess: this.showSuccess,
//             formInputsByUser: this.formInputsByUser,
//             productDetails: this.productDetails,
//             productCode: this.productDetails.productCode,
//             successJson: response,
//           };

//           this.productObject.emit(this.obj);
//           if (this.isMobile) {
//             this.scrollDown.emit();
//           } else {
//             this.scrollTop();
//           }
//         } else if (typeof response === "string") {
//           this.errormsg.emit(response);
//         }

//         this.onFormChange();
//       });
//   }