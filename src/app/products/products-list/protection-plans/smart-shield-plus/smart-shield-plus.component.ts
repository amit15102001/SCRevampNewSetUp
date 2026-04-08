import { Component, EventEmitter, Output, ViewChild, HostListener, } from "@angular/core";
import { FormGroup, FormControl, Validators, AbstractControl } from "@angular/forms";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: 'app-smart-shield-plus',
  standalone: false,
  templateUrl: './smart-shield-plus.component.html',
  styleUrl: './smart-shield-plus.component.css'
})
export class SmartShieldPlusComponent {

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();

  moment = moment;
  age: number;
  OnlyNumber: any = "25,00,000";
  sum: number = 2500000;
  proposerAge: number;
  minAgeLimit = 18;
  maxAgeLimit = 65;
  minPolicyimit = 5;
  maxPolicyLimit = 60;
  minRiderPTLimit = 5;
  maxRiderPTLimit = 57;

  minSALimit = 2500000;
  maxSALimit = 10000000000;
  smokerMaxSumAssured = 10000000000;
  minRiderTermLimit = 5;
  maxRiderTermLimit = 57;
  minRiderSALimit = 50000;
  maxADBRiderSALimit = 20000000;
  maxAPPDRiderSALimit = 15000000;

  minPTLimit = 5;
  maxPTLimit = 78;

  math = Math;
  parseInt = parseInt;
  Number = Number;

  planList = [
    "Level Cover",
    "Increasing Cover",
    "Level Cover with Future Proofing Benefit",
  ];
  wholeLifeOptionList = ["Whole life", "Other than Whole life"];
  PPOList: any[] = ["Single Premium", "Regular Premium", "LPPT"];
  premiumFrequencyList = ["Yearly", "Half-Yearly", "Monthly"];
  deathBenifitPaymentList = [
    "Lump sum",
    "Monthly Installments",
    "Lumpsum + Monthly Installments",
  ];
  policyTermList: any[] = [];
  riderTermList: any[] = [];
  maxMaturity = 79;
  premiumPaymentTermList = [
    "5",
    "10",
    "15",
    "20",
    "25",
    "30",
    "35",
    "40",
    "45",
    "50",
    "55",
    "60",
  ];

  minSpouseAge: any = 18;
  maxSpouseAge: any = 55;
  maxSmokerSALimit: any;
  selectedPlanType: any;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;

