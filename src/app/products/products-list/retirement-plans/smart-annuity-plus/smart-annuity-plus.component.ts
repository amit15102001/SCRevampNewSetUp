//Author : Randeep Saini';
import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { SmartAnnuityPlusProperties } from "./smart-annuity-plus-properties";
import { formatDate } from "@angular/common";
import moment from "moment";
import { TitleStrategy } from "@angular/router";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DateMethodsService } from "../../../../shared/services/date-methods/date-methods.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-annuity-plus",
  templateUrl: "./smart-annuity-plus.component.html",
  styleUrls: ["./smart-annuity-plus.component.css"],
  standalone: false
})
export class SmartAnnuityPlusComponent implements OnInit {
  constructor(
    public apiServiceService: ApiServiceService,
    private serviceListService: ServiceListService,
    private productData: ProductDataService,
    private premiumCalculatorService: PremiumCalculatorService,
    private deviceVerificationService: DeviceVerificationService,
    private dateMethodsService: DateMethodsService,
  ) { }

  productCat: any;
  productDetails: any;

  OnlyNumber: any = "1,000";
  sum: any = 1000;
  sliderMin = 1000;
  annuityOptionList: any;
  age: any;
  startDate: any = moment().format("DD/MM/YYYY");

  firstAnnuitantAgeDiv = true;
  firstAnnuitantGenderDiv = true;
  secondAnnuitantAgeDiv = false;
  secondAnnuitantGenderDiv = false;
  advancePayoutlock = false;
  OptForDiv = true;
  defferredPeriodDiv = false;
  differedAnnuityDiv = true;
  annuityAmountRowDiv = true;
  premiumAmountRowDiv = true;
  advancedAnnuityPayoutCheckBox = false;
  sectorDiv = false;
  isAdvanceAnnuity = false;

  channelList: string[];
  firstAnnuitantAgeList!: number[];
  secondAnnuitantAgeList!: number[];
  deferedAnnuitantAgeList!: number[];
  deferedPeriodList!: number[];
  minAnnuityAmount = 1000;
  minAgeOfAnnuitantProductConversion = 0;
  minAgeOfAnnuitantForDeferred = 45;
  maxAgeOfAnnuitantForDeferred = 75;
  minAgeOfAnnuitantForImmediate = 30;
  maxAgeOfAnnuitantForImmediate = 95;
  isMobile: any;
  moment = moment;

  minAgeLimit = this.minAgeOfAnnuitantForImmediate;
  maxAgeLimit = this.maxAgeOfAnnuitantForImmediate;

  annuityOptionList1 = ["Deferred Life Annuity with Return of Purchase Price"];

  annuityOptionList2 = [
    "Deferred Life and Last Survivor annuity with Refund of Purchase Price",
  ];

