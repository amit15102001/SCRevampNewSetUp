import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { from } from "rxjs";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-privilege-plus",
    templateUrl: "./smart-privilege-plus.component.html",
    styleUrl: "./smart-privilege-plus.component.css",
    standalone: false
})
export class SmartPrivilegePlusComponent implements OnInit {
  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  minAgeLimit = 13;
  maxAgeLimit = 55;
  // age: any;
  proposerAgeMin = 18;
  proposerAgeMax = 100;
  minPolicyTerm = 5;
  maxPolicyTerm = 30;
  minPremiumPayingTerm: any;
  maxPremiumPayingTerm: any;
  minPremiumAmt = 600000;
  maxPremiumAmt = 250000000;
  onlyNumber: any = "6,00,000";
  sum: any = 600000;

  showProposer = false;
  showPF = false;
  showPPT = true;
  sumAssured: any;

  planTypeList = ["Single", "Regular", "Limited"];
  policyTermList: any;
  PPTList: any[] = [1];
  ADBPPTList: any[] = [];
  // ADBPPTListWavier: any[] = [];
  premFreqList = ["Yearly", "Half Yearly", "Quarterly", "Monthly"];

  adbRiderTermId: any;
  adbRiderPPTermId: any;
  adbSumAssuredErrorId: any;
  APPDTermErrId: any;
  // APPDTermErrIdWavier: any;
  APPDPPTermErrId: any;
  // APPDPPTermErrIdWavier: any;
  appdSumAssuredErrorId: any;
  // appdSumAssuredErrorIdWavier: any;
  //TODO:Remove duplicate variable and rename
  appdbRiderTermList: any = [];
  appdbRiderTermListWaviver: any = [];
  adbRiderTermList: any = [];
  // adbRiderTermListWaviver: any = [];

  showRiders = true;
  // showRidersWavier=true;

  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  isMobile: any;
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

  public smartPrivilegePlusForm = new FormGroup(
    {
      staffDiscount: new FormControl("No", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      age: new FormControl({ value: 0, disabled: true }),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl(""),
      // ProposalDate:new FormControl("", [Validators.required,this.validateProposalDate.bind(this)]),
      proposerAge: new FormControl({ value: 0, disabled: true }),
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

      equityFund: new FormControl(0, [this.valPercentage.bind(this)]),
      equityOptimiserFund: new FormControl(0, [this.valPercentage.bind(this)]),
      growthFund: new FormControl(0, [this.valPercentage.bind(this)]),
      balancedFund: new FormControl(0, [this.valPercentage.bind(this)]),
      bondFund: new FormControl(0, [this.valPercentage.bind(this)]),
      top300Fund: new FormControl(0, [this.valPercentage.bind(this)]),
      pureFund: new FormControl(0, [this.valPercentage.bind(this)]),
      midcapFund: new FormControl(0, [this.valPercentage.bind(this)]),
      bondOptimiserFund: new FormControl(0, [this.valPercentage.bind(this)]),
      moneyMarketFund: new FormControl(0, [this.valPercentage.bind(this)]),
      corporateBondFund: new FormControl(0, [this.valPercentage.bind(this)]),
      bluechipFund: new FormControl(0, [this.valPercentage.bind(this)]),
      viewSFINFunds: new FormControl(false),
      showADB: new FormControl(false),
      ADBTerm: new FormControl(),
      ADBPPTerm: new FormControl(this.ADBPPTList[0]),
      ADBSA: new FormControl(),
      showAPPD: new FormControl(false),
      APPDTerm: new FormControl(),
      APPDPPTerm: new FormControl(this.ADBPPTList[0]),
      APPDSA: new FormControl(),
      // showAPPDWaiver: new FormControl(false),
      // APPDPPTermWavier: new FormControl(this.ADBPPTListWavier[0]),
      // APPDTermWavier: new FormControl(),
      // APPDSAWavier: new FormControl(),
      
    },
    {
      validators: [
        this.valMaturity.bind(this),
        this.valTotalAllocation,
        this.valPolicyTerm.bind(this),
        this.validateADBRiderSumAssured.bind(this),
        this.validateAPPDRiderSumAssured.bind(this),
        // this.validatewaviverRiderSumAssured.bind(this),
        // this.validateProposalDate.bind(this)
        
      ],
    },
  );

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3N",
    )[0];
     console.log("testing",this.formInputsByUser)
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setADBRiderTerm(2, 5);
    this.setADBRiderTerm(2, 5);

