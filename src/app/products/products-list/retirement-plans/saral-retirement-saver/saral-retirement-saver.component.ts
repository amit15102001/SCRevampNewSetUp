import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors,
} from "@angular/forms";
import moment from "moment";
import { SaralRetirementSaverProperties } from "./saral-retirement-saver-properties";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-saral-retirement-saver",
    templateUrl: "./saral-retirement-saver.component.html",
    styleUrls: ["./saral-retirement-saver.component.css"],
    standalone: false
})
export class SaralRetirementSaverComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  constructor(
    public apiServiceService: ApiServiceService,
    private serviceListService: ServiceListService,
    private premiumCalculatorService: PremiumCalculatorService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  saralRetirementSaverProp: SaralRetirementSaverProperties =
    new SaralRetirementSaverProperties();
  moment = moment;
  policyTermList!: string[];
  ptaRiderTermList!: string[];
  productDetails: any | undefined;
  matchingProducts = new Array();
  minRiderTerm = 0;
  maxRiderTerm = 0;
  minTerm = 0;
  maxTerm = 0;
  minRiderLimit = 25000;
  maxRiderLimit = 0;
  minAgeLimit = 18;
  maxAgeLimit = 0;

  public saralPensionForm = new FormGroup(
    {
      staff_discount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      premiumFrequency: new FormControl("Yearly"),
      spnr_bi_Matuirty_option: new FormControl("", [
        Validators.required,
        this.valMatuirtyOption,
      ]),
      is_pta_rider: new FormControl(false),
      sumAssured: new FormControl(100000, [Validators.required]),
      sumAssuredText: new FormControl("1,00,000", [
        Validators.required,
        this.mutipleof,
      ]),
      ptaRiderTerm: new FormControl(""),
      ptaSumAssured: new FormControl(""),
      dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
      policyTerm: new FormControl("10", [Validators.required]),
    },
    {
      validators: [
        this.validatePolicyTerm.bind(this),
        this.validateRiderTerm.bind(this),
        this.valRiderSA.bind(this),
        this.valRiderMaturityAge,
      ],
    },
  );
  isMobile: any;
  ngOnInit(): void {
    this.saralPensionForm.controls.premiumFrequency.valueChanges.subscribe(
      (freq) => {
        this.maxAgeLimit = freq == "Single" ? 65 : 60;
        this.saralPensionForm.controls.dob.updateValueAndValidity();
        if (
          this.saralPensionForm.controls.policyTerm.value != "Single" &&
          Number(this.saralPensionForm.controls.policyTerm.value) < 10
        ) {
          this.saralPensionForm
            .get("policyTerm")
            ?.setValue(this.policyTermList[0]);
        }
      },
    );
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.productData.allProductList.forEach((category: any) => {
      category.products.filter((product: any) => {
        if (product.productCode == this.saralRetirementSaverProp.product_Code) {
          this.matchingProducts.push(product);
        }
      });
    });

    this.productDetails =
      this.matchingProducts.length > 0 ? this.matchingProducts[0] : {};

    //initializing dropdown
    this.policyTermList = new Array<string>();
    for (
      let i = this.saralRetirementSaverProp.minPolicyTermLimit;
      i <= this.saralRetirementSaverProp.maxPolicyTermLimit;
      i++
    ) {
      this.policyTermList.push(i.toString());
    }

    this.ptaRiderTermList = new Array<string>();
    for (
      let i = this.saralRetirementSaverProp.minPtrTermLimit;
      i <= this.saralRetirementSaverProp.maxPtrTermLimit;
      i++
    ) {
      this.ptaRiderTermList.push(i.toString());
    }
  }

  get form() {
    return this.saralPensionForm.controls;
  }

  valAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment.duration(moment().diff(value)).years();
    this.minAgeLimit = 18;

    const premiumFreq = control.parent?.get("premiumFrequency")?.value;

    this.maxAgeLimit = premiumFreq == "Single" ? 65 : 60;
    let Term = [];
    if (premiumFreq == "Single") {
      for (let i = 5; i <= 40; i++) {
        Term.push(i.toString());
      }
    } else {
      for (let i = 10; i <= 40; i++) {
        Term.push(i.toString());
      }
    }
    this.policyTermList = Term;

    if (year < this.minAgeLimit || year > this.maxAgeLimit) {
      return { dobErr: true };
    }
    return null;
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

  valRiderSA(group: AbstractControl) {
    if (group.value.is_pta_rider == true) {
      this.maxRiderLimit = Math.min(5000000, group.value.sumAssured);
      if (group.value.ptaSumAssured == "") {
        return { ptaSumAssuredErrId: true };
      } else if (group.value.ptaSumAssured % 1000 != 0) {
        return { ptaSumAssuredErrId: true };
      } else if (
        group.value.ptaSumAssured < this.minRiderLimit ||
        group.value.ptaSumAssured > this.maxRiderLimit
      ) {
        return { ptaSumAssuredErrId: true };
      }
    }
    return null;
  }
  valRiderMaturityAge(group: AbstractControl) {
    var calcAge = moment
      .duration(moment().diff(group.get("dob")?.value))
      .years();

    if (group.value.is_pta_rider) {
      if (isNaN(calcAge) || calcAge === undefined || calcAge === null) {
        return { maturityError: true };
      } else if (calcAge + parseInt(group.value.ptaRiderTerm) > 60) {
        return { ptaRiderTermErrId: true };
      }
    }
    return null;
  }

  validateRiderTerm(group: AbstractControl): ValidationErrors | null {
    let value = moment(group.value.dob, "DD-MM-YYYY").toString();
    const year = moment.duration(moment().diff(value)).years();
    if (!group.value.is_pta_rider) {
      return null;
    }
    var ptRider = Number(group.value.ptaRiderTerm);
    this.minRiderTerm = group.value.premiumFrequency == "Single" ? 5 : 10;
    this.maxRiderTerm = Math.min(
      30,
      Math.min(group.value.policyTerm),
      60 - Number(year),
    );
    if (this.minRiderTerm <= ptRider && ptRider <= this.maxRiderTerm)
      return null;
    else return { ptaRiderTermErr: true };
  }

  validatePolicyTerm(group: AbstractControl) {
    let value = moment(group.value.dob, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    this.minTerm =
      group.value.premiumFrequency == "Single"
        ? Math.max(5, 40 - year)
        : Math.max(10, 40 - year);
    this.maxTerm = Math.min(40, 70 - year);
    if (
      group.value.policyTerm < this.minTerm ||
      group.value.policyTerm > this.maxTerm
    ) {
      return { policyTermErr: true };
    }
    return null;
  }

  valMatuirtyOption(control: AbstractControl) {
    return control.value == "" ? { spnr_bi_Matuirty_optionErr: true } : null;
  }
  //-------------------- summassured --------------------//

  sum: any;
  minmax(val: any, min: any, max: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.sumAssuredText.setValue(this.showText(min));
        this.form.sumAssured.setValue(min);
        this.sum = min;
      } else {
        this.form.sumAssuredText.setValue(this.showText(numberValue));
        this.form.sumAssured.setValue(numberValue);
        this.sum = min;
      }
    } else {
      this.form.sumAssuredText.setValue(this.showText(min));
      this.form.sumAssured.setValue(min);
    }
  }

  //Only Number block
  showText(val: any) {
    this.form.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.form.sumAssuredText.setValue(str2.concat("," + str1));
    return str2.concat("," + str1);
  }

  validateForm() {
    this.saralPensionForm.markAllAsTouched();
    if (this.saralPensionForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    let serviceName = this.serviceListService.apiNameList.saralRetirementSaver;
    let dob = moment(this.saralPensionForm.value.dob, "DD-MM-YYYY").toString();
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.saralPensionForm.value.staff_discount}</isStaff>
    <isJkResident>false</isJkResident>
    <age>${moment().diff(dob, "years")}</age>
    <gender>${this.saralPensionForm.value.gender}</gender>
    <policyTerm>${this.saralPensionForm.value.policyTerm}</policyTerm>
    <premiumFreq>${this.saralPensionForm.value.premiumFrequency}</premiumFreq>
    <sumAssured>${this.saralPensionForm.value.sumAssured}</sumAssured>
    <PTRider>${this.saralPensionForm.value.is_pta_rider}</PTRider>
    <ptrTerm>${this.saralPensionForm.value.ptaRiderTerm == "" ? 0 : this.saralPensionForm.value.ptaRiderTerm}</ptrTerm>
    <ptrSumAssured>${this.saralPensionForm.value.ptaRiderTerm == "" ? 0 : this.saralPensionForm.value.ptaSumAssured}</ptrSumAssured>
    <KFC>N</KFC>
    <annuityOption>${this.saralPensionForm.value.spnr_bi_Matuirty_option}</annuityOption>
    <annuityPlanType>Immediate Annuity</annuityPlanType>
    <deferredPeroid>0</deferredPeroid>
  </${serviceName}>`;

    let formInputsByUser = {
      isStaff: this.saralPensionForm.value.staff_discount,
      age: moment().diff(dob, "years"),
      gender: this.saralPensionForm.value.gender,
      dob: this.saralPensionForm.value.dob,
      premiumFrequency: this.saralPensionForm.value.premiumFrequency,
      premiumPayingTerm: this.saralPensionForm.value.policyTerm,
      sumAssured: this.saralPensionForm.value.sumAssured,
      isPTARider: this.saralPensionForm.value.is_pta_rider,
      ptrTerm: this.saralPensionForm.value.ptaRiderTerm,
      ptrSumAssured: this.saralPensionForm.value.ptaSumAssured,
      quotationNumber: "",

      PlanName: this.productDetails.productName,
      LaDOB: this.saralPensionForm.value.dob,
      ProposerDOB: "",
      BasicSA: this.saralPensionForm.value.sumAssured,
      TotalPremAmt: "",
      Frequency: this.saralPensionForm.value.premiumFrequency,
      PolicyTerm: this.saralPensionForm.value.policyTerm,
      PremPayingTerm: "0",
      PlanCode: "SRPEN",
      KFC: "N",
      // userType: getUserType(),
      userType: "",
      annuityOption: this.saralPensionForm.value.spnr_bi_Matuirty_option,
    };

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
    };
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
