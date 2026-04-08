
import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { combineLatest } from "rxjs";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { SessionStorageService } from "../../../../shared/services/web-storage/session-storage.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";


@Component({


  selector: "app-smart-shield-premier",


  templateUrl: "./smart-shield-premier.component.html",


  styleUrl: "./smart-shield-premier.component.css",


  standalone: false

})


export class SmartShieldPremierComponent implements OnInit {


  @ViewChild(DisplayPopUpComponent)


  displayPopUp: DisplayPopUpComponent;


  @Output() errormsg = new EventEmitter();


  @Output() productObject = new EventEmitter();


  @Output() scrollDown = new EventEmitter();


  moment = moment;


  OnlyNumber: any = "2,00,00,000";


  sum: number = 20000000;


  proposerAge: number;


  minAgeLimit = 18;


  maxAgeLimit = 60;


  minPolicyLimit = 10;


  maxPolicyLimit = 61;


  age = 0;



  // minRiderTermLimit = 8;


  maxRiderTermLimit = 10;


  minSALimit = 20000000;


  maxSALimit = 10000000000;


  smokerMaxSumAssured = 9900000;


  minADBSALimit = 50000;


  maxADBSALimit = 20000000;


  minATPDBSALimit = 50000;


  maxATPDBSALimit = 15000000;


  minPTLimit = 10;


  maxPTLimit = 78;



  math = Math;



  planList = ["Level Cover", "Increasing Cover"];



  wholeLifeOptionList = ["Whole life", "Other than Whole life"];


  PPOList: any[] = ["LPPT", "Regular"];


  premiumFrequencyList = ["Yearly", "Half-Yearly", "Monthly"];


  deathBenifitPaymentList = [


    "Lump sum",


    "Monthly Installments",


    "Lumpsum + Monthly Installments",

  ];


  policyTermList: any[] = [];


  riderTermList: any[] = [];



  premiumPaymentTermList: any[] = [];


  showSuccess: boolean = false;


  successJson: any;


  formInputsByUser: any;


  currentSlide: number = 0;


  showScrollToTop = false; // Keeps track of the current slide


  obj: any;



  public smartShieldPremierForm = new FormGroup(

    {


      staffDiscount: new FormControl("false", [Validators.required]),


      gender: new FormControl("Male", [Validators.required]),


      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),


      isSmoker: new FormControl("Non-Smoker", [Validators.required]),



      spouseGender: new FormControl("Male"),


      spouseDOB: new FormControl(""),


      isSpouseSmoker: new FormControl("Non-Smoker"),



      plan: new FormControl("", [Validators.required]),


      PPO: new FormControl(""),


      premiumFrequency: new FormControl("", [Validators.required]),


      policyTerm: new FormControl("", [


        Validators.required,


        this.validatePolicyTerm.bind(this),

      ]),


      PPT: new FormControl(0, [Validators.required]),


      sumAssured: new FormControl(this.minSALimit, [Validators.required]),


      sumAssuredText: new FormControl(this.showText(this.minSALimit), [


        Validators.required,



      ]),


      // deathBenPayMode: new FormControl("", [Validators.required]),



      isADB: new FormControl(false),


      adbRiderTerm: new FormControl(""),


      adbSumAssured: new FormControl(),



      isATPDB: new FormControl(false),


      atpdbRiderTerm: new FormControl(""),


      atpdbSumAssured: new FormControl("", this.valAPPD.bind(this)),

    },

