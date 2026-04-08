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
  selector: "app-smart-swadhan-plus",
  templateUrl: "./smart-swadhan-plus.component.html",
  styleUrls: ["./smart-swadhan-plus.component.css"],
  standalone: false
})
export class SmartSwadhanPlusComponent implements OnInit {
  constructor(
    private apiServ: ApiServiceService,
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
    private serviceList: ServiceListService
  ) { }

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;

  age: any;
  year: any;
  month: any;
  isToShowProposerDetails: any;
  minPolicyTerm: any = 15;
  maxPolicyTerm: any = 30;
  frequencys: any = ["Yearly", "Half-Yearly", "Monthly"];
  terms: any = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  payings: any = [7, 10, 15];
  planCode: any;
  api: any;
  riderSAMax: any;
  minRiderSA = 50000;
  minRiderTerm: any;
  maxTermRider: any;
  minPremium: any;
  maxPremium: any;
  adbRiderTermId: any;
  appdTermErrId: any;
  adbSumAssuredErrorId: any;
  appdRiderTermId: any;
  appdbSumAssuredErrorId: any;
  sumAssuredErrId: any;
  appdbRiderTermList = [0];
  adbRiderTermList = [0];
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  // WaiverRiderTermList = [0];
  // WaiverSumAssuredErrorId: any;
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
  //--------------------Form Controls ----------------------------//

