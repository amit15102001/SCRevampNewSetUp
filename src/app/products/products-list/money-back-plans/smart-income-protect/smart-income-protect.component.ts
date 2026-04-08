import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";


@Component({
    selector: "app-smart-income-protect",
    templateUrl: "./smart-income-protect.component.html",
    styleUrls: ["./smart-income-protect.component.css"],
    standalone: false
})
export class SmartIncomeProtectComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails: any;
  productName: any;
  productCode: any;
  uin: any;

  premiumFrequencyList = ["Yearly", "Half Yearly", "Quarterly", "Monthly"];
  policyTermList = [7, 12, 15];

  OnlyNumber: string;
  sum: number;

  minAgeLimit = 11;
  maxAgeLimit = 58;
  minProposerAgeLimit = 11;
  maxProposerAgeLimit = 58;

  minRiderSA = 25000;
  maxRiderSA = 100000;
  minSALimit = 100000;
  maxSALimit = 9999000;
  showProposer = false;
  moment = moment;

  public smartIncomeProtect = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    gender: new FormControl("Male", Validators.required),
    dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
    proposerGender: new FormControl("Male"),
    proposerDOB: new FormControl(""),
    policyTerm: new FormControl(7, [Validators.required]),
    premiumFrequency: new FormControl("Yearly"),
    sumAssured: new FormControl("100000", [Validators.required]),
    sumAssuredText: new FormControl("1,00,000", [
      Validators.required,
      this.mutipleof,
    ]),
    showPTR: new FormControl(false),
    PTRTerm: new FormControl({ value: 7, disabled: true }),
    PTRSA: new FormControl(""),

    showADB: new FormControl(false),
    ADBTerm: new FormControl({ value: 7, disabled: true }),
    ADBSA: new FormControl(""),

    showATPDB: new FormControl(false),
    ATPDBTerm: new FormControl({ value: 7, disabled: true }),
    ATPDBSA: new FormControl(""),

    isLumpSum: new FormControl("no"),
  });

  constructor(
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Money Back Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "1B",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartIncomeProtect.controls.dob.valueChanges.subscribe((value) => {
      const year = moment().diff(moment(value, "DD/MM/YYYY"), "years");
      if (year < 18 && year > this.minAgeLimit) {
        this.showProposer = true;
        this.smartIncomeProtect.controls.proposerDOB.addValidators([
          Validators.required,
          this.valProposerAge.bind(this),
        ]);
        this.smartIncomeProtect.controls.proposerGender.addValidators(
          Validators.required,
        );
      } else {
        this.showProposer = false;
        this.smartIncomeProtect.controls.proposerDOB.clearValidators();
        this.smartIncomeProtect.controls.proposerGender.clearValidators();
      }
    });
    this.smartIncomeProtect.controls.policyTerm.valueChanges.subscribe(
      (value) => {
        this.smartIncomeProtect.controls.PTRTerm.setValue(value);
        this.smartIncomeProtect.controls.ADBTerm.setValue(value);
        this.smartIncomeProtect.controls.ATPDBTerm.setValue(value);
        switch (value) {
          case 7:
            this.smartIncomeProtect.getRawValue().PTRTerm;
            this.minAgeLimit = 11;
            this.maxAgeLimit = 58;
            break;
          case 12:
            this.minAgeLimit = 8;
            this.maxAgeLimit = 53;
            break;
          // case 7:
          //   this.minAgeLimit = 8;
          //   this.maxAgeLimit = 50;
          //   break;
        }
      },
    );
    this.smartIncomeProtect.controls.sumAssured.valueChanges.subscribe(
      (value: any) => {
        this.maxRiderSA = Math.min(5000000, parseInt(value));
      },
    );

    this.smartIncomeProtect.controls.showPTR.valueChanges.subscribe((value) => {
      if (value == true) {
        this.smartIncomeProtect.controls.PTRSA?.setValidators([
          Validators.required,
          this.valPTRSA.bind(this),
        ]);
      } else {
        this.smartIncomeProtect.controls.PTRSA.clearValidators();
      }
      this.smartIncomeProtect.controls.PTRSA.updateValueAndValidity();
    });

    this.smartIncomeProtect.controls.showADB.valueChanges.subscribe((value) => {
      if (value == true) {
        this.smartIncomeProtect.controls.ADBSA?.setValidators([
          Validators.required,
          this.valADBSA.bind(this),
        ]);
      } else {
        this.smartIncomeProtect.controls.ADBSA.clearValidators();
      }
      this.smartIncomeProtect.controls.ADBSA.updateValueAndValidity();
    });
    this.smartIncomeProtect.controls.showATPDB?.valueChanges.subscribe(
      (value) => {
        if (value == true) {
          this.smartIncomeProtect.controls.ATPDBSA?.setValidators([
            Validators.required,
            this.valATPDBSA.bind(this),
          ]);
        } else {
          this.smartIncomeProtect.controls.ATPDBSA.clearValidators();
        }
        this.smartIncomeProtect.controls.ATPDBSA.updateValueAndValidity();
      },
    );
  }

  valAge(control: AbstractControl) {
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");
    if (year < this.minAgeLimit || year > this.maxAgeLimit || year == null) {
      return { dobErr: true };
    }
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
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 1000 != 0 || numberValue == 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //-------------------- summassured --------------------//
  minmax(val: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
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
    this.smartIncomeProtect.controls.sumAssured.patchValue(this.sum.toString());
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

  valPTRSA(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minRiderSA ||
        numberValue > this.maxRiderSA ||
        numberValue == null
      ) {
        return { PTRSAErr: true };
      }
      return null;
    }
    return { PTRSAErr: true };
  }

  valADBSA(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minRiderSA ||
        numberValue > this.maxRiderSA ||
        numberValue == null
      ) {
        return { ADBSAErr: true };
      }
      return null;
    }
    return { ADBSAErr: true };
  }

  valATPDBSA(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minRiderSA ||
        numberValue > this.maxRiderSA ||
        numberValue == null
      ) {
        return { ATPDBSAErr: true };
      }
      return null;
    }
    return { ATPDBSAErr: true };
  }

  submitIncomeProtectForm() {
    this.smartIncomeProtect.markAllAsTouched();
    var form = this.smartIncomeProtect.controls;
    form.PTRSA.markAsDirty();
    form.ADBSA.markAsDirty();
    form.ATPDBSA.markAsDirty();

    if (this.smartIncomeProtect.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let xmlBodyParam = `
    <getPremiumSmartIncomeProtect xmlns="http://tempuri.org/">
      <isStaff>${this.smartIncomeProtect.value.staffDiscount}</isStaff>
      <isJKResident>false</isJKResident>
      <age>${moment().diff(moment(this.smartIncomeProtect.value.dob, "DD/MM/YYYY"), "years")}</age>
      <gender>${this.smartIncomeProtect.value.gender}</gender>
      <policyTerm>${this.smartIncomeProtect.value.policyTerm}</policyTerm>
      <premFreq>${this.smartIncomeProtect.value.premiumFrequency}</premFreq>
      <maturityBenOpt>${
        this.smartIncomeProtect.value.isLumpSum == "yes"
          ? "Lumpsum"
          : "Installments"
      }</maturityBenOpt>
      <sumAssured>${this.smartIncomeProtect.value.sumAssured}</sumAssured>

      <isADBRider>${this.smartIncomeProtect.value.showADB}</isADBRider>
      <adbTerm>${
        this.smartIncomeProtect.value.showADB
          ? this.smartIncomeProtect.value.policyTerm
          : ""
      }</adbTerm>
      <adbSA>${
        this.smartIncomeProtect.value.showADB
          ? this.smartIncomeProtect.value.ADBSA
          : ""
      }</adbSA>
      
      <isATPDBRider>${this.smartIncomeProtect.value.showATPDB}</isATPDBRider>
      <atpdbTerm>${
        this.smartIncomeProtect.value.showATPDB
          ? this.smartIncomeProtect.value.policyTerm
          : ""
      }</atpdbTerm>
      <atpdbSA>${
        this.smartIncomeProtect.value.showATPDB
          ? this.smartIncomeProtect.value.ATPDBSA
          : ""
      }</atpdbSA>
      
      <isPTARider>${this.smartIncomeProtect.value.showPTR}</isPTARider>
      <ptaTerm>${
        this.smartIncomeProtect.value.showPTR
          ? this.smartIncomeProtect.value.policyTerm
          : ""
      }</ptaTerm>
      <ptaSA>${
        this.smartIncomeProtect.value.showPTR
          ? this.smartIncomeProtect.value.PTRSA
          : ""
      }</ptaSA>

      <isCC13Rider>false</isCC13Rider>
      <cc13Term></cc13Term>
      <cc13SA></cc13SA>

      <IsBackdate>false</IsBackdate>
      <Backdate></Backdate>
      <IsMines>false</IsMines>
      <KFC>false</KFC>
    </getPremiumSmartIncomeProtect>`;

    let formInputsByUser = {
      staffDiscount: this.smartIncomeProtect.value.staffDiscount,

      gender: this.smartIncomeProtect.value.gender,
      ageEntry: moment().diff(
        moment(this.smartIncomeProtect.value.dob, "DD/MM/YYYY"),
        "years",
      ),
      proposerAgeEntry: this.showProposer
        ? moment().diff(
            moment(this.smartIncomeProtect.value.proposerDOB, "DD/MM/YYYY"),
            "years",
          )
        : moment().diff(
            moment(this.smartIncomeProtect.value.dob, "DD/MM/YYYY"),
            "years",
          ),
      proposerGender: this.showProposer
        ? this.smartIncomeProtect.value.proposerGender
        : this.smartIncomeProtect.value.gender,
      policyTerm: this.smartIncomeProtect.value.policyTerm,
      frequency: this.smartIncomeProtect.value.premiumFrequency,
      sumAssured: this.smartIncomeProtect.value.sumAssured,
      isPTR: this.smartIncomeProtect.value.showPTR,
      ptrTerm: this.smartIncomeProtect.getRawValue().PTRTerm,
      ptrSumAssured: this.smartIncomeProtect.value.PTRSA,
      isADB: this.smartIncomeProtect.value.showADB,
      adbRiderTerm: this.smartIncomeProtect.getRawValue().ADBTerm,
      adbRiderSumAssured: this.smartIncomeProtect.value.ADBSA,
      isATPDB: this.smartIncomeProtect.value.showATPDB,
      atpdbTerm: this.smartIncomeProtect.getRawValue().ATPDBTerm,
      atpdbSumAssured: this.smartIncomeProtect.value.ATPDBSA,
      maturityBenOpt:
        this.smartIncomeProtect.value.isLumpSum == "yes" ? "Y" : "N",
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartIncomeProtect,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
