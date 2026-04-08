import { Component, OnInit, ViewChild } from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";


@Component({
    selector: "app-smart-money-back-gold",
    templateUrl: "./smart-money-back-gold.component.html",
    styleUrls: ["./smart-money-back-gold.component.css"],
    standalone: false
})
export class SmartMoneyBackGoldComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails:any;
  moment = moment;
  age: any;
  year: any;
  month: any;
  ageErrId: any = "";
  OnlyNumber: any = "2,00,000";
  sum: any = 200000;

  minSALimit = 200000;
  maxSALimit = 9999999000;

  planOptionList = ["Option 1", "Option 2", "Option 3"];
  premiumFrequencyList = ["Yearly", "Half Yearly", "Quarterly", "Monthly"];
  premiumPaymentOptionList = ["Single", "Regular", "Limited"];
  minAgeLimit = 14;
  maxAgeLimit = 55;
  showProposer = false;
  maturityLimit: any;
  maturityLimitErr: any;

  public smartMoneyBack = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    gender: new FormControl("Male", Validators.required),
    dob: new FormControl("", [Validators.required, this.valAge.bind(this)]),
    proposerGender: new FormControl("Male"),
    proposerDOB: new FormControl(""),
    plan: new FormControl("Option 1", [Validators.required]),
    policyTerm: new FormControl({ value: 15, disabled: true }, [
      Validators.required,
    ]),
    PPO: new FormControl("Single"),
    PPT: new FormControl({ value: 1, disabled: true }),
    premiumFrequency: new FormControl("Yearly"),
    sumAssured: new FormControl(this.minSALimit, [Validators.required]),
    sumAssuredText: new FormControl(this.showText(this.minSALimit), [
      Validators.required,
      this.mutipleof,
    ]),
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
      (product: any) => product.productCode == "1N",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartMoneyBack.controls.dob.valueChanges.subscribe((value) => {
      const year = moment().diff(moment(value, "DD/MM/YYYY"), "years");
      if (year < 18 && year > this.minAgeLimit) {
        this.showProposer = true;
        this.smartMoneyBack.controls.proposerDOB.addValidators([
          Validators.required,
          this.valProposerAge.bind(this),
        ]);
        this.smartMoneyBack.controls.proposerGender.addValidators(
          Validators.required,
        );
      } else {
        this.showProposer = false;
        this.smartMoneyBack.controls.proposerDOB.clearValidators();
        this.smartMoneyBack.controls.proposerGender.clearValidators();
      }
    });
    this.smartMoneyBack.controls.plan.valueChanges.subscribe((value) => {
      this.onChange(value);
      if (this.validateMaturityAge(value)) {
        this.maturityLimitErr == true;
      } else {
        this.maturityLimitErr == false;
      }
    });

    this.smartMoneyBack.controls.PPO.valueChanges.subscribe((value) => {
      this.onChange(this.smartMoneyBack.value.plan);
      if (value?.toLowerCase() == "regular") this.maxAgeLimit == 45;
      else this.maxAgeLimit == 55;
    });
  }

  valAge(control: AbstractControl) {
    const year = moment().diff(moment(control.value, "DD/MM/YYYY"), "years");

    if (year < this.minAgeLimit || year > this.maxAgeLimit || year == null) {
      return { dobErr: true };
    }
    return null;
  }
  validateMaturityAge(value: any) {
    const planType = value;

    const year = moment().diff(
      moment(this.smartMoneyBack.controls.dob.value, "DD/MM/YYYY"),
      "years",
    );
    let policyTerm = "";
    if (planType == "Option 1") {
      policyTerm = "15";
    } else if (planType == "Option 2") {
      policyTerm = "20";
    } else if (planType == "Option 3") {
      policyTerm = "25";
    }
    this.maturityLimit = Number(policyTerm) + year;
    if (this.maturityLimit > 70) {
      return true;
    } else {
      return false;
    }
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
  minmax(val: any) {
    var parts = val.toString().split(",");
    val = parts.join("");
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
    this.smartMoneyBack.controls.sumAssured.patchValue(this.sum);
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
    this.smartMoneyBack.controls.dob.markAsDirty();
    this.smartMoneyBack.markAllAsTouched();
    if (
      this.smartMoneyBack.status == "VALID" &&
      !this.validateMaturityAge(this.smartMoneyBack.value.plan)
    ) {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var DOB = this.smartMoneyBack.value.dob;
    var age = moment().diff(moment(DOB, "DD/MM/YYYY"), "years");

    let xmlBodyParam = ` 
    <getPremiumSmartMoneyBackGold xmlns="http://tempuri.org/">
      <isStaff>${this.smartMoneyBack.value.staffDiscount}</isStaff>
      <isJkResident>false</isJkResident>
      <planName>${this.smartMoneyBack.value.plan}</planName>
      <age>${age}</age>
      <gender>${this.smartMoneyBack.value.gender}</gender>
      <policyTerm>${this.smartMoneyBack.getRawValue().policyTerm}</policyTerm>
      <premiumFreq>${
        this.smartMoneyBack.value.PPO == "Single"
          ? "Single"
          : this.smartMoneyBack.value.premiumFrequency
      }</premiumFreq>
      <basicSA>${this.smartMoneyBack.value.sumAssured}</basicSA>
      <isPTARider>false</isPTARider>
      <ptaTerm></ptaTerm>
      <ptaSA></ptaSA>
      <isADBRider>false</isADBRider>
      <adbTerm></adbTerm>
      <adbSA></adbSA>
      <isATPDBRider>false</isATPDBRider>
      <atpdbTerm></atpdbTerm>
      <atpdbSA></atpdbSA>
      <isCC13Rider>false</isCC13Rider>
      <cc13Term></cc13Term>
      <cc13SA></cc13SA>
      <IsBackdate>false</IsBackdate>
      <Backdate></Backdate>
      <IsMines>false</IsMines>
      <ppt>${this.smartMoneyBack.getRawValue().PPT}</ppt>
      <premPayOption>${this.smartMoneyBack.value.PPO}</premPayOption>
      <KFC>false</KFC>
    </getPremiumSmartMoneyBackGold>`;

    // self.showLoader();

    let planCode = "";
    if (this.smartMoneyBack.value.plan === "Option 1") {
      planCode = "GSMBP1";
    } else if (this.smartMoneyBack.value.plan === "Option 2") {
      planCode = "GSMBP2";
    } else if (this.smartMoneyBack.value.plan === "Option 3") {
      planCode = "GSMBP3";
    } else if (this.smartMoneyBack.value.plan === "Option 4") {
      planCode = "GSMBP4";
    }

    let formInputsByUser = {
      gender: this.smartMoneyBack.value.gender,
      ageEntry: age,
      proposerAgeEntry: this.showProposer
        ? moment().diff(
            moment(this.smartMoneyBack.value.proposerDOB, "DD/MM/YYYY"),
            "years",
          )
        : moment().diff(
            moment(this.smartMoneyBack.value.dob, "DD/MM/YYYY"),
            "years",
          ),
      proposerGender: this.showProposer
        ? this.smartMoneyBack.value.proposerGender
        : this.smartMoneyBack.value.gender,
      plan: this.smartMoneyBack.value.plan,
      policyTerm: this.smartMoneyBack.getRawValue().policyTerm,
      frequencyMode: this.smartMoneyBack.value.premiumFrequency,
      sumAssured: this.smartMoneyBack.value.sumAssured,
      premiumPaymentOption: this.smartMoneyBack.value.PPO,
      premiumPaymentTerm:
        this.smartMoneyBack.value.PPO == "Single"
          ? "1"
          : this.smartMoneyBack.getRawValue().PPT,
      isPTR: false,
      isADBR: false,
      isATPDBRider: false,
      isCCLR: false,
      quotationNumber: "",
    };

    var inputObj = {
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.moneyBackGold,
      )
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.displayPopUp.showPopUp(
            "Something went wrong. Please try again later.",
          );
          return;
        } else {
          this.displayPopUp.showPopUp(response);
        }
      });
  }

  //? Validations
  onChange(value: any) {
    var PPT = this.smartMoneyBack.controls.PPT;
    var policyTerm = this.smartMoneyBack.controls.policyTerm;
    var year = moment().diff(
      moment(this.smartMoneyBack.controls.dob.value, "DD/MM/YYYY"),
      "years",
    );

    this.minAgeLimit = 14;
    switch (value) {
      case "Option 1":
        policyTerm.patchValue(15);
        this.maturityLimit = Number(policyTerm.value) + year;
        if (this.maturityLimit > 70) {
          this.maturityLimitErr = true;
        } else {
          this.maturityLimitErr = false;
        }

        if (this.smartMoneyBack.value.PPO == "Single") {
          PPT.patchValue(1);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Limited") {
          PPT.patchValue(8);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Regular") {
          PPT.patchValue(15);
          this.maxAgeLimit = 45;
        }
        break;
      case "Option 2":
        policyTerm.patchValue(20);
        this.maturityLimit = Number(policyTerm.value) + year;
        if (this.maturityLimit > 70) {
          this.maturityLimitErr = true;
        } else {
          this.maturityLimitErr = false;
        }
        if (this.smartMoneyBack.value.PPO == "Single") {
          PPT.patchValue(1);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Limited") {
          PPT.patchValue(10);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Regular") {
          PPT.patchValue(20);
          this.maxAgeLimit = 45;
        }
        break;
      case "Option 3":
        policyTerm.patchValue(25);
        this.maturityLimit = Number(policyTerm.value) + year;
        if (this.maturityLimit > 70) {
          this.maturityLimitErr = true;
        } else {
          this.maturityLimitErr = false;
        }
        if (this.smartMoneyBack.value.PPO == "Single") {
          PPT.patchValue(1);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Limited") {
          PPT.patchValue(12);
          this.maxAgeLimit = 55;
        } else if (this.smartMoneyBack.value.PPO == "Regular") {
          PPT.patchValue(25);
          this.maxAgeLimit = 45;
        }
        break;
    }
  }
}
