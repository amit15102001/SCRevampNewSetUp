import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { SmartMoneyPlannerProperties } from "./smart-money-planner-properties";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
@Component({
    selector: "app-smart-money-planner",
    templateUrl: "./smart-money-planner.component.html",
    styleUrls: ["./smart-money-planner.component.css"],
    standalone: false
})
export class SmartMoneyPlannerComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  smartMoneyPlannerProp: SmartMoneyPlannerProperties =
    new SmartMoneyPlannerProperties();
  constructor(
    public apiServiceService: ApiServiceService,
    private serviceListService: ServiceListService,
    private productData: ProductDataService,
    private premiumCalculatorService: PremiumCalculatorService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  age: any;
  productDetails: any | undefined;
  keralaResident: any = "No";
  matchingProducts = new Array();
  pcode = "";
  moment = moment;
  planTypeAgeErr: boolean = false;

  public smartMoneyPlannerForm = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    gender: new FormControl("Male", Validators.required),
    dob: new FormControl("", [Validators.required, this.valAge]),
    plan: new FormControl("Plan 1", [Validators.required]),
    policyTerm: new FormControl({ value: 15, disabled: true }, [
      Validators.required,
    ]),
    premiumPayingTerm: new FormControl({ value: 6, disabled: true }),
    premiumFrequency: new FormControl("Yearly"),
    sumAssured: new FormControl(100000, [Validators.required]),
    sumAssuredText: new FormControl("1,00,000", [
      Validators.required,
      this.mutipleof,
    ]),
  });
  isMobile: any;
  ngOnInit(): void {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartMoneyPlannerForm.get("dob")?.valueChanges.subscribe(() => {
      this.onChange(
        this.smartMoneyPlannerForm.get("plan")?.value,
        this.smartMoneyPlannerForm.get("frequency")?.value,
      );
    });
    this.productData.allProductList.forEach((category: any) => {
      category.products.filter((product: any) => {
        if (product.productCode == this.smartMoneyPlannerProp.product_Code) {
          this.matchingProducts.push(product);
        }
      });
    });

    this.productDetails =
      this.matchingProducts.length > 0 ? this.matchingProducts[0] : {};

    this.smartMoneyPlannerForm.get("plan")?.valueChanges.subscribe((value) => {
      this.onChange(value, this.smartMoneyPlannerForm.value.premiumFrequency);
      if (
        !this.onChange(value, this.smartMoneyPlannerForm.value.premiumFrequency)
      ) {
        this.planTypeAgeErr = false;
      } else {
        this.planTypeAgeErr = true;
      }
    });

    this.smartMoneyPlannerForm
      .get("premiumFrequency")
      ?.valueChanges.subscribe((value) => {
        console.log("test");
        this.onChange(this.smartMoneyPlannerForm.value.plan, value);
      });
  }

  get f() {
    return this.smartMoneyPlannerForm.controls;
  }

  valAge(control: AbstractControl) {
    const year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 60 || year == null) {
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

  //slider functions

  showText(val: any) {
    this.f.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.f.sumAssuredText.setValue(OnlyNumber);
    return OnlyNumber;
  }

  minmax(val: any, min: any, max: any) {
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.f.sumAssuredText.setValue(this.showText(min));
        this.f.sumAssured.setValue(min);
      } else {
        this.f.sumAssuredText.setValue(this.showText(numberValue));
        this.f.sumAssured.setValue(numberValue);
      }
    } else {
      this.f.sumAssuredText.setValue(this.showText(min));
      this.f.sumAssured.setValue(min);
    }
  }

  onChange(plan: any, frequency: any) {
    var age = moment().diff(
      moment(this.smartMoneyPlannerForm.controls.dob.value, "DD/MM/YYYY"),
      "years",
    );
    switch (plan) {
      case "Plan 1":
        this.smartMoneyPlannerForm.get("policyTerm")?.patchValue(15);
        this.smartMoneyPlannerProp.maxAgeLimit = 60;
        this.smartMoneyPlannerForm
          .get("premiumPayingTerm")
          ?.setValue(frequency == "Single" ? 1 : 6);
        if (age > this.smartMoneyPlannerProp.maxAgeLimit) {
          return true;
        } else {
          return false;
        }
        break;
      case "Plan 2":
        this.smartMoneyPlannerForm.get("policyTerm")?.patchValue(20);
        this.smartMoneyPlannerProp.maxAgeLimit = 55;
        this.smartMoneyPlannerForm
          .get("premiumPayingTerm")
          ?.setValue(frequency == "Single" ? 1 : 6);
        if (age > this.smartMoneyPlannerProp.maxAgeLimit) {
          return true;
        } else {
          return false;
        }
        break;
      case "Plan 3":
        this.smartMoneyPlannerForm.get("policyTerm")?.patchValue(20);
        this.smartMoneyPlannerProp.maxAgeLimit = 55;
        this.smartMoneyPlannerForm
          .get("premiumPayingTerm")
          ?.setValue(frequency == "Single" ? 1 : 10);
        if (age > this.smartMoneyPlannerProp.maxAgeLimit) {
          return true;
        } else {
          return false;
        }
        break;
      case "Plan 4":
        this.smartMoneyPlannerForm.get("policyTerm")?.patchValue(25);
        this.smartMoneyPlannerProp.maxAgeLimit = 50;
        this.smartMoneyPlannerForm
          .get("premiumPayingTerm")
          ?.setValue(frequency == "Single" ? 1 : 10);
        if (age > this.smartMoneyPlannerProp.maxAgeLimit) {
          return true;
        } else {
          return false;
        }
        break;
    }
    return false;
  }

  validateForm() {
    this.smartMoneyPlannerForm.markAllAsTouched();
    if (
      this.smartMoneyPlannerForm.status == "VALID" &&
      !this.onChange(
        this.smartMoneyPlannerForm.value.plan,
        this.smartMoneyPlannerForm.value.premiumFrequency,
      )
    ) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    this.age = moment().diff(
      moment(this.smartMoneyPlannerForm.value.dob, "DD/MM/YYYY"),
      "years",
    );

    let planCode = "SMP" + this.smartMoneyPlannerForm.value.plan?.slice(5);

    let serviceName = this.serviceListService.apiNameList.smartMoneyPlanner;

    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.smartMoneyPlannerForm.value.staffDiscount}</isStaff>
    <isJKResident>false</isJKResident>
    <age>${this.age}</age>
    <gender>${this.smartMoneyPlannerForm.value.gender}</gender>
    <plan>${this.smartMoneyPlannerForm.value.plan?.slice(5)}</plan>
    <premFreq>${this.smartMoneyPlannerForm.value.premiumFrequency}</premFreq>
    <policyTerm>${this.smartMoneyPlannerForm.getRawValue().policyTerm}</policyTerm>
    <premPayingTerm>${this.smartMoneyPlannerForm.getRawValue().premiumPayingTerm}</premPayingTerm>
    <sumAssured>${this.smartMoneyPlannerForm.value.sumAssured}</sumAssured>
    <IsBackdate>false</IsBackdate>
    <Backdate></Backdate>
    <IsMines>false</IsMines>
    <KFC>N</KFC>
  </${serviceName}>`;

    let formInputsByUser = {
      age: this.age,
      gender: this.smartMoneyPlannerForm.value.gender,
      premiumFrequency: this.smartMoneyPlannerForm.value.premiumFrequency,
      premiumPayingTerm:
        this.smartMoneyPlannerForm.getRawValue().premiumPayingTerm,
      planOption: this.smartMoneyPlannerForm.value.plan,
      policyTerm: this.smartMoneyPlannerForm.getRawValue().policyTerm,
      sumAssured: this.smartMoneyPlannerForm.value.sumAssured,
      quotationNumber: "",
      staffDiscount: this.smartMoneyPlannerForm.value.staffDiscount,
      backDating: "no",
      PlanName: this.productDetails.productName,
      LaDOB: moment(this.smartMoneyPlannerForm.value.dob).format("DD-MMM-YYYY"),
      ProposerDOB: "",
      BasicSA: this.smartMoneyPlannerForm.value.sumAssured,
      TotalPremAmt: "0",
      Frequency: this.smartMoneyPlannerForm.value.premiumFrequency,
      PolicyTerm: this.smartMoneyPlannerForm.value.policyTerm,
      PremPayingTerm: this.smartMoneyPlannerForm.value.premiumPayingTerm,
      PlanCode: planCode,
      KFC: "N",
      userName: "",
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