    {


      validators: [


        this.valSA.bind(this),


        this.valMaturity.bind(this),


        this.valRiderMaturity.bind(this),

      ],

    },

  );



  productCat: any;


  productDetails: any;


  isMobile: any;



  constructor(


    public premCalc: PremiumCalculatorService,


    private servList: ServiceListService,


    private productData: ProductDataService,


    public deviceVerificationService: DeviceVerificationService,


    private sessionStorageService: SessionStorageService,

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


      (product: any) => product.productCode == "3K",


    )[0];



    this.smartShieldPremierForm.controls.sumAssured.valueChanges.subscribe(


      (sumAssured: any) => {


        this.smartShieldPremierForm.controls.sumAssuredText.setValue(


          sumAssured.toString(),

        );

      },

    );



    this.smartShieldPremierForm.controls.dob.valueChanges.subscribe(() => {


      this.policyTermList = [];


      this.maxPolicyLimit = 85 - this.age;


      for (let i = this.minPolicyLimit; i <= this.maxPolicyLimit; i++) {


        this.policyTermList.push(i);

      }

    });



    //setting ppt


    combineLatest([


      this.smartShieldPremierForm.controls.PPO.valueChanges,


      this.smartShieldPremierForm.controls.policyTerm.valueChanges,


    ]).subscribe(([ppo, policyTerm]) => {


      this.premiumPaymentTermList = [];


      if (ppo == "Regular") {


        //setting ppt


        this.premiumPaymentTermList.push(


          Number(this.smartShieldPremierForm.controls.policyTerm.value),

        );

      }


      if (ppo == "LPPT") {


        //setting ppt



        if (


          parseInt(this.smartShieldPremierForm.controls.policyTerm.value!) < 15

        ) {


          this.premiumPaymentTermList.push(5);


        } else if (


          parseInt(this.smartShieldPremierForm.controls.policyTerm.value!) < 20

        ) {


          this.premiumPaymentTermList.push(5, 10);


        } else if (


          parseInt(this.smartShieldPremierForm.controls.policyTerm.value!) < 25

        ) {


          this.premiumPaymentTermList.push(5, 10, 15);

        }


        //policy term is 25 to 30


        else if (


          parseInt(this.smartShieldPremierForm.controls.policyTerm.value!) < 30

        ) {


          this.premiumPaymentTermList.push(5, 10, 15, 20);


        } else {


          this.premiumPaymentTermList.push(5, 10, 15, 20, 25);

        }

      }

    });



    this.smartShieldPremierForm.controls.policyTerm.valueChanges.subscribe(


      (value) => {


        this.smartShieldPremierForm.controls.PPO.patchValue("");


        this.smartShieldPremierForm.controls.PPT.patchValue(0);

      },

    );



    this.smartShieldPremierForm.controls.PPO.valueChanges.subscribe((value) => {


      this.riderTermList = [];


      if (value == "LPPT") {


        for (


          let i = Number(this.smartShieldPremierForm.controls.PPT.value) + 5;


          i <= Number(this.smartShieldPremierForm.controls.policyTerm.value);


          i++

        ) {


          this.riderTermList.push(i);

        }

      }


      if (value == "Regular") {


        this.riderTermList.push(


          this.smartShieldPremierForm.controls.policyTerm.value,

        );

      }

    });



    this.smartShieldPremierForm.controls.PPT.valueChanges.subscribe((value) => {


      this.smartShieldPremierForm.controls.PPO.updateValueAndValidity();

    });



    this.smartShieldPremierForm.controls.isADB.valueChanges.subscribe((val) => {


      if (val) {


        this.smartShieldPremierForm.controls.adbSumAssured.setValidators([


          Validators.required,


          this.valAPPD.bind(this),

        ]);


      } else {


        this.smartShieldPremierForm.controls.adbSumAssured.clearValidators();

      }


      this.smartShieldPremierForm.controls.adbSumAssured.updateValueAndValidity();

    });


    this.smartShieldPremierForm.controls.isATPDB.valueChanges.subscribe(


      (val) => {


        if (val) {


          this.smartShieldPremierForm.controls.atpdbSumAssured.setValidators([


            Validators.required,


            this.valAPPD.bind(this),

          ]);


        } else {


          this.smartShieldPremierForm.controls.atpdbSumAssured.clearValidators();

        }


        this.smartShieldPremierForm.controls.atpdbSumAssured.updateValueAndValidity();

      },

    );

  }



  valMaturity(group: AbstractControl) {


    let dob = moment(group.value.dob, "DD-MM-YYYY").toString();


    const age = moment().diff(dob, "years");


    const maturityAge = age + parseInt(group.value.policyTerm);


    if (maturityAge > 85) {


      return { maturityErr: true };

    }


    return null;

  }



  valRiderMaturity(group: AbstractControl) {


    let dob = moment(group.value.dob, "DD-MM-YYYY").toString();


    const age = moment().diff(dob, "years");


    const ADBMaturityAge = age + parseInt(group.value.adbRiderTerm);


    const APPDMaturityAge = age + parseInt(group.value.atpdbRiderTerm);


    var isADBError = false;


    var isAPPDError = false;



    if (group.value.isADB) {


      if (ADBMaturityAge > 75) {


        isADBError = true;


      } else {


        isADBError = false;

      }

    }


    if (group.value.isATPDB) {


      if (APPDMaturityAge > 75) {


        isAPPDError = true;


      } else {


        isAPPDError = false;

      }

    }


    if (isADBError || isAPPDError) {


      return { riderMaturityErr: true };


    } else {


      return null;

    }

  }



  valAge(control: AbstractControl) {


    let value = moment(control.value, "DD-MM-YYYY").toString();


    const year = moment().diff(value, "years");


    this.age = year;


    if (year < this.minAgeLimit || year > this.maxAgeLimit || year == null) {


      return { dobErr: true };

    }


    return null;

  }



  valSpouseAge(control: AbstractControl) {


    let value = moment(control.value, "DD-MM-YYYY").toString();


    const age = moment().diff(value, "years");


    const proposerAge = this.proposerAge;


    var ageDiff;


    if (proposerAge > age) {


      ageDiff = proposerAge - age;


    } else {


      ageDiff = age - proposerAge;

    }



    if (ageDiff > 10) {


      return { ageDiffErr: true };


    } else if (age < 18 && age > this.maxAgeLimit) {


      return { spouseDOBErr: true };


    } else {


      return null;

    }

  }



  valProposerAge(control: AbstractControl) {


    let value = moment(control.value, "DD-MM-YYYY").toString();


    const year = moment().diff(value, "years");


    if (year < 18 || year == null) {


      return { proposerDOBErr: true };

    }


    return null;

  }



  // mutipleof(control: AbstractControl) {


  //   var parts = control.value.toString().split(",");


  //   var val = parts.join("");


  //   //Min max logic


  //   if (!isNaN(Number(val))) {


  //     var numberValue = Number(val);


  //     if (numberValue % 1000 != 0 || numberValue == 0) {


  //       return { multipleErr: true };


  //     }


  //     return null;


  //   }


  //   return { invalidInput: true };


  // }


  //validation for appd rider


  valAPPD(control: AbstractControl) {


    if (


      this.smartShieldPremierForm?.controls?.isATPDB.value &&


      (control.value == null ||


        control.value < this.minATPDBSALimit ||


        control.value > this.maxATPDBSALimit)

    ) {


      return { ATPDBSAErr: true };

    }


    // else if (


    //   this.smartShieldPremierForm?.controls?.isATPDB.value &&


    //   control.value % 1000 != 0


    // ) {


    //   return { ATPDBSAMultipleErr: true };


    // }


    return null;

  }



  valSA(group: AbstractControl) {


    if (group.value.isADB) {


      this.maxADBSALimit = Math.min(this.maxADBSALimit, group.value.sumAssured);


      if (


        group.value.adbSumAssured == null ||


        group.value.adbSumAssured < this.minADBSALimit ||


        group.value.adbSumAssured > this.maxADBSALimit

      ) {


        console.log(


          Math.min(


            this.maxADBSALimit,


            this.smartShieldPremierForm.value.sumAssured!,

          ),

        );


        return { ADBSAErr: true };


      }

    }



    // if (


    //   group.value.adbSumAssured + group.value.atpdbSumAssured >


    //   group.value.sumAssured


    // ) {


    //   return { totalRiderPrem: true };


    // }


    return null;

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


    this.smartShieldPremierForm.controls.sumAssuredText.setValue(


      this.showText(this.sum),

    );


    this.smartShieldPremierForm.controls.sumAssured.setValue(this.sum);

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


    //   console.log(this.smartShieldPremierForm.controls.dob.updateValueAndValidity(),


    //   "this.smartShieldPremierForm.controls.dob.updateValueAndValidity"


    // );


    this.smartShieldPremierForm.controls.dob.updateValueAndValidity();


    // this.smartShieldPremierForm.controls.spouseDOB.markAsDirty();


    this.smartShieldPremierForm.markAllAsTouched();


    if (this.smartShieldPremierForm.status == "VALID") {


      console.log("inside");


      this.calculatePremiumAPICall();

    }

  }



  valPremWithRiderPrem(basicPremium: string, totalRiderPremium: number) {


    if (


      this.smartShieldPremierForm.controls.isATPDB ||


      this.smartShieldPremierForm.controls.isADB

    ) {


      if (parseInt(basicPremium) < totalRiderPremium) {


        // this.isError = true;


        // this.errorMsg = 'Total of Rider Premium should not be greater than 100% of the Base Premium.';


        // this.showFocus('sumAssured');


        return false;

      }

    }


    return true;

  }



  calculatePremiumAPICall() {


    const formValue = this.smartShieldPremierForm.value;


    let dob = moment(formValue.dob, "DD-MM-YYYY").toString();


    const age = moment().diff(dob, "years");


    if (formValue.sumAssuredText) {


      formValue.sumAssured = formValue.sumAssuredText.includes(",")


        ? parseInt(formValue.sumAssuredText.replace(/,/g, ""), 10)


        : parseInt(formValue.sumAssuredText);

    }



    let serviceTag = this.servList.apiNameList.smartShieldPremier;



    let xmlBodyParam = `<${serviceTag} xmlns="http://tempuri.org/">


      <Staff>${formValue.staffDiscount}</Staff>


      <planoption>${formValue.plan}</planoption>


      <premiumPayoption>${formValue.PPO}</premiumPayoption>

      <WholeLifeoption></WholeLifeoption>


      <smokertype>${formValue.isSmoker}</smokertype>


      <age>${age}</age>


      <gender>${formValue.gender}</gender>


      <policyTerm>${formValue.policyTerm}</policyTerm>


      <PPT>${formValue.PPT}</PPT>


      <premFreq>${formValue.premiumFrequency}</premFreq>


      <sumassured>${formValue.sumAssured}</sumassured>

      <isBetterHalfBenifit>No</isBetterHalfBenifit>

      <BetterHalfBenifitAge></BetterHalfBenifitAge>

      <BetterHalfBenifitsmokartype></BetterHalfBenifitsmokartype>

      <BetterHalfBenifitGender></BetterHalfBenifitGender>

      <Channel></Channel>


      <isadb>${formValue.isADB}</isadb>


      <adbterm>${formValue.isADB ? formValue.adbRiderTerm : 0}</adbterm>


      <adbsumassured>${formValue.isADB ? formValue.adbSumAssured : 0


      }</adbsumassured>


      <isatpdb>${formValue.isATPDB}</isatpdb>


      <atpdbterm>${formValue.isATPDB ? formValue.atpdbRiderTerm : 0}</atpdbterm>


      <atpdbsumassured>${formValue.isATPDB ? formValue.atpdbSumAssured : 0


      }</atpdbsumassured>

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


      smokerType: formValue.isSmoker,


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


      planOption: formValue.plan,



      isADBRider: formValue.isADB,


      adbTerm: formValue.isADB ? Number(formValue.adbRiderTerm) : 0,


      adbPPT: Number(formValue.adbRiderTerm),


      adbSA: formValue.isADB ? formValue.adbSumAssured : 0,



      isATPDBRider: formValue.isATPDB,


      atpdbTerm: formValue.isATPDB ? Number(formValue.atpdbRiderTerm) : 0,


      atpdbPPT: Number(formValue.atpdbRiderTerm),


      atpdbSA: formValue.isATPDB ? formValue.atpdbSumAssured : 0,

    };



    var inputObj = {


      formInputsByUser: this.formInputsByUser,


      productDetails: this.productDetails,


      requestBody: xmlBodyParam,

    };


    console.log("inputObj", inputObj);


    this.premCalc


      .calculatePremiumAPICall(


        inputObj,


        this.servList.apiNameList.smartShieldPremier,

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


    this.smartShieldPremierForm.valueChanges.subscribe(() => {


      if (this.showSuccess) {


        this.showSuccess = false;


        this.obj.showSuccess = this.showSuccess;


        this.productObject.emit(this.obj);

      }

    });

  }

}



