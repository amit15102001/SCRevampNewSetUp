import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  FormBuilder,
  FormArray,
} from "@angular/forms";
import moment from "moment";
import { AnyCatcher } from "rxjs/internal/AnyCatcher";
import { __values } from "tslib";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-smart-bachat",
    templateUrl: "./smart-bachat.component.html",
    styleUrls: ["./smart-bachat.component.css"],
    standalone: false
})
export class SmartBachatComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  age: any;
  year: any;
  month: any;
  isToShowProposerDetails = false;
  frequencys: any = ["Yearly", "Half-Yearly", "Quarterly", "Monthly"];
  terms: any = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
  payings: any = [6, 7];

  //--------------------Form Controls ----------------------------//

  public smartBachatForm = new FormGroup(
    {
      staff_discount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required]),
      plan: new FormControl("Option A (Endowment Option)", [
        Validators.required,
      ]),
      proposerGender: new FormControl("Male"),
      proposer_dob: new FormControl(""),
      policyTerm: new FormControl(12, [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      premiumPayingTerm: new FormControl(6),
      sumAssured: new FormControl(100000),
      sumAssuredtext: new FormControl("1,00,000", [
        Validators.required,
        this.mutipleof,
      ]),
      atpdbSumAssured: new FormControl({ value: 100000, disabled: true }),
    },
    { validators: [this.valAgeOnPlanUpdate.bind(this), this.validateMaturity] },
  );

  constructor(
    private fb: FormBuilder,
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2D",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.smartBachatForm.get("dob")?.valueChanges.subscribe((value) => {
      this.age = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();

      if (
        this.age > 5 &&
        this.age < 18 &&
        this.smartBachatForm.value.plan == "Option A (Endowment Option)"
      ) {
        this.isToShowProposerDetails = true;

        this.smartBachatForm
          .get("proposer_dob")
          ?.setValidators([Validators.required, this.valpAge]);
        this.smartBachatForm.get("proposer_dob")?.updateValueAndValidity();
      } else {
        this.isToShowProposerDetails = false;
        this.smartBachatForm.get("proposer_dob")?.clearValidators();
        this.smartBachatForm.get("proposer_dob")?.updateValueAndValidity();
      }
    });

    this.smartBachatForm
      .get("policyTerm")
      ?.valueChanges.subscribe((value: any) => {
        if (Math.floor(value / 5) === 2) this.payings = [6, 7];
        else if (Math.floor(value / 5) === 3) this.payings = [6, 7, 10];
        else this.payings = [6, 7, 10, 15];
      });
  }

  get f() {
    return this.smartBachatForm.controls;
  }

  valpAge(control: AbstractControl) {
    const a = moment();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 50) {
      return { pAge: true };
    }
    return null;
  }

  valAgeOnPlanUpdate(group: AbstractControl) {
    const plan = group.get("plan")?.value;
    const date = group.get("dob")?.value;
    const inputDate = moment(group.get("dob")?.value, "DD/MM/YYYY", true);
    const a = moment();
    const year = moment.duration(a.diff(moment(date, "DD/MM/YYYY"))).years();
    if (
      plan ==
      "Option B (Endowment Option with in-built Accidental Death and Total Permanent Disability (AD&TPD) Benefit)"
    ) {
      if (year < 18 || year > 50 || isNaN(year) || !inputDate.isValid()) {
        return { ageErrId2: true };
      }
    } else if (plan == "Option A (Endowment Option)") {
      if (year < 6 || year > 50 || isNaN(year) || !inputDate.isValid()) {
        return { ageErr1: true };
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

    if (maturity > 65) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 1000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //-------------------- summassured --------------------//
  OnlyNumber: any = "1,00,000";
  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.smartBachatForm.value.sumAssured = 100000;
        this.OnlyNumber = "1,00,000";
      } else {
        this.smartBachatForm.value.sumAssured = this.showText(numberValue);
      }
    } else {
      this.OnlyNumber = "1,00,000";
      this.smartBachatForm.value.sumAssured = 100000;
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartBachatForm.value.sumAssured = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    return this.OnlyNumber;
  }

  setValueToATPDBRider(val: any) {
    var parts = val.toString().split(",");
    val = parts.join("");
    this.f.sumAssured.setValue(val);

    if (
      this.smartBachatForm.value.plan ==
      "Option B (Endowment Option with in-built Accidental Death and Total Permanent Disability (AD&TPD) Benefit)"
    ) {
      if (Number(val) < 5000000)
        this.smartBachatForm.controls.atpdbSumAssured.patchValue(val);
      else this.smartBachatForm.controls.atpdbSumAssured.patchValue(5000000);
    } else this.smartBachatForm.controls.atpdbSumAssured.patchValue(0);
  }

  planCode: any;
  getplan() {
    if (this.f.plan.value == "Option A (Endowment Option)")
      this.planCode = "2DSBPA";
    else this.planCode = "2DSBPB";
  }

  onSubmit() {
    this.smartBachatForm.markAllAsTouched();
    if (this.smartBachatForm.valid) {
      var plan = this.smartBachatForm.value.plan?.replace(/&/g, "&amp;");
      this.age = moment
        .duration(
          moment().diff(moment(this.smartBachatForm.value.dob, "DD/MM/YYYY")),
        )
        .years();
      var xmlBodyParam = ` <getPremiumSmartBachat xmlns="http://tempuri.org/">
    <isStaff>${this.smartBachatForm.value.staff_discount}</isStaff>
    <isJKResident>false</isJKResident>
    <age>${this.age >= 18 ? this.age : moment.duration(moment().diff(moment(this.f.proposer_dob.value, "DD/MM/YYYY"))).years()}</age>
    <gender>${this.smartBachatForm.value.gender}</gender>
    <policyTerm>${this.smartBachatForm.value.policyTerm}</policyTerm>
    <premPayingTerm>${this.smartBachatForm.value.premiumPayingTerm}</premPayingTerm>
    <premFreq>${this.smartBachatForm.value.premiumFrequency}</premFreq>
    <sumAssured>${this.smartBachatForm.value.sumAssured}</sumAssured>
    <plan>${plan}</plan>
    <adtpdval>${this.f.plan.value == "Option A (Endowment Option)" ? "0" : this.smartBachatForm.getRawValue().atpdbSumAssured}</adtpdval>
    <IsBackdate>false</IsBackdate>
    <Backdate></Backdate>
    <IsMines>false</IsMines>
    <KFC>false</KFC>
    <laAge>${this.age}</laAge>
  </getPremiumSmartBachat>`;

      let formInputsByUser = {
        age: this.age,
        gender: this.smartBachatForm.value.gender,
        premiumFrequency: this.smartBachatForm.value.premiumFrequency,
        policyTerm: this.smartBachatForm.value.policyTerm,
        premiumPayingTerm: this.f.premiumPayingTerm.value,
        staffDiscount:
          this.smartBachatForm.value.staff_discount == "true" ? "Yes" : "No",
        LaDOB: this.smartBachatForm.value.dob,
        ProposerDOB: this.smartBachatForm.value.proposer_dob,
        Frequency: this.f.premiumFrequency.value,
        PolicyTerm: this.f.policyTerm.value,
        PremPayingTerm: "0",
        PlanCode: this.planCode,
        KFC: "n",
        planOption: this.f.plan.value,
        sumAssured: this.smartBachatForm.value.sumAssured,
        quotationNumber: "",
        backDating: "",
        TotalPremAmt: "",
        proposer_Is_Same_As_Life_Assured: "Y",
        proposer_age:
          this.f.proposer_dob.value == ""
            ? "0"
            : moment
                .duration(
                  moment().diff(
                    moment(this.f.proposer_dob.value, "DD/MM/YYYY"),
                  ),
                )
                .years(),
        proposer_gender: this.f.proposerGender.value,
        userType: "",
        ATPDBRiderSumAssured:
          this.f.plan.value == "Option A (Endowment Option)"
            ? "0"
            : this.smartBachatForm.getRawValue().atpdbSumAssured,
      };
      var inputObj = {
        formInputsByUser: formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartBachat,
        )
        .then((response) => {
          this.displayPopUp.showPopUp(response);
        });
    }
  }
}
