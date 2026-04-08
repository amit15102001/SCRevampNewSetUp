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
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-swadhan-supreme",
  templateUrl: "./smart-swadhan-supreme.component.html",
  styleUrl: "./smart-swadhan-supreme.component.css",
  standalone: false,
})
export class SmartSwadhanSupremeComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  constructor(
    private apiServ: ApiServiceService,
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService
  ) { }

  productCat: any;
  productDetails: any;

  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();
  moment = moment;
  age: any;
  year: any;
  month: any;
  isToShowProposerDetails: any;
  isLAMinor: any;
  frequencys: any = ["Yearly", "Half-Yearly", "Monthly"];
  terms: any = [
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
    29, 30,
  ];
  payings: any = [7, 10, 15];
  planCode: any;
  api: any;

  isMobile: any;
  smokerMaxSumAssured = 9900000;
  minRiderSA = 50000;
  policyTermOptionList: [];
  adbRiderTermId: any;
  appdTermErrId: any;
  adbSumAssuredErrorId: any;
  appdRiderTermId: any;
  appdbSumAssuredErrorId: any;
  appdbRiderTermList = [0];
  adbRiderTermList = [0];
  maxvalue: any;
  riderSAMax: any;
  minPolicyTerm: any = 15;
  maxPolicyTerm: any = 30;
  minRiderTerm: any;
  maxTermRider: any;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;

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
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Protection Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3D",
    )[0];
    console.log("product details:", this.productCat);
    console.log("product details:", this.productDetails);

    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.smartSwadhanSupreme.get("dob")?.valueChanges.subscribe((value) => {
      var years = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();
      this.smartSwadhanSupreme.controls.age.setValue(
        Number(Number.isNaN(years) ? 0 : years)
      );
      if (years >= 18 && years <= 60) {
        this.age = moment
          .duration(moment().diff(moment(value, "DD/MM/YYYY")))
          .years();
      } else {
        this.age = null;
      }
    });

    this.smartSwadhanSupreme
      .get("premiumPayoption")
      ?.valueChanges.subscribe((value) => {
        if (value == "Regular") {
          this.minPolicyTerm = 10;
          this.setRiderTerm(10, 10);
          this.setAdbRiderTerm(10, 10);
        } else {
          this.minPolicyTerm = 15;
          this.setRiderTerm(
            Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
            Number(this.smartSwadhanSupreme.value.policyTerm)
          );
          this.setAdbRiderTerm(
            Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
            Number(this.smartSwadhanSupreme.value.policyTerm)
          );
        }
        this.setPolicyterm(this.minPolicyTerm, this.maxPolicyTerm);
      });

    this.smartSwadhanSupreme
      .get("premPayingTerm")
      ?.valueChanges.subscribe((values) => {
        var policyTerm = Number(this.smartSwadhanSupreme.value.policyTerm);
        var ppt = Number(values);
        var minRiderTerm, maxRiderTerm;
        console.log("sgavDHDh", ppt);


        if (this.smartSwadhanSupreme.get("premiumPayoption")?.value == "LPPT") {
          console.log("sgavh");

          this.minRiderTerm = ppt + 1;
          console.log("sgavhhhhh", this.minRiderTerm);


        }
        else {
          console.log("sgavh");

          this.minRiderTerm = ppt;
          console.log("sgavhhhelsehh", this.minRiderTerm);

        }
        if (ppt == 7 || ppt == 10) {
          this.minPolicyTerm = 15;
        } else if (ppt == 15) {
          this.minPolicyTerm = 20;
        }

        this.maxTermRider = policyTerm;
        this.setRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setAdbRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setPolicyterm(this.minPolicyTerm, this.maxPolicyTerm);
      });

    this.smartSwadhanSupreme
      .get("policyTerm")
      ?.valueChanges.subscribe((values) => {
        this.maxTermRider = values;
        var options = this.smartSwadhanSupreme.value.premiumPayoption;
        if (options == "Regular") {
          this.minRiderTerm = values;
          this.maxTermRider = values;
        } else {
          this.minRiderTerm = Number(
            this.smartSwadhanSupreme.value.premPayingTerm
          ) + 1;
        }
        this.setAdbRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setRiderTerm(this.minRiderTerm, this.maxTermRider);
      });

    this.smartSwadhanSupreme
      .get("showADB")
      ?.valueChanges.subscribe((values) => {
        if (values) {
          if (this.smartSwadhanSupreme.value.premiumPayoption == "Regular")
            this.setAdbRiderTerm(
              Number(this.smartSwadhanSupreme.value.policyTerm),
              Number(this.smartSwadhanSupreme.value.policyTerm)
            );
          else
            this.setAdbRiderTerm(
              Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
              Number(this.smartSwadhanSupreme.value.policyTerm)
            );
        }
      });

    this.smartSwadhanSupreme
      .get("showAPPDB")
      ?.valueChanges.subscribe((values) => {
        if (values) {
          if (this.smartSwadhanSupreme.value.premiumPayoption == "Regular")
            this.setRiderTerm(
              Number(this.smartSwadhanSupreme.value.policyTerm),
              Number(this.smartSwadhanSupreme.value.policyTerm)
            );
          else
            this.setRiderTerm(
              Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
              Number(this.smartSwadhanSupreme.value.policyTerm)
            );
        }
      });


    if (this.smartSwadhanSupreme.get('premiumPayoption')?.value == 'LPPT') {
      this.setRiderTerm(
        Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
        Number(this.smartSwadhanSupreme.value.policyTerm)
      );
      this.setAdbRiderTerm(
        Number(this.smartSwadhanSupreme.value.premPayingTerm) + 1,
        Number(this.smartSwadhanSupreme.value.policyTerm)
      );
    }
  }

  public smartSwadhanSupreme = new FormGroup(
    {
      staff_discount: new FormControl("false"),
      gender: new FormControl("Male", Validators.required),
      isSmoker: new FormControl("Non-Smoker", [Validators.required]),
      dob: new FormControl("", [Validators.required, this.valage]),
      age: new FormControl({ value: 0, disabled: true }),
      policyTerm: new FormControl(10, [Validators.required]),
      premiumFrequency: new FormControl("Yearly", [Validators.required]),
      premAmount: new FormControl(2500000),
      premAmounttext: new FormControl("25,00,000", [
        Validators.required,
        this.mutipleof,
      ]),
      premPayingTerm: new FormControl(7, [Validators.required]),
      premiumPayoption: new FormControl("Regular", [Validators.required]),
      showADB: new FormControl(false),
      ADBTerm: new FormControl(0),
      ADBSA: new FormControl(0),
      showAPPDB: new FormControl(false),
      APPDTerm: new FormControl(0),
      APPDBSA: new FormControl(0),
    },
    {
      validators: [
        this.validateMaturity,
        this.validatepremAmount.bind(this),
        this.maturityValidation,

        this.validateADBRiderSumAssured.bind(this),
        this.validateAPPDBRiderSumAssured.bind(this),
      ],
    }
  );

  valage(control: AbstractControl) {
    var age = moment(control.value, "DD/MM/YYYY");
    const year = moment().diff(age, "years");
    // const a = moment();
    // const year = moment.duration(a.diff(control.value)).years();
    // console.log(year);
    if (year < 18 || year > 60) {
      return { ageErr1: true };
    }
    return null;
  }
  setAdbRiderTerm(min: any, max: any) {
    console.log("setAdbRiderTerm", min, max);

    this.adbRiderTermList = [];
    for (let index = min; index <= max; index++) {
      this.adbRiderTermList.push(index);
      // this.appdbRiderTermList.push(index)
    }
    this.smartSwadhanSupreme.controls.ADBTerm.setValue(
      this.adbRiderTermList[0]
    );
  }

  setRiderTerm(min: any, max: any) {
    // this.adbRiderTermList = [];
    this.appdbRiderTermList = [];

    console.log("setrider", min, max);

    for (let index = min; index <= max; index++) {
      // this.adbRiderTermList.push(index);
      this.appdbRiderTermList.push(index);
    }

    this.smartSwadhanSupreme.controls.APPDTerm.setValue(
      this.appdbRiderTermList[0]
    );
  }

  setPolicyterm(min: any, max: any) {
    this.terms = [];
    for (let index = min; index <= max; index++) {
      this.terms.push(index);
    }
    this.smartSwadhanSupreme.controls.policyTerm.setValue(this.terms[0]);
  }
  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = moment(group.get("dob")?.value, "DD/MM/YYYY");
    const a = moment();
    const plan = group.get("plan")?.value;
    const ppt = group.get("ppt")?.value;
    const year = moment.duration(a.diff(date)).years();
    const maturity = year + Number(policyTerm);

    if (maturity > 75) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  validatepremAmount(group: AbstractControl) {
    var sumAssured = group.get("premAmount")?.value;
    var txt = group.get("premAmounttext")?.value;
    var parts = txt.toString().split(",");
    txt = parts.join("");

    if (txt == sumAssured) {
      if (sumAssured < 2500000) {
        this.form.premAmounttext.setValue("2500000");
        this.form.premAmount.setValue(2500000);
        return { minSumError: true };
      }
    } else {
      if (txt < 2500000) {
        return { minSumError: true };
      }
    }

    return null;
  }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 50000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //---------------------------------------

  get form() {
    return this.smartSwadhanSupreme.controls;
  }

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.premAmounttext.setValue("25,00,000");
        this.form.premAmount.setValue(2500000);
      } else {
        this.form.premAmount.setValue(numberValue);
        this.form.premAmounttext.setValue(this.showText(numberValue));
      }
    } else {
      this.form.premAmounttext.setValue("25,00,000");
      this.form.premAmount.setValue(2500000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartSwadhanSupreme.value.premAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.premAmounttext.setValue(OnlyNumber);

    return OnlyNumber;
  }

  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      let adbSumAssured = group.get("ADBSA")?.value;
      let sumAssured = parseInt(group.get("premAmount")?.value);
      let maxSumassured = Math.min(sumAssured * 3, 20000000);

      if (
        isNaN(adbSumAssured) ||
        adbSumAssured === undefined ||
        adbSumAssured === null ||
        adbSumAssured === ""
      ) {
        this.adbSumAssuredErrorId = `Please enter ADB Rider Sum Assured.`;
        return { adbSumAssuredErrorId: true };
      } else if (
        adbSumAssured < this.minRiderSA ||
        adbSumAssured > maxSumassured
      ) {
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB between 
        ${new Intl.NumberFormat("en-IN").format(
          this.minRiderSA
        )} and ${new Intl.NumberFormat("en-IN").format(maxSumassured)}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateAPPDBRiderSumAssured(group: AbstractControl) {
    if (group.value.showAPPDB) {
      let appdbSumAssured = group.get("APPDBSA")?.value;
      let sumAssured = parseInt(group.get("premAmount")?.value);
      let maxSumassured = Math.min(sumAssured, 15000000);
      if (
        appdbSumAssured === undefined ||
        appdbSumAssured === null ||
        appdbSumAssured === ""
      ) {
        this.appdbSumAssuredErrorId = `Please enter APPD Rider Sum Assured.`;
        return { appdbSumAssuredErrorId: true };
      } else if (
        appdbSumAssured < this.minRiderSA ||
        appdbSumAssured > maxSumassured
      ) {
        this.appdbSumAssuredErrorId = `Enter Sum assured for APPD between ${new Intl.NumberFormat(
          "en-IN"
        ).format(this.minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxSumassured
        )}.`;
        return { appdbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateRiderSA = (control: AbstractControl) => {
    let sumAssured = control.value;

    if (sumAssured === undefined || sumAssured === null || sumAssured === "") {
      // this.sumAssuredErrorId = `Please enter APPDB Rider Sum Assured.`;
      return { sumAssuredErrorId: true };
    } else if (sumAssured < this.minRiderSA || sumAssured > this.riderSAMax) {
      return { sumAssuredErrorId: true };
    }
    return null;
  };

  maturityValidation(group: AbstractControl) {
    const date = moment(group.get("dob")?.value, "DD/MM/YYYY");
    const year = moment.duration(moment().diff(date)).years();
    const term = group.get("policyTerm")?.value;
    let maturityAge = year + Number(term);

    if (maturityAge < 18 || maturityAge > 75) {
      return { maturityAgeErrId: true };
    }
    return null;
  }

  //-------------------- summassured --------------------//

  onSubmit() {
    console.log(this.smartSwadhanSupreme);
    this.smartSwadhanSupreme.markAllAsTouched();
    if (this.smartSwadhanSupreme.valid) {
      var xmlBodyParam = `<getPremiumSmartSwadhanSupreme2 xmlns="http://tempuri.org/">
      <channelType></channelType>
      <isStaff>${this.smartSwadhanSupreme.controls.staff_discount.value}</isStaff>
      <state>false</state>
      <smokertype>${this.smartSwadhanSupreme.controls.isSmoker.value}</smokertype>
      <gender>${this.smartSwadhanSupreme.controls.gender.value}</gender>
      <age>${this.age}</age>
      <premiumPayoption>${this.smartSwadhanSupreme.controls.premiumPayoption.value}</premiumPayoption>
      <policyTerm>${this.smartSwadhanSupreme.controls.policyTerm.value}</policyTerm>
      <premPayingTerm>${this.smartSwadhanSupreme.controls.premiumPayoption.value == "Regular" ? this.smartSwadhanSupreme.controls.policyTerm.value : this.smartSwadhanSupreme.controls.premPayingTerm.value}</premPayingTerm>
      <premFreq>${this.smartSwadhanSupreme.controls.premiumFrequency.value}</premFreq>
      <sumAssured>${this.smartSwadhanSupreme.controls.premAmount.value}</sumAssured>
      <isadb>${this.smartSwadhanSupreme.controls.showADB.value}</isadb>
      <adbterm>${this.smartSwadhanSupreme.controls.showADB ? this.smartSwadhanSupreme.value.ADBTerm : 0}</adbterm>
      <adbsumassured>${this.smartSwadhanSupreme.value.showADB ? this.smartSwadhanSupreme.value.ADBSA : 0}</adbsumassured>
        <isappdb>${this.smartSwadhanSupreme.controls.showAPPDB.value}</isappdb>
        <appdbterm>${this.smartSwadhanSupreme.controls.showAPPDB ? this.smartSwadhanSupreme.value.APPDTerm : 0}</appdbterm>
        <appdbsumassured>${this.smartSwadhanSupreme.value.showAPPDB
          ? this.smartSwadhanSupreme.value.APPDBSA
          : 0
        }</appdbsumassured>
      <IsBackdate></IsBackdate>
      <Backdate></Backdate>
      <IsMines></IsMines>
    </getPremiumSmartSwadhanSupreme2>`;

      //move to call api service hit

      // this.apiServ.callServiceHits('getPremiumSmartSwadhanSupreme', '', '')

      this.formInputsByUser = {
        proposerName: "-",
        age: this.age,
        gender: this.form.gender.value,
        isStaff: this.smartSwadhanSupreme.controls.staff_discount.value,
        isSmoker: this.smartSwadhanSupreme.controls.isSmoker.value,
        premiumAmount: this.smartSwadhanSupreme.controls.premAmount.value,
        premiumFrequency:
          this.smartSwadhanSupreme.controls.premiumFrequency.value,
        policyTerm: this.smartSwadhanSupreme.controls.policyTerm.value,
        quotationNumber: "",
        PlanName: "",
        LaDOB: this.smartSwadhanSupreme.controls.dob.value,
        ProposerDOB: "",
        BasicSA: "",
        TotalPremAmt: this.smartSwadhanSupreme.controls.premAmount.value,
        Frequency: this.smartSwadhanSupreme.controls.premiumFrequency.value,
        PolicyTerm: this.smartSwadhanSupreme.controls.policyTerm.value,
        PremPayingTerm:
          this.smartSwadhanSupreme.controls.premiumPayoption.value == "Regular"
            ? this.smartSwadhanSupreme.controls.policyTerm.value
            : this.smartSwadhanSupreme.controls.premPayingTerm.value,
        premiumPayoption:
          this.smartSwadhanSupreme.controls.premiumPayoption.value,
        viewOfADBRiderOption: this.smartSwadhanSupreme.value.showADB,
        adbRiderDetails: {
          adbTerm: this.smartSwadhanSupreme.value.ADBTerm,
          adbSumAssured: this.smartSwadhanSupreme.value.ADBSA,
        },
        viewOfappdbiderOption: this.smartSwadhanSupreme.value.showAPPDB,
        appdbRiderDetails: {
          appdbTerm: this.smartSwadhanSupreme.value.APPDTerm,
          appdbSumAssured: this.smartSwadhanSupreme.value.APPDBSA,
        },
        PlanCode: "SSWAP",
        KFC: "N",
        plans: "",
        userType: "",
      };

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      console.log(inputObj);
      this.premCalc
        .calculatePremiumAPICall(inputObj, "getPremiumSmartSwadhanSupreme2")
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
  }
  onFormChange() {
    this.smartSwadhanSupreme.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
