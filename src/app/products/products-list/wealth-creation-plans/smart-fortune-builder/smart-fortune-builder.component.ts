import {
  Component,
  EventEmitter,
  HostListener,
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
import { formatDate } from "@angular/common";
import { from } from "rxjs";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-fortune-builder",
  templateUrl: "./smart-fortune-builder.component.html",
  styleUrl: "./smart-fortune-builder.component.css",
  standalone: false,
})
export class SmartFortuneBuilderComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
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
  LAAge: number;
  LAAproposalage: number;
  SAMF = 1.25;

  policyTermMessage: any;
  policyTermErr: any;
  planTypeList = ["Single", "Regular", "Limited"];
  stateList = ["Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"]
  policyTermList: any[] = [];
  premFreqList = ["Yearly"];
  PPTList = ["7", "10", "12", "15"];
  minPolicyterm: any = 5;
  maxPolicyterm: any = 30;

  age: number;
  riderPPTList: any = [1];
  riderTermList: any[] = [2, 3, 4, 5];
  // appdRiderTermList :any[] = [1,2,3,4,5]
  maxDate: any;
  minRiderLimit = 50000;
  maxADBRiderLimit: any;
  maxAPPDBRiderLimit: any;
  // maxWOPRRiderLimit: any;
  showProposer: boolean;
  minRiderTerm: any;
  maxRiderTerm: any;
  sumAssured: any;
  //  minRiderPPt:any;
  //  maxRiderPPT:any

  showSuccess: boolean = false;
  successJson: any;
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

  smartFortuneBuilderForm: any = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      age: new FormControl({ value: 0, disabled: true }),
      proposerGender: new FormControl("Male"),
      proposerDOB: new FormControl("", [this.valProposerAge]),
      // proposalDate:new FormControl("", [Validators.required,this.validateProposalDate.bind(this)]),
      // proposerAge: new FormControl({ value: 0, disabled: true }),

      planType: new FormControl("Single", [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      state: new FormControl("Maharashtra"),
      PPT: new FormControl("7", [Validators.required]),
      policyTerm: new FormControl("5"),
      premiumAmount: new FormControl(0, [
        this.valPremium.bind(this),
        Validators.required,
      ]),
      premiumAmountText: new FormControl("0", [
        Validators.required,
        // this.mutipleof,
      ]),
      equityFund: new FormControl(0, [this.valPercentage.bind(this)]),
      equityOptimiserFund: new FormControl(0, [this.valPercentage.bind(this)]),
      growthFund: new FormControl(0, [this.valPercentage.bind(this)]),
      balancedFund: new FormControl(0, [this.valPercentage.bind(this)]),
      bondFund: new FormControl(0, [this.valPercentage.bind(this)]),
      moneyMarketFund: new FormControl(0, [this.valPercentage.bind(this)]),
      top300Fund: new FormControl(0, [this.valPercentage.bind(this)]),
      bondOptimiserFund: new FormControl(0, [this.valPercentage.bind(this)]),
      corporateBondFund: new FormControl(0, [this.valPercentage.bind(this)]),
      midcapFund: new FormControl(0, [this.valPercentage.bind(this)]),
      pureFund: new FormControl(0, [this.valPercentage.bind(this)]),
      BluechipFund: new FormControl(0, [this.valPercentage.bind(this)]),
      isADB: new FormControl(false),
      ADBTerm: new FormControl(2),
      ADBPPT: new FormControl(1),
      ADBSumAssured: new FormControl(),

      isAPPDB: new FormControl(false),
      // isWoPR: new FormControl(false),
      APPDBTerm: new FormControl(2),
      // WOPRTerm: new FormControl(2),
      APPDBPPT: new FormControl(1),
      // WOPRPPT: new FormControl(1),
      APPDBSumAssured: new FormControl(),
      // WOPRSumAssured: new FormControl(),

      viewSFINFunds: new FormControl(false),
    },
    {
      validators: [this.valMaturity.bind(this), this.valTotalAllocation,
        // this.validateProposalDate.bind(this)
      ],

    },
  );

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) { }
  isMobile: any;

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Wealth Creation Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3M",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.smartFortuneBuilderForm.controls.dob.valueChanges.subscribe(
      (val: any) => {
        var years = moment.duration(moment().diff(moment(val, "DD/MM/YYYY"))).years();
        this.smartFortuneBuilderForm.controls.age.setValue(
          Number(Number.isNaN(years) ? 0 : years),
        );
      },
    );
    //    this.smartFortuneBuilderForm.controls.proposerDOB.valueChanges.subscribe(
    //   (val: any) => {
    //   var years = moment.duration(moment().diff(moment(val, "DD/MM/YYYY"))).years();
    //    this.smartFortuneBuilderForm.controls.proposerAge.setValue(
    //       Number(Number.isNaN(years) ? 0 : years),
    //     );
    //   },
    // );

    // this.smartFortuneBuilderForm.controls.proposerDOB.valueChanges.subscribe((val: any) => {
    //   const dateMoment = moment(val, "YYYY-MM-DD"); // type="date" value
    //   if (dateMoment.isValid()) {
    //     const years = moment().diff(dateMoment, "years");
    //     this.smartFortuneBuilderForm.controls.proposerAge.setValue(years, { emitEvent: false });
    //   } else {
    //     this.smartFortuneBuilderForm.controls.proposerAge.setValue(0, { emitEvent: false });
    //   }
    // });




    for (let i = this.minPolicyterm; i <= this.maxPolicyterm; i++)
      this.policyTermList.push(i.toString());

    this.smartFortuneBuilderForm.controls.policyTerm.addValidators([
      Validators.required,
      this.validatePolicyTerm.bind(this),
    ]);
    this.smartFortuneBuilderForm.controls.planType.valueChanges.subscribe(
      (val: any) => {
        switch (val) {
          case "Single":
            this.minPremLimit = 65000;
            this.SAMF = 1.25;
            this.minPolicyterm = 5;
            this.minRiderTerm = 2;
            this.maxRiderTerm = this.smartFortuneBuilderForm.value.policyTerm;
            // this.minRiderPPt = 1;
            // this.maxRiderPPT = 1;
            break;
          case "Regular":
            this.minPremLimit = 40000;
            this.SAMF = 10;
            this.minPolicyterm = 15;

            this.minRiderTerm = 15;
            this.maxRiderTerm = 15;
            //  this.minRiderPPt = 15;
            //  this.maxRiderPPT = 15;

            break;
          case "Limited":
            this.minPremLimit = 50000;
            this.SAMF = 10;
            this.minPolicyterm = 15;
            this.minRiderTerm = parseInt(
              this.smartFortuneBuilderForm.value.PPT,
            );
            this.maxRiderTerm = 15;
            // this.minRiderPPt = 1;
            // this.maxRiderPPT = 7;
            break;
        }
        this.policyTermList = [];

        for (let i = this.minPolicyterm; i <= this.maxPolicyterm; i++)
          this.policyTermList.push(i.toString());
        this.smartFortuneBuilderForm.controls.policyTerm.patchValue(
          this.policyTermList[0],
        );
        this.setRiderTerm(this.minRiderTerm, this.maxRiderTerm);

        // this.setRiderPPT(this.minRiderPPt, this.maxRiderPPT);
        // this.setADBRiderTerm(this.minRiderTerm, this.maxRiderTerm);
        // this.setAPPDRiderPT(this.minRiderTerm, this.maxRiderTerm);
      },
    );

    this.smartFortuneBuilderForm.controls.policyTerm.valueChanges.subscribe(
      (value: any) => {
        if (this.smartFortuneBuilderForm.controls.planType.value == "Single") {
          // this.setADBRiderTerm(1, this.maxRiderTerm);
          // this.setAPPDRiderPT(1, this.maxRiderTerm);

          this.setRiderTerm(2, value);
          this.riderPPTList = [1];
        } else if (
          this.smartFortuneBuilderForm.controls.planType.value == "Regular"
        ) {
          // this.setADBRiderTerm(1, this.maxRiderTerm);
          // this.setAPPDRiderPT(1, this.maxRiderTerm);
          // this.setRiderPPT(1,value)

          this.setRiderTerm(value, value);
          this.riderPPTList = [value];
          this.smartFortuneBuilderForm.controls.ADBPPT.setValue(value);
          this.smartFortuneBuilderForm.controls.APPDBPPT.setValue(value);
          // this.smartFortuneBuilderForm.controls.WOPRPPT.setValue(value);
        } else {
          // this.setADBRiderTerm(1, this.maxRiderTerm);
          // this.setAPPDRiderPT(1, this.maxRiderTerm);
          // this.setRiderPPT(1,value)

          this.setRiderTerm(
            parseInt(this.smartFortuneBuilderForm.controls.PPT.value),
            value,
          );
          this.riderPPTList = [this.smartFortuneBuilderForm.controls.PPT.value];
          this.smartFortuneBuilderForm.controls.APPDBPPT.setValue(
            this.smartFortuneBuilderForm.controls.PPT.value,
          );
          this.smartFortuneBuilderForm.controls.ADBPPT.setValue(
            this.smartFortuneBuilderForm.controls.PPT.value,
          );
          // this.smartFortuneBuilderForm.controls.WOPRPPT.setValue(
          //   this.smartFortuneBuilderForm.controls.PPT.value,
          // );
        }
      },
    );

    this.smartFortuneBuilderForm.controls.PPT.valueChanges.subscribe(
      (value: any) => {
        if (this.smartFortuneBuilderForm.controls.planType.value == "Limited") {
          if (value == "15") {
            this.minPolicyterm = 20;
          } else {
            this.minPolicyterm = 15;
          }
        } else {
          this.minPolicyterm = 15;
        }

        this.policyTermList = [];
        for (let i = this.minPolicyterm; i <= this.maxPolicyterm; i++)
          this.policyTermList.push(i.toString());
        this.smartFortuneBuilderForm.controls.policyTerm.patchValue(
          this.policyTermList[0],
        );
        this.riderPPTList = [value];
        this.smartFortuneBuilderForm.controls.ADBPPT.patchValue(value);
        this.smartFortuneBuilderForm.controls.APPDBPPT.patchValue(value);
        // this.smartFortuneBuilderForm.controls.WOPRPPT.patchValue(value);

        if (this.smartFortuneBuilderForm.controls.planType.value == "Limited") {
          this.setRiderTerm(
            parseInt(value),
            this.smartFortuneBuilderForm.controls.policyTerm.value,
          );
          // this.setADBRiderTerm(1, this.smartFortuneBuilderForm.controls.policyTerm.value);
          // this.setAPPDRiderPT(1, this.smartFortuneBuilderForm.controls.policyTerm.value);
        }
      },
    );

    //   this.smartFortuneBuilderForm.controls.ADBPPT.valueChanges.subscribe((value:any)=>{

    //  this.setADBRiderTerm(parseInt(value), parseInt(this.smartFortuneBuilderForm.value.policyTerm));

    //   })

    //   this.smartFortuneBuilderForm.controls.APPDBPPT.valueChanges.subscribe((value:any)=>{

    //     this.setAPPDRiderPT(parseInt(value), parseInt(this.smartFortuneBuilderForm.value.policyTerm));
    //   })

    this.smartFortuneBuilderForm.controls.dob.valueChanges.subscribe(
      (val: any) => {
        // this.LAAge = moment().diff(val, "years");
        this.LAAge = moment.duration(moment().diff(moment(val, "DD/MM/YYYY"))).years();

        if (this.LAAge < 18) {
          this.showProposer = true;
          this.smartFortuneBuilderForm.controls.proposerDOB.setValidators([
            Validators.required,
            this.valProposerAge,
          ]);
        } else {
          this.showProposer = false;
          this.smartFortuneBuilderForm.controls.proposerDOB.clearValidators();
        }
        this.smartFortuneBuilderForm.controls.proposerDOB.updateValueAndValidity();
      },
    );
    // this.smartFortuneBuilderForm.controls.proposerDOB.valueChanges.subscribe(
    //   (val: any) => {
    //     // this.LAAge = moment().diff(val, "years");
    //     this.LAAproposalage = moment.duration(moment().diff(moment(val, "DD-MM-YYYY"))).years();



    //   },
    // );


    this.smartFortuneBuilderForm.controls.isADB.valueChanges.subscribe(
      (val: any) => {
        if (val) {
          this.smartFortuneBuilderForm.addValidators(this.valADB.bind(this));
          this.smartFortuneBuilderForm.controls.ADBTerm.setValidators([
            Validators.required,
          ])
          this.smartFortuneBuilderForm.controls.ADBPPT.setValidators([
            Validators.required,
          ]);
          this.smartFortuneBuilderForm.controls.ADBSumAssured.setValidators([
            Validators.required,
          ]);
        } else {
          this.smartFortuneBuilderForm.removeValidators(this.valADB.bind(this));
          this.smartFortuneBuilderForm.controls.ADBTerm.clearValidators();
          this.smartFortuneBuilderForm.controls.ADBPPT.clearValidators();
          this.smartFortuneBuilderForm.controls.ADBSumAssured.clearValidators();
        }
        this.smartFortuneBuilderForm.controls.ADBTerm.updateValueAndValidity();
        this.smartFortuneBuilderForm.controls.ADBPPT.updateValueAndValidity();
        this.smartFortuneBuilderForm.controls.ADBSumAssured.updateValueAndValidity();
      },
    );

    this.smartFortuneBuilderForm.controls.isAPPDB.valueChanges.subscribe(
      (val: any) => {
        if (val) {
          this.smartFortuneBuilderForm.addValidators(this.valAPPDB.bind(this));
          this.smartFortuneBuilderForm.controls.APPDBTerm.setValidators([
            Validators.required,
          ]);
          this.smartFortuneBuilderForm.controls.APPDBPPT.setValidators([
            Validators.required,
          ]);

          this.smartFortuneBuilderForm.controls.APPDBSumAssured.setValidators([
            Validators.required,
          ]);
        } else {
          this.smartFortuneBuilderForm.removeValidators(
            this.valAPPDB.bind(this),
          );

          this.smartFortuneBuilderForm.controls.APPDBTerm.clearValidators();
          this.smartFortuneBuilderForm.controls.APPDBPPT.clearValidators();
          this.smartFortuneBuilderForm.controls.APPDBSumAssured.clearValidators();
        }
        this.smartFortuneBuilderForm.controls.APPDBTerm.updateValueAndValidity();
        this.smartFortuneBuilderForm.controls.APPDBPPT.updateValueAndValidity();
        this.smartFortuneBuilderForm.controls.APPDBSumAssured.updateValueAndValidity();
      },
    );

    //new rider 



    // this.smartFortuneBuilderForm.controls.isWoPR.valueChanges.subscribe(
    //   (val: any) => {
    //     if (val) {
    //       this.smartFortuneBuilderForm.addValidators(this.valWoPR.bind(this));
    //       this.smartFortuneBuilderForm.controls.WOPRTerm.setValidators([
    //         Validators.required,
    //       ]);
    //       this.smartFortuneBuilderForm.controls.WOPRPPT.setValidators([
    //         Validators.required,
    //       ]);
    //       this.smartFortuneBuilderForm.controls.WOPRSumAssured.setValidators([
    //         Validators.required,
    //       ]);
    //     } else {
    //       this.smartFortuneBuilderForm.removeValidators(
    //         this.valWoPR.bind(this),
    //       );

    //       this.smartFortuneBuilderForm.controls.WOPRTerm.clearValidators();
    //       this.smartFortuneBuilderForm.controls.WOPRPPT.clearValidators();
    //       this.smartFortuneBuilderForm.controls.WOPRSumAssured.clearValidators();
    //     }
    //     this.smartFortuneBuilderForm.controls.WOPRTerm.updateValueAndValidity();
    //     this.smartFortuneBuilderForm.controls.WOPRPPT.updateValueAndValidity();
    //     this.smartFortuneBuilderForm.controls.WOPRSumAssured.updateValueAndValidity();
    //   },
    // );

    //new rider
  }

  valPercentage(control: AbstractControl) {
    const value = parseFloat(control.value);
    if (!Number.isInteger(value)) {
      return { decimelErr: true };
    } else return null;
  }

  valAge(control: AbstractControl) {
    // this.LAAge = moment().diff(control.value, "years");
    this.LAAge = moment.duration(moment().diff(moment(control.value, "DD/MM/YYYY"))).years();
    if (
      this.LAAge < this.minAgeAllowed ||
      this.LAAge > this.maxAgeAllowed ||
      this.LAAge == null
    ) {
      return { dobErr: true };
    } else return null;
  }

  // valProposerAge(control: AbstractControl) {
  //   const LAAge = moment().diff(control.value, "years");

  //   if (LAAge < 18 || LAAge == null) {
  //     return { proposerDOBErr: true };
  //   }
  //   return null;
  // }
  valProposerAge(control: AbstractControl) {
    const LAAproposalage = moment().diff(control.value, "years");

    if (LAAproposalage < 18 || LAAproposalage == null) {
      return { proposerDOBErr: true };
    }
    return null;
  }

  validatePolicyTerm = (control: AbstractControl) => {
    let form = this.smartFortuneBuilderForm.value;

    if (form.planType == "Single") {
      this.minPolicyterm = 5;
    } else if (form.planType == "Limited") {
      if (form.PPT == "15") {
        this.minPolicyterm = 20;
      } else {
        this.minPolicyterm = 15;
      }
    } else if (form.planType == "Limited") {
      this.minPolicyterm = 15;
    }

    if (
      control.value < this.minPolicyterm ||
      control.value > this.maxPolicyterm
    ) {
      this.policyTermMessage = `${this.minPolicyterm} to ${this.maxPolicyterm}`;
      if (
        control.value < this.minPolicyterm ||
        control.value > this.maxPolicyterm
      ) {
        return { policyTermErr: true };
      }
      return null;
    }
    return null;
  };

  // mutipleof(control: AbstractControl) {
  //   var parts = control.value.toString().split(",");
  //   var val = parts.join("");
  //   //Min max logic
  //   if (!isNaN(Number(val))) {
  //     var numberValue = Number(val);

  //     if (numberValue % 100 != 0 || numberValue == 0) {
  //       return { multipleErr: true };
  //     }
  //     return null;
  //   }
  //   return { invalidInput: true };
  // }

  minmax(val: any) {
    var parts = this.smartFortuneBuilderForm.value
      .premiumAmountText!.toString()
      .split(",");
    val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < this.minPremLimit || numberValue > this.maxPremLimit) {
        this.smartFortuneBuilderForm.controls.premiumAmount.setValue(
          this.minPremLimit,
        );
        this.smartFortuneBuilderForm.controls.premiumAmountText.setValue(
          this.showText(this.minPremLimit),
        );
      } else {
        this.smartFortuneBuilderForm.controls.premiumAmount.setValue(
          numberValue,
        );
        this.smartFortuneBuilderForm.controls.premiumAmountText.setValue(
          this.showText(numberValue),
        );
      }
    } else {
      this.smartFortuneBuilderForm.controls.premiumAmount.setValue(
        this.minPremLimit,
      );
      this.smartFortuneBuilderForm.controls.premiumAmountText.setValue(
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
    this.smartFortuneBuilderForm.controls.premiumAmountText.setValue(
      val == 0 ? 0 : this.onlyNumber,
    );

    return val == 0 ? 0 : this.onlyNumber;
  }

  valMaturity(group: AbstractControl) {
    // const age = this.LAAge
    const maturityAge = this.LAAge + parseInt(group.value.policyTerm);
    if (maturityAge > 70 || maturityAge < 18) {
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
    let BluechipFund = group.value.BluechipFund;

    let totalAllocation =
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
      BluechipFund;
    if (totalAllocation !== 100) {
      return { totalAllocationError: true };
    }
    return null;
  }

  setRiderTerm(min: any, max: any) {
    this.riderTermList = [];

    for (let index = min; index <= max; index++) {
      this.riderTermList.push(index);
    }

    this.smartFortuneBuilderForm.controls.ADBTerm.setValue(
      this.riderTermList[0],
    );

    this.smartFortuneBuilderForm.controls.APPDBTerm.setValue(
      this.riderTermList[0],
    );
    this.smartFortuneBuilderForm.controls.WOPRTerm.setValue(
      this.riderTermList[0],
    );


  }

  getSumAssured(premium: any, planType: any) {
    if (planType == "Single") {
      this.sumAssured = 1.25 * parseInt(premium);
    } else {
      this.sumAssured = 10 * parseInt(premium);
    }
    return this.sumAssured;
  }

  valADB(group: AbstractControl) {
    var ADBTerm = parseInt(group.value.ADBTerm);
    var ADBPPT = parseInt(group.value.ADBPPT);
    var ADBSA = parseInt(group.value.ADBSumAssured);
    var isADB = group.value.isADB;
    var sumAssured = this.getSumAssured(
      this.smartFortuneBuilderForm.value.premiumAmount,
      this.smartFortuneBuilderForm.value.planType,
    );
    this.maxADBRiderLimit = Math.min(20000000, Math.round(sumAssured * 3));

    if (isADB) {
      if (ADBTerm > 75 - this.age) {
        return { ADBTermErr: true };
      } else if (
        ADBSA < this.minRiderLimit ||
        ADBSA > this.maxADBRiderLimit ||
        Number.isNaN(ADBSA)
      ) {
        return { ADBSAMinMaxErr: true };
      }
    }

    return null;
  }

  valAPPDB(group: AbstractControl) {
    var APPDBTerm = parseInt(group.value.APPDBTerm);
    var APPDBPPT = parseInt(group.value.APPDBPPT);
    var APPDBSA = parseInt(group.value.APPDBSumAssured);
    var sumAssured = this.getSumAssured(
      this.smartFortuneBuilderForm.value.premiumAmount,
      this.smartFortuneBuilderForm.value.planType,
    );
    this.maxAPPDBRiderLimit = Math.min(15000000, Math.round(sumAssured));
    var isAPPDB = group.value.isAPPDB;
    if (isAPPDB) {
      if (APPDBTerm > 75 - this.age) {
        return { APPDBTermErr: true };
      } else if (
        APPDBSA < this.minRiderLimit ||
        APPDBSA > this.maxAPPDBRiderLimit ||
        Number.isNaN(APPDBSA)
      ) {
        return { APPDBSAMinMaxErr: true };
      }
      // else if (APPDBSA % 1000 != 0) {
      //   return { APPDBSADivisbleErr: true };
      // }
    }
    return null;
  }

  ///new rider

  // valWoPR(group: AbstractControl) {
  //   var WOPRTerm = parseInt(group.value.WOPRTerm);
  //   var WOPRPPT = parseInt(group.value.WOPRPPT);
  //   var WOPRSA = parseInt(group.value.WOPRSumAssured);
  //   var sumAssured = this.getSumAssured(
  //     this.smartFortuneBuilderForm.value.premiumAmount,
  //     this.smartFortuneBuilderForm.value.planType,
  //   );
  //   this.maxWOPRRiderLimit = Math.min(15000000, Math.round(sumAssured));
  //   var isWoPR = group.value.isWoPR;
  //   if (isWoPR) {
  //     if (WOPRTerm > 75 - this.age) {
  //       return { WOPRTermErr: true };
  //     } else if (
  //       WOPRSA < this.minRiderLimit ||
  //       WOPRSA > this.maxWOPRRiderLimit ||
  //       Number.isNaN(WOPRSA)
  //     ) {
  //       return { WOPRSAMinMaxErr: true };
  //     }
  //     // else if (WOPRSA % 1000 != 0) {
  //     //   return { WOPRSADivisbleErr: true };
  //     // }
  //   }
  //   return null;
  // }

  ///new rider

  validateForm() {
    this.smartFortuneBuilderForm.markAllAsTouched();

    if (this.smartFortuneBuilderForm.valid) {
      this.calculatePremiumAPICall();
    }
  }

  //proposaldaet
  //proposal date
  // validateProposalDate(control: AbstractControl) {
  //   if (!control.value) {
  //     return { proposalDateErr: true };
  //   }
  //   return null;
  // }
  //   calculatePremiumAPICall() {
  //     const form = this.smartFortuneBuilderForm.value;
  //     // const proposerAge = moment().diff(form.proposerDOB, "years");

  //         const proposerAgeValue = moment().diff(form.proposerDOB, "years");
  // const proposerAge = proposerAgeValue ? Number(proposerAgeValue) : form.age;
  //     console.log()
  //     // let proposerDOB=moment(form.proposerDOB).format("DD/MM/YYYY");
  //     // console.log(proposerDOB)

  //     const proposalDate = form.proposerDOB
  //       ? moment(form.proposerDOB).format("DD/MM/YYYY")
  //       : form.dob;
  //     console.log(proposalDate)
  //     let serviceName = this.servList.apiNameList.smartFortuneBuilder;

  //     form.PPT = form.planType == "Regular" ? form.policyTerm : form.PPT;

  //     let xmlBodyParam = `
  //     <${serviceName} xmlns="http://tempuri.org/">
  //       <isStaff>${form.staffDiscount}</isStaff>
  //       <age>${this.LAAge}</age>
  //       <gender>${form.gender}</gender>
  //       <plan>${form.planType}</plan>
  //       <channel></channel>
  //       <premFreqMode>${form.planType !== "Single" ? form.premiumFrequency : "Single"
  //       }</premFreqMode>
  //       <premPayingTerm>${form.planType != "Single" ? form.PPT : 1}</premPayingTerm>
  // <proposerAge>${this.LAAge! < 18 ? proposerAge :this.LAAge}</proposerAge>
  //     <proposalDate>${proposalDate}</proposalDate>

  // <proposerGender>${form.proposerGender}</proposerGender>
  //       <policyTerm>${form.policyTerm}</policyTerm>
  //       <premiumAmount>${form.premiumAmount}</premiumAmount>
  //       <SAMF>${this.SAMF}</SAMF>
  //       <noOfYrElapsed>${form.policyTerm}</noOfYrElapsed>
  //       <perInvEquityFund>${form.equityFund}</perInvEquityFund>
  //       <perInvEquityOptimiserFund>${form.equityOptimiserFund
  //       }</perInvEquityOptimiserFund>
  //       <perInvgrowthFund>${form.growthFund}</perInvgrowthFund>
  //       <perInvBalancedFund>${form.balancedFund}</perInvBalancedFund>
  //       <perInvBondFund>${form.bondFund}</perInvBondFund>
  //       <perInvMoneyMarketFund>${form.moneyMarketFund}</perInvMoneyMarketFund>
  //       <perInvTop300Fund>${form.top300Fund}</perInvTop300Fund>
  //       <perInvBondOptimiserFund>${form.bondOptimiserFund}</perInvBondOptimiserFund>
  //       <perInvMidcapFund>${form.midcapFund}</perInvMidcapFund>
  //       <perInvPureFund>${form.pureFund}</perInvPureFund>
  //       <perInvCorpBondFund>${form.corporateBondFund}</perInvCorpBondFund>
  //       <perInvBlueChipFund>${form.BluechipFund}</perInvBlueChipFund>
  //       <isADB>${form.isADB}</isADB>
  //       <ADBTerm>${form.isADB ? form.ADBTerm : ""}</ADBTerm>
  //       <ADB_SA>${form.isADB ? form.ADBSumAssured : ""}</ADB_SA>
  //       <isAPPDB>${form.isAPPDB}</isAPPDB>
  //       <APPDBTerm>${form.isAPPDB ? form.APPDBTerm : ""}</APPDBTerm>
  //       <APPDB_SA>${form.isAPPDB ? form.APPDBSumAssured : ""}</APPDB_SA>
  //       <state>${form.state}</state>
  //       <isWop>${form.isWoPR}</isWop>
  //       <policyTerm_WOP>${form.isWoPR ? form.WOPRTerm : ""}</policyTerm_WOP>
  //     </${serviceName}>`;
  //     // <ADBppt>${form.isADB ? form.ADBPPT : ""}</ADBppt>
  //     // <APPDBppt>${form.isAPPDB ? form.APPDBPPT : ""}</APPDBppt>
  //     //<KFC>false</KFC>

  //     let staffDiscount = "";
  //     if (form.staffDiscount === "true") {
  //       staffDiscount = "Yes";
  //     } else {
  //       staffDiscount = "No";
  //     }

  //     let formInputsByUser = {
  //       staffDiscount: staffDiscount,
  //       ageEntry: this.LAAge,
  //       gender: form.gender,
  //       proposerGender: this.LAAge < 18 ? form.proposerGender : form.gender,
  //       proposerAge: this.LAAge! < 18 ? proposerAge : this.LAAge,
  //       // proposerAge: isNaN(this.LAAproposalage) || this.LAAproposalage == null ? 0 : this.LAAproposalage,
  //       // proposerDOB:form.proposerDOB?form.proposerDOB : ""
  //       proposerDOB: proposalDate,
  //       frequency: form.planType !== "Single" ? form.premiumFrequency : "Single",
  //       plan: form.planType,
  //       premiumPayingTerm: form.planType == "Single" ? "1" : form.PPT,
  //       policyTerm: form.policyTerm,
  //       premiumAmount: form.premiumAmount!,
  //       percentBalancedFund: form.balancedFund,
  //       percentBondFund: form.bondFund,
  //       percentMoneyMarketFund: form.moneyMarketFund,
  //       percentTop300Fund: form.top300Fund,
  //       percentEquityFund: form.equityFund,
  //       percentEquityOptimiserFund: form.equityOptimiserFund,
  //       percentGrowthFund: form.growthFund,
  //       percentBondOptimiserFund: form.bondOptimiserFund,
  //       percentMidCapFund: form.midcapFund,
  //       percentPureFund: form.pureFund,
  //       percentBluechipFund: form.BluechipFund,
  //       percentCorporateBondFund: form.corporateBondFund,
  //       isADB: form.isADB,
  //       adbRiderTerm: form.isADB ? form.ADBTerm : "",
  //       adbRiderPPT: form.isADB ? form.ADBPPT : "",
  //       adbSumAssured: form.isADB ? form.ADBSumAssured : "",
  //       isAPPDBRider: form.isAPPDB,
  //       appdbRiderTerm: form.isAPPDB ? form.APPDBTerm : "",
  //       appdbRiderPPT: form.isAPPDB ? form.APPDBPPT : "",
  //       appdbSumAssured: form.isAPPDB ? form.APPDBSumAssured : "",
  //       // isWoPRRider: form.isWoPR,
  //       // woprRiderTerm: form.isWoPR ? form.WOPRTerm : "",
  //       // woprRiderPPT: form.isWoPR ? form.WOPRPPT : "",
  //       // woprSumAssured: form.isWoPR ? form.WOPRSumAssured : "",
  //     };
  //     console.log("testing", formInputsByUser)
  calculatePremiumAPICall() {
    const form = this.smartFortuneBuilderForm.value;
    const proposerAge = moment().diff(moment(form.proposerDOB, "dd/MM/YYYY"), 'years');

    let serviceName = this.servList.apiNameList.smartFortuneBuilder;

    form.PPT = form.planType == 'Regular' ? form.policyTerm : form.PPT;

    let xmlBodyParam = `
    <${serviceName} xmlns="http://tempuri.org/">
      <isStaff>${form.staffDiscount}</isStaff>
      <age>${this.LAAge}</age>
      <str_kerla_discount>false</str_kerla_discount>
      <gender>${form.gender}</gender>
      <plan>${form.planType}</plan>
      <channel></channel>
      <premFreqMode>${form.planType !== 'Single' ? form.premiumFrequency : 'Single'
      }</premFreqMode>
      <premPayingTerm>${form.planType != 'Single' ? form.PPT : 1}</premPayingTerm>
      <proposerAge>${this.LAAge < 18 ? proposerAge : 0}</proposerAge>
      <policyTerm>${form.policyTerm}</policyTerm>
      <premiumAmount>${form.premiumAmount}</premiumAmount>
      <SAMF>${this.SAMF}</SAMF>
      <noOfYrElapsed>${form.policyTerm}</noOfYrElapsed>
      <perInvEquityFund>${form.equityFund}</perInvEquityFund>
      <perInvEquityOptimiserFund>${form.equityOptimiserFund
      }</perInvEquityOptimiserFund>
      <perInvgrowthFund>${form.growthFund}</perInvgrowthFund>
      <perInvBalancedFund>${form.balancedFund}</perInvBalancedFund>
      <perInvBondFund>${form.bondFund}</perInvBondFund>
      <perInvMoneyMarketFund>${form.moneyMarketFund}</perInvMoneyMarketFund>
      <perInvTop300Fund>${form.top300Fund}</perInvTop300Fund>
      <KFC>false</KFC>
      <perInvBondOptimiserFund>${form.bondOptimiserFund}</perInvBondOptimiserFund>
      <perInvMidcapFund>${form.midcapFund}</perInvMidcapFund>
      <perInvPureFund>${form.pureFund}</perInvPureFund>
      <perInvCorpBondFund>${form.corporateBondFund}</perInvCorpBondFund>
      <perInvBlueChipFund>${form.BluechipFund}</perInvBlueChipFund>
      <isADB>${form.isADB}</isADB>
      <ADBTerm>${form.isADB ? form.ADBTerm : ''}</ADBTerm>
      <ADBppt>${form.isADB ? form.ADBPPT : ''}</ADBppt>
      <ADB_SA>${form.isADB ? form.ADBSumAssured : ''}</ADB_SA>
      <isAPPDB>${form.isAPPDB}</isAPPDB>
      <APPDBTerm>${form.isAPPDB ? form.APPDBTerm : ''}</APPDBTerm>
      <APPDBppt>${form.isAPPDB ? form.APPDBPPT : ''}</APPDBppt>
      <APPDB_SA>${form.isAPPDB ? form.APPDBSumAssured : ''}</APPDB_SA>
    </${serviceName}>`;

    let staffDiscount = '';
    if (form.staffDiscount === 'true') {
      staffDiscount = 'Yes';
    } else {
      staffDiscount = 'No';
    }

    let formInputsByUser = {
      staffDiscount: staffDiscount,
      ageEntry: this.LAAge,
      gender: form.gender,
      proposerGender: this.LAAge < 18 ? form.proposerGender : form.gender,
      proposerAge: this.LAAge < 18 ? proposerAge : this.LAAge,
      frequency: form.planType !== 'Single' ? form.premiumFrequency : 'Single',
      plan: form.planType,
      premiumPayingTerm: form.planType == 'Single' ? '1' : form.PPT,
      policyTerm: form.policyTerm,
      premiumAmount: form.premiumAmount!,
      percentBalancedFund: form.balancedFund,
      percentBondFund: form.bondFund,
      percentMoneyMarketFund: form.moneyMarketFund,
      percentTop300Fund: form.top300Fund,
      percentEquityFund: form.equityFund,
      percentEquityOptimiserFund: form.equityOptimiserFund,
      percentGrowthFund: form.growthFund,
      percentBondOptimiserFund: form.bondOptimiserFund,
      percentMidCapFund: form.midcapFund,
      percentPureFund: form.pureFund,
      percentBluechipFund: form.BluechipFund,
      percentCorporateBondFund: form.corporateBondFund,
      isADB: form.isADB,
      adbRiderTerm: form.isADB ? form.ADBTerm : '',
      adbRiderPPT: form.isADB ? form.ADBPPT : '',
      adbSumAssured: form.isADB ? form.ADBSumAssured : '',

      isAPPDBRider: form.isAPPDB,
      appdbRiderTerm: form.isAPPDB ? form.APPDBTerm : '',
      appdbRiderPPT: form.isAPPDB ? form.APPDBPPT : '',
      appdbSumAssured: form.isAPPDB ? form.APPDBSumAssured : '',
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    console.log(formInputsByUser, inputObj)
    this.premCalc
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.errormsg.emit("Something went wrong. Please try again later.");
          return;
        } else if (typeof response === "object") {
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
    this.smartFortuneBuilderForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
