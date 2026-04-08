import { Component, OnInit, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { SampoornCancerSurakshaProperties } from "./sampoorn-cancer-suraksha-properties";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { GlobalService } from "../../../../shared/services/global.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-sampoorn-cancer-suraksha",
    templateUrl: "./sampoorn-cancer-suraksha.component.html",
    styleUrls: ["./sampoorn-cancer-suraksha.component.css"],
    standalone: false
})
export class SampoornCancerSurakshaComponent implements OnInit {
  moment = moment;
  staffDiscount: any = "None";
  keralaResident: any | undefined;
  gender: any = "Male";
  dob: any | undefined;
  proposerGender: any | undefined;
  sumAssured = "10,00,000";
  plan: any | undefined;
  policyTerm: any | undefined;
  premiumFrequency: any | undefined;
  saSlider: any = 1000000;

  // interpolation
  ageErrId = "";
  genderErrId = "";
  sumAssuredErrId = "";
  // var
  //   dob1: any | undefined;
  //   birthday: any;
  productDetails: any;
  product_Name: any;
  uinNum: any;
  productCode: any;
  popUpDiv: any;
  // productDetails : any | undefined;

  // array
  // planList !: string[];
  policyTermList!: string[];
  // premiumFrequencyList !: string[];
  isMobile: any;

  constructor(
    public globalService: GlobalService,
    public productData: ProductDataService,
    public stringConstantService: StringConstantService,
    // public displayPopUpComponent : DisplayPopUpComponent,
    public deviceVerificationService: DeviceVerificationService,
    public router: Router,
    public apiServiceService: ApiServiceService,
    public serviceListService: ServiceListService,
    private premiumCalculatorService: PremiumCalculatorService,
  ) {}

  ngOnInit(): void {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.initializeData();
    this.initArrayList();
  }

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  SampoornCancerSurakshaProp: SampoornCancerSurakshaProperties =
    new SampoornCancerSurakshaProperties();
  // page load events
  initializeData() {
    var fromDate, toDate;
    fromDate = new Date();
    fromDate.setFullYear(fromDate.getFullYear() - 35);

    this.productData.allProductList.forEach((category: any) => {
      this.productDetails = category.products.filter((product: any) => {
        return (
          product.productCode === this.SampoornCancerSurakshaProp.product_Code
        );
      });
    });

    this.productDetails =
      this.productDetails.length > 0 ? this.productDetails[0] : {};
    // this.product_Name = this.productDetails.productName
    // this.uinNum = this.productDetails.uinNumber
    // this.productCode = this.productDetails.productCode
  }

  initArrayList() {
    this.plan = this.SampoornCancerSurakshaProp.planList[0];
    this.premiumFrequency =
      this.SampoornCancerSurakshaProp.premiumFrequencyList[0];

    this.policyTermList = new Array<string>();

    for (
      let i = this.SampoornCancerSurakshaProp.minPolicyTermLimit;
      i <= this.SampoornCancerSurakshaProp.maxPolicyTermLimit;
      i++
    ) {
      this.policyTermList.push(i.toString());
    }
    this.policyTerm = parseInt(this.policyTermList[0]);
    this.sumAssured = this.SampoornCancerSurakshaProp.saSlider;
  }

  validateGender() {
    if (
      this.gender != "Female" &&
      this.gender != "Male" &&
      this.gender != "Third Gender"
    ) {
      this.genderErrId = "Please select your gender.";
      return false;
    } else {
      this.genderErrId = "";
      return true;
    }
  }

  openCalendar(e: any) {}
  updatePolicyTermList() {
    let age: any = this.calculateAge();
    let maxPT = 30;
    this.policyTermList = new Array<string>();
    if (age <= 45) {
      for (let i = 5; i <= maxPT; i++) {
        this.policyTermList.push(i.toString());
      }
    } else {
      let maxPT = 75 - Number(age);
      this.policyTermList = new Array<string>();
      for (let i = 5; i <= maxPT; i++) this.policyTermList.push(i.toString());
    }
  }

  calculateAge() {
    let age = moment().diff(this.dob, "years");
    if (
      age < this.SampoornCancerSurakshaProp.minAgeLimit ||
      age > this.SampoornCancerSurakshaProp.maxAgeLimit
    ) {
      this.ageErrId = "age must be between 6 to 65";
      return false;
    }
    if (this.dob == undefined || Number.isNaN(age)) {
      this.ageErrId = "age must be between 6 to 65";
      return false;
    }
    this.ageErrId = "";
    return age;
  }

  validateSumAssured() {
    var sumAssured = this.getSumAssured();
    if (isNaN(sumAssured) || sumAssured === undefined || sumAssured === null) {
      this.sumAssuredErrId = "Please enter Sum Assured.";

      return false;
    } else if (sumAssured % 100000 !== 0) {
      this.sumAssuredErrId = "Sum Assured should be multiple of 100000";
      return false;
    } else if (sumAssured < 1000000) {
      this.sumAssuredErrId = "Sum Assured should not be less than 10,00,000.";
      return false;
    } else if (sumAssured > 5000000) {
      this.sumAssuredErrId =
        "Sum Assured should not be greater than 50,00,000.";
      return false;
    } else {
      this.sumAssuredErrId = "";
      return true;
    }
  }

  showText(val: any) {
    this.saSlider = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.sumAssured = OnlyNumber;
    console.log(val);
    return OnlyNumber;
  }

  minmax(val: any, min: any, max: any) {
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.sumAssured = this.showText(min);
        this.saSlider = min;
      } else {
        this.sumAssured = this.showText(numberValue);
        this.saSlider = numberValue;
      }
    } else {
      this.sumAssured = this.showText(min);
      this.saSlider = min;
    }
  }

  //getters
  getSumAssured() {
    var sum = this.sumAssured;
    sum = sum.toString().replace(/,/g, "");
    return parseInt(sum, 10);
  }

  //  on submit
  validatForm() {
    if (
      this.validateGender() &&
      this.calculateAge() &&
      this.validateSumAssured()
    ) {
      this.ApiCall();
    }
  }

  ApiCall() {
    let serviceName =
      this.serviceListService.apiNameList.sampoornCancerSuraksha;

    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <OnlineDiscount>${
          this.staffDiscount == "Online" ? true : false
        }</OnlineDiscount>
        <isStaff>${this.staffDiscount == "Staff" ? true : false}</isStaff>
        <isJkResident>false</isJkResident>
        <planType>${this.plan}</planType>
        <age>${this.calculateAge()}</age>
        <gender>${this.gender}</gender>
        <policyTerm>${this.policyTerm}</policyTerm>
        <premFreq>${this.premiumFrequency}</premFreq>
        <sumAssured>${this.getSumAssured()}</sumAssured>
        <KFC>false</KFC>
        </${serviceName}>`;

    let formInputsByUser = {
      age: this.calculateAge(),
      gender: this.gender,
      premiumFrequency: this.premiumFrequency,
      planOption: this.plan,
      policyTerm: this.policyTerm,
      sumAssured: this.getSumAssured(),
      staffDiscount: this.staffDiscount,
    };

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
    };
    // this.premiumCalculatorService.calculatePremiumAPICall(inputObj,serviceName)
    this.premiumCalculatorService
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response) => {
        if (response == undefined || response == null) {
          this.displayError.showPopUp(
            "Something went wrong. Please try again later.",
          );
          return;
        } else {
          this.displayError.showPopUp(response);
        }
      });
  }
}
