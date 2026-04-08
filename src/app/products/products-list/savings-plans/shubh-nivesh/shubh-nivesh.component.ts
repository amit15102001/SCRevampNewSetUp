import { formatDate } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { Router } from "@angular/router";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";


@Component({
    selector: "app-shubh-nivesh",
    templateUrl: "./shubh-nivesh.component.html",
    styleUrls: ["./shubh-nivesh.component.css"],
    standalone: false
})
export class ShubhNiveshComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  // productName = this.productDetails.productName;
  // productCode = this.productDetails.productCode;
  // uin = this.productDetails.uinNumber;
  moment = moment;
  age: any;
  year: any;
  month: any;
  ageErrId: any = "";
  OnlyNumber: any = "75,000";
  sum: any = 200000;
  maturity: any;
  api: any;
  premiumPaymentOptionList = [
    "Yearly",
    "Half Yearly",
    "Quarterly",
    "Monthly SSS",
    "Monthly ECS",
    "Monthly SI/CC",
    "Single",
  ];
  policyTermOptionList = [
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
  ];
  minAgeLimit = 18;
  maxAgeLimit = 60;
  minTermLimit = 10;
  ptaRiderTermErrId = "";
  PPM: any;
  maxTermLimit = 30;
  policyTermErrId = "";
  ptaSumAssuredErrorId = "";
  adbRiderTermId = "";
  adbSumAssuredErrorId = "";
  dobErr = "";
  atpdbTermErrId = "";
  atpdbSumAssuredErrorId = "";

  public shubhNivesh = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required]),
      planOption: new FormControl("Endowment Option", [Validators.required]),
      policyTerm: new FormControl("5", [Validators.required]),
      PPM: new FormControl("Yearly"),
      sumAssured: new FormControl(75000, [Validators.required]),
      sumAssuredText: new FormControl("75,000", [
        Validators.required,
        this.mutipleof,
      ]),

      showPTR: new FormControl(false),
      PTRTerm: new FormControl(5),
      PTRSA: new FormControl(),

      showADB: new FormControl(false),
      ADBTerm: new FormControl(5),
      ADBSA: new FormControl(),

      showATPDB: new FormControl(false),
      ATPDBTerm: new FormControl(5),
      ATPDBSA: new FormControl(),

      isLumpSum: new FormControl("no"),
    },
    {
      validators: [
        this.valAge.bind(this),
        this.valTerm.bind(this),
        this.validatePTATermRider.bind(this),
        this.valdiatePTASumAssured.bind(this),
        this.validateADBTermRider.bind(this),
        this.validateADBRiderSumAssured.bind(this),
        this.validateATPDBTermRider.bind(this),
        this.validateATPDBRiderSumAssured.bind(this),
      ],
    },
  );

  showRiders = true;

  constructor(
    private stringServ: StringConstantService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}
  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "35",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.shubhNivesh.get("planOption")?.valueChanges.subscribe((value) => {
      this.OnPolicyTermChanges(value);
    });

    this.shubhNivesh.get("policyTerm")?.valueChanges.subscribe((value: any) => {
      this.shubhNivesh.get("dob")?.markAsDirty();
      value = parseInt(value);
      this.shubhNivesh.patchValue({
        PTRTerm: value,
        ADBTerm: value,
        ATPDBTerm: value,
      });
    });

    this.shubhNivesh.get("PPM")?.valueChanges.subscribe((value: any) => {
      this.shubhNivesh.get("dob")?.markAsDirty();
    });

    this.shubhNivesh.get("showPTR")?.valueChanges.subscribe((value) => {
      if (value == true) {
        this.shubhNivesh.get("PTRSA")?.addValidators(Validators.required);
      } else {
        this.shubhNivesh.get("PTRSA")?.clearValidators();
      }
    });

    this.shubhNivesh.get("showADB")?.valueChanges.subscribe((value) => {
      if (value == true) {
        this.shubhNivesh.get("ADBSA")?.addValidators(Validators.required);
      } else {
        this.shubhNivesh.get("ADBSA")?.clearValidators();
      }
    });
    this.shubhNivesh.get("showATPDB")?.valueChanges.subscribe((value) => {
      if (value == true) {
        this.shubhNivesh.get("ATPDBSA")?.addValidators(Validators.required);
      } else {
        this.shubhNivesh.get("ATPDBSA")?.clearValidators();
      }
    });
  }

  OnPolicyTermChanges(value: any) {
    if (value == 0) {
      if (this.shubhNivesh.value.PPM == "Single") {
        this.minTermLimit = 5;
      } else {
        this.minTermLimit = 10;
      }
    } else {
      this.minTermLimit = 15;
    }
  }

  valAge(group: AbstractControl) {
    const inputDate = moment(group.get("dob")?.value, "DD/MM/YYYY", true);
    var selPlanOption = group.get("planOption")?.value;
    var selPremiumFrequencyMode = group.get("PPM")?.value;
    var year = moment
      .duration(moment().diff(moment(group.get("dob")?.value, "DD/MM/YYYY")))
      .years();

    if (selPlanOption == "Endowment Option") {
      if (selPremiumFrequencyMode == "Single") {
        this.maxAgeLimit = 60;
      } else {
        this.maxAgeLimit = 58;
      }
    } else {
      this.maxAgeLimit = 50;
    }
    if (
      this.minAgeLimit > year ||
      this.maxAgeLimit < year ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      this.dobErr = "Age should be between 18 and " + this.maxAgeLimit + ".";
      return { dobErr: true };
    }

    return null;
  }

  valTerm(group: AbstractControl) {
    var year = moment
      .duration(moment().diff(moment(group.get("dob")?.value, "DD/MM/YYYY")))
      .years();
    if (this.maxAgeLimit >= year) {
      let minLimit = 0;
      let maxLimit;
      var selPlanOption = group.get("planOption")?.value;
      var selPremiumFrequencyMode = group.get("PPM")?.value;

      var selPolicyTerm = group.get("policyTerm")?.value;

      if (selPlanOption == "Endowment Option") {
        if (selPremiumFrequencyMode == "Single") minLimit = 5;
        else minLimit = 10;
      } else minLimit = 15;

      maxLimit = Math.min(30, 65 - year);
      if (
        parseInt(selPolicyTerm) < minLimit ||
        parseInt(selPolicyTerm) > maxLimit
      ) {
        if (minLimit == maxLimit)
          this.policyTermErrId = "Enter Basic Term as " + minLimit;
        else
          this.policyTermErrId =
            "Enter Basic Term Beween " + minLimit + " and " + maxLimit;
        return { policyTermErrId: true };
      }
    }

    return null;
  }

  validatePTATermRider(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const PTAPolicyTerm = group.get("PTRTerm")?.value;

    if (group.value.showPTR) {
      if (parseInt(PTAPolicyTerm) > parseInt(policyTerm)) {
        this.ptaRiderTermErrId = `Maximum term for PTA is ${policyTerm} years.`;
        return { ptaRiderTermErrId: true };
      }
    }
    return null;
  }

  valdiatePTASumAssured(group: AbstractControl) {
    if (group.value.showPTR) {
      var ptaSumAssured = group.get("PTRSA")?.value;
      var sumAssured = group.get("sumAssured")?.value;
      if (
        isNaN(ptaSumAssured) ||
        ptaSumAssured === undefined ||
        ptaSumAssured === null ||
        ptaSumAssured === ""
      ) {
        this.ptaSumAssuredErrorId = `Please enter PTA Rider Sum Assured.`;
        return { ptaSumAssuredErrorId: true };
      } else if (ptaSumAssured % 1000 !== 0) {
        this.ptaSumAssuredErrorId = `Sum assured should be multiple of 1,000.`;
        return { ptaSumAssuredErrorId: true };
      } else if (
        ptaSumAssured < 25000 ||
        ptaSumAssured > Math.min(5000000, sumAssured)
      ) {
        this.ptaSumAssuredErrorId = `Enter Sum assured for Preferred Term Assurance Rider between ${new Intl.NumberFormat("en-IN").format(25000)} and ${new Intl.NumberFormat("en-IN").format(Math.min(5000000, sumAssured))}.`;
        return { ptaSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateADBTermRider(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const ADBPolicyTerm = group.get("ADBTerm")?.value;

    if (group.value.showADB) {
      if (parseInt(ADBPolicyTerm) > parseInt(policyTerm)) {
        this.adbRiderTermId = `Maximum term for ADB is ${policyTerm} years.`;
        return { adbRiderTermId: true };
      }
    }
    return null;
  }

  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      var adbSumAssured = group.get("ADBSA")?.value;
      var sumAssured = group.get("sumAssured")?.value;

      if (
        isNaN(adbSumAssured) ||
        adbSumAssured === undefined ||
        adbSumAssured === null ||
        adbSumAssured === ""
      ) {
        this.adbSumAssuredErrorId = `Please enter ADB Rider Sum Assured.`;
        return { adbSumAssuredErrorId: true };
      } else if (adbSumAssured % 1000 !== 0) {
        this.adbSumAssuredErrorId = `Sum assured should be multiple of 1,000.`;
        return { adbSumAssuredErrorId: true };
      } else if (
        adbSumAssured < 25000 ||
        adbSumAssured > Math.min(5000000, sumAssured)
      ) {
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB Rider between ${new Intl.NumberFormat("en-IN").format(25000)} and ${new Intl.NumberFormat("en-IN").format(Math.min(5000000, sumAssured))}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateATPDBTermRider(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const ATPDBPolicyTerm = group.get("ATPDBTerm")?.value;
    if (group.value.showATPDB) {
      if (parseInt(ATPDBPolicyTerm) > parseInt(policyTerm)) {
        this.atpdbTermErrId = `Maximum term for ATPDB is ${policyTerm} years.`;
        return { atpdbTermErrId: true };
      }
    }
    return null;
  }

  validateATPDBRiderSumAssured(group: AbstractControl) {
    if (group.value.showATPDB) {
      var atpdbSumAssured = group.get("ATPDBSA")?.value;
      var sumAssured = group.get("sumAssured")?.value;
      if (
        isNaN(atpdbSumAssured) ||
        atpdbSumAssured === undefined ||
        atpdbSumAssured === null ||
        atpdbSumAssured === ""
      ) {
        this.atpdbSumAssuredErrorId = `Please enter ATPDB Rider Sum Assured.`;
        return { atpdbSumAssuredErrorId: true };
      } else if (atpdbSumAssured % 1000 !== 0) {
        this.atpdbSumAssuredErrorId = `Sum assured should be multiple of 1,000.`;
        return { atpdbSumAssuredErrorId: true };
      } else if (
        atpdbSumAssured < 25000 ||
        atpdbSumAssured > Math.min(5000000, sumAssured)
      ) {
        this.atpdbSumAssuredErrorId = `Enter Sum assured for ATPDB Rider between ${new Intl.NumberFormat("en-IN").format(25000)} and ${new Intl.NumberFormat("en-IN").format(Math.min(5000000, sumAssured))}.`;
        return { atpdbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateForm() {
    this.shubhNivesh.markAllAsTouched();
    if (this.shubhNivesh.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var DOB = this.shubhNivesh.value.dob;
    this.age = moment
      .duration(moment().diff(moment(DOB, "DD/MM/YYYY")))
      .years();

    let xmlBodyParam = `<getPremiumShubhNivesh xmlns="http://tempuri.org/">
    <isStaff>${this.shubhNivesh.value.staffDiscount}</isStaff>
    <isBancAssuranceDisc>false</isBancAssuranceDisc>
    <age>${this.age}</age>
    <gender>${this.shubhNivesh.value.gender}</gender>
    <policyTerm>${this.shubhNivesh.value.policyTerm}</policyTerm>
    <premFreq>${this.shubhNivesh.value.PPM}</premFreq>
    <sumAssured>${this.shubhNivesh.value.sumAssured}</sumAssured>
    <plan>${this.shubhNivesh.value.planOption}</plan>
    <isADBRider>${this.shubhNivesh.value.showADB}</isADBRider>
    <adbTerm>${this.shubhNivesh.value.showADB ? this.shubhNivesh.value.ADBTerm : 0}</adbTerm>
    <adbSA>${this.shubhNivesh.value.showADB ? this.shubhNivesh.value.ADBSA : 0}</adbSA>
    <isATPDBRider>${this.shubhNivesh.value.showATPDB}</isATPDBRider>
    <atpdbTerm>${this.shubhNivesh.value.showATPDB ? this.shubhNivesh.value.ATPDBTerm : 0}</atpdbTerm>
    <atpdbSA>${this.shubhNivesh.value.showATPDB ? this.shubhNivesh.value.ATPDBSA : 0}</atpdbSA>
    <isPTARider>${this.shubhNivesh.value.showPTR}</isPTARider>
    <ptaTerm>${this.shubhNivesh.value.showPTR ? this.shubhNivesh.value.PTRTerm : 0}</ptaTerm>
    <ptaSA>${this.shubhNivesh.value.showPTR ? this.shubhNivesh.value.PTRSA : 0}</ptaSA>
    <IsBackdate>false</IsBackdate>
    <Backdate></Backdate>
    <IsMines>false</IsMines>
    <KFC>false</KFC>
  </getPremiumShubhNivesh>`;

    if (this.shubhNivesh.value.PPM == "Single") {
      var payingTerm = "1 Year";
    } else {
      var payingTerm = this.shubhNivesh.value.policyTerm + " Years";
    }

    if (this.shubhNivesh.value.planOption == "Endowment Option") {
      var PlanCode = "SSNEND";
    } else {
      var PlanCode = "SSNWHLF";
    }

    let formInputsByUser: any = {
      proposerName: "",
      age: this.age,
      gender: this.shubhNivesh.value.gender,
      premiumPayingFrequency: this.shubhNivesh.value.PPM,
      planType: this.shubhNivesh.value.planOption,
      policyTerm: this.shubhNivesh.value.policyTerm,
      sumAssured: this.shubhNivesh.value.sumAssured,
      quotationNumber: "",
      viewOfptaRiderOption: this.shubhNivesh.value.showPTR,
      ptaRiderDetails: {
        ptaTerm: this.shubhNivesh.value.PTRTerm,
        ptaSumAssured: this.shubhNivesh.value.PTRSA,
      },
      viewOfADBRiderOption: this.shubhNivesh.value.showADB,
      adbRiderDetails: {
        adbTerm: this.shubhNivesh.value.ADBTerm,
        adbSumAssured: this.shubhNivesh.value.ADBSA,
      },
      viewOfatpdbiderOption: this.shubhNivesh.value.showATPDB,
      atpdbRiderDetails: {
        atpdbTerm: this.shubhNivesh.value.ATPDBTerm,
        atpdbSumAssured: this.shubhNivesh.value.ATPDBSA,
      },
      isBackDating: "",
      backDate: "",
      isStaff: this.shubhNivesh.value.staffDiscount,
      PlanName: this.shubhNivesh.value.planOption,
      CustTitle: "",
      CustFirstName: "",
      CustMiddleName: "",
      CustLastName: "",
      CustMobile: "",
      CustEmailID: "",
      LaDOB: "",
      ProposerDOB: "",
      BasicSA: this.shubhNivesh.value.sumAssured,
      TotalPremAmt: "",
      Frequency: this.shubhNivesh.value.PPM,
      PolicyTerm: this.shubhNivesh.value.policyTerm,
      PremPayingTerm: payingTerm,
      PlanCode: PlanCode,
      KFC: "N",
      userType: "",
    };

    var inputObj: any = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    // this.showLoader();
    this.premCalc
      .calculatePremiumAPICall(inputObj, this.servList.apiNameList.shubhNivesh)
      .then((response: any) => {
        // response =
        this.displayPopUp.showPopUp(response);
      });
  }

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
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
  minmax(val: any, min: any, max: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.OnlyNumber = "75,000";
        this.sum = 75000;
      } else {
        this.sum = numberValue;
        this.shubhNivesh.controls.sumAssured.patchValue(this.sum);
      }
    } else {
      this.OnlyNumber = "75,000";
      this.sum = 75000;
    }
  }

  //Only Number block
  ShowText(val: any) {
    this.sum = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    return this.OnlyNumber;
  }
}
