import { Component, EventEmitter, HostListener, Output } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { smartDreamBuilderProperties } from "./smart-dream-builder-properities";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-dream-builder",
  templateUrl: "./smart-dream-builder.component.html",
  styleUrl: "./smart-dream-builder.component.css",
  standalone:false
})
export class SmartDreamBuilderComponent {
  productCat: any;
  productDetails: any;
  moment = moment;
  productName: any;
  productCode: any;
  uin: any;
  showScrollToTop = false; // Keeps track of the current slide
  smartdreambuilderdata = new smartDreamBuilderProperties();
  policyTermList: any;
  PPTList = [7, 10, 12];
  premiumFreqList = ["Yearly", "Half-Yearly", "Monthly"];
  minPremiumAmount = 50000;
  showSuccess: boolean = false;
  obj: any;
  @Output() errormsg = new EventEmitter();
  @Output() productObject = new EventEmitter();
  @Output() scrollDown = new EventEmitter();
  formInputsByUser: any;
  isMobile: any;
  age: number;
  pAge: any;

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

  constructor(
    private productData: ProductDataService,
    private apiServ: ApiServiceService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private deviceVerificationService: DeviceVerificationService
  ) {
    // console.log("pdata", this.productData);
  }

  public smartDreamBuilderForm = new FormGroup(
    {
      staffDiscount: new FormControl("No"),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      las_dob: new FormControl("", [Validators.required]),
      age: new FormControl({ value: 0, disabled: true }),
      policyTerm: new FormControl("15", [Validators.required]),
      PPT: new FormControl(7),
      premiumFreq: new FormControl("Yearly", [Validators.required]),
      premiumAmount: new FormControl(50000, this.valPremiumAmount.bind(this)),
      premiumAmountTxt: new FormControl("50,000", [
        Validators.required,
        this.valPremiumAmount.bind(this),
      ]),
      eFund: new FormControl(0, [this.valPercentage.bind(this)]),
      eoFund: new FormControl(0, [this.valPercentage.bind(this)]),
      growthFund: new FormControl(0, [this.valPercentage.bind(this)]),
      balancedFund: new FormControl(0, [this.valPercentage.bind(this)]),
      bondFund: new FormControl(0, [this.valPercentage.bind(this)]),
      moneyMarketFund: new FormControl(0, [this.valPercentage.bind(this)]),
      topFund: new FormControl(0, [this.valPercentage.bind(this)]),
      edt_bondOptimiserFund2: new FormControl(0, [
        this.valPercentage.bind(this),
      ]),
      edt_pureFund: new FormControl(0, [this.valPercentage.bind(this)]),
      viewSFINFUnds: new FormControl(),
      blueChipFund: new FormControl(0, [this.valPercentage.bind(this)]),
      midcFund: new FormControl(0, [this.valPercentage.bind(this)]),
      corpBondFund: new FormControl(0, [this.valPercentage.bind(this)]),
    },
    { validators: [this.setMaturityAge, this.valTotalAllocation] }
  );

  get form() {
    return this.smartDreamBuilderForm.controls;
  }

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Child Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3Z",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTerm(35, 15);
    this.smartDreamBuilderForm
      .get("premiumFreq")
      ?.valueChanges.subscribe((res) => {
        // console.log("resss", res);
        if (res == "Monthly") {
          this.minPremiumAmount = this.smartdreambuilderdata.monthlypremium;
          this.showText(this.smartdreambuilderdata.monthlypremium);
          this.smartDreamBuilderForm.controls["premiumAmountTxt"].setValue(
            String(this.smartdreambuilderdata.monthlypremium)
          );
        } else if (res == "Half-Yearly") {
          this.minPremiumAmount = this.smartdreambuilderdata.halfyearly;
          this.showText(this.smartdreambuilderdata.halfyearly);
          this.smartDreamBuilderForm.controls["premiumAmountTxt"].setValue(
            String(this.smartdreambuilderdata.halfyearly)
          );
        } else {
          this.minPremiumAmount = this.smartdreambuilderdata.yearlypremium;
          this.showText(this.smartdreambuilderdata.yearlypremium);
          this.smartDreamBuilderForm.controls["premiumAmountTxt"].setValue(
            String(this.smartdreambuilderdata.yearlypremium)
          );
        }

        this.smartDreamBuilderForm.patchValue({
          premiumAmount: this.minPremiumAmount,
          premiumAmountTxt: this.showText(this.minPremiumAmount),
        });
        // console.log("premiumAmountText", this.minPremiumAmount);
        this.smartDreamBuilderForm.controls.premiumAmountTxt.markAsDirty();
      });

    this.smartDreamBuilderForm.controls.dob.valueChanges.subscribe(
      (val: any) => {
        this.age = moment().diff(val, "years");
        this.smartDreamBuilderForm.controls.age.setValue(
          Number(Number.isNaN(this.age) ? 0 : this.age)
        );
      }
    );

