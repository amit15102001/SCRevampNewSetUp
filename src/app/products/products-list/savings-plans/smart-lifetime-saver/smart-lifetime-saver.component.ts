import { formatDate } from "@angular/common";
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
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-lifetime-saver",
  templateUrl: "./smart-lifetime-saver.component.html",
  styleUrls: ["./smart-lifetime-saver.component.css"],
  standalone: false
})
export class SmartLifetimeSaverComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  newage: number;

  @HostListener("onpagehide")
  doSomething(): boolean {
    this.displayPopUp.showPopUp("back");
    return false;
  }

  productCat: any;
  productDetails: any;
  moment = moment;

  OnlyNumber: any = "36,000";
  sum: any = 36000;
  age: number;
  minAgeLimit = 0;
  maxAgeLimit = 55;
  minPremLimit = 30000;
  maxPremLimit = 999900000;
  showProposer = false;
  PPTList = [10, 12, 15];
  PFList = ["Yearly", "Half Yearly", "Monthly"];
  riderPPTList: any = [10];
  riderTermList: any[] = [];
  maxDate: any;
  minRiderLimit = 50000;
  maxADBRiderLimit: any;
  maxAPPDBRiderLimit: any;
  data = [
    { age: 0, dbm: 15.0 },
    { age: 1, dbm: 14.95 },
    { age: 2, dbm: 14.9 },
    { age: 3, dbm: 14.85 },
    { age: 4, dbm: 14.8 },
    { age: 5, dbm: 14.75 },
    { age: 6, dbm: 14.7 },
    { age: 7, dbm: 14.65 },
    { age: 8, dbm: 14.6 },
    { age: 9, dbm: 14.55 },
    { age: 10, dbm: 14.5 },
    { age: 11, dbm: 14.45 },
    { age: 12, dbm: 14.4 },
    { age: 13, dbm: 14.35 },
    { age: 14, dbm: 14.3 },
    { age: 15, dbm: 14.25 },
    { age: 16, dbm: 14.2 },
    { age: 17, dbm: 14.15 },
    { age: 18, dbm: 14.1 },
    { age: 19, dbm: 14.05 },
    { age: 20, dbm: 14.0 },
    { age: 21, dbm: 13.95 },
    { age: 22, dbm: 13.9 },
    { age: 23, dbm: 13.85 },
    { age: 24, dbm: 13.8 },
    { age: 25, dbm: 13.75 },
    { age: 26, dbm: 13.7 },
    { age: 27, dbm: 13.65 },
    { age: 28, dbm: 13.6 },
    { age: 29, dbm: 13.55 },
    { age: 30, dbm: 13.5 },
    { age: 31, dbm: 13.4 },
    { age: 32, dbm: 13.3 },
    { age: 33, dbm: 13.2 },
    { age: 34, dbm: 13.1 },
    { age: 35, dbm: 13.0 },
    { age: 36, dbm: 12.9 },
    { age: 37, dbm: 12.8 },
    { age: 38, dbm: 12.7 },
    { age: 39, dbm: 12.6 },
    { age: 40, dbm: 12.5 },
    { age: 41, dbm: 12.4 },
    { age: 42, dbm: 12.3 },
    { age: 43, dbm: 12.2 },
    { age: 44, dbm: 12.1 },
    { age: 45, dbm: 12.0 },
    { age: 46, dbm: 11.9 },
    { age: 47, dbm: 11.8 },
    { age: 48, dbm: 11.7 },
    { age: 49, dbm: 11.6 },
    { age: 50, dbm: 11.5 },
    { age: 51, dbm: 11.4 },
    { age: 52, dbm: 11.3 },
    { age: 53, dbm: 11.2 },
    { age: 54, dbm: 11.1 },
    { age: 55, dbm: 11.0 },
  ];

  public lifetimeSaverForm = new FormGroup({
    staffDiscount: new FormControl("false"),
    gender: new FormControl("Male"),
    dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
    age: new FormControl({ value: 0, disabled: true }),
    proposerGender: new FormControl("Male"),
    proposerDOB: new FormControl(""),
    proposerAge: new FormControl({ value: 0, disabled: true }),
    policyTerm: new FormControl({ value: 0, disabled: true }),
    PPT: new FormControl(10),
    premiumFrequency: new FormControl("Yearly"),
    premium: new FormControl(this.minPremLimit),
    premiumText: new FormControl(this.showText(this.minPremLimit), [
      Validators.required,
      this.mutipleof,
    ]),
    deathBenPayMode: new FormControl(""),

    isADB: new FormControl(false),
    ADBTerm: new FormControl(10),
    ADBPPT: new FormControl(10),
    ADBSumAssured: new FormControl(),

    isAPPDB: new FormControl(false),
    APPDBTerm: new FormControl(11),
    APPDBPPT: new FormControl(10),
    APPDBSumAssured: new FormControl(),
  });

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

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) { }

  isMobile: any;
  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2Z",
    )[0];
    var today = new Date();
    this.maxDate = new Date(new Date().setDate(today.getDate() - 30));
    this.maxDate = formatDate(this.maxDate, "yyyy-MM-dd", "en-IN");

    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.lifetimeSaverForm.controls.premium.valueChanges.subscribe((val) => {
      this.lifetimeSaverForm.controls.premiumText.patchValue(val);
    });

    this.lifetimeSaverForm.controls.PPT.valueChanges.subscribe((val) => {
      this.riderPPTList = [val];
      this.lifetimeSaverForm.controls.ADBPPT.patchValue(val);
      this.lifetimeSaverForm.controls.APPDBPPT.patchValue(val);
      this.age = moment
        .duration(
          moment().diff(moment(this.lifetimeSaverForm.value.dob, "DD/MM/YYYY")),
        )
        .years();
      // console.log("vall",val );

      this.setRiderTerm(Number(val) + 1, 75 - this.age);
    });

    this.lifetimeSaverForm.controls.proposerDOB.valueChanges.subscribe(
      (val) => {
        var age = moment
          .duration(moment().diff(moment(val, "DD/MM/YYYY")))
          .years();
        this.lifetimeSaverForm.controls.proposerAge.setValue(
          Number(Number.isNaN(age) ? 0 : age),
        );
      },
    );

    this.lifetimeSaverForm.controls.dob.valueChanges.subscribe((val) => {
      this.age = moment
        .duration(moment().diff(moment(val, "DD/MM/YYYY")))
        .years();
      this.lifetimeSaverForm.controls.age.setValue(
        Number(Number.isNaN(this.age) ? 0 : this.age),
      );
      var ppt = this.lifetimeSaverForm.controls.PPT.value;
      this.setRiderTerm(Number(ppt) + 1, 75 - this.age);
      if (this.age <= this.maxAgeLimit && this.age >= this.minAgeLimit) {
        this.lifetimeSaverForm.patchValue({
          policyTerm: 100 - this.age,
        });
      } else {
        this.lifetimeSaverForm.patchValue({
          policyTerm: 0,
        });
      }

      if (this.age < 18) {
        this.showProposer = true;
        this.lifetimeSaverForm.controls.proposerDOB.setValidators([
          Validators.required,
          this.valProposerAge.bind(this),
        ]);
      } else {
        this.showProposer = false;
        this.lifetimeSaverForm.controls.proposerDOB.clearValidators();
      }
    });

    this.lifetimeSaverForm.controls.isADB.valueChanges.subscribe((val) => {
      if (val) {
        this.lifetimeSaverForm.addValidators(this.valADB.bind(this));
        this.lifetimeSaverForm.controls.ADBTerm.setValidators([
          Validators.required,
        ]);
        this.lifetimeSaverForm.controls.ADBPPT.setValidators([
          Validators.required,
        ]);
        this.lifetimeSaverForm.controls.ADBSumAssured.setValidators([
          Validators.required,
        ]);
      } else {
        this.lifetimeSaverForm.removeValidators(this.valADB.bind(this));
        this.lifetimeSaverForm.controls.ADBTerm.clearValidators();
        this.lifetimeSaverForm.controls.ADBPPT.clearValidators();
        this.lifetimeSaverForm.controls.ADBSumAssured.clearValidators();
      }
      this.lifetimeSaverForm.controls.ADBTerm.updateValueAndValidity();
      this.lifetimeSaverForm.controls.ADBPPT.updateValueAndValidity();
      this.lifetimeSaverForm.controls.ADBSumAssured.updateValueAndValidity();
    });
    this.lifetimeSaverForm.controls.isAPPDB.valueChanges.subscribe((val) => {
      if (val) {
        this.lifetimeSaverForm.addValidators(this.valAPPDB.bind(this));
        this.lifetimeSaverForm.controls.APPDBTerm.setValidators([
          Validators.required,
        ]);
        this.lifetimeSaverForm.controls.APPDBPPT.setValidators([
          Validators.required,
        ]);
        this.lifetimeSaverForm.controls.APPDBSumAssured.setValidators([
          Validators.required,
        ]);
      } else {
        this.lifetimeSaverForm.removeValidators(this.valAPPDB.bind(this));

        this.lifetimeSaverForm.controls.APPDBTerm.clearValidators();
        this.lifetimeSaverForm.controls.APPDBPPT.clearValidators();
        this.lifetimeSaverForm.controls.APPDBSumAssured.clearValidators();
      }
      this.lifetimeSaverForm.controls.APPDBTerm.updateValueAndValidity();
      this.lifetimeSaverForm.controls.APPDBPPT.updateValueAndValidity();
      this.lifetimeSaverForm.controls.APPDBSumAssured.updateValueAndValidity();
    });
  }

  valAge(control: AbstractControl) {
    const a = moment();
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    const days = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .days();
    const month = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .months();
    if (
      (days < 30 && month == 0 && year == 0) ||
      year > this.maxAgeLimit ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { dobErr: true };
    }
    return null;
  }

  lookupDbm(age: number): any {
    const item = this.data.find((entry) => entry.age === age);
    return item ? item.dbm : "0";
  }

  setRiderTerm(min: any, max: any) {
    this.riderTermList = [];

    for (let index = min; index <= max; index++) {
      this.riderTermList.push(index);
    }

    this.lifetimeSaverForm.controls.ADBTerm.setValue(this.riderTermList[0]);

    this.lifetimeSaverForm.controls.APPDBTerm.setValue(this.riderTermList[0]);
  }

  valProposerAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    if (year < 18 || year == null || isNaN(year) || !inputDate.isValid()) {
      return { proposerDOBErr: true };
    }
    return null;
  }

  valADB(group: AbstractControl) {
    var ADBTerm = parseInt(group.value.ADBTerm);
    var ADBPPT = parseInt(group.value.ADBPPT);
    var ADBSA = parseInt(group.value.ADBSumAssured);
    var isADB = group.value.isADB;
    let deathBenAmt =
      this.lookupDbm(this.age) * this.lifetimeSaverForm.value.premium!;
    console.log(deathBenAmt);

    // var sumAssured = this.lifetimeSaverForm.value.premium! * 10;
    this.maxADBRiderLimit = Math.min(20000000, Math.round(deathBenAmt) * 3);
    console.log(this.maxADBRiderLimit);

    if (isADB) {
      if (ADBTerm > 75 - this.age) {
        return { ADBTermErr: true };
      } else if (ADBPPT > ADBTerm) {
        return { ADBPPTPTErr: true };
      } else if (
        ADBSA < this.minRiderLimit ||
        ADBSA > this.maxADBRiderLimit ||
        Number.isNaN(ADBSA)
      ) {
        return { ADBSAMinMaxErr: true };
      }
      // else if (ADBSA % 1000 != 0) {
      //   return { ADBSADivisbleErr: true };
      // }
    }

    return null;
  }

  valAPPDB(group: AbstractControl) {
    var APPDBTerm = parseInt(group.value.APPDBTerm);
    var APPDBPPT = parseInt(group.value.APPDBPPT);
    var APPDBSA = parseInt(group.value.APPDBSumAssured);
    // var sumAssured = group.value.premium * 10;
    let deathBenAmt =
      this.lookupDbm(this.age) * this.lifetimeSaverForm.value.premium!;
    this.maxAPPDBRiderLimit = Math.min(15000000, Math.round(deathBenAmt));
    var isAPPDB = group.value.isAPPDB;
    if (isAPPDB) {
      if (APPDBTerm > 75 - this.age) {
        return { APPDBTermErr: true };
      } else if (APPDBPPT > parseInt(group.value.PPT)) {
        return { APPDBPPTMaxErr: true };
      } else if (APPDBPPT > APPDBTerm) {
        return { APPDBPPTPTErr: true };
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

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 1000 != 0 || numberValue == 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  minmax(val: any) {
    var parts = val.toString().split(",");
    val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < this.minPremLimit || numberValue > this.maxPremLimit) {
        this.OnlyNumber = this.showText(this.minPremLimit);
        this.sum = this.minPremLimit;
        this.lifetimeSaverForm.controls.premium.patchValue(this.sum);
      } else {
        this.sum = numberValue;
        console.log(this.sum);
        this.lifetimeSaverForm.controls.premium.patchValue(this.sum);
      }
    } else {
      this.OnlyNumber = this.showText(this.minPremLimit);
      this.sum = this.minPremLimit;
      this.lifetimeSaverForm.controls.premium.patchValue(this.sum);
    }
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

  validateForm() {
    this.lifetimeSaverForm.controls.dob.markAsDirty();
    this.lifetimeSaverForm.controls.ADBSumAssured.markAsDirty();
    this.lifetimeSaverForm.controls.APPDBSumAssured.markAsDirty();
    this.lifetimeSaverForm.controls.proposerDOB.markAsDirty();
    this.lifetimeSaverForm.controls.proposerDOB.updateValueAndValidity();
    this.lifetimeSaverForm.markAllAsTouched();
    console.log(this.lifetimeSaverForm);
    if (this.lifetimeSaverForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var form = this.lifetimeSaverForm.value;
    var LAAge = moment().diff(moment(form.dob, "DD/MM/YYYY"), "years");
    var proposerAge =
      LAAge < 18
        ? moment().diff(moment(form.proposerDOB, "DD/MM/YYYY"), "years")
        : LAAge;

    let xmlBodyParam = `<getSmartLifetimeSaver2 xmlns="http://tempuri.org/">
          <isStaff>${form.staffDiscount}</isStaff>
          <age>${LAAge}</age>
          <gender>${form.gender}</gender>
          <policyTerm>${this.lifetimeSaverForm.getRawValue().policyTerm
      }</policyTerm>
          <premiumPayingTerm>${form.PPT}</premiumPayingTerm>
          <premFreq>${form.premiumFrequency}</premFreq>
          <AnnualPremium>${form.premium}</AnnualPremium>
  
          <isADBRider>${form.isADB}</isADBRider>
          <adbTerm>${form.isADB ? form.ADBTerm : ""}</adbTerm>
          <adbPPT>${form.isADB ? form.ADBPPT : ""}</adbPPT>
          <adbSA>${form.isADB ? form.ADBSumAssured : ""}</adbSA>
  
          <isATPDBRider>${form.isAPPDB}</isATPDBRider>
          <atpdbTerm>${form.isAPPDB ? form.APPDBTerm : ""}</atpdbTerm>
          <atpdbPPT>${form.isAPPDB ? form.APPDBPPT : ""}</atpdbPPT>
          <atpdbSA>${form.isAPPDB ? form.APPDBSumAssured : ""}</atpdbSA>
          <IsBackdate>false</IsBackdate>
          <Backdate></Backdate>
          <IsMines>false</IsMines>
          <KFC>false</KFC>
      </getSmartLifetimeSaver2>`;

    this.formInputsByUser = {
      staffDiscount: form.staffDiscount,
      gender: form.gender,
      age: LAAge,
      proposerAgeEntry: proposerAge,
      proposerGender: LAAge < 18 ? form.proposerGender : form.gender,
      policyTerm: this.lifetimeSaverForm.getRawValue().policyTerm,
      frequency: form.premiumFrequency,
      PPT: form.PPT,
      premium: form.premium,
      isADB: form.isADB,
      adbRiderTerm: form.isADB ? form.ADBTerm : "",
      adbRiderPPT: form.isADB ? form.ADBPPT : "",
      adbSumAssured: form.isADB ? form.ADBSumAssured : "",

      isAPPDBRider: form.isAPPDB,
      appdbRiderTerm: form.isAPPDB ? form.APPDBTerm : "",
      appdbRiderPPT: form.isAPPDB ? form.APPDBPPT : "",
      appdbSumAssured: form.isAPPDB ? form.APPDBSumAssured : "",
      planCode: "SIP",
      KFC: false,
    };

    var inputObj = {
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.lifetimeSaver,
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
    this.lifetimeSaverForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