    this.smartPrivilegePlusForm.controls.dob.valueChanges.subscribe((val) => {
      let age = moment().diff(moment(val, "DD/MM/YYYY"), "years");
      this.smartPrivilegePlusForm.controls.age.setValue(
        Number(Number.isNaN(age) ? 0 : age),
      );

      this.smartPrivilegePlusForm.controls.proposerDOB?.clearValidators();
      this.setPolicyTermOnDOBPlan();
      if (age < 18) {
        this.showProposer = true;
        this.showRiders = false;
        this.smartPrivilegePlusForm.controls.proposerDOB?.setValidators([
          Validators.required,
          this.valProposerAge.bind(this),
        ]);
      } else {
        this.showProposer = false;
        this.showRiders = true;
      }
      this.smartPrivilegePlusForm.controls.proposerDOB?.updateValueAndValidity();
    });
    this.smartPrivilegePlusForm.controls.proposerDOB.valueChanges.subscribe(
      (val) => {
        var age = moment().diff(val, "years");
        this.smartPrivilegePlusForm.controls.proposerAge.setValue(
          Number(Number.isNaN(age) ? 0 : age),
        );
      },
    );

    this.smartPrivilegePlusForm.controls.plan.valueChanges.subscribe((val) => {
      // this.setRidersOnPlanChange(val)
      this.setPolicyTermOnDOBPlan();
      if (val == "Single") {
        this.minAgeLimit = 13;
        this.smartPrivilegePlusForm.controls.dob.markAsDirty();
        this.showPF = false;
        this.smartPrivilegePlusForm.controls.policyTerm.patchValue(5);
        this.smartPrivilegePlusForm.controls.premiumFrequency.clearValidators();
        this.smartPrivilegePlusForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegePlusForm.controls.premiumPayingTerm.updateValueAndValidity();
        this.smartPrivilegePlusForm.controls.SAMF.patchValue(1.25);
      } else if (val == "Regular") {
        this.minAgeLimit = 8;
        this.showPF = true;
        this.smartPrivilegePlusForm.controls.policyTerm.patchValue(10);
        this.smartPrivilegePlusForm.controls.premiumFrequency.setValidators(
          Validators.required,
        );
        this.smartPrivilegePlusForm.controls.premiumPayingTerm.setValidators(
          Validators.required,
        );

        this.smartPrivilegePlusForm.controls.SAMF.patchValue(7);
        this.smartPrivilegePlusForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegePlusForm.controls.premiumPayingTerm.updateValueAndValidity();
      } else {
        this.minAgeLimit = 8;
        this.showPF = true;
        this.smartPrivilegePlusForm.controls.policyTerm.patchValue(15);
        this.smartPrivilegePlusForm.controls.premiumPayingTerm.patchValue(5);
        this.smartPrivilegePlusForm.controls.premiumFrequency.setValidators(
          Validators.required,
        );

        this.smartPrivilegePlusForm.controls.SAMF.patchValue(7);
        this.smartPrivilegePlusForm.controls.premiumFrequency.updateValueAndValidity();
        this.smartPrivilegePlusForm.controls.premiumPayingTerm.updateValueAndValidity();
      }
      this.smartPrivilegePlusForm.controls.policyTerm.updateValueAndValidity();
    });
    this.smartPrivilegePlusForm.controls.premiumFrequency.valueChanges.subscribe(
      (val) => {
        var plan = this.smartPrivilegePlusForm.controls.plan.value;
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
        this.smartPrivilegePlusForm.patchValue({
          premiumAmount: this.minPremiumAmt,
          premiumAmountText: this.showText(this.minPremiumAmt),
        });
        this.smartPrivilegePlusForm.controls.premiumAmountText.markAsDirty();
      },
    );
    this.smartPrivilegePlusForm.controls.premiumPayingTerm.valueChanges.subscribe((val) => {
      this.ADBPPTList = [val];
      // this.ADBPPTListWavier=[val]
      this.appdbRiderTermList = [val];
      this.smartPrivilegePlusForm.controls.ADBPPTerm.patchValue(val);
      this.smartPrivilegePlusForm.controls.APPDPPTerm.patchValue(val);
            // this.smartPrivilegePlusForm.controls.APPDPPTermWavier.patchValue(val);


      if (this.form.plan.value == "Limited") {
        this.setADBRiderTerm(parseInt(val), this.form.policyTerm.value)
        this.setAPPDRiderTerm(parseInt(val), this.form.policyTerm.value)
        // this.setAPPDRiderTermWavier(parseInt(val), this.form.policyTerm.value)
      
      
      }
    })