    this.smartDreamBuilderForm.controls.las_dob.valueChanges.subscribe(
      (value) => {
        this.pAge = moment().diff(moment(value, "DD-MM-YYYY"), "years");
        console.log("this.pAge", this.pAge);
      }
    );
  }
  //-------------------------validations -------------------------//
  valage(control: AbstractControl) {
    const a = moment();
    // const year = moment.duration(a.diff(control.value)).years();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    // console.log("year", year);

    if (
      year < this.smartdreambuilderdata.minageofPropser ||
      year > this.smartdreambuilderdata.maxageofPropser
    ) {
      return { ageErr1: true };
    }
    return null;
  }

  valpAge(control: AbstractControl) {
    const a = moment();
    const selectedDate = moment(control.value, "DD/MM/YYYY");
    const days = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .days();

    const month = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .months();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (selectedDate.isAfter(a, "day")) {
      // console.log("selectedDate", selectedDate);

      return { childDOBErr: true };
    }

    if ((days < 30 && month == 0 && year == 0) || year > 15) {
      // console.log("yearif", year);

      return { childDOBErr: true };
    } else {
      // console.log("yearelse", year);

      return null;
    }
  }

  valPremiumAmount(control: AbstractControl) {
    if (
      this?.smartDreamBuilderForm?.controls.premiumFreq.value == "Yearly" &&
      control.value < this.smartdreambuilderdata.yearlypremium
    ) {
      return {
        premAmtErr: `Minimum Premium Amount is ${this.smartdreambuilderdata.yearlypremium}`,
      };
    } else if (
      this?.smartDreamBuilderForm?.controls.premiumFreq.value ==
        "Half-Yearly" &&
      control.value < this.smartdreambuilderdata.halfyearly
    ) {
      return {
        premAmtErr: `Minimum Premium Amount is ${this.smartdreambuilderdata.halfyearly}`,
      };
    } else if (
      this?.smartDreamBuilderForm?.controls.premiumFreq.value == "Monthly" &&
      control.value < this.smartdreambuilderdata.monthlypremium
    ) {
      return {
        premAmtErr: `Minimum Premium Amount is ${this.smartdreambuilderdata.yearlypremium}`,
      };
    } else {
      return null;
    }
  }

  valTotalAllocation(group: AbstractControl) {
    var equityFund,
      equityOptimiserFund,
      growthFund,
      balancedFund,
      bondFund,
      moneyMarketFund,
      top300Fund,
      bondOptiFund,
      pureFund,
      bluceChipFund,
      midcFund,
      corpBondFund;

    equityFund = group.get("eFund")?.value;
    equityOptimiserFund = group.get("eoFund")?.value;
    growthFund = group.get("growthFund")?.value;
    balancedFund = group.get("balancedFund")?.value;
    bondFund = group.get("bondFund")?.value;
    moneyMarketFund = group.get("moneyMarketFund")?.value;
    top300Fund = group.get("topFund")?.value;
    bondOptiFund = group.get("edt_bondOptimiserFund2")?.value;
    pureFund = group.get("edt_pureFund")?.value;
    bluceChipFund = group.get("blueChipFund")?.value;
    midcFund = group.get("midcFund")?.value;
    corpBondFund = group.get("corpBondFund")?.value;
    if (
      equityFund +
        equityOptimiserFund +
        growthFund +
        balancedFund +
        bondFund +
        moneyMarketFund +
        top300Fund +
        bondOptiFund +
        pureFund +
        bluceChipFund +
        midcFund +
        corpBondFund !=
      100
    ) {
      return { totalAllocationError: true };
    }

    return null;
  }

  // valPremiumAmountTxt(control: AbstractControl) {
  //   let num = control.value.replace(",", "");
  //   num = Number(num);
  //   if (
  //     this?.smartDreamBuilderForm?.controls.planType.value == "Single" &&
  //     num < 75000
  //   ) {
  //     return { premAmtErr: "Minimum Premium Amount is 75000" };
  //   } else if (
  //     this?.smartDreamBuilderForm?.controls.planType.value !== "Single" &&
  //     this?.smartDreamBuilderForm?.controls.premiumPaymentMode.value == "Yearly" &&
  //     num < 50000
  //   ) {
  //     return { premAmtErr: "Minimum Premium Amount is 50,000" };
  //   } else if (
  //     this?.smartDreamBuilderForm?.controls.planType.value !== "Single" &&
  //     this?.smartDreamBuilderForm?.controls.premiumPaymentMode.value ==
  //       "Half Yearly" &&
  //     num < 25000
  //   ) {
  //     return { premAmtErr: "Minimum Premium Amount is 25,000" };
  //   } else if (
  //     this?.smartDreamBuilderForm?.controls.planType.value !== "Single" &&
  //     this?.smartDreamBuilderForm?.controls.premiumPaymentMode.value ==
  //       "Quarterly" &&
  //     num < 15000
  //   ) {
  //     return { premAmtErr: "Minimum Premium Amount is 15,000" };
  //   } else if (
  //     this?.smartDreamBuilderForm?.controls.planType.value !== "Single" &&
  //     this?.smartDreamBuilderForm?.controls.premiumPaymentMode.value == "Monthly" &&
  //     num < 5500
  //   ) {
  //     return { premAmtErr: "Minimum Premium Amount is 5,500" };
  //   } else {
  //     return null;
  //   }
  // }

  //Only Number block
  showText(val: any) {
    this.smartDreamBuilderForm.value.premiumAmount = val;
    // console.log(val, "dsssssd", this.smartDreamBuilderForm.value.premiumAmount);

    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.premiumAmountTxt.setValue(OnlyNumber);
    return OnlyNumber;
  }

  setMaturityAge(group: AbstractControl) {
    let value = moment(group.value.las_dob, "DD-MM-YYYY").toString();
    const LAAge = moment().diff(value, "years");
    const term = Number(group.getRawValue().policyTerm);
    const maturityAge = LAAge + term;
    // console.log("maturityAge...", maturityAge);

    // if (maturityAge >= 18 && maturityAge <= 35) {
    // } else {
    //   return { maturityAgeErr: true };
    // }

    if (maturityAge <= 17 || maturityAge >= 36) {
      return { maturityAgeErr: true };
    }

    return null;
  }

  setPolicyTerm(max: any, min: any) {
    this.policyTermList = [];
    for (let index = min; index <= max; index++) {
      this.policyTermList.push(index);
      // console.log(this.policyTermList);
    }
    this.smartDreamBuilderForm.controls.policyTerm.setValue(
      this.policyTermList[0]
    );
  }

  minmax(val: any) {
    var min = Number(this.minPremiumAmount);
    var max = 500000000;
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (this?.smartDreamBuilderForm?.controls.premiumFreq.value == "Yearly") {
      if (!isNaN(Number(val))) {
        var numberValue = Number(val);
        if (numberValue < min || numberValue > max) {
          this.smartDreamBuilderForm.controls.premiumAmountTxt.setValue(
            String(this.smartdreambuilderdata.yearlypremium)
          );
          this.form.premiumAmount.setValue(
            this.smartdreambuilderdata.yearlypremium
          );
        } else {
          this.form.premiumAmount.setValue(numberValue);
          this.form.premiumAmountTxt.setValue(this.showText(numberValue));
        }
      } else {
        this.form.premiumAmountTxt.setValue(
          String(this.smartdreambuilderdata.yearlypremium)
        );
        this.form.premiumAmount.setValue(
          this.smartdreambuilderdata.yearlypremium
        );
      }
    } else if (
      this?.smartDreamBuilderForm?.controls.premiumFreq.value == "Half-Yearly"
    ) {
      if (!isNaN(Number(val))) {
        var numberValue = Number(val);
        if (numberValue < min || numberValue > max) {
          this.smartDreamBuilderForm.controls.premiumAmountTxt.setValue(
            String(this.smartdreambuilderdata.halfyearly)
          );
          this.smartDreamBuilderForm.controls.premiumAmount.setValue(
            this.smartdreambuilderdata.halfyearly
          );
        } else {
          this.form.premiumAmount.setValue(numberValue);
          this.form.premiumAmountTxt.setValue(this.showText(numberValue));
        }
      } else {
        this.smartDreamBuilderForm.controls.premiumAmountTxt.setValue(
          String(this.smartdreambuilderdata.halfyearly)
        );
        this.smartDreamBuilderForm.controls.premiumAmount.setValue(
          this.smartdreambuilderdata.halfyearly
        );
      }
    } else {
      if (!isNaN(Number(val))) {
        var numberValue = Number(val);
        if (numberValue < min || numberValue > max) {
          this.form.premiumAmountTxt.setValue(
            String(this.smartdreambuilderdata.monthlypremium)
          );
          this.form.premiumAmount.setValue(
            this.smartdreambuilderdata.monthlypremium
          );
        } else {
          this.form.premiumAmount.setValue(numberValue);
          this.form.premiumAmountTxt.setValue(this.showText(numberValue));
        }
      } else {
        this.form.premiumAmountTxt.setValue(
          String(this.smartdreambuilderdata.monthlypremium)
        );
        this.form.premiumAmount.setValue(
          this.smartdreambuilderdata.monthlypremium
        );
      }
    }
  }

  valPercentage(control: AbstractControl) {
    const value = parseFloat(control.value);
    if (!Number.isInteger(value)) {
      return { decimelErr: true };
    } else return null;
  }

  onSubmit() {
    this.smartDreamBuilderForm.markAllAsTouched();
    if (this.smartDreamBuilderForm.valid) {
      let xmlBodyParam = ` <getPremiumSmartDreamBuilder xmlns="http://tempuri.org/">
          <isStaff>${
            this.smartDreamBuilderForm.controls.staffDiscount.value == "Yes"
              ? true
              : false
          }</isStaff>
    <isBancAssuranceDisc>false</isBancAssuranceDisc>
    <age>${this.pAge}</age>
    <proposerAge>${this.age}</proposerAge>
    <gender>${this.form.gender.value}</gender>
    <policyTerm>${this.form.policyTerm.value}</policyTerm>
    <planType>Limited</planType>
    <premFreqMode>${this.form.premiumFreq.value}</premFreqMode>
    <premPayingTerm>${this.form.PPT.value}</premPayingTerm>
    <effectivePremium>${this.form.premiumAmount.value}</effectivePremium>
    <premiumAmount>${this.form.premiumAmount.value}</premiumAmount>
    <SAMF>10</SAMF>
    <noOfYrElapsed>25</noOfYrElapsed>
    <perInvEquityFund>${this.form.eFund.value}</perInvEquityFund>
    <perInvEquityOptimiserFund>${this.form.eoFund.value}</perInvEquityOptimiserFund>
    <perInvgrowthFund>${this.form.growthFund.value}</perInvgrowthFund>
    <perInvBalancedFund>${this.form.balancedFund.value}</perInvBalancedFund>
    <perInvBondFund>${this.form.bondFund.value}</perInvBondFund>
    <perInvMoneyMarketFund>${this.form.moneyMarketFund.value}</perInvMoneyMarketFund>
    <perInvTop300Fund>${this.form.topFund.value}</perInvTop300Fund>
    <perInvBondOptimiserFund>${this.form.edt_bondOptimiserFund2.value}</perInvBondOptimiserFund>
    <perInvMidcapFund>${this.form.midcFund.value}</perInvMidcapFund>
    <perInvPureFund>${this.form.edt_pureFund.value}</perInvPureFund>
    <perInvCorpBondFund>${this.form.corpBondFund.value}</perInvCorpBondFund>
    <perInvBlueChipFund>${this.form.blueChipFund.value}</perInvBlueChipFund>
    <KFC>false</KFC>
    <channel></channel>
   </getPremiumSmartDreamBuilder>`;
      this.apiServ.callServiceHits("getPremiumSmartDreamBuilder", "", "");
      this.formInputsByUser = {
        staffDiscount:
          this.smartDreamBuilderForm.controls.staffDiscount.value == "Yes"
            ? true
            : false,
        childAgeEntry: this.pAge,
        proposerAgeEntry: this.age,
        gender: this.form.gender.value,
        premiumPayingTerm: this.form.PPT.value,
        plan: "Limited",
        payingTermOption: this.form.PPT.value,
        premiumAmount: this.form.premiumAmount.value,
        samf: 10,
        numberOfYear: 25,
        percentEquityFund: this.form.eFund.value ?? 0,
        percentEquityOptimiserFund: this.form.eoFund.value ?? 0,
        percentGrowthFund: this.form.growthFund.value ?? 0,
        percentBalancedFund: this.form.balancedFund.value ?? 0,
        percentBondFund: this.form.bondFund.value ?? 0,
        percentMoneyMarketFund: this.form.moneyMarketFund.value ?? 0,
        percentTop300Fund: this.form.topFund.value ?? 0,
        percentBondOptimiserFund: this.form.edt_bondOptimiserFund2.value ?? 0,
        percentPureFund: this.form.edt_pureFund.value ?? 0,
        percentBlueChipFund: this.form.blueChipFund.value ?? 0,
        perInvCorpBondFund: this.form.corpBondFund.value ?? 0,
        perInvMidcapFund: this.form.midcFund.value ?? 0,
        STR_PLAN_AB: "B",
        PlanName: this.productDetails.productName,
        LaDOB: moment(this.form.dob.value).format("DD-MM-YYYY"),
        ProposerDOB: moment(this.form.las_dob.value).format("DD-MM-YYYY"),
        TotalPremAmt: this.form.premiumAmount.value,
        Frequency: "Limited",
        PolicyTerm: this.form.policyTerm.value,
        PremPayingTerm: this.form.PPT.value,
        PlanCode: this.productDetails.productCode,
        KFC: "N",
      };

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };

      console.log("cccccc", xmlBodyParam, inputObj);

      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartDreamBuilder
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
  }

  onFormChange() {
    this.smartDreamBuilderForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
