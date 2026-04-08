import { Component, OnInit, ViewChild, ViewEncapsulation } from "@angular/core";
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
    selector: "app-saral-swadhan-plus",
    templateUrl: "./saral-swadhan-plus.component.html",
    styleUrls: ["./saral-swadhan-plus.component.css"],
    standalone: false
})
export class SaralSwadhanPlusComponent implements OnInit {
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
  isToShowProposerDetails: any;

  frequencys: any = ["Yearly", "Half-Yearly", "Quarterly", "Monthly"];
  terms: any = [
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
    29, 30,
  ];
  payings: any = [5, 10, 15];
  planCode: any;
  api: any;

  //--------------------Form Controls ----------------------------//

  public saralSwadhanPlus = new FormGroup(
    {
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage]),
      policyTerm: new FormControl(10, [Validators.required]),
      premiumFrequency: new FormControl("Annual"),
      premAmount: new FormControl(1500),
      premAmounttext: new FormControl("1,500", [
        Validators.required,
        this.mutipleof,
      ]),
    },
    { validators: [this.validateMaturity, this.validatepremAmount.bind(this)] },
  );

  constructor(
    private apiServ: ApiServiceService,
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
      (product: any) => product.productCode == "1J",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    this.saralSwadhanPlus.get("dob")?.valueChanges.subscribe((value) => {
      var years = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();
      if (years >= 18 && years <= 55) {
        this.age = moment
          .duration(moment().diff(moment(value, "DD/MM/YYYY")))
          .years();
      } else {
        this.age = null;
      }
    });
  }
  //-------------------validation-----------------------//
  valage(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);

    const a = moment();
    // const year = moment.duration(a.diff(control.value)).years();
    var year = moment
      .duration(moment().diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 55 || isNaN(year) || !inputDate.isValid()) {
      return { ageErr1: true };
    }
    return null;
  }

  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
    const date = group.get("dob")?.value;
    const a = moment();
    const year = moment.duration(a.diff(moment(date, "DD/MM/YYYY"))).years();
    const maturity = year + Number(policyTerm);

    if (maturity > 70) {
      return { matErr: true };
    } else {
      return null;
    }
  }

  validatepremAmount(group: AbstractControl) {
    var sumAssured = group.get("premAmount")?.value;
    var txt = group.get("premAmounttext")?.value;
    var parts = txt.toString().split(",");
    txt = parts.join("");
    if (txt == sumAssured) {
      if (sumAssured < 1500) {
        return { minSumError: true };
      }
    } else {
      if (txt < 1500) {
        return { minSumError: true };
      }
    }

    return null;
  }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue % 500 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //---------------------------------------

  get form() {
    return this.saralSwadhanPlus.controls;
  }

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.premAmounttext.setValue("1,500");
        this.form.premAmount.setValue(1500);
      } else {
        this.form.premAmount.setValue(numberValue);
        this.form.premAmounttext.setValue(this.showText(numberValue));
      }
    } else {
      this.form.premAmounttext.setValue("1,500");
      this.form.premAmount.setValue(1500);
    }
  }

  //Only Number block
  showText(val: any) {
    this.saralSwadhanPlus.value.premAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.premAmounttext.setValue(OnlyNumber);

    return OnlyNumber;
  }

  //-------------------- summassured --------------------//

  onSubmit() {
    this.saralSwadhanPlus.markAllAsTouched();
    if (this.saralSwadhanPlus.valid) {
      var xmlBodyParam = `<getPremiumSaralSwadhanPlus xmlns="http://tempuri.org/">
    <age>${this.age}</age>
    <gender>${this.form.gender.value}</gender>
    <policyTerm>${this.form.policyTerm.value}</policyTerm>
    <premFreq>${this.form.premiumFrequency.value}</premFreq>
    <sumAssured>${this.form.premAmount.value}</sumAssured>
    <KFC>N</KFC>
  </getPremiumSaralSwadhanPlus>`;

      //move to call api service hit

      this.apiServ.callServiceHits("getPremiumsaralSwadhanPlus", "", "");

      let formInputsByUser = {
        proposerName: "-",
        age: this.age,
        gender: this.form.gender.value,
        premiumAmount: this.form.premAmount.value,
        premiumFrequency: this.form.premiumFrequency.value,
        policyTerm: this.form.policyTerm.value,
        quotationNumber: "",
        PlanName: "",
        LaDOB: moment(this.form.dob.value).format("DD/MM/YYYY"),
        ProposerDOB: "",
        BasicSA: "",
        TotalPremAmt: this.form.premAmount.value,
        Frequency: this.form.premiumFrequency.value,
        PolicyTerm: this.form.policyTerm.value,
        PremPayingTerm: this.form.policyTerm.value,
        PlanCode: "SSWAP",
        KFC: "N",
        plans: "",
        userType: "",
      };

      var inputObj = {
        formInputsByUser: formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.saralSwadhanPlus,
        )
        .then((response) => {
          this.displayPopUp.showPopUp(response);
        });
    }
  }
}