  public smartShiledPlusForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", [Validators.required]),
      gender: new FormControl("Male", [Validators.required]),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      isSmoker: new FormControl("Non-Smoker", [Validators.required]),
      BHB: new FormControl("false", [Validators.required]),
      spouseGender: new FormControl("Male"),
      spouseDOB: new FormControl(""),
      // isSpouseSmoker: new FormControl("Non-Smoker"),
      plan: new FormControl("", [Validators.required]),
      wholeLifeOption: new FormControl("", [Validators.required]),
      PPO: new FormControl(""),
      premiumFrequency: new FormControl(""),
      policyTerm: new FormControl("", [Validators.required]),
      PPT: new FormControl(),
      sumAssured: new FormControl(this.minSALimit, [Validators.required]),
      sumAssuredText: new FormControl(this.showText(this.minSALimit), [
        Validators.required,
        this.mutipleof,
      ]),
      // deathBenPayMode: new FormControl("", [Validators.required]),
      deathBenPayMode: new FormControl(""),
      isADB: new FormControl(false),
      adbRiderTerm: new FormControl(""),
      adbSumAssured: new FormControl(),
      isATPDB: new FormControl(false),
      atpdbRiderTerm: new FormControl(""),
      atpdbSumAssured: new FormControl(),
    },
    {
      validators: [
        this.setPolicyTerm.bind(this),
        this.valMaturity.bind(this),
        this.valTermRider.bind(this),
      ],
    },
  );

  productCat: any;
  productDetails: any;
  isMobile: any;
  // errorMsg: string;
  constructor(
    public premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) { }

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
      (product) => product.productCategory == "Protection Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "4C",
    )[0];

    for (let i = this.minPolicyimit; i <= this.maxPolicyLimit; i++) {
      this.policyTermList.push(i);
    }

    this.setRiderTermList(this.minRiderTermLimit, this.maxRiderTermLimit);

    this.smartShiledPlusForm.controls.isSmoker.valueChanges.subscribe((value) => {
      if (value == "Smoker") {
        this.maxSALimit = this.smokerMaxSumAssured;
        this.smartShiledPlusForm.controls.sumAssuredText.valueChanges.subscribe(
          (val) => {
            val = parseInt(val);
            if (val > this.maxSALimit) {
              this.maxSmokerSALimit = true;
            }
          },
        );
      } else {
        this.maxSALimit = 10000000000;
      }
    });

    this.smartShiledPlusForm.controls.PPO.valueChanges.subscribe((values) => {
      if (values == "Single" || values == "LPPT") this.maxAgeLimit = 65;
      this.set_ppt(
        this.smartShiledPlusForm.value.wholeLifeOption,
        values,
        this.smartShiledPlusForm.value.policyTerm,
      );
    });

    this.smartShiledPlusForm.controls.policyTerm.valueChanges.subscribe((val) => {
      this.set_ppt(
        this.smartShiledPlusForm.value.wholeLifeOption,
        this.smartShiledPlusForm.value.PPO,
        val,
      );
    });
    // console.log(this.smartShiledPlusForm.get('PPO')?.value, 'this.smartShiledPlusForm.value.PPO')
    this.smartShiledPlusForm.controls.plan.valueChanges.subscribe((val) => {
      this.selectedPlanType = val;
      if (val == "Level Cover with Future Proofing Benefit") {
        this.wholeLifeOptionList = ["Other than Whole life"];
        this.PPOList = ["Regular"];
        this.minAgeLimit = 18;
        this.maxAgeLimit = 40;
      }
      else if ((val == 'Level Cover' || val == 'Increasing Cover') && this.smartShiledPlusForm.value.PPO == 'Regular') {
        this.minAgeLimit = 18;
        this.maxAgeLimit = 60;
      } else {
        this.wholeLifeOptionList = ["Whole life", "Other than Whole life"];
        this.PPOList = ["Single", "Regular", "LPPT"];

        this.minAgeLimit = 18;
        this.maxAgeLimit = 65;
      }
      this.smartShiledPlusForm.controls.dob.updateValueAndValidity();
      this.smartShiledPlusForm.controls.wholeLifeOption.updateValueAndValidity();
    });

    this.smartShiledPlusForm.controls.dob.valueChanges.subscribe((val) => {
      this.proposerAge = moment().diff(moment(val, "DD/MM/YYYY"), "years");
    });

    this.smartShiledPlusForm.controls.wholeLifeOption.valueChanges.subscribe(
      (value) => {
        const age = moment().diff(
          moment(this.smartShiledPlusForm.value.dob, "DD/MM/YYYY"),
          "years",
        );
        if (value == "Whole life" && this.selectedPlanType == "Level Cover") {
          this.minAgeLimit = 45;
          this.maxAgeLimit = 60;
          this.PPOList = ["LPPT"];
          this.maxMaturity = 100;
          const age = moment().diff(
            moment(this.smartShiledPlusForm.value.dob, "DD/MM/YYYY"),
            "years",
          );
          this.policyTermList = [100 - Number(age)];
        } else if (
          value == "Other than Whole life" &&
          this.selectedPlanType == "Level Cover with Future Proofing Benefit"
        ) {
          this.PPOList = ["Regular"];
          this.minAgeLimit = 18;
          this.maxAgeLimit = 40;
          this.maxMaturity = 79;
        } else if (
          value == "Whole life" &&
          this.selectedPlanType == "Increasing Cover"
        ) {
          this.PPOList = ["LPPT"];
          this.minAgeLimit = 45;
          this.maxAgeLimit = 60;
          this.maxMaturity = 100;

          this.policyTermList = [100 - Number(age)];
        }
        else if (value == "Other than Whole life") {
          this.minAgeLimit = 18;
          this.maxMaturity = 79;
          this.PPOList = ["Single", "Regular", "LPPT"];
          this.maxAgeLimit = 60;
        }
        this.set_ppt(
          value,
          this.smartShiledPlusForm.value.PPO,
          this.smartShiledPlusForm.value.policyTerm,
        );
        this.smartShiledPlusForm.controls.dob.updateValueAndValidity();
      },
    );

    this.smartShiledPlusForm.controls.BHB.valueChanges.subscribe((val) => {
      if (val == "true") {
        this.minSpouseAge = 18;
        this.maxAgeLimit = 60;
        this.smartShiledPlusForm.controls.spouseDOB.setValidators([
          Validators.required,
          this.valSpouseAge.bind(this),
        ]);
        this.smartShiledPlusForm.controls.spouseGender.setValidators([
          Validators.required,
        ]);
        // this.smartShiledPlusForm.controls.isSpouseSmoker.setValidators([
        //   Validators.required,
        // ]);
      } else {
        this.smartShiledPlusForm.controls.spouseDOB.clearValidators();
        this.smartShiledPlusForm.controls.spouseGender.clearValidators();
        // this.smartShiledPlusForm.controls.isSpouseSmoker.clearValidators();
      }
      this.smartShiledPlusForm.controls.spouseDOB.updateValueAndValidity();
    });

    this.smartShiledPlusForm.controls.PPO.valueChanges.subscribe((val) => {
      if (
        this.smartShiledPlusForm.value.plan !=
        "Level Cover with Future Proofing Benefit"
      ) {
        if (val == "LPPT") {
          this.smartShiledPlusForm.controls.PPT.setValue("");
          this.smartShiledPlusForm.controls.PPT.setValidators([
            Validators.required,
          ]);
          this.smartShiledPlusForm.controls.premiumFrequency.setValidators([
            Validators.required,
          ]);
          this.maxAgeLimit = 65;
        } else if (val == "Regular") {
          this.smartShiledPlusForm.controls.PPT.setValue(
            this.smartShiledPlusForm.value.policyTerm,
          );
          this.smartShiledPlusForm.controls.PPT.clearValidators();
          this.smartShiledPlusForm.controls.premiumFrequency.setValidators([
            Validators.required,
          ]);
          this.maxAgeLimit = 60;
        } else {
          this.smartShiledPlusForm.controls.PPT.setValue(1);
          this.smartShiledPlusForm.controls.PPT.clearValidators();
          this.smartShiledPlusForm.controls.premiumFrequency.clearValidators();
          this.maxAgeLimit = 65;
        }
      }
      this.set_ppt(
        this.smartShiledPlusForm.value.wholeLifeOption,
        val,
        this.smartShiledPlusForm.value.policyTerm,
      );
      this.smartShiledPlusForm.controls.dob.updateValueAndValidity();
    });

    this.smartShiledPlusForm.controls.sumAssured.valueChanges.subscribe((value) => {
      this.maxADBRiderSALimit = Math.min(20000000, Number(value) * 3);
      // console.log(this.maxADBRiderSALimit);

      this.maxAPPDRiderSALimit = Math.min(15000000, Number(value));
    });

    this.smartShiledPlusForm.controls.isADB.valueChanges.subscribe((val) => {
      this.smartShiledPlusForm.controls.sumAssured.updateValueAndValidity();
      if (val) {
        this.smartShiledPlusForm.controls.adbSumAssured.setValidators([
          Validators.required,
          this.valADBSA.bind(this),
        ]);
        this.smartShiledPlusForm.controls.adbRiderTerm.setValidators(
          this.valRiderMaturity.bind(this),
        );
      } else {
        this.smartShiledPlusForm.controls.adbSumAssured.clearValidators();
        this.smartShiledPlusForm.controls.adbRiderTerm.clearValidators();
      }
      this.smartShiledPlusForm.controls.adbSumAssured.updateValueAndValidity();
    });

    this.smartShiledPlusForm.controls.isATPDB.valueChanges.subscribe((val) => {
      this.smartShiledPlusForm.controls.sumAssured.updateValueAndValidity();
      if (val) {
        this.smartShiledPlusForm.controls.atpdbSumAssured.setValidators([
          Validators.required,
          this.valAPPDSA.bind(this),
        ]);
        this.smartShiledPlusForm.controls.atpdbRiderTerm.setValidators(
          this.valRiderMaturity.bind(this),
        );
      } else {
        this.smartShiledPlusForm.controls.atpdbSumAssured.clearValidators();
        this.smartShiledPlusForm.controls.atpdbRiderTerm.clearValidators();
      }
      this.smartShiledPlusForm.controls.atpdbSumAssured.updateValueAndValidity();
    });

  }

  set_ppt(wholeOption: any, PPO: any, pt: any) {
    var PolicyTermSelected = pt;
    if (PPO == "LPPT" && wholeOption == "Whole life") {
      this.premiumPaymentTermList = ["10", "15", "20", "25"];
    } else if (wholeOption == "Other than Whole life") {
      if (PPO == "Single") this.smartShiledPlusForm.controls.PPT.setValue("1");
      else if (PPO == "Regular")
        this.smartShiledPlusForm.controls.PPT.setValue(
          PolicyTermSelected ? PolicyTermSelected.toString() : "0",
        );
      // else if (PPO == 'LPPT') {
      //   this.premiumPaymentTermList = ["10", "15", "20", "25"];
      // }
      // else if (PolicyTermSelected! >= 10 && PolicyTermSelected! <= 11) {
      //   this.premiumPaymentTermList = ["5","7","PT less 5"];
      // }
      else if (PolicyTermSelected! >= 10 && PolicyTermSelected! <= 14) {
        this.premiumPaymentTermList = ["10"];
      } else if (PolicyTermSelected! >= 15 && PolicyTermSelected! <= 19) {
        this.premiumPaymentTermList = ["10"];
      } else if (PolicyTermSelected! >= 20 && PolicyTermSelected! <= 24) {
        this.premiumPaymentTermList = ["10", "15"];
      } else if (PolicyTermSelected! >= 25 && PolicyTermSelected! <= 29) {
        this.premiumPaymentTermList = ["10", "15", "20"];
      } else if (PolicyTermSelected! >= 30) {
        this.premiumPaymentTermList = [
          "10",
          "15",
          "20",
          "25"
        ];
      } else {
        this.premiumPaymentTermList = [
          "10",
          "15",
          "20",
          "25"
        ];
      }
    }
  }

  setRiderTermList(min: any, max: any) {
    this.riderTermList = [];
    for (let i = min; i <= max; i++) {
      this.riderTermList.push(i);
    }
  }

  valAge(control: AbstractControl) {
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    this.age = year < 100 ? year : 0;
    // console.log(year);
    if (year < this.minAgeLimit || year > this.maxAgeLimit || year == null) {
      return { dobErr: true };
    }

    return null;
  }

  valSpouseAge(control: AbstractControl) {
    const age = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");

    const proposerAge = this.proposerAge;
    var ageDiff;
    if (proposerAge > age) {
      ageDiff = proposerAge - age;
    } else {
      ageDiff = age - proposerAge;
    }

    if (ageDiff > 10) {
      return { ageDiffErr: true };
    } else if (age < 18 || age > this.maxSpouseAge) {
      return { spouseDOBErr: true };
    }

    // if (age < 18 || age > this.maxSpouseAge) {
    //   return { spouseDOBErr: true };
    // }
    // if (this.smartShiledPlusForm?.value?.policyTerm) {
    //   const SpouseAge =
    //     this.smartShiledPlusForm.value.BHB == "true"
    //       ? moment().diff(
    //         moment(this.smartShiledPlusForm.value.spouseDOB, "DD/MM/YYYY"),
    //         "years",
    //       )
    //       : 0;
    //   const spouseagereduce: any = SpouseAge + this.smartShiledPlusForm?.value?.policyTerm;
    //   if (spouseagereduce > 60) {
    //     return { spouseagereduce: true };
    //   }
    // }

    return null;
  }

  valProposerAge(control: AbstractControl) {
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    if (year < 18 || year == null) {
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
      if (numberValue % 100000 != 0 || numberValue == 0) {
        return { multipleErr: true };
      }
      if (numberValue > 10000000000) {
        return { maxSAErr: true };
      }
      if (numberValue < 2500000) {
        return { minSAErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  valADBSA(control: AbstractControl) {
    if (
      control.value == null ||
      control.value < this.minRiderSALimit ||
      control.value > this.maxADBRiderSALimit
    ) {
      this.maxADBRiderSALimit = this.maxADBRiderSALimit;
      return { ADBSAErr: true };
    }

    return null;
  }

  valAPPDSA(control: AbstractControl) {
    if (
      control.value == null ||
      control.value < this.minRiderSALimit ||
      control.value > this.maxAPPDRiderSALimit
    ) {
      // this.maxAPPDRiderSALimit = Math.min(
      //   this.convertToInt(control.value.sumAssured),
      //   this.maxAPPDRiderSALimit
      // );
      return { ATPDBSAErr: true };
    }
    return null;
  }

  minmax(val: any) {
    var parts = val.toString().split(",");
    val = parts.join("");
    this.maxSALimit =
      this.smartShiledPlusForm.value.isSmoker == "Smoker"
        ? this.smokerMaxSumAssured
        : this.maxSALimit;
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
    this.smartShiledPlusForm.controls.sumAssuredText.setValue(
      this.showText(this.sum),
    );
    this.smartShiledPlusForm.controls.sumAssured.setValue(this.sum);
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

  setPolicyTerm(group: AbstractControl) {
    const dob = group.value.dob;

    var age = moment().diff(moment(dob, "DD/MM/YYYY"), "years")
      ? moment().diff(moment(dob, "DD/MM/YYYY"), "years")
      : 0;


    if (group.value.plan == "Increasing Cover") {
      if (
        group.value.wholeLifeOption == "Other than Whole life" &&
        group.value.PPO == "LPPT"
      ) {
        this.minPolicyimit = 15;
        this.maxPolicyLimit = 79 - age;
      } else if (
        group.value.wholeLifeOption == "Whole life" &&
        group.value.PPO == "LPPT"
      ) {
        this.minPolicyimit = 100 - age;
        this.maxPolicyLimit = 100 - age;
      } else {
        this.minPolicyimit = 10;
        this.maxPolicyLimit = 79 - age;
      }
      if (
        Number(group.value.PPT) >= 10 &&
        Number(group.value.PPT) % 5 == 0 && group.value.PPO == "LPPT"
      ) {
        this.minPolicyimit = Number(group.value.PPT) + 5;
      }
    } else if (group.value.wholeLifeOption == "Other than Whole life") {
      if (group.value.PPO == "Regular" || group.value.PPO == "Single") {
        this.minPolicyimit = 5;
      } else {
        if (
          Number(group.value.PPT) == 5 ||
          Number(group.value.PPT) == 7 ||
          group.value.PPT == "PT less 5"
        ) {
          this.minPolicyimit = 10;
        } else if (
          Number(group.value.PPT) >= 10 &&
          Number(group.value.PPT) % 5 == 0
        ) {
          this.minPolicyimit = Number(group.value.PPT) + 5;
        } else {
          this.minPolicyimit = 10;
        }
      }
      this.maxPolicyLimit = 79 - age;
    } else if (group.value.PPO == "LPPT") {
      this.minPolicyimit = 100 - age;
      this.maxPolicyLimit = 100 - age;
    }

    this.policyTermList = [];
    for (let i = this.minPolicyimit; i <= this.maxPolicyLimit; i++) {
      this.policyTermList.push(i);
    }


    // if (this.smartShiledPlusForm?.value?.policyTerm) {
    //   const SpouseAge =
    //     this.smartShiledPlusForm.value.BHB == "true"
    //       ? moment().diff(
    //         moment(this.smartShiledPlusForm.value.spouseDOB, "DD/MM/YYYY"),
    //         "years",
    //       )
    //       : 0;
    //   const spouseagereduce: any = SpouseAge + this.smartShiledPlusForm?.value?.policyTerm;
    //   if (spouseagereduce > 60) {
    //     return { spouseagereduce: true };
    //   }
    // }

    return null;
  }

  valMaturity(group: AbstractControl) {
    var policyTerm = Number(group.value.policyTerm);
    this.age = moment().diff(moment(group.value.dob, "DD/MM/YYYY"), "years")
      ? moment().diff(moment(group.value.dob, "DD/MM/YYYY"), "years")
      : 0;
    var maturityAge = policyTerm + this.age;

    if (
      (group.value.wholeLifeOption == "Other than Whole life" &&
        maturityAge > 79) ||
      (group.value.wholeLifeOption == "Whole life" && maturityAge > 100)
    ) {
      return { maturityErr: true };
    }
    // if (this.smartShiledPlusForm?.value?.policyTerm) {
    //   const SpouseAge =
    //     this.smartShiledPlusForm.value.BHB == "true"
    //       ? moment().diff(
    //         moment(this.smartShiledPlusForm.value.spouseDOB, "DD/MM/YYYY"),
    //         "years",
    //       )
    //       : 0;
    //   const policyTerm = Number(this.smartShiledPlusForm.value.policyTerm);

    //   const spouseagereduce: number = SpouseAge + policyTerm;
    //   // console.log("SpouseAge:", SpouseAge);
    //   // console.log("PolicyTerm:", policyTerm);
    //   // console.log("SpouseAgeReduce:", spouseagereduce);
    //   if (spouseagereduce > 60) {
    //     return { spouseagereduceerre: true };
    //   }
    // }
    return null;
  }

  valRiderMaturity(control: AbstractControl) {
    if (Number(control.value) + this.age > 75) {
      return { riderMaturityError: true };
    }
    return null;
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

  validateForm() {
    this.smartShiledPlusForm.controls.dob.updateValueAndValidity();
    this.smartShiledPlusForm.controls.spouseDOB.markAsDirty();
    this.smartShiledPlusForm.markAllAsTouched();
    if (this.smartShiledPlusForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    const age = moment().diff(
      moment(this.smartShiledPlusForm.value.dob, "DD/MM/YYYY"),
      "years",
    );
    const SpouseAge =
      this.smartShiledPlusForm.value.BHB == "true"
        ? moment().diff(
          moment(this.smartShiledPlusForm.value.spouseDOB, "DD/MM/YYYY"),
          "years",
        )
        : 0;
    if (this.smartShiledPlusForm.value.sumAssuredText) {
      this.smartShiledPlusForm.value.sumAssured = this.parseInt(
        this.smartShiledPlusForm.value.sumAssuredText.replace(/,/g, ""),
        10,
      );
    }

    let serviceTag = this.servList.apiNameList.smartShieldplus;

    let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">
    <Staff>${this.smartShiledPlusForm.value.staffDiscount}</Staff>
    <planoption>${this.smartShiledPlusForm.value.plan}</planoption>
    <premiumPayoption>${this.smartShiledPlusForm.value.PPO}</premiumPayoption>
    <WholeLifeoption>${this.smartShiledPlusForm.value.wholeLifeOption
      }</WholeLifeoption>
    <smokertype>${this.smartShiledPlusForm.value.isSmoker}</smokertype>
    <age>${age}</age>
    <gender>${this.smartShiledPlusForm.value.gender}</gender>
    <policyTerm>${this.smartShiledPlusForm.value.policyTerm}</policyTerm>
    <PPT>${this.smartShiledPlusForm.value.PPT == "PT less 5"
        ? 6
        : this.smartShiledPlusForm.value.PPO == "Regular"
          ? this.smartShiledPlusForm.value.policyTerm
          : this.smartShiledPlusForm.value.PPT
      }</PPT>
    <premFreq>${this.smartShiledPlusForm.value.PPO == "Single"
        ? "Single"
        : this.smartShiledPlusForm.value.premiumFrequency
      }</premFreq>
    <sumassured>${this.smartShiledPlusForm.value.sumAssured}</sumassured>
    <isBetterHalfBenifit>${this.smartShiledPlusForm.value.BHB}</isBetterHalfBenifit>
    <BetterHalfBenifitAge>${this.smartShiledPlusForm.value.BHB == "true" ? SpouseAge : ""
      }</BetterHalfBenifitAge>
    <BetterHalfBenifitsmokartype>${this.smartShiledPlusForm.value.BHB == "true"
        ? this.smartShiledPlusForm.value.isSmoker
        : ""
      }</BetterHalfBenifitsmokartype>
    <BetterHalfBenifitGender>${this.smartShiledPlusForm.value.BHB == "true"
        ? this.smartShiledPlusForm.value.spouseGender
        : ""
      }</BetterHalfBenifitGender>
    <Channel></Channel>
    <isadb>${this.smartShiledPlusForm.value.isADB}</isadb>
    <adbterm>${this.smartShiledPlusForm.value.isADB
        ? this.smartShiledPlusForm.value.adbRiderTerm
        : 0
      }</adbterm>
    <adbsumassured>${this.smartShiledPlusForm.value.isADB
        ? this.smartShiledPlusForm.value.adbSumAssured
        : 0
      }</adbsumassured>
    <isatpdb>${this.smartShiledPlusForm.value.isATPDB}</isatpdb>
    <atpdbterm>${this.smartShiledPlusForm.value.isATPDB
        ? this.smartShiledPlusForm.value.atpdbRiderTerm
        : 0
      }</atpdbterm>
    <atpdbsumassured>${this.smartShiledPlusForm.value.isATPDB
        ? this.smartShiledPlusForm.value.atpdbSumAssured
        : 0
      }</atpdbsumassured>
    <KFC>false</KFC>
  </${serviceTag}>`;

    let staffDiscount = "";
    let isBetterHalfBenifit = "";
    let BHB = "";
    if (this.smartShiledPlusForm.value.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }

    if (this.smartShiledPlusForm.value.BHB === "true") {
      BHB = "Yes";
    } else {
      BHB = "No";
    }
    if (this.smartShiledPlusForm.value.sumAssuredText) {
      this.smartShiledPlusForm.value.sumAssured =
        this.smartShiledPlusForm.value.sumAssuredText.replace(/,/g, "");
    }

    this.formInputsByUser = {
      staffDiscount: staffDiscount,
      smokerType: this.smartShiledPlusForm.value.isSmoker,
      age: age,
      gender: this.smartShiledPlusForm.value.gender,
      policyTerm: Number(this.smartShiledPlusForm.value.policyTerm),
      PPT:
        this.smartShiledPlusForm.value.PPT == "PT less 5"
          ? Number(this.smartShiledPlusForm.value.policyTerm!) - 5
          : this.smartShiledPlusForm.value.PPO == "Regular"
            ? this.smartShiledPlusForm.value.policyTerm
            : this.smartShiledPlusForm.value.PPT,
      frequency:
        this.smartShiledPlusForm.value.PPO == "Single"
          ? "Single"
          : this.smartShiledPlusForm.value.premiumFrequency === "Yearly"
            ? "Annual"
            : this.smartShiledPlusForm.value.premiumFrequency,
      premiumPaymentOption: this.smartShiledPlusForm.value.PPO,
      sumAssured:
        this.smartShiledPlusForm.value.sumAssuredText == null
          ? this.smartShiledPlusForm.value.sumAssured
          : this.parseInt(
            this.smartShiledPlusForm.value.sumAssuredText.replace(/,/g, ""),
            10,
          ),
      planOption: this.smartShiledPlusForm.value.plan,
      isADBRider: this.smartShiledPlusForm.value.isADB,
      adbTerm: this.smartShiledPlusForm.value.isADB
        ? Number(this.smartShiledPlusForm.value.adbRiderTerm)
        : 0,
      adbPPT: 1,
      adbSA: this.smartShiledPlusForm.value.isADB
        ? this.smartShiledPlusForm.value.adbSumAssured
        : 0,

      isATPDBRider: this.smartShiledPlusForm.value.isATPDB,
      atpdbTerm: this.smartShiledPlusForm.value.isATPDB
        ? Number(this.smartShiledPlusForm.value.atpdbRiderTerm)
        : 0,
      atpdbPPT: 1,
      atpdbSA: this.smartShiledPlusForm.value.isATPDB
        ? this.smartShiledPlusForm.value.atpdbSumAssured
        : 0,

      isBetterHalfBenifit: this.smartShiledPlusForm.value.BHB,
      spouseAge: this.smartShiledPlusForm.value.BHB == "true" ? SpouseAge : "-",
      spouseSmokerStatus:
        this.smartShiledPlusForm.value.BHB == "true"
          ? this.smartShiledPlusForm.value.isSmoker
          : "-",
      // BetterHalfBenifitGender:
      //   this.smartShiledPlusForm.value.BHB == "true"
      //     ? this.smartShiledPlusForm.value.spouseGender
      //     : "-",
      BHB: BHB,
      spouseGender: this.smartShiledPlusForm.value.BHB == "true"
        ? this.smartShiledPlusForm.value.spouseGender
        : "-",
      betterHalfbenefitPolicyTerm: 0,

      spousePPT: this.smartShiledPlusForm.value.PPT,
      deathBenefitPaymentMode: this.smartShiledPlusForm.value.deathBenPayMode,
    };
    if (this.smartShiledPlusForm.value.BHB == "true") {
      this.formInputsByUser.betterHalfbenefitPolicyTerm =
        60 - SpouseAge > Number(this.smartShiledPlusForm.value.policyTerm!)
          ? Number(this.smartShiledPlusForm.value.policyTerm!)
          : 60 - SpouseAge;
      // formInputsByUser.betterHalfbenefitPolicyTerm = Number(this.smartShiledPlusForm.value.policyTerm)
    } else this.formInputsByUser.betterHalfbenefitPolicyTerm = 0;

    if (this.smartShiledPlusForm.value.PPT == "PT less 5") {
      this.formInputsByUser.spousePPT =
        Number(this.smartShiledPlusForm.value.policyTerm!) - 5;
    } else {
      this.formInputsByUser.spousePPT = this.smartShiledPlusForm.value.PPT;
    }

    if (
      this.smartShiledPlusForm.value.PPO == "LPPT" &&
      this.smartShiledPlusForm.value.isADB
    ) {
      this.formInputsByUser.adbPPT = this.formInputsByUser.spousePPT;
    } else if (this.smartShiledPlusForm.value.PPO == "Single") {
      this.formInputsByUser.adbPPT = 1;
    } else {
      this.formInputsByUser.adbPPT = this.formInputsByUser.adbTerm!;
    }

    if (
      this.smartShiledPlusForm.value.PPO == "LPPT" &&
      this.smartShiledPlusForm.value.isATPDB
    ) {
      this.formInputsByUser.atpdbPPT = this.formInputsByUser.spousePPT;
    } else if (this.smartShiledPlusForm.value.PPO == "Single") {
      this.formInputsByUser.atpdbPPT = 1;
    } else {
      this.formInputsByUser.atpdbPPT = this.formInputsByUser.atpdbTerm!;
    }

    var inputObj = {
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    console.log(inputObj, '<------ inputObj ------>')
    this.premCalc
      .calculatePremiumAPICall(inputObj, this.servList.apiNameList.smartShieldplus)
      .then((response: any) => {
        console.log(response, '<------ calculatePremiumAPICall api response ------>')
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
    this.smartShiledPlusForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }

}