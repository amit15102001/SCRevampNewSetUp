import { formatDate } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment, { normalizeUnits } from "moment";
import { __values } from "tslib";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-humsafar",
    templateUrl: "./smart-humsafar.component.html",
    styleUrls: ["./smart-humsafar.component.css"],
    standalone: false
})
export class SmartHumsafarComponent {
  constructor(
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productDataService: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productDataService.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "1W",
    )[0];
    this.showRiderBlocks();
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.validateGender("la_gender");
    this.onADBRiderChosenUpdate();

    this.smartHumsafar
      .get("sumAssuredText")
      ?.valueChanges.subscribe((response) => {
        const value: any = this.minmax(response, 100000, 50000000);
        this.form.sumAssured.setValue(value);
      });

    this.smartHumsafar
      .get("ADBSALAText")
      ?.valueChanges.subscribe((response) => {
        const value: any = this.minmax(response, 25000, 5000000);
        this.form.ADBSALA.setValue(value);
      });

    this.smartHumsafar
      .get("ADBSASpouseText")
      ?.valueChanges.subscribe((response) => {
        const value: any = this.minmax(response, 25000, 5000000);
        this.form.SpouseADBSA.setValue(value);
      });
  }

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;

  age: any;
  year: any;
  month: any;
  ageErrId: any = "";
  sum: any = 100000;
  LAsum: any = 25000;
  SpouseSum: any = 25000;
  maturity: any;
  policyTermOptionList = [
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
  policyTermErrId = "";
  lifeAssPolicyTermOptionList = new Array();
  spousePolicyTermOptionList = new Array();
  premiumRequencyOptionList = ["Yearly", "Half Yearly", "Quarterly", "Monthly"];
  applicableForOptionList = [
    "Life to be Assured",
    "Spouse Life to be Assured",
    "Both Lives Assured",
  ];
  adbSumAssuredErrorId = "";
  LifeAssuredADBDiv = true;
  SpouseLifeAssuredDiv = false;
  genderErrId = "";
  dobLAErrortId = "";
  dobSpouseErrortId = "";
  isADBRiderChosen = true;
  sumAssuredErrId = "";
  ageDifferenceKeyId = "";
  laSumAssuredErrId = "";
  spouseSumAssuredErrId = "";
  minAge_LA = 18;
  maxAge_LA = 46;

  public smartHumsafar = new FormGroup(
    {
      staffDiscount: new FormControl(""),
      genderLA: new FormControl("Male", Validators.required),
      dobLA: new FormControl("", [Validators.required, this.calculateAge]),
      genderSpouse: new FormControl("Female", Validators.required),
      dobSpouse: new FormControl("", [
        Validators.required,
        this.calculateSpouseAge,
      ]),
      policyTerm: new FormControl("10", [Validators.required]),
      PFM: new FormControl("Yearly"),
      applicableFor: new FormControl("Life to be Assured"),
      sumAssured: new FormControl(100000, [Validators.required]),
      sumAssuredText: new FormControl("1,00,000", [
        Validators.required,
        this.mutipleof,
      ]),

      showADB: new FormControl(false),
      lifeAssuredADBTerm: new FormControl(5),
      SpouseADBTerm: new FormControl(5),
      ADBSALA: new FormControl("25000"),
      SpouseADBSA: new FormControl("25000"),
      ADBSALAText: new FormControl("25000", [Validators.required]),
      ADBSASpouseText: new FormControl("25000", [Validators.required]),
    },
    {
      validators: [
        this.validateSumAssured.bind(this),
        this.validateRiderLifeSumAssured.bind(this),
        this.validateRiderSpouseSumAssured.bind(this),
      ],
    },
  );

  validateGender(formElementName: any) {
    var laGender = this.smartHumsafar.value.genderLA;
    var spouseGender = this.smartHumsafar.value.genderSpouse;

    if (formElementName === "la_gender") {
      if (
        laGender === "Male" &&
        spouseGender !== "Female" &&
        spouseGender !== "Third Gender"
      ) {
        this.smartHumsafar.get("genderSpouse")?.patchValue("Female");
      } else if (
        laGender === "Female" &&
        spouseGender !== "Male" &&
        spouseGender !== "Third Gender"
      ) {
        this.smartHumsafar.get("genderSpouse")?.patchValue("Male");
      }
    } else {
      if (
        spouseGender === "Male" &&
        laGender !== "Female" &&
        laGender !== "Third Gender"
      ) {
        this.smartHumsafar.get("genderLA")?.patchValue("Female");
      } else if (
        spouseGender === "Female" &&
        laGender !== "Male" &&
        laGender !== "Third Gender"
      ) {
        this.smartHumsafar.get("genderLA")?.patchValue("Male");
      }
    }

    if (
      laGender !== "Female" &&
      laGender !== "Male" &&
      laGender !== "Third Gender"
    ) {
      this.genderErrId = "Please select your gender.";
      return { genderErrId: true };
    }
    return null;
  }

  validateSumAssured(group: AbstractControl) {
    var sumAssuredText = group.get("sumAssuredText")?.value;
    var parts = sumAssuredText.toString().split(",");
    var val = parts.join("");
    var minSumAssured = 100000;
    var maxSumAssured = 50000000;
    if (val > maxSumAssured) {
      this.sumAssuredErrId = `Sum Assured should not be greater than ${new Intl.NumberFormat("en-IN").format(maxSumAssured)}.`;
      return { sumAssuredErrId: true };
    } else if (val < minSumAssured) {
      this.sumAssuredErrId = `Sum Assured should not be less than ${new Intl.NumberFormat("en-IN").format(minSumAssured)}.`;
      return { sumAssuredErrId: true };
    }

    return null;
  }

  validateRiderLifeSumAssured(group: AbstractControl) {
    var sumAssured = group.get("sumAssuredText")?.value;
    var parts = sumAssured.toString().split(",");
    var val = parts.join("");
    var isADBRiderChosen = group.get("showADB")?.value;
    var minADBT_SA = 25000;
    var maxADBT_SA = 5000000;
    if (isADBRiderChosen) {
      var riderChosenValue = group.get("applicableFor")?.value;
      if (
        riderChosenValue === "Life to be Assured" ||
        riderChosenValue === "Both Lives Assured"
      ) {
        var laRiderSumAssured: any = group.get("ADBSALAText")?.value;

        var sumAssured: any = val;
        if (laRiderSumAssured > Math.min(maxADBT_SA, sumAssured)) {
          this.laSumAssuredErrId = `ADB Rider Sum Assured for Life Assured should not be greater than ${new Intl.NumberFormat("en-IN").format(Math.min(maxADBT_SA, sumAssured))}.`;
          return { laSumAssuredErrId: true };
        } else if (laRiderSumAssured < Math.min(minADBT_SA, sumAssured)) {
          this.laSumAssuredErrId = `ADB Rider Sum Assured for Life Assured should not be less than ${new Intl.NumberFormat("en-IN").format(Math.min(minADBT_SA, sumAssured))}.`;
          return { laSumAssuredErrId: true };
        }
      }
    }
    return null;
  }

  validateRiderSpouseSumAssured(group: AbstractControl) {
    var sumAssured = group.get("sumAssuredText")?.value;
    var parts = sumAssured.toString().split(",");
    var val = parts.join("");
    var isADBRiderChosen = group.get("showADB")?.value;
    var minADBT_SA = 25000;
    var maxADBT_SA = 5000000;
    if (isADBRiderChosen) {
      var riderChosenValue = group.get("applicableFor")?.value;
      if (
        riderChosenValue === "Spouse Life to be Assured" ||
        riderChosenValue === "Both Lives Assured"
      ) {
        var spouseSumAssured: any = group.get("ADBSASpouseText")?.value;
        var sumAssured: any = val;
        if (spouseSumAssured > Math.min(maxADBT_SA, sumAssured)) {
          this.spouseSumAssuredErrId = `ADB Rider Sum Assured for Spouse Life should not be greater than ${new Intl.NumberFormat("en-IN").format(Math.min(maxADBT_SA, sumAssured))}.`;
          return { spouseSumAssuredErrId: true };
        } else if (spouseSumAssured < Math.min(minADBT_SA, sumAssured)) {
          this.spouseSumAssuredErrId = `ADB Rider Sum Assured for Spouse Life should not be less than ${new Intl.NumberFormat("en-IN").format(Math.min(minADBT_SA, sumAssured))}.`;
          return { spouseSumAssuredErrId: true };
        }
      }
    }
    return null;
  }

  onADBRiderChosenUpdate() {
    var isADBRiderChosen = this.smartHumsafar.value.showADB;
    if (isADBRiderChosen) {
      this.isADBRiderChosen = true;
      var applicableForElement = this.smartHumsafar.value.applicableFor;
      for (let i = 0; i < this.applicableForOptionList.length; i++) {
        applicableForElement = this.applicableForOptionList[i];
      }
      this.showRiderBlocks();
    } else {
      isADBRiderChosen = false;
      this.LifeAssuredADBDiv = true;
      this.SpouseLifeAssuredDiv = false;
    }
  }

  calculateAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (
      year < 18 ||
      year > 46 ||
      year == null ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { dobLAErrortId: true };
    }
    return null;
  }

  calculateSpouseAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (
      year < 18 ||
      year > 46 ||
      year == null ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { dobSpouseErrortId: true };
    }
    return null;
  }

  minmax(value: any, min: any, max: any) {
    var parts = value.toString().split(",");
    var val = parts.join("");
    if (parseFloat(val) < min || isNaN(parseFloat(val))) {
      return min;
    } else if (parseFloat(val) > max) {
      return max;
    } else {
      value = Number(val);
      return value;
    }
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

  //Only Number block
  ShowText(val: any, type: any) {
    var number;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");

    number = str2.concat("," + str1);
    switch (type) {
      case "sum":
        this.form.sumAssuredText.setValue(number);
        break;
      case "LAsum":
        this.form.ADBSALAText.setValue(number);
        break;
      case "SpouseSum":
        this.form.ADBSASpouseText.setValue(number);
    }
  }

  showRiderBlocks() {
    var applicable = this.smartHumsafar.value.applicableFor;
    var policyTerm: any = this.smartHumsafar.value.policyTerm;
    var minPolicyTermRider = 5;
    var maxPolicyTermRiderProp = 30;
    var maxPolicyTermRider = Math.min(policyTerm, maxPolicyTermRiderProp);
    switch (applicable) {
      case "Life to be Assured":
        this.LifeAssuredADBDiv = true;
        this.SpouseLifeAssuredDiv = false;
        this.lifeAssPolicyTermOptionList = [];
        for (let i = minPolicyTermRider; i <= maxPolicyTermRider; i++) {
          this.lifeAssPolicyTermOptionList.push(i);
        }
        break;
      case "Spouse Life to be Assured":
        this.LifeAssuredADBDiv = false;
        this.SpouseLifeAssuredDiv = true;
        this.spousePolicyTermOptionList = [];
        for (let i = minPolicyTermRider; i <= maxPolicyTermRider; i++) {
          this.spousePolicyTermOptionList.push(i);
        }
        break;
      case "Both Lives Assured":
        this.LifeAssuredADBDiv = true;
        this.SpouseLifeAssuredDiv = true;
        this.lifeAssPolicyTermOptionList = [];
        this.spousePolicyTermOptionList = [];
        for (let i = minPolicyTermRider; i <= maxPolicyTermRider; i++) {
          this.lifeAssPolicyTermOptionList.push(i);
          this.spousePolicyTermOptionList.push(i);
        }
        break;
      default:
    }
  }

  validateAgeDifference() {
    var LAage = moment
      .duration(
        moment().diff(moment(this.smartHumsafar.value.dobLA, "DD/MM/YYYY")),
      )
      .years();
    var SpouseAge = moment
      .duration(
        moment().diff(moment(this.smartHumsafar.value.dobSpouse, "DD/MM/YYYY")),
      )
      .years();
    if (Math.abs(LAage - SpouseAge) > 20) {
      this.ageDifferenceKeyId = `Maximum age different allowed in between two lives assured is 20 years.`;
      return { ageDifferenceKeyId: true };
    }
    return null;
  }

  validateForm() {
    this.validateAgeDifference();
    this.smartHumsafar.markAllAsTouched();
    if (this.smartHumsafar.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let xmlBodyParam = `<getPremiumSmartHumsafar xmlns="http://tempuri.org/">
  <isStaff>false</isStaff>
  <isJKResident>false</isJKResident>
  <age>${moment.duration(moment().diff(moment(this.smartHumsafar.value.dobLA, "DD/MM/YYYY"))).years()}</age>
  <ageSpouse>${moment.duration(moment().diff(moment(this.smartHumsafar.value.dobSpouse, "DD/MM/YYYY"))).years()}</ageSpouse>
  <gender>${this.smartHumsafar.value.genderLA}</gender>
  <genderSpouse>${this.smartHumsafar.value.genderSpouse}</genderSpouse>
  <premFreq>${this.smartHumsafar.value.PFM}</premFreq>
  <policyTerm>${this.smartHumsafar.value.policyTerm}</policyTerm>
  <sumAssured>${this.smartHumsafar.value.sumAssured}</sumAssured>
  <isADBRider>${this.smartHumsafar.value.showADB}</isADBRider>
  <adbApplicableFor>${this.smartHumsafar.value.applicableFor}</adbApplicableFor>
  <adbTerm>${this.smartHumsafar.value.applicableFor == "Life to be Assured" || this.smartHumsafar.value.applicableFor == "Both Lives Assured" ? this.smartHumsafar.value.lifeAssuredADBTerm : ""}</adbTerm>
  <adbSA>${this.smartHumsafar.value.applicableFor == "Life to be Assured" || this.smartHumsafar.value.applicableFor == "Both Lives Assured" ? this.smartHumsafar.value.ADBSALA : ""}</adbSA>
  <adbTermSpouse>${this.smartHumsafar.value.applicableFor == "Spouse Life to be Assured" || this.smartHumsafar.value.applicableFor == "Both Lives Assured" ? this.smartHumsafar.value.SpouseADBTerm : ""}</adbTermSpouse>
  <adbSASpouse>${this.smartHumsafar.value.applicableFor == "Spouse Life to be Assured" || this.smartHumsafar.value.applicableFor == "Both Lives Assured" ? this.smartHumsafar.value.SpouseADBSA : ""}</adbSASpouse>
  <IsBackdate>false</IsBackdate>
  <Backdate></Backdate>
  <IsMines></IsMines>
  <KFC>false</KFC>
</getPremiumSmartHumsafar>`;

    var PlanCode = "1WHS";
    let formInputsByUser = {
      age: moment
        .duration(
          moment().diff(moment(this.smartHumsafar.value.dobLA, "DD/MM/YYYY")),
        )
        .years(),
      gender: this.smartHumsafar.value.genderLA,
      spouseAge: moment
        .duration(
          moment().diff(
            moment(this.smartHumsafar.value.dobSpouse, "DD/MM/YYYY"),
          ),
        )
        .years(),
      spouseGender: this.smartHumsafar.value.genderSpouse,
      isStaff: "",
      policyTerm: this.smartHumsafar.value.policyTerm,
      sumAssured: this.smartHumsafar.value.sumAssured,
      premiumFrequency: this.smartHumsafar.value.PFM,
      quotationNumber: "",
      WishToBAckDate: "",
      BackDate: "",
      isRiderChosen: this.smartHumsafar.value.showADB,
      riderTerm: this.smartHumsafar.value.lifeAssuredADBTerm,
      riderSumassured: this.smartHumsafar.value.ADBSALA,
      riderSpouseTerm: this.smartHumsafar.value.SpouseADBTerm,
      riderSpouseSumAssured: this.smartHumsafar.value.SpouseADBSA,
      riderApplicableFor: this.smartHumsafar.value.applicableFor,
      PlanName: this.productDetails.value,
      LaDOB: "",
      ProposerDOB: "",
      BasicSA: this.smartHumsafar.value.sumAssuredText,
      TotalPremAmt: "",
      Frequency: this.smartHumsafar.value.PFM,
      PolicyTerm: this.smartHumsafar.value.policyTerm,
      PremPayingTerm: 0,
      PlanCode: PlanCode,
      KFC: "N",
      userType: "",
      userName: "",
    };

    var inputObj: any = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.smartHumsafar,
      )
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }

  get form() {
    return this.smartHumsafar.controls;
  }
}
