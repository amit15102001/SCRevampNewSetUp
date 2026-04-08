import { formatDate } from "@angular/common";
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
import { Router } from "@angular/router";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
declare var $: any;

@Component({
  selector: "app-retire-smart-plus",
  templateUrl: "./retire-smart-plus.component.html",
  styleUrls: ["./retire-smart-plus.component.css"],
  standalone: false
})
export class RetireSmartPlusComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  age: any;
  year: any;
  month: any;
  ageErrId: any = "";
  OnlyNumber: any = "3,000";
  sum: any = 10000000;
  maturity: any;
  differedPeriodDivId = false;
  api: any;
  premiumPayingTermDiv = false;
  premiumRequencyOptionList = ["Monthly", "Half Yearly", "Yearly"];
  premiumPayingOptionList = ["Regular", "LPPT", "Single"];
  premiumPayingTermOptionList = ["5", "6", "7", "8", "10", "15"];
  annuityOptionList = [
    "Life Annuity",
    "Life Annuity with Return of Purchase Price",
    "Life Annuity with Return of Balance Purchase Price",
    "Life Annuity with Annual Simple Increase of 3%",
    "Life Annuity with Annual Simple Increase of 5%",
    "Life Annuity with Certain Period of 10 Years",
    "Life Annuity with Certain Period of 20 Years",
    "Life Annuity with Annual Compound Increase of 3%",
    "Life Annuity with Annual Compound Increase of 5%",
    "Deferred Life Annuity with Return of Purchase Price",
    "Life and Last Survivor - 100% Annuity",
    "Life and Last Survivor - 100% Annuity with Return of Purchase Price",
    "Deferred Life and Last Survivor - 100% Annuity with Return of Purchase Price",
  ];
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
    "31",
    "32",
    "33",
    "34",
    "35",
  ];
  minAgeLimit = 20;
  deferredPeriodOptionList = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
  ];
  maxAgeLimit = 60;
  minTermLimit = 10;
  ptaRiderTermErrId = "";
  PFM: any;
  dobErr = "";
  PPO: any;
  maxTermLimit = 30;
  premiumAmountTitle = "";
  payingTermTitle = "";
  minPremiumAmount: any = 3000;
  maxPremiumAmount = 10000000;
  premiumPayingErrId = "";
  fundErrId = "";
  premiumAmtErrId = "";
  premiumFreqDiv: boolean = true;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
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

  public retireSmartPlus = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [
        Validators.required,
        this.calculateAge.bind(this),
      ]),
      policyTerm: new FormControl("10", [Validators.required]),
      PFM: new FormControl("Monthly"),
      PPT: new FormControl("5"),
      annuity: new FormControl("Life Annuity"),
      PPO: new FormControl("Regular"),
      deferredPeriod: new FormControl("1"),
      equityFund: new FormControl("0"),
      growthPensionFund: new FormControl("0"),
      moneyMarketpensionFund: new FormControl("0"),
      balancedPensionFund: new FormControl("0"),
      equityOptimiserFund: new FormControl("0"),
      bondPensionFund: new FormControl("0"),
      equitybondPensionFundFund: new FormControl("0"),
      top300Fund: new FormControl("0"),
      premiumAmount: new FormControl("3000", [Validators.required]),
      premiumAmountTitle: new FormControl("3,000", [Validators.required]),
    },
    { validators: [this.valTotalAllocation, this.setMaturityAge] },
  );

  constructor(
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
  ) { }
  isMobile: any;

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Retirement Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2Y",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setMinPremiumAmt();
    this.setTimeElapsedAndPayingTermTitle();

    this.retireSmartPlus.controls.policyTerm.valueChanges.subscribe(
      (value: any) => {
        let policyTerm = Number(value);

        var paymentMode = this.retireSmartPlus.value.PPO;
        if (paymentMode == "LPPT") {
          if (policyTerm >= 10 && policyTerm <= 35) {
            this.premiumPayingTermOptionList = ["5", "6", "7", "8"];
            if (policyTerm >= 15 && policyTerm < 20) {
              this.premiumPayingTermOptionList.push("10");
            } else if (policyTerm >= 20) {
              this.premiumPayingTermOptionList.push("10", "15");
            } else {
              // Handle the case when policyTerm is between 20 and 35
              // Add appropriate logic or set default values
              this.premiumPayingTermOptionList = [];
            }
          }
          this.premiumPayingTermDiv = true;
        }
      },
    );

    this.retireSmartPlus.controls.PPO.valueChanges.subscribe((value: any) => {
      let paymentMode = value;

      if (paymentMode == "Single") {
        this.premiumFreqDiv = false;

        this.retireSmartPlus.value.PFM = "Single";
      } else {
        this.premiumFreqDiv = true;
      }
    });
  }

  onChangePremiumPayingOption() {
    var paymentMode = this.retireSmartPlus.value.PPO;
    if (paymentMode == "LPPT") {
      this.premiumPayingTermDiv = true;
    } else {
      this.premiumPayingTermDiv = false;
    }
  }

  calculateAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    var year = moment().diff(value, "years");
    if (year < this.minAgeLimit || year > this.maxAgeLimit || year == null) {
      return { dobErr: true };
    }
    return null;
  }

  setMaturityAge(group: AbstractControl) {
    var policyTerm = Number(group.value.policyTerm);
    var age = moment().diff(moment(group.value.dob, "DD/MM/YYYY"), "years")
      ? moment().diff(moment(group.value.dob, "DD/MM/YYYY"), "years")
      : 0;

    // const term = Number(group.getRawValue().policyTerm);
    const maturityAge = age + policyTerm;
    console.log("maturityAge", maturityAge, age, policyTerm);
    if (age > 0) {
      if (maturityAge < 30 || maturityAge > 70) {
        return { maturityAgeErr: true };
      }
    }


    return null;
  }

  funcSliderPremAmt(miniVal: any, sliderVal: any) {
    $( () => {
      var slider = (<any>$(".PremiumAmountSlider")).slider({
        range: "min",
        min: miniVal,
        max: 10000000,
        value: sliderVal,
        step: 1,
        slide: function (event: any, ui: any) {
          $(".premiumAmount").val(ui.value);
          // commaSeprator();
        },
      });
      $(".premiumAmount").val((<any>$(".PremiumAmountSlider")).slider("value"));
      // commaSeprator();
      $(".premiumAmount").on("blur",  () => {
        slider.slider("value", $(this).val());
        // commaSeprator();
      }),
        (<any>$(".PremiumAmountSlider"))
          .slider()
          .slider("pips")
          .slider("float");
      // setPipsVal()
    });
  }

  valTotalAllocation(group: AbstractControl) {
    var equityFund = group.get("equityFund")?.value;
    var growthPensionFund = group.get("growthPensionFund")?.value;
    var moneyMarketpensionFund = group.get("moneyMarketpensionFund")?.value;
    var balancedPensionFund = group.get("balancedPensionFund")?.value;
    var equityOptimiserFund = group.get("equityOptimiserFund")?.value;
    var bondPensionFund = group.get("bondPensionFund")?.value;
    var top300Fund = group.get("top300Fund")?.value;

    var sumOfAllFund =
      Number(equityFund) +
      Number(growthPensionFund) +
      Number(moneyMarketpensionFund) +
      Number(balancedPensionFund) +
      Number(equityOptimiserFund) +
      Number(bondPensionFund) +
      Number(top300Fund);

    if (sumOfAllFund != 100) {
      return { fundErrId: true };
    }
    return null;
  }


  validateForm() {
    this.retireSmartPlus.markAllAsTouched();
    if (this.retireSmartPlus.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    // var premiumFreq: any = "";
    var premPayingTerm: any = "";
    var PPO = this.retireSmartPlus.value.PPO;
    if (PPO == "Single") {
      // premiumFreq = this.retireSmartPlus.value.PFM;
      premPayingTerm = this.retireSmartPlus.value.PPT;
    } else {
      // premiumFreq = this.retireSmartPlus.value.PFM;
      premPayingTerm = this.retireSmartPlus.value.PPT;
    }
    let today = moment();
    let age = moment()
      .diff(moment(this.retireSmartPlus.value.dob, "DD-MM-YYYY"), "years")
      .toString();

    let currentDate = today.format("MM/DD/YYYY");

    let xmlBodyParam = `<getPremiumRetireSmartPlus xmlns="http://tempuri.org/">
    <isStaff>${this.retireSmartPlus.value.staffDiscount}</isStaff>
    <age>${age}</age>
    <gender>${this.retireSmartPlus.value.gender}</gender>
    <policyTerm>${this.retireSmartPlus.value.policyTerm}</policyTerm>
    <premFreqMode>${this.retireSmartPlus.value.PPO == "Single"
        ? "Yearly"
        : this.retireSmartPlus.value.PFM
      }</premFreqMode>
    <premiumAmount>${this.retireSmartPlus.value.premiumAmount}</premiumAmount>
    <premPayingOption>${this.retireSmartPlus.value.PPO == "LPPT"
        ? "Limited"
        : this.retireSmartPlus.value.PPO
      }</premPayingOption>
    <premPayingTerm>${this.retireSmartPlus.value.PPO == "Single"
        ? "1"
        : this.retireSmartPlus.value.PPO == "Regular"
          ? this.retireSmartPlus.value.policyTerm
          : premPayingTerm
      }</premPayingTerm>
    <noOfYrElapsed>0</noOfYrElapsed>
    <perInvEquityPensionFund>${this.retireSmartPlus.value.equityFund == null ? 0 : this.retireSmartPlus.value.equityFund
      }</perInvEquityPensionFund>	
    <perInvEquityOptPensionFund>${this.retireSmartPlus.value.equityOptimiserFund == null ? 0 : this.retireSmartPlus.value.equityOptimiserFund
      }</perInvEquityOptPensionFund>	
    <perInvGrowthPensionFund>${this.retireSmartPlus.value.growthPensionFund == null ? 0 : this.retireSmartPlus.value.growthPensionFund
      }</perInvGrowthPensionFund>	
    <perInvBondPensionFund>${this.retireSmartPlus.value.bondPensionFund == null ? 0 : this.retireSmartPlus.value.bondPensionFund
      }</perInvBondPensionFund>	
    <perInvMoneyMarketPensionFund>${this.retireSmartPlus.value.moneyMarketpensionFund == null ? 0 : this.retireSmartPlus.value.moneyMarketpensionFund
      }</perInvMoneyMarketPensionFund>	
    <perInvTop300Fund>${this.retireSmartPlus.value.top300Fund == null ? 0 : this.retireSmartPlus.value.top300Fund
      }</perInvTop300Fund>	
    <perInvBalancedFund>${this.retireSmartPlus.value.balancedPensionFund == null ? 0 : this.retireSmartPlus.value.balancedPensionFund
      }</perInvBalancedFund> 
    <KFC>false</KFC>
    <annuityOption>${this.retireSmartPlus.value.annuity}</annuityOption>
    <proposalDate>${currentDate}</proposalDate>	
    <deferredPeroid>${this.differedPeriodDivId == true
        ? this.retireSmartPlus.value.deferredPeriod
        : "0"
      }</deferredPeroid>
    
  </getPremiumRetireSmartPlus>`;

    this.formInputsByUser = {
      staffDiscount: this.retireSmartPlus.value.staffDiscount == "true",
      gender: this.retireSmartPlus.value.gender,
      ageEntry: age,
      policyTerm: this.retireSmartPlus.value.policyTerm,
      frequencyMode: this.retireSmartPlus.value.PFM,
      premiumAmount: this.retireSmartPlus.value.premiumAmount,
      premiumPayingOption: this.retireSmartPlus.value.PPO,
      premiumPayingTerm:
        this.retireSmartPlus.value.PPO == "Single"
          ? "1"
          : this.retireSmartPlus.value.PPO == "Regular"
            ? this.retireSmartPlus.value.policyTerm
            : premPayingTerm,
      numberOfYear: "",
      TotalPremAmt: this.retireSmartPlus.value.premiumAmount,
      PolicyTerm: this.retireSmartPlus.value.policyTerm,
      KFC: "N",
      userType: "",
      modeOrFreqOfPremiumpayment: "",
      maturityAnnuityoption: this.retireSmartPlus.value.annuity,
      PremPayingTerm: 0,
      equityFund: this.retireSmartPlus.value.equityFund == null ? 0 : this.retireSmartPlus.value.equityFund,
      equityOptimiserFund: this.retireSmartPlus.value.equityOptimiserFund == null ? 0 : this.retireSmartPlus.value.equityOptimiserFund,
      growthPensionFund: this.retireSmartPlus.value.growthPensionFund == null ? 0 : this.retireSmartPlus.value.growthPensionFund,
      bondPensionFund: this.retireSmartPlus.value.bondPensionFund == null ? 0 : this.retireSmartPlus.value.bondPensionFund,
      moneyMarketpensionFund: this.retireSmartPlus.value.moneyMarketpensionFund == null ? 0 : this.retireSmartPlus.value.moneyMarketpensionFund,
      top300Fund: this.retireSmartPlus.value.top300Fund == null ? 0 : this.retireSmartPlus.value.top300Fund,
      balancedPensionFund: this.retireSmartPlus.value.balancedPensionFund == null ? 0 : this.retireSmartPlus.value.balancedPensionFund,
    };
    console.log(this.formInputsByUser)

    var inputObj: any = {
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(
        inputObj,
        this.servList.apiNameList.retireSmartPlus,
      )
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
    this.retireSmartPlus.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
  // mutipleof(control: AbstractControl) {
  //   var parts = control.value.toString().split(",");
  //   var val = parts.join("");
  //   //Min max logic
  //   if (!isNaN(Number(val))) {
  //     var numberValue = Number(val);
  //     if (numberValue % 1000 != 0 || numberValue == 0) {
  //       return { multipleErr: true };
  //     }
  //     return null;
  //   }
  //   return { invalidInput: true };
  // }

  //-------------------- summassured --------------------//
  minmaxPremAmt(val: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minPremiumAmount ||
        numberValue > this.maxPremiumAmount
      ) {
        this.OnlyNumber = this.showText(this.minPremiumAmount);
        this.sum = this.minPremiumAmount;
      } else {
        this.sum = numberValue;
      }
    } else {
      this.OnlyNumber = this.showText(this.minPremiumAmount);
      this.sum = this.minPremiumAmount;
    }

    this.retireSmartPlus.controls.premiumAmount.patchValue(this.sum.toString());
  }

  setMinPremiumAmt() {
    this.premiumAmountTitle = this.getMinPremiumAmt();
  }

  setTimeElapsedAndPayingTermTitle() {
    var policyTerm: any = this.retireSmartPlus.value.policyTerm;
    var payingOption = this.retireSmartPlus.value.PPO;
    if (payingOption == "Regular") {
      this.payingTermTitle = `Premium Paying Term (${policyTerm} to ${policyTerm})`;
    } else if (payingOption == "LPPT") {
      if (policyTerm == 10) {
        this.payingTermTitle = `Premium Paying Term (5 or 8)`;
      } else {
        this.payingTermTitle = `Premium Paying Term (5,8,10 or 15)`;
      }
    }
  }

  valPremiumPayingTerm() {
    var payingOption = this.retireSmartPlus.value.PPO;
    var policyTerm: any = this.retireSmartPlus.value.policyTerm;
    var ppt: any = this.retireSmartPlus.value.PPT;
    // if (payingOption == "LPPT") {
    //   if (ppt == "10") {
    //     this.policyTermOptionList = [];
    //     for (let i = 15; i <= 35; i++) {
    //       this.policyTermOptionList.push(i.toString());
    //     }
    //   } else if (ppt == "15") {
    //     this.policyTermOptionList = [];
    //     for (let i = 20; i <= 35; i++) {
    //       this.policyTermOptionList.push(i.toString());
    //     }
    //   }
    // }
    if (payingOption == "LPPT") {
      if (policyTerm >= 10 && policyTerm <= 14) {
        if (ppt != 5 && ppt != 6 && ppt != 7 && ppt != 8) {
          this.premiumPayingErrId =
            "Please enter Premium Paying Term either 5,6,7 or 8";
          return { premiumPayingErrId: true };
        }
      } else if (policyTerm >= 15 && policyTerm <= 19) {
        if (ppt != 5 && ppt != 6 && ppt != 7 && ppt != 8 && ppt != 10) {
          this.premiumPayingErrId =
            "Please enter Premium Paying Term 5,6,7,8 or 10";
          return { premiumPayingErrId: true };
        }
      } else if (policyTerm >= 20 && policyTerm <= 35) {
        if (
          ppt != 5 &&
          ppt != 6 &&
          ppt != 7 &&
          ppt != 8 &&
          ppt != 10 &&
          ppt != 15
        ) {
          this.premiumPayingErrId =
            "Please enter Premium Paying Term 5,6,7,8,10 or 15";
          return { premiumPayingErrId: true };
        }
      }
    }
    return null;
  }

  getMinPremiumAmt() {
    var PremiumFre = this.retireSmartPlus.value.PFM;
    var PremiumPayingOption = this.retireSmartPlus.value.PPO;

    if (PremiumPayingOption == "Regular") {
      if (PremiumFre == "Yearly") {
        // mode = "Yearly";
        this.minPremiumAmount = 30000;
      } else if (PremiumFre == "Half Yearly") {
        //    mode = "Half Yearly";
        this.minPremiumAmount = 15000;
      } else if (PremiumFre == "Quarterly") {
        // mode = "Quarterly";
        this.minPremiumAmount = 7500;
      } else if (PremiumFre == "Monthly") {
        //  mode = "Monthly";
        this.minPremiumAmount = 3000;
      }
    } else if (PremiumPayingOption == "LPPT") {
      if (PremiumFre == "Yearly") {
        //  mode = "Yearly";
        this.minPremiumAmount = 40000;
      } else if (PremiumFre == "Half Yearly") {
        //  mode = "Half Yearly";
        this.minPremiumAmount = 20000;
      } else if (PremiumFre == "Quarterly") {
        //  mode = "Quarterly";
        this.minPremiumAmount = 10000;
      } else if (PremiumFre == "Monthly") {
        // mode = "Monthly";
        this.minPremiumAmount = 5000;
      }
    } else if (PremiumPayingOption == "Single") {
      // mode = "Single";
      this.minPremiumAmount = 100000;
    }
    // if (
    //   parseInt(this.retireSmartPlus.value.premiumAmount!) <
    //   this.minPremiumAmount
    // ) {
    this.retireSmartPlus
      .get("premiumAmountTitle")
      ?.patchValue(this.minPremiumAmount);
    this.retireSmartPlus
      .get("premiumAmount")
      ?.patchValue(this.minPremiumAmount);
    // }

    return this.minPremiumAmount;
  }

  onChangeMaturityAnnuityOption() {
    if (this.isDifferedAnnuitySelected()) {
      this.differedPeriodDivId = true;
    } else {
      this.differedPeriodDivId = false;
    }
  }

  isDifferedAnnuitySelected() {
    const maturityAnnuity = this.retireSmartPlus.value.annuity;
    if (
      maturityAnnuity ==
      "Deferred Life Annuity with Return of Purchase Price" ||
      maturityAnnuity ==
      "Deferred Life and Last Survivor - 100% Annuity with Return of Purchase Price"
    ) {
      return true;
    } else {
      return false;
    }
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
}
