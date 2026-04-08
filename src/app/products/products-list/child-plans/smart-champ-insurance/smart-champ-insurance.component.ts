import { Component, OnInit, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { formatDate } from "@angular/common";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-champ-insurance",
    templateUrl: "./smart-champ-insurance.component.html",
    styleUrls: ["./smart-champ-insurance.component.css"],
    standalone: false
})
export class SmartChampInsuranceComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  productName: any;
  productCode: any;
  uin: any;
  moment = moment;
  minLAAgeLimit = 21;
  maxLAAgeLimit = 50;

  minChildAgeLimit = 0;
  maxChildAgeLimit = 13;

  minSALimit = 100000;
  maxSALimit = 10000000;

  maturityAge = 42;
  policyTerm = 21;
  PPT = 18;
  showPPT = true;
  premiumFrequencyList = [
    "Yearly",
    "Half Yearly",
    "Quarterly",
    "Monthly SSS",
    "Monthly ECS",
    "Monthly SI/CC",
    "Single",
  ];

  smartChampInsuranceForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      LAGender: new FormControl("Male", Validators.required),
      LADOB: new FormControl("", [
        Validators.required,
        this.valLAAge.bind(this),
      ]),
      childDOB: new FormControl("", [
        Validators.required,
        this.valChildAge.bind(this),
      ]),
      childGender: new FormControl("Male", [Validators.required]),
      policyTerm: new FormControl({ value: 21, disabled: true }, [
        Validators.required,
      ]),
      premiumFrequency: new FormControl("Yearly"),
      PPT: new FormControl({ value: 18, disabled: true }, [
        Validators.required,
      ]),
      sumAssured: new FormControl(this.minSALimit, [Validators.required]),
      sumAssuredText: new FormControl(this.showText(this.minSALimit), [
        Validators.required,
        this.mutipleof,
      ]),
    },
    { validators: [this.setMaturityAge] },
  );

  OnlyNumber: string;
  sum: number;
  showRiders = false;
  isMobile: any;

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Child Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "1P",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartChampInsuranceForm.controls.LADOB.valueChanges.subscribe(
      (val) => {
        val = moment(val, "DD-MM-YYYY").toString();
        this.maturityAge = moment().diff(val, "years");
        +this.smartChampInsuranceForm.getRawValue().policyTerm!;
      },
    );

    this.smartChampInsuranceForm.controls.childDOB.valueChanges.subscribe(
      (val) => {
        val = moment(val, "DD-MM-YYYY").toString();
        const childAge = moment().diff(val, "years");
        if (childAge > 0 && childAge <= 13) {
          this.smartChampInsuranceForm.controls.policyTerm.patchValue(
            this.policyTerm - childAge,
          );
          this.smartChampInsuranceForm.controls.PPT.patchValue(
            this.PPT - childAge,
          );
        }
      },
    );

    this.smartChampInsuranceForm.controls.premiumFrequency.valueChanges.subscribe(
      (val) => {
        if (val == "Single") {
          this.showPPT = false;
        } else {
          this.showPPT = true;
        }
      },
    );
  }

  valLAAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    if (
      year < this.minLAAgeLimit ||
      year > this.maxLAAgeLimit ||
      year == null
    ) {
      return { LADOBErr: true };
    }
    return null;
  }

  valChildAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const childAge = moment().diff(value, "years");

    if (
      childAge < this.minChildAgeLimit ||
      childAge > this.maxChildAgeLimit ||
      childAge == null
    ) {
      return { childDOBErr: true };
    } else {
      return null;
    }
  }

  setMaturityAge(group: AbstractControl) {
    let value = moment(group.value.LADOB, "DD-MM-YYYY").toString();
    const LAAge = moment().diff(value, "years");
    const term = group.getRawValue().policyTerm;
    const maturityAge = LAAge + term;

    if (maturityAge < 42 || maturityAge > 70) {
      return { maturityAgeErr: true };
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
    this.smartChampInsuranceForm.controls.sumAssuredText.patchValue(
      this.showText(this.sum),
    );
    this.smartChampInsuranceForm.controls.sumAssured.patchValue(this.sum);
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

  validateForm() {
    this.smartChampInsuranceForm.controls.LADOB!.markAsDirty();
    this.smartChampInsuranceForm.controls.childDOB?.markAsDirty();
    this.smartChampInsuranceForm.markAllAsTouched();

    if (this.smartChampInsuranceForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let staffDiscount = "";

    if (this.smartChampInsuranceForm.value.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }
    var PlanCode = "SCI";

    let formInputsByUser = {
      age: moment().diff(
        moment(this.smartChampInsuranceForm.value.LADOB, "DD-MM-YYYY"),
        "years",
      ),
      childAge: moment().diff(
        moment(this.smartChampInsuranceForm.value.childDOB, "DD-MM-YYYY"),
        "years",
      ),
      gender: this.smartChampInsuranceForm.value.LAGender,
      chilGender: this.smartChampInsuranceForm.value.childGender,
      policyTerm: this.smartChampInsuranceForm.getRawValue().policyTerm,
      premiumFrequency:
        this.smartChampInsuranceForm.getRawValue().premiumFrequency,

      premiumPayingTerm: `${
        this.smartChampInsuranceForm.value.premiumFrequency == "Single"
          ? "1"
          : this.smartChampInsuranceForm.getRawValue().PPT
      }`,
      sumAssured: this.smartChampInsuranceForm.value.sumAssured,
      IsBackdate: false,
      Backdate: "",
      quotationNumber: "",
      staffDiscount: staffDiscount,
      PlanName: this.productDetails.productName,
      TotalPremAmt: "",
      PlanCode: PlanCode,
      KFC: "N",
      jkResident: "N",
    };

    let serviceTag = this.servList.apiNameList.smartChamp;

    let xmlBodyParam = `
    <${serviceTag} xmlns="http://tempuri.org/">
      <isStaff>${this.smartChampInsuranceForm.value.staffDiscount}</isStaff>
      <isJKResident>false</isJKResident>
      <childAge>${moment().diff(
        moment(this.smartChampInsuranceForm.value.childDOB, "DD-MM-YYYY"),
        "years",
      )}</childAge>
      <gender>${this.smartChampInsuranceForm.value.LAGender}</gender>
      <laAge>${moment().diff(
        moment(this.smartChampInsuranceForm.value.LADOB, "DD-MM-YYYY"),
        "years",
      )}</laAge>
      <policyTerm>${
        this.smartChampInsuranceForm.getRawValue().policyTerm
      }</policyTerm>
      <premFreq>${
        this.smartChampInsuranceForm.value.premiumFrequency
      }</premFreq>
      <sumAssured>${this.smartChampInsuranceForm.value.sumAssured}</sumAssured>
      <premiumPayingTerm>${
        this.smartChampInsuranceForm.getRawValue().PPT
      }</premiumPayingTerm>
      <IsBackdate></IsBackdate>
      <Backdate></Backdate>
      <IsMines></IsMines>
      <KFC>false</KFC>
    </${serviceTag}>`;

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };
    this.premCalc
      .calculatePremiumAPICall(inputObj, serviceTag)
      .then((response) => {
        this.displayPopUp.showPopUp(response);
      });
  }
}