    this.smartPrivilegePlusForm.controls.policyTerm.valueChanges.subscribe(
      (val) => {
        var plan = this.smartPrivilegePlusForm.value.plan;
        // this.setADBRiderTerm(1, val)
        // this.setAPPDRiderTerm(1, val)
        this.adbRiderTermList = [];
        this.PPTList = [];
        this.ADBPPTList = [];
        // this.ADBPPTListWavier = [];
        this.appdbRiderTermList = [];
        if (plan == "Single") {
          this.PPTList = [1];
          this.ADBPPTList = [1];
          // this.ADBPPTListWavier=[1]
          this.setADBRiderTerm(2, val)
          this.setAPPDRiderTerm(2, val)
          // this.setAPPDRiderTermWavier(2, val)
          this.smartPrivilegePlusForm.controls.ADBPPTerm.patchValue(1);
          this.smartPrivilegePlusForm.controls.APPDPPTerm.patchValue(1);
                    // this.smartPrivilegePlusForm.controls.APPDPPTermWavier.patchValue(1);

        } else if (plan == "Regular") {
          this.PPTList = [val];
          this.ADBPPTList = [val];
        //  this.ADBPPTListWavier=[val];
          this.adbRiderTermList = [val];
          this.appdbRiderTermList = [val];
          this.smartPrivilegePlusForm.controls.ADBPPTerm.patchValue(val);
          this.smartPrivilegePlusForm.controls.APPDPPTerm.patchValue(val);
                    // this.smartPrivilegePlusForm.controls.APPDPPTermWavier.patchValue(val);

        } else {
          this.minPremiumPayingTerm = 5;
          this.maxPremiumPayingTerm = val! - 1;
          for (
            let i = this.minPremiumPayingTerm;
            i <= this.maxPremiumPayingTerm;
            i++
          )
            this.PPTList.push(i);
            this.ADBPPTList = [this.form.premiumPayingTerm.value];
            // this.ADBPPTListWavier=[this.form.premiumPayingTerm.value];
            this.smartPrivilegePlusForm.controls.ADBPPTerm.patchValue(this.form.premiumPayingTerm.value);
            this.smartPrivilegePlusForm.controls.APPDPPTerm.patchValue(this.form.premiumPayingTerm.value);
                        // this.smartPrivilegePlusForm.controls.APPDPPTermWavier.patchValue(this.form.premiumPayingTerm.value);

        }
      }
    );

    this.smartPrivilegePlusForm.controls.ADBPPTerm.valueChanges.subscribe(
      (val) => {
        
        if(this.form.plan.value == "Limited"){
          this.setADBRiderTerm(parseInt(val), this.form.policyTerm.value)
        }
      })
  }

  get form() {
    return this.smartPrivilegePlusForm.controls;
  }

  setADBRiderTerm(min: any, max: any) {
    this.adbRiderTermList = [];
    this.adbRiderTermList = [];
    for (let index: number = min; index <= max; index++) {
      this.adbRiderTermList.push(index);
    }
    this.smartPrivilegePlusForm.controls.ADBTerm.setValue(
      this.adbRiderTermList[0],
    );
  }

  setAPPDRiderTerm(min: any, max: any) {
    this.appdbRiderTermList = [];

    for (let index: number = min; index <= max; index++) {
      this.appdbRiderTermList.push(index);
    }
    this.smartPrivilegePlusForm.controls.APPDTerm.setValue(
      this.appdbRiderTermList[0],
    );
  }
// Wavier


// setAPPDRiderTermWavier(min: any, max: any) {
//   this.appdbRiderTermListWaviver = [];