  annuityOptionList3 = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    "Life Annuity with Return of Balance Purchase Price",
    "Life Annuity with Annual Simple Increase of 3%",
    "Life Annuity with Annual Simple Increase of 5%",
    "Life Annuity with certain period of 10 years",
    "Life Annuity with certain period of 20 years",
    "Life Annuity with Annual Compound Increase of 3%",
    "Life Annuity with Annual Compound Increase of 5%",
  ];

  annuityOptionList4 = [
    "Life and Last Survivor - 100% Annuity",
    "Life and Last Survivor - 100% Annuity with Return of Purchase Price",
  ];

  annuityOptionList5 = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
  ];

  annuityOptionList6 = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    "NPS-Family Option (Single Life)",
  ];

  annuityOptionList7 = [
    "Life and Last Survivor - 100% Annuity",
    "Life and Last Survivor - 100% Annuity with Return of Purchase Price",
    "NPS-Family Option (Joint Life)",
  ];

  modeOfAnnuityPayoutsList = [
    {
      value: 1,
      title: "Monthly",
      showAdvanceAnnuityPayout: false,
      minimumAnnuityAmount: 1000,
    },
    {
      value: 2,
      title: "Quarterly",
      showAdvanceAnnuityPayout: false,
      minimumAnnuityAmount: 3000,
    },
    {
      value: 3,
      title: "Half Yearly",
      showAdvanceAnnuityPayout: true,
      minimumAnnuityAmount: 6000,
    },
    {
      value: 4,
      title: "Yearly",
      showAdvanceAnnuityPayout: true,
      minimumAnnuityAmount: 12000,
    },
  ];

  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  perAnnuitySecond: any;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();

  @HostListener("window:scroll", [])
  onWindowScroll() {
    // Show the button when scrolled down by 300 pixels
    this.showScrollToTop = window.pageYOffset > 300;
  }

  // Method to scroll to the top
  scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  public annuityPlusForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      sourceOfBusiness: new FormControl("New Business", Validators.required),
      planType: new FormControl("Immediate Annuity", Validators.required),
      deferredPeriod: new FormControl(0, Validators.required),
      lifeType: new FormControl("Single Life", Validators.required),
      channelDetails: new FormControl("Individual Agents", Validators.required),
      firstAnnuitantAge: new FormControl(30, Validators.required),
      firstAnnuitantGender: new FormControl("Male", Validators.required),
      secondAnnuitantAge: new FormControl(30),
      secondAnnuitantGender: new FormControl("Male"),
      modeAnnuityPayouts: new FormControl("Monthly", Validators.required),
      sector: new FormControl(""),
      annuityOption: new FormControl("Life Annuity", Validators.required),
      isAdvanceAnnuity: new FormControl(false, Validators.required),
      annuityPayoutDate: new FormControl(""),
      optFor: new FormControl("Annuity Payout Amount", Validators.required),
      annuityAmount: new FormControl(1000),
      premiumAmount: new FormControl(0),
      sumAssured: new FormControl(1000),
    },
    {
      validators: [this.valAgeDifference.bind(this)],
    },
  );

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;
  smartAnnuityPlusProp: SmartAnnuityPlusProperties =
    new SmartAnnuityPlusProperties();

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Retirement Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2W",
    )[0];
    this.startDate = moment().format("DD/MM/YYYY");
    this.channelList = this.smartAnnuityPlusProp.channelDetailsList;
    this.annuityPlusForm
      .get("sourceOfBusiness")
      ?.valueChanges.subscribe((value) => {
        if (value == "NPS") {
          this.annuityPlusForm.controls.channelDetails.patchValue(
            "Direct Marketing",
          );
        }

        if (value == "SBILife product Conversion")
          this.minAgeLimit = this.minAgeOfAnnuitantProductConversion;
        else if (value == "QROPS") this.minAgeLimit = 55;
        else this.minAgeLimit = this.minAgeOfAnnuitantForImmediate;

        this.channelList = [];
        if (value == "NPS" || value == "SBILife product Conversion") {
          this.channelList = [this.smartAnnuityPlusProp.channelDetailsList[3]];
        } else {
          this.channelList = this.smartAnnuityPlusProp.channelDetailsList;
        }
        this.annuityPlusForm.controls.channelDetails.patchValue(
          this.channelList[0],
        );
      });
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.annuityPlusForm.get("planType")?.valueChanges.subscribe((values) => {
      this.deferedPeriodList = new Array<number>();
      for (let i = 1; i <= 10; i++) {
        this.deferedPeriodList.push(i);
      }
      this.minAgeLimit =
        values == "Deferred Annuity"
          ? this.minAgeOfAnnuitantForDeferred
          : this.minAgeOfAnnuitantForImmediate;
      console.log(this.minAgeLimit);
      this.maxAgeLimit =
        values == "Deferred Annuity"
          ? this.maxAgeOfAnnuitantForDeferred
          : this.maxAgeOfAnnuitantForImmediate;
      console.log(this.maxAgeLimit);

      if (
        this.annuityPlusForm.value.sourceOfBusiness ==
        "SBILife product Conversion"
      ) {
        this.minAgeLimit = this.minAgeOfAnnuitantProductConversion;
      } else {
        this.minAgeLimit =
          values == "Deferred Annuity"
            ? this.minAgeOfAnnuitantForDeferred
            : this.minAgeOfAnnuitantForImmediate;
      }
      this.setAgeOfAnnuitant();
      this.onchangeAnnuityplan(values);
    });

    this.annuityPlusForm.get("lifeType")?.valueChanges.subscribe(() => {
      this.setAgeOfAnnuitant();
    });


    this.annuityPlusForm
      .get("annuityOption")
      ?.valueChanges.subscribe((response) => {
        console.log("resssssss", response);
        if (response === "Life and Last Survivor - 100% Annuity" ||
          response == "Life and Last Survivor - 100% Annuity with Return of Purchase Price" ||
          response == "NPS-Family Option (Joint Life)" ||
          response == "Deferred Life and Last Survivor annuity with Refund of Purchase Price") {
          this.perAnnuitySecond = '100%';
        } else {
          this.perAnnuitySecond = 'Not Applicable';
        }

      })

    this.annuityPlusForm
      .get("modeAnnuityPayouts")
      ?.valueChanges.subscribe((response) => {
        this.modeOfAnnuityPayoutsList.filter((x) => {
          if (x.title == response)
            this.minAnnuityAmount = x.minimumAnnuityAmount;
        });
        this.f.annuityAmount.setValue(this.showText(this.minAnnuityAmount));
        this.f.sumAssured.setValue(this.minAnnuityAmount);
        this.sliderMin = this.minAnnuityAmount;
        this.annuityPlusForm.controls['annuityPayoutDate'].setValue('');

        if (this.annuityPlusForm.value.planType == "Immediate Annuity") {
          if (response == "Yearly" || response == "Half Yearly") {
            this.f.isAdvanceAnnuity.setValue(true);
          } else {
            this.f.isAdvanceAnnuity.setValue(false);
                        console.log("gsjsc",this.annuityPlusForm.controls.annuityPayoutDate);

          }
        }
      });

    this.annuityPlusForm.controls.optFor.valueChanges.subscribe((response) => {
      this.annuityPlusForm.get("premiumAmount")?.clearValidators();
      this.annuityPlusForm.get("annuityAmount")?.clearValidators();
      if (response == "Annuity Payout Amount") {
        this.annuityPlusForm
          .get("annuityAmount")
          ?.setValidators(this.validateAnnuityAmt.bind(this));
      } else {
        this.annuityPlusForm
          .get("premiumAmount")
          ?.setValidators(this.validatePremiumAmt);
      }
      this.annuityPlusForm.get("premiumAmount")?.updateValueAndValidity();
      this.annuityPlusForm.get("annuityAmount")?.updateValueAndValidity();
    });
    this.addOrRemoveSecAnnuitantFields();
    this.getAnnuityOptionList();
    this.setAgeOfAnnuitant();
  }

  onchangeAnnuityplan(plan: any) {
    let annuityMode = this.annuityPlusForm.controls.modeAnnuityPayouts.value;
    if (plan == "Deferred Annuity") {
      this.isAdvanceAnnuity = false;
    } else if (plan == "Immediate Annuity") {
      if (annuityMode == "Yearly" || (annuityMode = "Half Yearly")) {
        this.isAdvanceAnnuity = true;
      } else {
        this.isAdvanceAnnuity = false;
      }
    }
  }

  setAgeOfAnnuitant() {
    // simirally add for 2nd annuityAge
    this.firstAnnuitantAgeList = [];
    this.secondAnnuitantAgeList = [];

    for (let i = this.minAgeLimit; i <= this.maxAgeLimit; i++) {
      this.firstAnnuitantAgeList.push(i);
    }

    if (this.annuityPlusForm.value.lifeType != "Single Life") {
      for (let i = this.minAgeLimit; i <= this.maxAgeLimit; i++) {
        this.secondAnnuitantAgeList.push(i);
      }
    }
    this.annuityPlusForm.controls.firstAnnuitantAge.patchValue(
      this.firstAnnuitantAgeList[0],
    );
    this.annuityPlusForm.controls.secondAnnuitantAge.patchValue(
      this.secondAnnuitantAgeList[0],
    );
  }

  getAnnuityOptionList() {
    if (this.annuityPlusForm.value.planType == "Deferred Annuity") {
      this.annuityOptionList =
        this.annuityPlusForm.value.lifeType == "Single Life"
          ? this.annuityOptionList1
          : this.annuityOptionList2;
      this.annuityPlusForm.get("deferredPeriod")?.patchValue(1);

      this.annuityPlusForm.value.lifeType == "Single Life"
        ? this.annuityPlusForm
          .get("annuityOption")
          ?.patchValue("Deferred Life Annuity with Return of Purchase Price")
        : this.annuityPlusForm
          .get("annuityOption")
          ?.patchValue(
            "Deferred Life and Last Survivor annuity with Refund of Purchase Price",
          );
    } else {
      if (
        (this.annuityOptionList =
          this.annuityPlusForm.value.lifeType == "Single Life")
      ) {
        if (this.annuityPlusForm.value.sourceOfBusiness == "NPS") {
          this.annuityPlusForm.controls.channelDetails.patchValue(
            "Direct Marketing",
          );
          // alert(this.annuityPlusForm.value.channelDetails)

          this.annuityOptionList = this.annuityOptionList6;
          this.annuityPlusForm.get("annuityOption")?.patchValue("Life Annuity");
          //Add Patch value for each over here
        } else {
          this.annuityOptionList = this.annuityOptionList3;
          this.annuityPlusForm.get("annuityOption")?.patchValue("Life Annuity");
        }
      } else {
        if (this.annuityPlusForm.value.sourceOfBusiness == "NPS") {
          this.annuityPlusForm.controls.channelDetails.patchValue(
            "Direct Marketing",
          );

          this.annuityOptionList = this.annuityOptionList7;
          this.annuityPlusForm
            .get("annuityOption")
            ?.patchValue("Life and Last Survivor - 100% Annuity");
        } else {
          this.annuityOptionList = this.annuityOptionList4;
          this.annuityPlusForm
            .get("annuityOption")
            ?.patchValue("Life and Last Survivor - 100% Annuity");
        }
      }
    }
    return this.annuityOptionList;
  }

  addOrRemoveSecAnnuitantFields() {
    if (this.annuityPlusForm.value.lifeType == "Joint Life") {
      if (this.annuityPlusForm.value.planType == "Deferred Annuity") {
        this.annuityPlusForm.get("secondAnnuitantAge")?.patchValue(45);
      } else {
        this.annuityPlusForm.get("secondAnnuitantAge")?.patchValue(30);
      }
      this.annuityPlusForm.get("secondAnnuitantGender")?.patchValue("Male");

      this.secondAnnuitantAgeDiv = true;
      this.secondAnnuitantGenderDiv = true;
    } else {
      this.secondAnnuitantAgeDiv = false;
      this.secondAnnuitantGenderDiv = false;
    }
  }

  isCheckAnnuity(){
    if(this.annuityPlusForm.controls.isAdvanceAnnuity.value){
      this.annuityPlusForm.get('annuityPayoutDate')?.addValidators(this.validateAnnuityPayoutDate.bind(this));
    }else{
      this.annuityPlusForm.get('annuityPayoutDate')?.clearValidators();
    }
  }

  validateAnnuityPayoutDate(control: AbstractControl) {

    if (
      this.annuityPlusForm != undefined &&
      this.annuityPlusForm.controls.isAdvanceAnnuity.value
    ) {
     
      let payoutDateDiff = this.dateMethodsService.getDiffInDays(
        moment(moment(), "DD/MM/YYYY"),
        moment(control.value, "DD/MM/YYYY"),
         );
         
         
         console.log("payoutDateDiff",payoutDateDiff, moment(moment(), "DD/MM/YYYY"),
        moment(control.value, "DD/MM/YYYY"));
         
         
      let annuityMode = this.annuityPlusForm.controls.modeAnnuityPayouts.value;
      if (
        annuityMode == "Half Yearly" &&
        (payoutDateDiff < 90 || payoutDateDiff > 180 || isNaN(payoutDateDiff))
      ) {
        return { halfYearlyPayoutDateError: true };
      } else if (
        annuityMode == "Yearly" &&
        (payoutDateDiff < 90 || payoutDateDiff > 365)
      ) {
        return { yearlyPayoutDateError: true };
      } else {
        return null;
      }
    } else {
      return null;
    }
  }

  //-------------------- summassured --------------------//
  minmax(val: any, max: any) {
    // removing commas from number
    var min = this.sliderMin;
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    // let amount = (this.getMinAnnuityAmount())

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.f.annuityAmount.setValue(this.showText(min));
        this.f.sumAssured.setValue(min);
      } else {
        this.f.annuityAmount.setValue(this.showText(numberValue));
        this.f.sumAssured.setValue(numberValue);
      }
    } else {
      this.f.annuityAmount.setValue(this.showText(min));
      this.f.sumAssured.setValue(min);
    }
  }

  //Only Number block
  showText(val: any) {
    this.f.sumAssured.setValue(val);
    var parts = val.toString().split(".");
    var len = parts[0].length;
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    this.OnlyNumber = str2.concat("," + str1);
    this.f.annuityAmount.setValue(this.OnlyNumber);
    return this.OnlyNumber;
  }

  validateAnnuityAmt(controls: AbstractControl) {
    if (this.annuityAmountRowDiv != false) {
      var minAnnuityAmt = this.minAnnuityAmount;
      if (controls.value == 0) {
        return { annuityAmountErr: true };
      } else if (controls.value < minAnnuityAmt) {
        return { annuityAmountErr: true };
      }
    }
    return null;
  }

  get f() {
    return this.annuityPlusForm.controls;
  }

  validateForm() {
    this.annuityPlusForm.markAllAsTouched();
    if (this.annuityPlusForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  valAgeDifference(group: AbstractControl) {
    var difference =
      group.value.firstAnnuitantAge - group.value.secondAnnuitantAge;

    if (group.value.lifeType == "Joint Life" && Math.abs(difference) > 30) {
      return {
        firstAnnuitantAgeErr: true,
        secondAnnuitantAgeErr: true,
      };
    }
    return null;
  }

  validatePremiumAmt(control: AbstractControl) {
    if (control.value == 0) {
      return { premiumErr: true };
    }
    return null;
  }

  getAnnuityStartDate() {
    let mode = this.annuityPlusForm.value.modeAnnuityPayouts;
    let strAnnuityAmtDate;
    if (this.isAdvanceAnnuity == true) {
      strAnnuityAmtDate = this.annuityPlusForm.value.annuityPayoutDate;
    
      return strAnnuityAmtDate;
    } else {
      let year = 0;
      if (mode == "Yearly") {
        year = 12 + this.annuityPlusForm.value.deferredPeriod! * 12;
        strAnnuityAmtDate = moment().add(year, "months").format("DD/MM/yyyy");
      } else if (mode == "Half Yearly") {
        year = 6 + this.annuityPlusForm.value.deferredPeriod! * 12;
        strAnnuityAmtDate = moment().add(year, "months").format("DD/MM/yyyy");
      } else if (mode == "Quarterly") {
        year = 3 + this.annuityPlusForm.value.deferredPeriod! * 12;
        strAnnuityAmtDate = moment().add(year, "months").format("DD/MM/yyyy");
      } else if (mode == "Monthly") {
        year = 1 + this.annuityPlusForm.value.deferredPeriod! * 12;
        strAnnuityAmtDate = moment().add(year, "months").format("DD/MM/yyyy");
      }
      return strAnnuityAmtDate;
    }

    // let mode = this.annuityPlusForm.value.modeAnnuityPayouts;
    // let monthMultiplier = 1;
    // // let annuityPlan = this.annuityPlusForm.value.planType;

    // switch (mode) {
    //   case "Yearly":
    //     monthMultiplier = 12;
    //     break;
    //   case "Half Yearly":
    //     monthMultiplier = 6;
    //     break;
    //   case "Quarterly":
    //     monthMultiplier = 3;
    //     break;
    //   case "Monthly":
    //     monthMultiplier = 1;
    //     break;
    // }
    // let annuityStartDate = new Date(
    //   new Date().setMonth(new Date().getMonth() + monthMultiplier)
    // );
    // return formatDate(annuityStartDate, "dd/MM/yyyy", "en-US");
  }

  calculatePremiumAPICall() {
    let serviceName = this.serviceListService.apiNameList.smartAnnuityPlus;
    let currentDate = formatDate(Date.now(), "MM/dd/yyy", "en-US");

    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${this.annuityPlusForm.value.staffDiscount}</isStaff>
    <annuityPlanType>${this.annuityPlusForm.value.planType?.toUpperCase()}</annuityPlanType>
    <deferredPeroid>${this.annuityPlusForm.value.deferredPeriod
      }</deferredPeroid>
    <sourceOfBusiness>New Business</sourceOfBusiness>
    <state>Maharashtra</state>
    <proposalDate>${currentDate}</proposalDate>
    <channelDetails>${this.annuityPlusForm.value.channelDetails}</channelDetails>
    <modeOfAnnuityPayout>${this.annuityPlusForm.value.modeAnnuityPayouts
      }</modeOfAnnuityPayout>
    <lifeType>${this.annuityPlusForm.value.lifeType}</lifeType>`;

    if (
      this.annuityPlusForm.value.planType == "Immediate Annuity" &&
      (this.annuityPlusForm.value.modeAnnuityPayouts == "Yearly" ||
        this.annuityPlusForm.value.modeAnnuityPayouts == "Half Yearly")
    ) {
      requestBody =
        requestBody +
        `<isAdvanceAnnuityPayout>${this.annuityPlusForm.value.isAdvanceAnnuity}</isAdvanceAnnuityPayout>`;
    } else {
      requestBody =
        requestBody +
        `<isAdvanceAnnuityPayout>${"false"}</isAdvanceAnnuityPayout>`;
    }
    requestBody =
      requestBody +
      `<annuityPayoutDate>${this.annuityPlusForm.value.annuityPayoutDate !== ""
        ? moment(
          this.annuityPlusForm.value.annuityPayoutDate!,
          'DD/MM/YYYY',
        ).format('MM/DD/YYYY')
        : ""
      }</annuityPayoutDate>
  
      <ageOfFirstAnnuitant>${this.annuityPlusForm.value.firstAnnuitantAge
      }</ageOfFirstAnnuitant>
      <genderOfFirstAnnuitant>${this.annuityPlusForm.value.firstAnnuitantGender
      }</genderOfFirstAnnuitant>`;
    if (this.annuityPlusForm.value.lifeType == "Joint Life") {
      requestBody += `<ageOfSecondAnnuitant>${this.annuityPlusForm.value.secondAnnuitantAge}</ageOfSecondAnnuitant>
        <genderOfSecondAnnuitant>${this.annuityPlusForm.value.secondAnnuitantGender}</genderOfSecondAnnuitant>`;
    } else {
      requestBody += `<ageOfSecondAnnuitant></ageOfSecondAnnuitant>
        <genderOfSecondAnnuitant></genderOfSecondAnnuitant>`;
    }
    requestBody += `<optFor>${this.annuityPlusForm.value.optFor}</optFor>`;

    if (this.annuityPlusForm.value.optFor === "Annuity Payout Amount") {
      requestBody += `<vestingAmount>0</vestingAmount>
                             <annuityAmount>${this.annuityPlusForm.value.sumAssured}</annuityAmount>`;
    } else if (this.annuityPlusForm.value.optFor === "Premium Amount") {
      requestBody += `<vestingAmount>${this.annuityPlusForm.value.premiumAmount}</vestingAmount>
                        <annuityAmount>0</annuityAmount>`;
    }
console.log("requestBody" ,requestBody);
    var str_AnnuityOption: any,
      strOptionNo = "";
    var annuityOption = this.annuityPlusForm.value.annuityOption;
    if (
      annuityOption == "Deferred Life Annuity with Return of Purchase Price"
    ) {
      str_AnnuityOption =
        "Single Life Deferred Annuity with Refund of Purchase Price";
      strOptionNo = "1.10";
    } else if (
      annuityOption ===
      "Deferred Life and Last Survivor annuity with Refund of Purchase Price"
    ) {
      str_AnnuityOption =
        "Joint Life Deferred Annuity with Refund of Purchase Price";
      strOptionNo = "2.3";
    } else if (
      annuityOption ==
      "Life and Last Survivor - 100% Annuity with Return of Purchase Price"
    ) {
      str_AnnuityOption =
        "Life and Last Survivor - 100% Income with Refund of Purchase";
      strOptionNo = "2.2";
    } else if (annuityOption == "Life and Last Survivor - 100% Annuity") {
      str_AnnuityOption = "Life and Last Survivor - 100% Income";
      strOptionNo = "2.1";
    } else if (
      annuityOption == "Deferred Life Annuity with Return of Purchase Price"
    ) {
      str_AnnuityOption = "Deferred Life Annuity with Return of Purcahse Price";
    } else {
      str_AnnuityOption = annuityOption;
    }

    var annuityAmtPayableHeader;
    if (this.annuityPlusForm.value.modeAnnuityPayouts == "Monthly") {
      annuityAmtPayableHeader = "every month";
     
    } else if (this.annuityPlusForm.value.modeAnnuityPayouts == "Quarterly") {
      annuityAmtPayableHeader = "every Quarter";
    
    } else if (this.annuityPlusForm.value.modeAnnuityPayouts == "Half Yearly") {
      annuityAmtPayableHeader = "every Half Yearly";
     
    } else if (this.annuityPlusForm.value.modeAnnuityPayouts == "Yearly") {
      annuityAmtPayableHeader = "every year";
}
    var str_annuity_increase = "";
    if (annuityOption === "Life Annuity") {
      strOptionNo = "1.1";
    } else if (annuityOption === "Life Annuity with Return of Purchase Price") {
      strOptionNo = "1.2";
    } else if (
      annuityOption === "Life Annuity with Return of Balance Purchase Price"
    ) {
      strOptionNo = "1.3";
    } else if (
      annuityOption === "Life Annuity with Annual Simple Increase of 3%"
    ) {
      strOptionNo = "1.4";
      str_annuity_increase = "By Simple rate of 3% p.a";
    } else if (
      annuityOption === "Life Annuity with Annual Simple Increase of 5%"
    ) {
      strOptionNo = "1.5";
      str_annuity_increase = "By Simple rate of 5% p.a";
    } else if (
      annuityOption === "Life Annuity with certain period of 10 years"
    ) {
      strOptionNo = "1.6";
    } else if (
      annuityOption === "Life Annuity with certain period of 20 years"
    ) {
      strOptionNo = "1.7";
    } else if (
      annuityOption === "Life Annuity with Annual Compound Increase of 3%"
    ) {
      strOptionNo = "1.8";
      str_annuity_increase = "By Compound rate of 3% p.a";
    } else if (
      annuityOption === "Life Annuity with Annual Compound Increase of 5%"
    ) {
      strOptionNo = "1.9";
      str_annuity_increase = "By Compound rate of 5% p.a";
    } else {
      str_annuity_increase = "Not Applicable";
    }

    requestBody += `<annuityOption>${str_AnnuityOption}</annuityOption>
    <service>PART B</service>`;

    requestBody += `</${serviceName}>`;

    this.formInputsByUser = {
      isStaff: this.annuityPlusForm.value.staffDiscount,
      age: this.annuityPlusForm.value.firstAnnuitantAge,
      gender: this.annuityPlusForm.value.firstAnnuitantGender,
      premiumFrequency: "",
      premiumPayingTerm: "",
      SumAssured: "",
      SumAssuredonDeath: "",
      annuityPlanType: this.annuityPlusForm.value.planType,
      deferredPeroid:
        this.annuityPlusForm.value.deferredPeriod != 0
          ? this.annuityPlusForm.value.deferredPeriod
          : "-",
      firstAnnuitantAge: this.annuityPlusForm.value.firstAnnuitantAge,
      secondAnnuitantAge:
        this.annuityPlusForm.value.lifeType == "Joint Life"
          ? this.annuityPlusForm.value.secondAnnuitantAge
          : "NA",
      annuityOption: annuityOption,
      annuityOptionNo: strOptionNo,
      annualAnnuityIncrease: str_annuity_increase,
      sourceOfBusiness: this.annuityPlusForm.value.sourceOfBusiness,
      annuityPayoutMode: this.annuityPlusForm.value.modeAnnuityPayouts,
      annuityPayoutDate: this.annuityPlusForm.value.isAdvanceAnnuity
        ? this.annuityPlusForm.value.annuityPayoutDate!
        : this.getAnnuityStartDate(),
      isAdvAnnuityPay: this.annuityPlusForm.value.isAdvanceAnnuity,
      perAnnuitySecond: this.perAnnuitySecond,
      annuityAmtPayableHeader: annuityAmtPayableHeader,
    };
    console.log("formInputsByUser",this.formInputsByUser);

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
    };

    this.premiumCalculatorService
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.errormsg.emit("Something went wrong. Please try again later.");
          return;
        } else if (typeof response === "object") {
          this.showSuccess = true;
          this.obj = {
            showSuccess: this.showSuccess,
            formInputsByUser: this.formInputsByUser,
            productDetails: this.productDetails,
            productCode: this.productDetails.productCode,
            successJson: response,
          };

          this.productObject.emit(this.obj);
          if (this.isMobile) {
            this.scrollDown.emit();
          } else {
            this.scrollTop();
          }
        } else if (typeof response === "string") {
          this.errormsg.emit(response);
        }

        this.onFormChange();
      });
  }

  onFormChange() {
    this.annuityPlusForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
