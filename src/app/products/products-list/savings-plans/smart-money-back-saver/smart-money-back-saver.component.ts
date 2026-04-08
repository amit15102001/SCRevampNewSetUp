import {
  Component,
  EventEmitter,
  HostListener,
  Output,
  ViewChild,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors,
} from "@angular/forms";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { SessionStorageService } from "../../../../shared/services/web-storage/session-storage.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-money-back-saver",
  standalone: false,
  templateUrl: "./smart-money-back-saver.component.html",
  styleUrl: "./smart-money-back-saver.component.css",
})
export class SmartMoneyBackSaverComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  @Output() errormsg = new EventEmitter();

  @Output() productObject = new EventEmitter();

  @Output() scrollDown = new EventEmitter();

  moment = moment;

  OnlyNumber: any = "2,00,00,000";

  sum: number = 20000000;

  proposerAge: number;

  minAgeLimit = 0;

  maxAgeLimit = 45;

  minPolicyLimit = 20;

  maxPolicyLimit = 25;

  age = 0;

  minRiderTermLimit = 8;

  maxRiderTermLimit = 10;

  minSALimit = 300000;

  maxSALimit = 10000000000;

  smokerMaxSumAssured = 9900000;

  minADBSALimit = 50000;

  maxADBSALimit = 20000000;

  minATPDBSALimit = 50000;

  maxATPDBSALimit = 15000000;

  minPTLimit = 10;

  maxPTLimit = 78;

  math = Math;

  ppt: any = [7, 10, 12];

  wholeLifeOptionList = ["Whole life", "Other than Whole life"];

  PPOList: any[] = ["Regular"];

  // PPOList: any[] = ["LPPT"];

  premiumFrequencyList = ["Yearly", "Half-Yearly", "Monthly"];

  deathBenifitPaymentList = [
    "Lump sum",

    "Monthly Installments",

    "Lumpsum + Monthly Installments",
  ];

  policyTermList: any[] = [];

  riderTermList: any[] = [];

  premiumPaymentTermList: any[] = [7, 10, 12];

  showSuccess: boolean = false;

  successJson: any;

  isLAMinor: any;

  formInputsByUser: any;

  currentSlide: number = 0;

  showScrollToTop = false;

  obj: any;
  channelDetailsList = [
    "Individual Agents",
    "Corporate Agents",
    "Broker",
    "Direct Marketing",
    "Online Channel",
    "Insurance Marketing Firms(IMF)",
    "Web Aggregators",
  ];

  public smartMoneyBackSaverForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", [Validators.required]),

      gender: new FormControl("Male", [Validators.required]),

      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),

      channelDetails: new FormControl("Individual Agents"),

      PPO: new FormControl("Regular"),

      premiumFrequency: new FormControl("", [Validators.required]),

      policyTerm: new FormControl("", [
        Validators.required,

        this.validatePolicyTerm.bind(this),
      ]),

      PPT: new FormControl(0, [Validators.required]),

      sumAssured: new FormControl(this.minSALimit, [Validators.required]),
      sumAssuredText: new FormControl(this.showText(this.minSALimit), [
        Validators.required,
        this.sumasuurelimitRange.bind(this),
      ]),

      proposerDOB: new FormControl("", [
        Validators.required,
        this.valProposerAge.bind(this),
      ]),
      proposerGender: new FormControl("Male"),
      isADB: new FormControl(false),

      adbRiderTerm: new FormControl(""),

      adbSumAssured: new FormControl(""),

      isATPDB: new FormControl(false),

      atpdbRiderTerm: new FormControl(""),

      atpdbSumAssured: new FormControl(""),
    },

    {
      validators: [
        this.maturityValidation,
        this.valSA.bind(this),
        this.valAPPD.bind(this),
        // this.valTermRider.bind(this),
      ],
    }
  );

  productCat: any;

  productDetails: any;

  isMobile: any;
  maxADBSALimitd: number;
  maxATPDBSALimitd: number;

  constructor(
    public premCalc: PremiumCalculatorService,

    private servList: ServiceListService,

    private productData: ProductDataService,

    public deviceVerificationService: DeviceVerificationService,

    private sessionStorageService: SessionStorageService
  ) {}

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

  ngOnInit() {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans"
    )[0];

    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "4D"
    )[0];

    for (let i = this.minPolicyLimit; i <= this.maxPolicyLimit; i++) {
      this.policyTermList.push(i);
    }

    this.setRiderTermList(this.minRiderTermLimit, this.maxRiderTermLimit);

    this.smartMoneyBackSaverForm.controls.policyTerm.valueChanges.subscribe(
      (policyTerm) => {
        this.premiumPaymentTermList = [];
        console.log("policccc", policyTerm);

        if (policyTerm !== null) {
          const policyTermNumber = Number(policyTerm);

          if (this.smartMoneyBackSaverForm.controls.PPO.value === "LPPT") {
            if (policyTermNumber >= 15 && policyTermNumber <= 19) {
              this.premiumPaymentTermList = [7];
            } else if (policyTermNumber >= 20) {
              this.premiumPaymentTermList = [7, 10, 12];
            } else {
              this.premiumPaymentTermList = [];
            }
            // if (policyTermNumber >=15) {
            //   this.premiumPaymentTermList = [7, 10, 12];
            // }
            // else {
            //   this.premiumPaymentTermList = [7, 10, 12];
            // }
          } else {
            this.premiumPaymentTermList.push(policyTermNumber);
          }

          // neww one

          //  this.smartMoneyBackSaverForm.controls.PPT.patchValue(0);

          // this.updateADBValidators();
        }

        this.smartMoneyBackSaverForm.controls.PPT.patchValue(0);
      }
    );
    this.smartMoneyBackSaverForm.get("PPO")?.valueChanges.subscribe(() => {
      this.smartMoneyBackSaverForm
        .get("sumAssuredText")
        ?.updateValueAndValidity();
    });
    this.smartMoneyBackSaverForm
      .get("sumAssuredText")
      ?.setValidators(this.sumasuurelimitRange(this.smartMoneyBackSaverForm));
    this.smartMoneyBackSaverForm.controls.PPO.valueChanges.subscribe(
      (value) => {
        this.riderTermList = [];
        this.premiumPaymentTermList = [];

        // if (value == "LPPT") {
        //   this.premiumPaymentTermList = [7, 10, 12];
        //   this.minSALimit = 200000;
        //   this.showText(this.minSALimit);
        //   this.smartMoneyBackSaverForm.controls.sumAssured.setValue(
        //     this.minSALimit
        //   );
        // }

        if (value == "Regular") {
          this.riderTermList.push(
            this.smartMoneyBackSaverForm.controls.policyTerm.value,
          );
          this.premiumPaymentTermList.push(this.smartMoneyBackSaverForm.controls.policyTerm.value);
          // this.smartMoneyBackSaverForm.controls.PPT.patchValue(1);
          this.minSALimit = 300000;
          this.showText(this.minSALimit);
          this.smartMoneyBackSaverForm.controls.sumAssured.setValue(this.minSALimit);
        }
      }
    );

    // this.smartMoneyBackSaverForm.controls.PPT.valueChanges.subscribe((value) => {
    //   console.log("vakue",value);
    //   this.riderTermList = [];

    //   for (
    //     let i = Number(value);
    //     i <= Number(this.smartMoneyBackSaverForm.controls.policyTerm.value);
    //     i++
    //   ) {

    //     this.riderTermList.push(i);
    //   }

    //   console.log("aaa",this.smartMoneyBackSaverForm.controls.PPT.value,this.smartMoneyBackSaverForm.controls.PPO.value);

    //   if(value == 15 && this.smartMoneyBackSaverForm.controls.PPO.value == "LPPT"){
    //     this.policyTermList=[];
    // for (let i = 20; i <= this.maxPolicyLimit; i++) {
    //   this.policyTermList.push(i);
    // }
    //   }else{
    //      this.policyTermList=[];
    // for (let i = this.minPolicyLimit; i <= this.maxPolicyLimit; i++) {
    //   this.policyTermList.push(i);
    // }
    //   }

    // })

    this.smartMoneyBackSaverForm.controls.PPT.valueChanges.subscribe(
      (value) => {
        console.log("PPT selected:", value);

        this.riderTermList = [];

        for (
          let i = Number(value);
          i <= Number(this.smartMoneyBackSaverForm.controls.policyTerm.value);
          i++
        ) {
          this.riderTermList.push(i);
        }

        this.policyTermList = [];

        if (this.smartMoneyBackSaverForm.controls.PPO.value === "LPPT") {
          if (value == 7) {
            for (let i = 15; i <= this.maxPolicyLimit; i++) {
              this.policyTermList.push(i);
            }
          } else if (value == 10) {
            for (let i = 20; i <= this.maxPolicyLimit; i++) {
              this.policyTermList.push(i);
            }
          } else if (value == 12) {
            for (let i = 20; i <= this.maxPolicyLimit; i++) {
              this.policyTermList.push(i);
            }
          } else {
            for (let i = this.minPolicyLimit; i <= this.maxPolicyLimit; i++) {
              this.policyTermList.push(i);
            }
          }
        } else {
          this.policyTermList = [];
          for (let i = this.minPolicyLimit; i <= this.maxPolicyLimit; i++) {
            this.policyTermList.push(i);
          }
        }

        console.log("Updated PolicyTermList:", this.policyTermList);
      }
    );

    // this.smartMoneyBackSaverForm.get("dob")?.valueChanges.subscribe((response: any) => {
    //   console.log("dob:", response);
    //   const inputDate = moment(response, "DD/MM/YYYY", true);
    //   const today = moment();
    //   const dobMoment = moment(response, "DD/MM/YYYY");

    //   const duration = moment.duration(today.diff(dobMoment));
    //   const ageInYears = duration.years();
    //   const ageInMonths = duration.months();
    //   const ageInDays = duration.days();
    //   this.age = ageInYears;

    //   console.log("Age:", this.age, "Months:", ageInMonths, "Days:", ageInDays);

    //   const isMinor = ageInYears < 18;
    //   const isNewBorn = ageInYears === 0 && ageInMonths === 0 && ageInDays < 30;

    //   if (isMinor && !isNewBorn && inputDate.isValid()) {
    //     this.isLAMinor = "Show";
    //     this.smartMoneyBackSaverForm.controls.proposerDOB.setValidators(this.valProposerAge);
    //     this.smartMoneyBackSaverForm.controls.proposerDOB.updateValueAndValidity();
    //   } else {
    //     this.isLAMinor = "";
    //     this.smartMoneyBackSaverForm.controls.proposerDOB.clearValidators();
    //     this.smartMoneyBackSaverForm.controls.proposerDOB.updateValueAndValidity();
    //   }
    // });
    this.smartMoneyBackSaverForm
      .get("dob")
      ?.valueChanges.subscribe((response: any) => {
        console.log("dob:", response);
        const inputDate = moment(response, "DD/MM/YYYY", true);
        const today = moment();
        const dobMoment = moment(response, "DD/MM/YYYY");

        const duration = moment.duration(today.diff(dobMoment));
        const ageInYears = duration.years();
        const ageInMonths = duration.months();
        const ageInDays = duration.days();
        this.age = ageInYears;

        console.log(
          "Age:",
          this.age,
          "Months:",
          ageInMonths,
          "Days:",
          ageInDays
        );

        const isMinor = ageInYears < 18;
        const isNewBorn =
          ageInYears === 0 && ageInMonths === 0 && ageInDays < 30;

        if (isMinor && !isNewBorn && inputDate.isValid()) {
          this.isLAMinor = "Show";
          this.smartMoneyBackSaverForm.controls.proposerDOB.setValidators(
            this.valProposerAge
          );
          this.smartMoneyBackSaverForm.controls.proposerDOB.updateValueAndValidity();

          this.smartMoneyBackSaverForm.patchValue(
            {
              isADB: false,
              adbRiderTerm: "",
              adbSumAssured: "",
              isATPDB: false,
              atpdbRiderTerm: "",
              atpdbSumAssured: "",
            },
            { emitEvent: false }
          );

          this.smartMoneyBackSaverForm.controls.adbRiderTerm.clearValidators();
          this.smartMoneyBackSaverForm.controls.adbSumAssured.clearValidators();
          this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.clearValidators();
          this.smartMoneyBackSaverForm.controls.atpdbSumAssured.clearValidators();
          this.smartMoneyBackSaverForm.controls.adbRiderTerm.updateValueAndValidity();
          this.smartMoneyBackSaverForm.controls.adbSumAssured.updateValueAndValidity();
          this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.updateValueAndValidity();
          this.smartMoneyBackSaverForm.controls.atpdbSumAssured.updateValueAndValidity();
        } else {
          this.isLAMinor = "";
          this.smartMoneyBackSaverForm.controls.proposerDOB.clearValidators();
          this.smartMoneyBackSaverForm.controls.proposerDOB.updateValueAndValidity();
        }
      });

    this.smartMoneyBackSaverForm
      .get("proposerDOB")
      ?.valueChanges.subscribe(
        (response: any) =>
          (this.proposerAge = moment().diff(
            moment(response, "DD/MM/YYYY"),
            "years"
          ))
      );
    ///new
    // this.smartMoneyBackSaverForm.controls.isADB.valueChanges.subscribe((val) => {
    //   this.smartMoneyBackSaverForm.controls.sumAssured.updateValueAndValidity();
    //   if (val) {
    //     this.smartMoneyBackSaverForm.controls.adbSumAssured.setValidators([
    //       Validators.required,
    //       this.valSA.bind(this),
    //     ]);
    //     //  this.smartMoneyBackSaverForm.controls.adbRiderTerm.setValidators(
    //     // );

    //   } else {
    //     this.smartMoneyBackSaverForm.controls.adbSumAssured.clearValidators();
    //     this.smartMoneyBackSaverForm.controls.adbRiderTerm.clearValidators();
    //   }
    //   this.smartMoneyBackSaverForm.controls.adbSumAssured.updateValueAndValidity();
    // });

    // this.smartMoneyBackSaverForm.controls.isATPDB.valueChanges.subscribe((val) => {
    //   this.smartMoneyBackSaverForm.controls.sumAssured.updateValueAndValidity();
    //   if (val) {
    //     this.smartMoneyBackSaverForm.controls.atpdbSumAssured.setValidators([
    //       Validators.required,
    //       this.valAPPD.bind(this),
    //     ]);

    //   } else {
    //     this.smartMoneyBackSaverForm.controls.atpdbSumAssured.clearValidators();
    //     this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.clearValidators();
    //   }
    //   this.smartMoneyBackSaverForm.controls.atpdbSumAssured.updateValueAndValidity();
    // });
    // Reset ADB Rider Term whenever policyTerm changes
    this.smartMoneyBackSaverForm.controls.policyTerm.valueChanges.subscribe(
      () => {
        this.smartMoneyBackSaverForm.controls.adbRiderTerm.reset();
        this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.reset();
      }
    );
  }

  get f() {
    return this.smartMoneyBackSaverForm.controls;
  }
  valProposerAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    // new
    const parts = control.value.split("/");
    if (parts.length < 3 || parts[2].length < 4) {
      // Year not complete yet → don't trigger validation
      return null;
    }

    if (!inputDate.isValid()) {
      return { dobErrp: true };
    }

    const age = moment().diff(inputDate, "years");
    if (age < 18) {
      return { dobErrp: true };
    }

    return null;
  }
  valAge(control: AbstractControl) {
    if (!control.value) return null;

    if (this.smartMoneyBackSaverForm?.controls?.PPO?.value === "Regular") {
      this.maxAgeLimit = 45;
    } else {
      this.maxAgeLimit = 55;
    }
    // new
    const parts = control.value.split("/");
    if (parts.length < 3 || parts[2].length < 4) {
      // Year not complete yet → don't trigger validation
      return null;
    }

    const today = moment();
    const inputDate = moment(control.value, "DD/MM/YYYY", true);

    if (!inputDate.isValid() || inputDate.isAfter(today)) {
      // Invalid date format or future date
      return { dobErr: true };
    }

    const ageYears = today.diff(inputDate, "years");
    const ageMonths = today.diff(inputDate, "months");
    const ageDays = today.diff(inputDate, "days");

    if (
      (ageDays < 30 && ageMonths === 0 && ageYears === 0) || // Less than 30 days old
      ageYears > this.maxAgeLimit ||
      ageYears == null ||
      isNaN(ageYears)
    ) {
      return { dobErr: true };
    }

    return null;
  }

  maturityValidation(group: AbstractControl) {
    const date = group.get("dob")?.value;
    const term = group.get("policyTerm")?.value;

    if (!date || !term) return null;

    const dob = moment(date, "DD/MM/YYYY", true);
    if (!dob.isValid()) return { maturityAgeErrId: true };

    // Correct way to calculate age in years
    const ageAtEntry = moment().diff(dob, "years");

    // Maturity age = current age + policy term
    const maturityAge = ageAtEntry + Number(term);
    console.log("maturity age", maturityAge);

    if (maturityAge < 18 || maturityAge > 70) {
      return { maturityAgeErrId: true };
    }

    return null;
  }
  //validation for appd rider

  valAPPD(group: AbstractControl) {
    if (group.value.isATPDB) {
      console.log("mmmm", this.maxATPDBSALimit, group.value.sumAssured);
      this.maxATPDBSALimitd = Math.min(
        this.maxATPDBSALimit,
        group.value.sumAssured
      );
      if (
        group.value.atpdbSumAssured == null ||
        group.value.atpdbSumAssured < this.minATPDBSALimit ||
        group.value.atpdbSumAssured > this.maxATPDBSALimitd
      ) {
        return { ATPDBSAErr: true };
      }
    }
    return null;
  }
  // ✅ Helper method for ADB validators
  // updateADBValidators() {
  //   
  //   const isADB = this.smartMoneyBackSaverForm.controls.isADB.value;
  //   const adbRiderTerm = this.smartMoneyBackSaverForm.controls.adbRiderTerm;

  //   if (isADB) {
  //     adbRiderTerm.setValidators([Validators.required]);
  //   } else {
  //     adbRiderTerm.clearValidators();
  //     adbRiderTerm.setValue(""); // clear value when unchecked
  //   }

  //   adbRiderTerm.updateValueAndValidity();
  // }

  valSA(group: AbstractControl) {
    if (group.value.isADB) {
      console.log("mmmm", this.maxADBSALimit, group.value.sumAssured * 3);
      this.maxADBSALimitd = Math.min(
        this.maxADBSALimit,
        group.value.sumAssured * 3
      );
      if (
        group.value.adbSumAssured == null ||
        group.value.adbSumAssured < this.minADBSALimit ||
        group.value.adbSumAssured > this.maxADBSALimitd
      ) {
        return { ADBSAErr: true };
      }
    }
    return null;
  }
  onADBChange(event: any) {
    if (!event.target.checked) {
      this.smartMoneyBackSaverForm.controls.adbRiderTerm.reset();
      this.smartMoneyBackSaverForm.controls.adbRiderTerm.clearValidators();
      this.smartMoneyBackSaverForm.controls.adbRiderTerm.updateValueAndValidity();
    } else {
      this.smartMoneyBackSaverForm.controls.adbRiderTerm.setValidators([
        Validators.required,
      ]);
      this.smartMoneyBackSaverForm.controls.adbRiderTerm.updateValueAndValidity();
    }
  }
  onAPPDChange(event: any) {
    if (!event.target.checked) {
      this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.reset();
      this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.clearValidators();
      this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.updateValueAndValidity();
    } else {
      this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.setValidators([
        Validators.required,
      ]);
      this.smartMoneyBackSaverForm.controls.atpdbRiderTerm.updateValueAndValidity();
    }
  }

  //-------------------- summassured --------------------//

  minmax(val: any) {
    var parts = val.toString().split(",");

    val = parts.join("");

    this.maxSALimit = this.maxSALimit;

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);

      if (numberValue < this.minSALimit || numberValue > this.maxSALimit) {
        this.OnlyNumber = this.showText(this.minSALimit);

        this.sum = this.minSALimit;
      } else {
        this.sum = numberValue;
      }
    } else {
      this.OnlyNumber = this.showText(this.minSALimit);

      this.sum = this.minSALimit;
    }
    this.smartMoneyBackSaverForm.controls.sumAssuredText.setValue(
      this.showText(this.sum)
    );

    this.smartMoneyBackSaverForm.controls.sumAssured.setValue(this.sum);
  }

  //Only Number block
  sumasuurelimitRange(control: AbstractControl) {
    return (control: AbstractControl): ValidationErrors | null => {
      const ppoValue = this.smartMoneyBackSaverForm.get("PPO")?.value;
      const rawValue = control.value?.toString().replace(/,/g, "");

      if (!rawValue || isNaN(Number(rawValue))) {
        return { invalidInput: true };
      }

      const numberValue = Number(rawValue);

      const min = ppoValue === "LPPT" ? 200000 : 300000;
      const max = 1000000000000;

      if (numberValue < min || numberValue > max) {
        return { invalidInput: true };
      }

      return null;
    };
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

  validatePolicyTerm(control: AbstractControl) {
    if (
      parseInt(control.value) < this.minPTLimit ||
      parseInt(control.value) > this.maxPTLimit
    ) {
      return { policyTermErr: true };
    }
    this.maxRiderTermLimit = Math.min(30, parseInt(control.value));

    return null;
  }

  validateForm() {
    console.log(this.smartMoneyBackSaverForm.valid);
    ;
    this.smartMoneyBackSaverForm.controls.dob.updateValueAndValidity();
    this.smartMoneyBackSaverForm.controls.proposerDOB.updateValueAndValidity();
    // this.smartMoneyBackSaverForm.controls.spouseDOB.markAsDirty();

    this.smartMoneyBackSaverForm.markAllAsTouched();
    if (
      this.smartMoneyBackSaverForm.controls.proposerDOB.errors?.[
        "proposerAgeInvalid"
      ]
    ) {
      this.errormsg.emit("Proposer must be at least 18 years old.");
      return;
    }
    const invalidControls: any[] = [];

    Object.keys(this.smartMoneyBackSaverForm.controls).forEach((key) => {
      const control = this.smartMoneyBackSaverForm.get(key);
      if (control?.invalid) {
        invalidControls.push({
          controlName: key,
          errors: control.errors,
        });
      }
    });

    console.log("Invalid Controls:", invalidControls);

    if (this.smartMoneyBackSaverForm.status == "VALID") {
      console.log("inside");

      this.calculatePremiumAPICall();
    }
  }

  valTermRider(group: AbstractControl) {
    var age = moment().diff(group.value.dob, "years")
      ? moment().diff(group.value.dob, "years")
      : 0;
    let policyTerm = Number(group.value.policyTerm);
    let minadbTerm = 0;
    let maxadbTerm = 0;

    if (group.value.PPO === "Regular") {
      minadbTerm = group.value.isADB || group.value.isATPDB ? policyTerm : 0;
      maxadbTerm = group.value.isADB || group.value.isATPDB ? policyTerm : 0;
    } else if (group.value.PPO === "LPPT") {
      if (group.value.PPT == "PT less 5") {
        minadbTerm = policyTerm - 4;
        maxadbTerm = policyTerm;
      } else {
        const ppt = parseInt(group?.value?.PPT);
        minadbTerm =
          (group?.value?.isADB || group?.value?.isATPDB) && !isNaN(ppt)
            ? ppt + 1
            : 0;

        maxadbTerm =
          group.value.isADB || group.value.isATPDB
            ? Math.min(policyTerm, 75 - age)
            : 0;
      }
    } else {
      minadbTerm = group.value.isADB || group.value.isATPDB ? 2 : 0;
      maxadbTerm =
        group.value.isADB || group.value.isATPDB
          ? Math.min(policyTerm, 75 - age)
          : 0;
    }

    this.setRiderTermList(minadbTerm, maxadbTerm);
    return null;
  }

  setRiderTermList(min: any, max: any) {
    this.riderTermList = [];
    for (let i = min; i <= max; i++) {
      this.riderTermList.push(i);
    }
  }

  valPremWithRiderPrem(basicPremium: string, totalRiderPremium: number) {
    if (
      this.smartMoneyBackSaverForm.controls.isATPDB ||
      this.smartMoneyBackSaverForm.controls.isADB
    ) {
      if (parseInt(basicPremium) < totalRiderPremium) {
        return false;
      }
    }

    return true;
  }

  calculatePremiumAPICall() {
    const formValue = this.smartMoneyBackSaverForm.value;
    console.log("formvalue", formValue);

    let dob = moment(formValue.dob, "DD-MM-YYYY").toString();

    const age = moment().diff(dob, "years");
console.log(this.OnlyNumber)
    if (formValue.sumAssuredText) {
      formValue.sumAssured = this.OnlyNumber.includes(",")
        ? parseInt(this.OnlyNumber.replace(/,/g, ""), 10)
        : parseInt(this.OnlyNumber);
    }
    let serviceTag = this.servList.apiNameList.smartMoneyBackSaver;

    let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">
      <isStaff>${formValue.staffDiscount}</isStaff>
      <channel>${this.smartMoneyBackSaverForm.controls["channelDetails"].value}</channel>
      <age>${age}</age>
       <gender>${formValue.gender}</gender>
        <policyTerm>${formValue.policyTerm}</policyTerm>
         <ppt>${formValue.PPT}</ppt>
      <premPayOption>${formValue.PPO}</premPayOption>
      <premiumFreq>${formValue.premiumFrequency}</premiumFreq>
      <basicSA>${formValue.sumAssured}</basicSA>
      <isAdbRider>${formValue.isADB}</isAdbRider>
      <adbTerm>${formValue.isADB ? formValue.adbRiderTerm : 0}</adbTerm>
      <adbSa>${formValue.isADB ? formValue.adbSumAssured : 0}</adbSa>
      <isAppRider>${formValue.isATPDB}</isAppRider>
      <appdTerm>${formValue.isATPDB ? formValue.atpdbRiderTerm : 0}</appdTerm>
      <appdSa>${formValue.isATPDB ? formValue.atpdbSumAssured : 0}</appdSa>
      <IsBackdate></IsBackdate>
      <Backdate></Backdate>
      <IsMines></IsMines>
      <KFC>false</KFC>
    </${serviceTag}>`;

    let staffDiscount = "";

    if (formValue.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }

    if (formValue.sumAssuredText) {
      formValue.sumAssured = formValue.sumAssuredText.replace(/,/g, "");
    }

    this.formInputsByUser = {
      staffDiscount: staffDiscount,

      age: age,

      gender: formValue.gender,

      policyTerm: Number(formValue.policyTerm),

      PPT: formValue.PPT,

      frequency: formValue.premiumFrequency,

      premiumPaymentOption: formValue.PPO,

      sumAssured:
        formValue.sumAssuredText == null
          ? formValue.sumAssured
          : parseInt(formValue.sumAssuredText.replace(/,/g, ""), 10),

      isADBRider: formValue.isADB,
      ProposerDOB: this.smartMoneyBackSaverForm.value.proposerDOB
        ? this.smartMoneyBackSaverForm.value.proposerDOB
        : "",
      proposerAge: this.smartMoneyBackSaverForm.value.proposerDOB
        ? moment
            .duration(
              moment().diff(moment(this.f.proposerDOB.value, "DD/MM/YYYY"))
            )
            .years()
        : "",
      adbTerm: formValue.isADB ? Number(formValue.adbRiderTerm) : 0,

      adbPPT: Number(formValue.adbRiderTerm),

      adbSA: formValue.isADB ? formValue.adbSumAssured : 0,

      isATPDBRider: formValue.isATPDB,

      atpdbTerm: formValue.isATPDB ? Number(formValue.atpdbRiderTerm) : 0,

      atpdbPPT: Number(formValue.atpdbRiderTerm),

      atpdbSA: formValue.isATPDB ? formValue.atpdbSumAssured : 0,
    };
    console.log(this.proposerAge);
    var inputObj = {
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    console.log("inputObj", inputObj);

    this.premCalc

      .calculatePremiumAPICall(
        inputObj,

        this.servList.apiNameList.smartMoneyBackSaver
      )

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
    this.smartMoneyBackSaverForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;

        this.obj.showSuccess = this.showSuccess;

        this.productObject.emit(this.obj);
      }
    });
  }
}