//   for (let index: number = min; index <= max; index++) {
//     this.appdbRiderTermListWaviver.push(index);
//   }
//   this.smartPrivilegePlusForm.controls.APPDTerm.setValue(
//     this.appdbRiderTermListWaviver[0],
//   );
// }
  

  setPolicyTermOnDOBPlan() {
    const age = moment().diff(
      moment(this.smartPrivilegePlusForm.controls.dob.value, "DD/MM/YYYY"),
      "years",
    );

    const plan = this.smartPrivilegePlusForm.controls.plan.value;

    if (age > 0) {
      const maxAge = Math.min(70 - age, 30);

      if (plan == "Single") {
        this.setPolicyTerm(5, maxAge);
      }
      if (plan == "Regular") {
        this.setPolicyTerm(10, 30);
      }
      if (plan == "Limited") {
        this.setPolicyTerm(15, 30);
      }
    }
  }

  setPolicyTerm(min: any, max: any) {
    this.policyTermList = [];
    for (let index = min; index <= max; index++) {
      this.policyTermList.push(index);
    }
    this.smartPrivilegePlusForm.controls.policyTerm.setValue(
      this.policyTermList[0],
    );
  }

  valAge(control: AbstractControl) {
    var year = moment(control.value, "DD/MM/YYYY");
    const age = moment().diff(year, "years");
    // const age = moment().diff(control.value, "years");
    // const age = moment.duration(moment().diff(moment(control.value, "DD/MM/YYYY"))).years();
    if (age < this.minAgeLimit || age > this.maxAgeLimit || age == null) {
      return { dobErr: true };
    }
    return null;
  }

  valProposerAge(control: AbstractControl) {
    var year = moment(control.value, "DD/MM/YYYY");
    const age = moment().diff(year, "years");

    if (age < this.proposerAgeMin || age > this.proposerAgeMax || age == null) {
      return { proposerDOBErr: true };
    }
    return null;
  }

  valPercentage(control: AbstractControl) {
    const value = parseFloat(control.value);
    if (!Number.isInteger(value)) {
      return { decimelErr: true };
    } else return null;
  }

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      // numberValue % 1000 != 0 ||   comments by pratiksha
      if (numberValue == 0) {
        return { invalidInput: true };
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
        this.smartPrivilegePlusForm.patchValue({
          premiumAmount: this.minPremiumAmt,
          premiumAmountText: this.showText(this.minPremiumAmt),
        });
      } else {
        this.smartPrivilegePlusForm.patchValue({
          premiumAmount: numberValue,
          premiumAmountText: this.showText(numberValue),
        });
      }
    } else {
      this.smartPrivilegePlusForm.patchValue({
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
    this.smartPrivilegePlusForm.controls.premiumAmountText.patchValue(
      onlyNumber,
    );
    return onlyNumber;
  }

  valMaturity(group: AbstractControl) {
    var year = moment(group.value.dob, "DD/MM/YYYY");
    const age = moment().diff(year, "years");
    const maturityAge = age + parseInt(group.value.policyTerm);
    console.log('maturityAgee',maturityAge)
    if (maturityAge < 18 || maturityAge > 70) {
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
    let bluechipFund = group.value.bluechipFund;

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
        pureFund +
        bluechipFund !==
      100
    ) {
      return { totalAllocationError: true };
    }
    return null;
  }

  valPolicyTerm(group: AbstractControl) {
    const age = moment().diff(group.value.dob, "years");
    if (group.value.plan == "Regular") {
      this.minPolicyTerm = Math.max(10, 10 - age);
    } else if (group.value.plan == "Single") {
      this.minPolicyTerm = Math.max(5, 5 - age);
    } else {
      this.minPolicyTerm = Math.max(15, 15 - age);
    }

  // comments Pratiksha
    // this.maxPolicyTerm = Math.min(70 - age, 30);

    // if (Number(group.value.policyTerm) > this.maxPolicyTerm) {
    //   return { maturityErr: true };
    // } 

    if (
      Number(group.value.policyTerm) < this.minPolicyTerm ||
      group.value.policyTerm == null
    ) {
      return { policyTermErr: true };
    }
    return null;
  }

  getSumAssured(premium: any, planType: any) {
    if (planType == "Single") {
      this.sumAssured = 1.25 * parseInt(premium);
    } else {
      this.sumAssured = 7 * parseInt(premium);
    }
    return this.sumAssured;
  }

  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      var adbSumAssured = group.get("ADBSA")?.value;
      var sumAssured = this.getSumAssured(
        this.smartPrivilegePlusForm.value.premiumAmount,
        this.smartPrivilegePlusForm.value.plan,
      );
      if (
        isNaN(adbSumAssured) ||
        adbSumAssured === undefined ||
        adbSumAssured === null ||
        adbSumAssured === ""
      ) {
        this.adbSumAssuredErrorId = `Please enter ADB Rider Sum Assured.`;
        return { adbSumAssuredErrorId: true };
      } else if (
        adbSumAssured < 50000 ||
        adbSumAssured > Math.min(20000000, Math.round(sumAssured * 3))
      ) {
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(50000)} and ${new Intl.NumberFormat("en-IN").format(
          Math.min(20000000, Math.round(sumAssured * 3)),
        )}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateAPPDRiderSumAssured(group: AbstractControl) {
    if (group.value.showAPPD) {
      var appdSumAssured = group.get("APPDSA")?.value;
      var sumAssured = this.getSumAssured(
        this.smartPrivilegePlusForm.value.premiumAmount,
        this.smartPrivilegePlusForm.value.plan,
      );
      if (
        isNaN(appdSumAssured) ||
        appdSumAssured === undefined ||
        appdSumAssured === null ||
        appdSumAssured === ""
      ) {
        this.appdSumAssuredErrorId = `Please enter ATPDB Rider Sum Assured.`;
        return { appdSumAssuredErrorId: true };
      } else if (
        appdSumAssured < 50000 ||
        appdSumAssured > Math.min(15000000, sumAssured)
      ) {
        this.appdSumAssuredErrorId = `Enter Sum assured for APPD Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(50000)} and ${new Intl.NumberFormat("en-IN").format(
          Math.min(15000000, sumAssured),
        )}.`;
        return { appdSumAssuredErrorId: true };
      }
    }
    return null;
  }
// waiver

// validatewaviverRiderSumAssured(group: AbstractControl) {
//   if (group.value.showAPPDWaiver) {
//     var appdSumAssuredWavier = group.get("APPDSAWavier")?.value;
//     var sumAssured = this.getSumAssured(
//       this.smartPrivilegePlusForm.value.premiumAmount,
//       this.smartPrivilegePlusForm.value.plan,
//     );
//     if (
//       isNaN(appdSumAssuredWavier) ||
//       appdSumAssuredWavier === undefined ||
//       appdSumAssuredWavier === null ||
//       appdSumAssuredWavier === ""
//     ) {
//       this.appdSumAssuredErrorIdWavier = `Please enter ATPDB Rider Sum Assured.`;
//       return { appdSumAssuredErrorIdWavier: true };
//     } else if (
//       appdSumAssuredWavier < 50000 ||
//       appdSumAssuredWavier > Math.min(15000000, sumAssured)
//     ) {
//       this.appdSumAssuredErrorIdWavier = `Enter Sum assured for APPD Rider between ${new Intl.NumberFormat(
//         "en-IN",
//       ).format(50000)} and ${new Intl.NumberFormat("en-IN").format(
//         Math.min(15000000, sumAssured),
//       )}.`;
//       return { appdSumAssuredErrorIdWavier: true };
//     }
//   }
//   return null;
// }

//proposal date
// validateProposalDate(control: AbstractControl) {
//   if (!control.value) {
//     return { ProposalDateErr: true };
//   }
//   return null;
// }
  validateForm() {
    this.smartPrivilegePlusForm.controls.dob.markAsDirty();
    this.smartPrivilegePlusForm.markAllAsTouched();
    if (this.smartPrivilegePlusForm.valid) {
      this.calculatePremiumAPICall();
    }
  }
    calculatePremiumAPICall() {
    var form = this.smartPrivilegePlusForm.value;

    const age = Number(this.form.age.getRawValue());
    const proposerAge = Number(this.form.proposerAge.getRawValue());
    var serviceTag = this.servList.apiNameList.smartPrivilegePlus;

    let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">
    <isStaff>${form.staffDiscount == "Yes" ? true : false}</isStaff>
    <age>${age}</age>
    <gender>${form.gender}</gender>
    <plan>${form.plan}</plan>
    <premFreqMode>${
      form.plan !== "Single" ? form.premiumFrequency : "Single"
    }</premFreqMode>
    <premPayingTerm>${
      form.plan === "Single"
        ? "1"
        : form.plan === "Regular"
          ? form.policyTerm
          : form.premiumPayingTerm
    }</premPayingTerm>
     <proposerAge>${age! < 18 ? proposerAge : ""}</proposerAge>
    <policyTerm>${form.policyTerm}</policyTerm>
    <premiumAmount>${form.premiumAmount}</premiumAmount>
    <SAMF>${this.smartPrivilegePlusForm.getRawValue().SAMF}</SAMF>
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
    <perInvBlueChipFund>${form.bluechipFund}</perInvBlueChipFund>
    <channel></channel>
    <isadb>${form.showADB}</isadb>
    <adbterm>${form.showADB ? form.ADBTerm : 0}</adbterm>
    <ppt_adb>${form.showADB ? form.ADBPPTerm : 0}</ppt_adb>
    <adbsumassured>${form.showADB ? form.ADBSA : 0}</adbsumassured>
    <isatpdb>${form.showAPPD}</isatpdb>
    <atpdbterm>${form.showAPPD ? form.APPDTerm : 0}</atpdbterm>
    <ppt_atdb>${form.showAPPD ? form.APPDPPTerm : 0}</ppt_atdb>
    <atpdbsumassured>${form.showAPPD ? form.APPDSA : 0}</atpdbsumassured>

  </${serviceTag}>`;

    let formInputsByUser = {
      staffDiscount: form.staffDiscount,
      age: age,
      gender: form.gender,
      plan: form.plan,
      PF: form.plan !== "Single" ? form.premiumFrequency : "Single",
      PPT:
        form.plan === "Single"
          ? "1"
          : form.plan === "Regular"
            ? form.policyTerm
            : form.premiumPayingTerm,
      proposerAge: age < 18 ? proposerAge : age,
      policyTerm: form.policyTerm,
      proposerGender: form.proposerGender,
      premiumAmount: form.premiumAmount,
      SAMF: this.smartPrivilegePlusForm.getRawValue().SAMF,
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
      perInvBluechipFund: form.bluechipFund,
      quotationNumber: "",
      KFC: "N",
      isadb: form.showADB,
      adbterm: form.showADB ? form.ADBTerm : 0,
      ppt_adb: form.showADB ? form.ADBPPTerm : 0,
      adbsumassured: form.showADB ? form.ADBSA : 0,
      isatpdb: form.showAPPD,
      atpdbterm: form.showAPPD ? form.APPDTerm : 0,
      ppt_atdb: form.showAPPD ? form.APPDPPTerm : 0,
      atpdbsumassured: form.showAPPD ? form.APPDSA : 0,
    };

//   calculatePremiumAPICall() {
//     var form = this.smartPrivilegePlusForm.value;

//     const age = Number(this.form.age.getRawValue());
//     // const proposerAge = Number(this.form.proposerAge.getRawValue());
//     const proposerAgeValue = this.form.proposerAge.getRawValue();
// const proposerAge = proposerAgeValue ? Number(proposerAgeValue) : form.age;
//     var serviceTag = this.servList.apiNameList.smartPrivilegePlus;
//     // const proposalDate= moment(form.proposerDOB).format("DD/MM/YYYY") ;
//     // console.log("proposagedate",proposalDate)

//     const proposalDate = form.proposerDOB
//   ? moment(form.proposerDOB).format("DD/MM/YYYY")
//   : form.dob;

// console.log("proposalDate", proposalDate);

//     let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">
//     <isStaff>${form.staffDiscount == "Yes" ? true : false}</isStaff>
//     <age>${age}</age>
//     <gender>${form.gender}</gender>
//     <plan>${form.plan}</plan>
//     <premFreqMode>${
//       form.plan !== "Single" ? form.premiumFrequency : "Single"
//     }</premFreqMode>
//     <premPayingTerm>${
//       form.plan === "Single"
//         ? "1"
//         : form.plan === "Regular"
//           ? form.policyTerm
//           : form.premiumPayingTerm
//     }</premPayingTerm>
//     <proposalDate>${proposalDate}</proposalDate>
//      <proposerAge>${age! < 18 ? proposerAge : age}</proposerAge>
//      <propserGender>${form.proposerGender}</propserGender>
//     <policyTerm>${form.policyTerm}</policyTerm>
//     <premiumAmount>${form.premiumAmount}</premiumAmount>
//     <SAMF>${this.smartPrivilegePlusForm.getRawValue().SAMF}</SAMF>
//     <perInvEquityFund>${form.equityFund}</perInvEquityFund>
//     <perInvEquityOptimiserFund>${
//       form.equityOptimiserFund
//     }</perInvEquityOptimiserFund>
//     <perInvgrowthFund>${form.growthFund}</perInvgrowthFund>
//     <perInvBalancedFund>${form.balancedFund}</perInvBalancedFund>
//     <perInvBondFund>${form.bondFund}</perInvBondFund>
//     <perInvMidCapFund>${form.midcapFund}</perInvMidCapFund>
//     <perInvPureFund>${form.pureFund}</perInvPureFund>
//     <perInvTop300Fund>${form.top300Fund}</perInvTop300Fund>
//     <KFC>false</KFC>
//     <perInvBondOptimiserFundII>${
//       form.bondOptimiserFund
//     }</perInvBondOptimiserFundII>
//     <perInvMoneyMarketFundII>${form.moneyMarketFund}</perInvMoneyMarketFundII>
//     <perInvCorpBondFund>${form.corporateBondFund}</perInvCorpBondFund>
//     <perInvBlueChipFund>${form.bluechipFund}</perInvBlueChipFund>
//     <channel></channel>
//     <isadb>${form.showADB}</isadb>
//     <adbterm>${form.showADB ? form.ADBTerm : 0}</adbterm>
//     <adbsumassured>${form.showADB ? form.ADBSA : 0}</adbsumassured>
//     <isatpdb>${form.showAPPD}</isatpdb>
//     <atpdbterm>${form.showAPPD ? form.APPDTerm : 0}</atpdbterm>
//     <atpdbsumassured>${form.showAPPD ? form.APPDSA : 0}</atpdbsumassured>
// <isWop>${form.showAPPDWaiver}</isWop>
// <wopTerm>${form.showAPPDWaiver ? form.APPDTermWavier : 0}</wopTerm>
//   </${serviceTag}>`;
//     // <ppt_adb>${form.showADB ? form.ADBPPTerm : 0}</ppt_adb>
//     // <ppt_atdb>${form.showAPPD ? form.APPDPPTerm : 0}</ppt_atdb>

//     let formInputsByUser = {
//       staffDiscount: form.staffDiscount,
//       age: age,
//       gender: form.gender,
//       plan: form.plan,
//       PF: form.plan !== "Single" ? form.premiumFrequency : "Single",
//       PPT:
//         form.plan === "Single"
//           ? "1"
//           : form.plan === "Regular"
//             ? form.policyTerm
//             : form.premiumPayingTerm,
//       proposerAge: age < 18 ? proposerAge : age,
//       policyTerm: form.policyTerm,
//       proposerDOB:proposalDate,
//       proposerGender: form.proposerGender,
//       premiumAmount: form.premiumAmount,
//       SAMF: this.smartPrivilegePlusForm.getRawValue().SAMF,
//       perInvEquityFund: form.equityFund,
//       perInvEquityOptimiserFund: form.equityOptimiserFund,
//       perInvgrowthFund: form.growthFund,
//       perInvBalancedFund: form.balancedFund,
//       perInvBondFund: form.bondFund,
//       perInvMidCapFund: form.midcapFund,
//       perInvPureFund: form.pureFund,
//       perInvTop300Fund: form.top300Fund,
//       perInvbondOptimiserFund2: form.bondOptimiserFund,
//       perInvMoneyMarketFundII: form.moneyMarketFund,
//       perInvCorporateBondFund: form.corporateBondFund,
//       perInvBluechipFund: form.bluechipFund,
//       quotationNumber: "",
//       KFC: "N",
//       isadb: form.showADB,
//       adbterm: form.showADB ? form.ADBTerm : 0,
//       ppt_adb: form.showADB ? form.ADBPPTerm : 0,
//       adbsumassured: form.showADB ? form.ADBSA : 0,
//       isatpdb: form.showAPPD,
//       atpdbterm: form.showAPPD ? form.APPDTerm : 0,
//       ppt_atdb: form.showAPPD ? form.APPDPPTerm : 0,
//       atpdbsumassured: form.showAPPD ? form.APPDSA : 0,
//       isWoPRRider: form.showAPPDWaiver,
//       wopTerm: form.showAPPDWaiver ? form.APPDTermWavier : "",
//       APPDSAWavier:form.showAPPDWaiver ?form.APPDSAWavier:""      ,
// // new one
//       woprRiderPPT: form.showAPPDWaiver ? form.APPDPPTermWavier: "",

//     };
// console.log("input",formInputsByUser)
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
        this.servList.apiNameList.smartPrivilegePlus,
      )
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.errormsg.emit("Something went wrong. Please try again later.");
          return;
        } else if (typeof response === "object") {
          console.log(response);
          this.showSuccess = true;
          this.obj = {
            showSuccess: this.showSuccess,
            formInputsByUser: formInputsByUser,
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
    this.smartPrivilegePlusForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