  public smartSwadhanPlus = new FormGroup(
    {
      staff_discount: new FormControl("false"),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage]),
      plan: new FormControl("Single", [Validators.required]),
      policyTerm: new FormControl(15, [Validators.required]),
      premiumFrequency: new FormControl("Yearly", [Validators.required]),
      premiumPayingTerm: new FormControl(7),
      sumAssured: new FormControl(500000),
      sumAssuredtext: new FormControl("5,00,000", [
        Validators.required,
        this.mutipleof,
      ]),
      showADB: new FormControl(false),
      ADBTerm: new FormControl(0),
      ADBSA: new FormControl(0),
      showAPPDB: new FormControl(false),
      APPDTerm: new FormControl(0),
      APPDBSA: new FormControl(0),
      // showWaiver: new FormControl(false),
      // WaiverTerm: new FormControl(0),
      // WaiverSA: new FormControl(0),
    },
    {
      validators: [
        this.validatePremiumPayingTermBasedOnPlan,
        this.validateMaturity,

        this.validateADBRiderSumAssured.bind(this),
        this.validateAPPDBRiderSumAssured.bind(this),
        // this.validateWaiverRiderSumAssured.bind(this),
      ],
    },
  );

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Protection Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3W",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.smartSwadhanPlus.get("dob")?.valueChanges.subscribe((value) => {
      var years = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();
      if (years >= 18 && years <= 60) {
        this.age = moment
          .duration(moment().diff(moment(value, "DD/MM/YYYY")))
          .years();
      } else {
        this.age = null;
      }
    });

    this.smartSwadhanPlus.get("plan")?.valueChanges.subscribe((value) => {
      if (value == "Regular") {
        this.minPolicyTerm = 15;
        this.setRiderTerm(15, 15);
        this.setAdbRiderTerm(15, 15);
        // this.setWaiverRiderTerm(15, 15)
      }
      if (value == "Single") {
        this.minRiderTerm = 1;
        this.maxTermRider = Number(this.smartSwadhanPlus.value.policyTerm);

        this.setRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setAdbRiderTerm(this.minRiderTerm, this.maxTermRider);
        // this.setWaiverRiderTerm(this.minRiderTerm, this.maxTermRider)
      } else {
        this.minPolicyTerm = 15;
        this.setRiderTerm(
          Number(this.smartSwadhanPlus.value.premiumPayingTerm) + 1,
          Number(this.smartSwadhanPlus.value.policyTerm),
        );
        this.setAdbRiderTerm(
          Number(this.smartSwadhanPlus.value.premiumPayingTerm) + 1,
          Number(this.smartSwadhanPlus.value.policyTerm),
        );
        // this.setWaiverRiderTerm(
        //   Number(this.smartSwadhanPlus.value.premiumPayingTerm) + 1,
        //   Number(this.smartSwadhanPlus.value.policyTerm),
        // );
      }
      this.setPolicyterm(this.minPolicyTerm, this.maxPolicyTerm);
    });

    this.smartSwadhanPlus
      .get("premiumPayingTerm")
      ?.valueChanges.subscribe((values) => {
        var policyTerm = Number(this.smartSwadhanPlus.value.policyTerm);
        var ppt = Number(values);
        var minRiderTerm, maxRiderTerm;

        if (this.smartSwadhanPlus.get('plan')?.value == "LPPT") {
          this.minRiderTerm = ppt + 1;
        } else {
          this.minRiderTerm = ppt;
        }
        if (ppt == 7 || ppt == 10) {
          this.minPolicyTerm = 15;
        } else if (ppt == 15) {
          this.minPolicyTerm = 20;
        }
        this.maxTermRider = policyTerm;
        this.setRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setAdbRiderTerm(this.minRiderTerm, this.maxTermRider);
        // this.setWaiverRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setPolicyterm(this.minPolicyTerm, this.maxPolicyTerm);
      });
    this.smartSwadhanPlus
      .get("policyTerm")
      ?.valueChanges.subscribe((values) => {
        this.maxTermRider = values;
        var options = this.smartSwadhanPlus.value.plan;
        if (options == "Regular") {
          this.minRiderTerm = values;
          this.maxTermRider = values;
        } else if (options == "LPPT") {
          this.minRiderTerm =
            Number(this.smartSwadhanPlus.value.premiumPayingTerm);
        } else {
          // this.minRiderTerm =
          //   Number(this.smartSwadhanPlus.value.premiumPayingTerm);
          this.minRiderTerm = 1;
        }
        this.setAdbRiderTerm(this.minRiderTerm, this.maxTermRider);
        this.setRiderTerm(this.minRiderTerm, this.maxTermRider);
        // this.setWaiverRiderTerm(this.minRiderTerm, this.maxTermRider);
      });

    this.smartSwadhanPlus.get("showADB")?.valueChanges.subscribe((values) => {
      if (values) {
        if (this.smartSwadhanPlus.value.plan == "Regular")
          this.setAdbRiderTerm(
            Number(this.smartSwadhanPlus.value.policyTerm),
            Number(this.smartSwadhanPlus.value.policyTerm),
          );
        else if (this.smartSwadhanPlus.value.plan == "Single")
          this.setAdbRiderTerm(
            1,
            Number(this.smartSwadhanPlus.value.policyTerm),
          );
        else
          this.setAdbRiderTerm(
            Number(this.smartSwadhanPlus.value.premiumPayingTerm),
            Number(this.smartSwadhanPlus.value.policyTerm),
          );
      }
    });

    this.smartSwadhanPlus.get("showAPPDB")?.valueChanges.subscribe((values) => {
      if (values) {
        if (this.smartSwadhanPlus.value.plan == "Regular")
          this.setRiderTerm(
            Number(this.smartSwadhanPlus.value.policyTerm),
            Number(this.smartSwadhanPlus.value.policyTerm),
          );
        else if (this.smartSwadhanPlus.value.plan == "Single")
          this.setRiderTerm(1, Number(this.smartSwadhanPlus.value.policyTerm));
        else
          this.setRiderTerm(
            Number(this.smartSwadhanPlus.value.premiumPayingTerm) + 1,
            Number(this.smartSwadhanPlus.value.policyTerm),
          );
      }
    });
    // this.smartSwadhanPlus.get("showWaiver")?.valueChanges.subscribe((values) => {
    //   if (values) {
    //     if (this.smartSwadhanPlus.value.plan == "Regular")
    //       this.setWaiverRiderTerm(
    //         Number(this.smartSwadhanPlus.value.policyTerm),
    //         Number(this.smartSwadhanPlus.value.policyTerm),
    //       );
    //     else if (this.smartSwadhanPlus.value.plan == "Single")
    //       this.setWaiverRiderTerm(1, Number(this.smartSwadhanPlus.value.policyTerm));
    //     else
    //       this.setWaiverRiderTerm(
    //         Number(this.smartSwadhanPlus.value.premiumPayingTerm),
    //         Number(this.smartSwadhanPlus.value.policyTerm),
    //       );
    //   }
    // });
  }

  get f() {
    return this.smartSwadhanPlus.controls;
  }

  setPolicyterm(min: any, max: any) {
    this.terms = [];
    for (let index = min; index <= max; index++) {
      this.terms.push(index);
    }
    this.smartSwadhanPlus.controls.policyTerm.setValue(this.terms[0]);
  }
  setAdbRiderTerm(min: any, max: any) {
    this.adbRiderTermList = [];
    for (let index = min; index <= max; index++) {
      this.adbRiderTermList.push(index);
      // this.appdbRiderTermList.push(index)
    }
    this.smartSwadhanPlus.controls.ADBTerm.setValue(this.adbRiderTermList[0]);
  }

  setRiderTerm(min: any, max: any) {
    // this.adbRiderTermList = [];
    this.appdbRiderTermList = [];

    for (let index = min; index <= max; index++) {
      // this.adbRiderTermList.push(index);
      this.appdbRiderTermList.push(index);
    }

    this.smartSwadhanPlus.controls.APPDTerm.setValue(
      this.appdbRiderTermList[0],
    );
  }
  // setWaiverRiderTerm(min: any, max: any) {
  //   // this.adbRiderTermList = [];
  //   this.WaiverRiderTermList = [];

  //   for (let index = min; index <= max; index++) {
  //     // this.adbRiderTermList.push(index);
  //     this.WaiverRiderTermList.push(index);
  //   }

  //   this.smartSwadhanPlus.controls.WaiverTerm.setValue(
  //     this.WaiverRiderTermList[0],
  //   );
  // }
  valage(control: AbstractControl) {
    const a = moment();
    const year = moment.duration(a.diff(control.value)).years();
    if (year < 18 || year > 60) {
      return { ageErr1: true };
    }
    return null;
  }

  validatePremiumPayingTermBasedOnPlan(group: AbstractControl) {
    var policyTerm = Number(group.get("policyTerm")?.value);
    var plan = group.get("plan")?.value;
    var ppt = Number(group.get("premiumPayingTerm")?.value);
    console.log(ppt);
    if (plan === "LPPT") {
      if (policyTerm >= 15 && policyTerm < 20 && ppt === 15) {
        return { ppt1Error: true };
      } else if (policyTerm >= 10 && policyTerm < 15 && ppt !== 5) {
        return { ppt2Error: true };
      }
    }
    return null;
  }

  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = group.get("dob")?.value;
    const a = moment();
    const year = moment.duration(a.diff(moment(date, "DD/MM/YYYY"))).years();
    const maturity = year + Number(policyTerm);

    if (maturity > 75) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  // validateSumAssured(group: AbstractControl) {
  //   const frequency = group.get("frequencys")?.value;
  //   const plan = group.get("plan")?.value;

  // if (plan === "LPPT" || plan === "Regular") {
  //     if (frequency === "Yearly") {
  //       this.minPremium = 5000;
  //       this.maxPremium = 180000;
  //     } else if (frequency === "Half-Yearly") {
  //       this.minPremium = 2550;
  //       this.maxPremium = 91800;
  //     } else if (frequency === "Monthly") {
  //       this.minPremium = 425;
  //       this.maxPremium = 15300;
  //     } else {
  //             this.sumAssuredErrId = `Enter Sum assured for frequency between ${this.minPremium} and ${this.maxPremium}.`;

  //       return { sumAssuredErrId: true };
  //     }

  //     return null;
  //   } else {
  //     this.minPremium = 19000;
  //     this.maxPremium = 779000;
  //     this.sumAssuredErrId = `Enter Sum assured for Single between ${this.minPremium} and ${this.maxPremium}.`;
  //     return null;
  //   }
  // }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 10000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //-------------------- summassured --------------------//
  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.f.sumAssuredtext.setValue("5,00,000");
        this.f.sumAssured.setValue(500000);
      } else {
        this.f.sumAssured.setValue(numberValue);
        this.f.sumAssuredtext.setValue(this.showText(numberValue));
      }
    } else {
      this.f.sumAssuredtext.setValue("5,00,000");
      this.f.sumAssured.setValue(500000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartSwadhanPlus.value.sumAssured = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.f.sumAssuredtext.setValue(OnlyNumber);
    console.log(val);
    return OnlyNumber;
  }

  // ----------------Rider-----------------
  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      let adbSumAssured = group.get("ADBSA")?.value;
      let sumAssured = parseInt(group.get("sumAssured")?.value);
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
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB Rider between 
        ${new Intl.NumberFormat("en-IN").format(
          this.minRiderSA,
        )} and ${new Intl.NumberFormat("en-IN").format(maxSumassured)}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateAPPDBRiderSumAssured(group: AbstractControl) {
    if (group.value.showAPPDB) {
      let appdbSumAssured = group.get("APPDBSA")?.value;
      let premAmount = parseInt(group.get("sumAssured")?.value);
      let maxSumassured = Math.min(premAmount, 15000000);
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
        this.appdbSumAssuredErrorId = `Enter Sum assured for APPD Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(this.minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxSumassured,
        )}.`;
        return { appdbSumAssuredErrorId: true };
      }
    }
    return null;
  }
  // validateWaiverRiderSumAssured(group: AbstractControl) {
  //   let minRiderSA = 10000
  //   if (group.value.showWaiver) {
  //     let WaiverSumAssured = group.get("WaiverSA")?.value;
  //     let premAmount = parseInt(group.get("sumAssured")?.value);
  //     let maxSumassured = Math.min(premAmount, 15000000);
  //     if (
  //       WaiverSumAssured === undefined ||
  //       WaiverSumAssured === null ||
  //       WaiverSumAssured === ""
  //     ) {
  //       this.WaiverSumAssuredErrorId = `Please enter WOP Rider Sum Assured.`;
  //       return { WaiverSumAssuredErrorId: true };
  //     } else if (
  //       WaiverSumAssured < minRiderSA ||
  //       WaiverSumAssured > maxSumassured
  //     ) {
  //       this.WaiverSumAssuredErrorId = `Enter Sum assured for WOP Rider between ${new Intl.NumberFormat(
  //         "en-IN",
  //       ).format(minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
  //         maxSumassured,
  //       )}.`;
  //       return { WaiverSumAssuredErrorId: true };
  //     }
  //   }
  //   return null;
  // }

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

  onSubmit() {
    this.smartSwadhanPlus.markAllAsTouched();
    if (this.smartSwadhanPlus.valid) {
      let serviceName = this.serviceList.apiNameList.smartSwadhanPlus
      var xmlBodyParam = ` <${serviceName} xmlns="http://tempuri.org/">
      <isStaff>${this.smartSwadhanPlus.value.staff_discount}</isStaff>
      <isJKResident>false</isJKResident>
      <age>${this.age}</age>
      <gender>${this.smartSwadhanPlus.value.gender}</gender>
   
      <plan>${this.smartSwadhanPlus.value.plan}</plan>
      <policyTerm>${this.smartSwadhanPlus.value.policyTerm}</policyTerm>
      <premFreq>${this.f.plan.value == "Single" ? "Single" : this.f.premiumFrequency.value
        }</premFreq>
      <sumAssured>${this.smartSwadhanPlus.value.sumAssured}</sumAssured>
      <premPayingTerm>${this.f.plan.value == "LPPT"
          ? this.f.premiumPayingTerm.value
          : this.f.policyTerm.value
        }</premPayingTerm>
          <isadb>${this.smartSwadhanPlus.controls.showADB.value}</isadb>
         <adbterm>${this.smartSwadhanPlus.controls.showADB
          ? this.smartSwadhanPlus.value.ADBTerm
          : 0
        }</adbterm>
      <adbsumassured>${this.smartSwadhanPlus.value.showADB
          ? this.smartSwadhanPlus.value.ADBSA
          : 0
        }</adbsumassured>
        <isappdb>${this.smartSwadhanPlus.controls.showAPPDB.value}</isappdb>
        <appdbterm>${this.smartSwadhanPlus.controls.showAPPDB
          ? this.smartSwadhanPlus.value.APPDTerm
          : 0
        }</appdbterm>
        <appdbsumassured>${this.smartSwadhanPlus.value.showAPPDB
          ? this.smartSwadhanPlus.value.APPDBSA
          : 0
        }</appdbsumassured>
         
    <IsBackdate>false</IsBackdate>
    <Backdate></Backdate>
    <IsMines></IsMines>
    <KFC>false</KFC>
  </${serviceName}>`;
//      <proposerAge>${this.age}</proposerAge>     
// <proposerGender>${this.smartSwadhanPlus.value.gender}</proposerGender>
  // <isWop>${this.smartSwadhanPlus.controls.showWaiver.value}</isWop>
  //       <wopTerm>${this.smartSwadhanPlus.controls.showWaiver
  //         ? this.smartSwadhanPlus.value.WaiverTerm
  //         : 0
  //       }</wopTerm>

      this.formInputsByUser = {
        age: this.age,
        gender: this.smartSwadhanPlus.value.gender,
        isStaff: this.smartSwadhanPlus.value.staff_discount,
        premiumFrequency:
          this.smartSwadhanPlus.value.plan == "Single"
            ? "Single"
            : this.smartSwadhanPlus.value.premiumFrequency,
        policyTerm: this.smartSwadhanPlus.value.policyTerm,
        premiumPayingTerm:
          this.f.plan.value == "Single"
            ? "1"
            : this.f.plan.value == "Regular"
              ? this.f.policyTerm.value
              : this.f.plan.value == "LPPT"
                ? this.f.premiumPayingTerm.value
                : "0",
        planOption: this.f.plan.value,
        premiumAmount: this.f.sumAssured.value,
        WishToBAckDate: false,
        BackDate: "",
        quotationNumber: "",
        PlanName: this.productDetails.productName,
        LaDOB: moment(this.f.dob.value, "DD/MM/YYYY").format("DD-MM-YYYY"),
        ProposerDOB: "",
        BasicSA: this.f.sumAssured.value,
        TotalPremAmt: "",
        // Frequency:
        //   this.f.plan.value != "Single"
        //     ? this.f.premiumFrequency.value
        //     : "Single",
        PolicyTerm: this.f.policyTerm.value,
        viewOfADBRiderOption: this.smartSwadhanPlus.value.showADB,
        adbRiderDetails: {
          adbTerm: this.smartSwadhanPlus.value.ADBTerm,
          adbSumAssured: this.smartSwadhanPlus.value.ADBSA,
        },
        viewOfappdbiderOption: this.smartSwadhanPlus.value.showAPPDB,
        appdbRiderDetails: {
          appdbTerm: this.smartSwadhanPlus.value.APPDTerm,
          appdbSumAssured: this.smartSwadhanPlus.value.APPDBSA,
        },
        // viewOfWaiverOption: this.smartSwadhanPlus.value.showWaiver,
        // waiverRiderDetails: {
        //   waiverTerm: this.smartSwadhanPlus.value.WaiverTerm,
        //   waiverSumAssured: this.smartSwadhanPlus.value.WaiverSA
        // },
        PlanCode: "1Z",
        KFC: "N",
        userType: "",
      };

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartSwadhanPlus,
        )
        .then((response: any) => {
          console.log(response, 'response')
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
    this.smartSwadhanPlus.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
