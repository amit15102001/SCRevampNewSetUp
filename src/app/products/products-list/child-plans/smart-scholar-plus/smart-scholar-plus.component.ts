import {
  Component,
  EventEmitter,
  HostListener,
  Output,
  ViewChild,
} from "@angular/core";
import moment from "moment";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { combineLatest, max } from "rxjs";
import { SmartScholarProperties } from "./smart-scholar-properties";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
@Component({
    selector: "app-smart-scholar-plus",
    templateUrl: "./smart-scholar-plus.component.html",
    styleUrl: "./smart-scholar-plus.component.css",
    standalone: false
})
export class SmartScholarPlusComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  smartScholarData = new SmartScholarProperties();
  productCat: any;
  productDetails: any;
  moment = moment;
  productName: any;
  productCode: any;
  uin: any;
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

  constructor(
    private apiServ: ApiServiceService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    private deviceVerificationService: DeviceVerificationService,
  ) {}

  age: any;
  pAge: any;
  showFunds = false;
  minPolicyTerm: any;
  maxPolicyTerm: any;
  maxPPT: any;
  policyTermList: any;
  pptList: any;
  minPremiumAmount = "75000";
  isMobile: any;
  planTypeList = this.smartScholarData.planTypeList;
  planType = ["Single", "Regular", "LPPT"];
  //--------------------Form Controls ----------------------------//

  public smartScholarForm = new FormGroup(
    {
      staffDiscount: new FormControl("No"),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage.bind(this)]),
      lifeAssured_gender: new FormControl("Male", Validators.required),
      policyTerm: new FormControl("8", [
        Validators.required,
        this.valPolicyTerm.bind(this),
      ]),
      premiumPaymentMode: new FormControl("0", [Validators.required]),
      planType: new FormControl("Single"),
      premiumPaymentTerm: new FormControl("0", [Validators.required]),
      proposer_dob: new FormControl("", [
        Validators.required,
        this.valpAge.bind(this),
      ]),
      premiumAmount: new FormControl(75000, this.valPremiumAmount.bind(this)),
      premiumAmountTxt: new FormControl("75,000", [
        Validators.required,
        this.valPremiumAmountTxt.bind(this),
      ]),
      eFund: new FormControl(0),
      eoFund: new FormControl(0),
      growthFund: new FormControl(0),
      balancedFund: new FormControl(0),
      bondFund: new FormControl(0),
      moneyMarketFund: new FormControl(0),
      topFund: new FormControl(0),
      edt_bondOptimiserFund2: new FormControl(0),
      edt_pureFund: new FormControl(0),
      viewSFINFUnds: new FormControl(),
      blueChipFund: new FormControl(0),
    },
    {
      validators: [
        this.valTotalAllocation,
        this.validateMaturityAge.bind(this),
      ],
    },
  );

  get form() {
    return this.smartScholarForm.controls;
  }

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Child Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3Q",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.setPolicyTerm(25, 8);
    // this.smartScholarForm.controls.premiumAmountTxt.valueChanges.subscribe((premTxt:any)=>{

    //   let premtxts=premTxt.replace(',','');

    //   this.smartScholarForm.controls.premiumAmount.setValue(premtxts);
    // })
    this.smartScholarForm.get("dob")?.valueChanges.subscribe((value) => {
      this.age = moment().diff(moment(value, "DD-MM-YYYY"), "years");

      this.minPolicyTerm = Math.max(18 - this.age, 8);
      this.maxPolicyTerm = 25 - this.age;

      if (!isNaN(this.maxPolicyTerm) && !isNaN(this.minPolicyTerm)) {
        this.setPolicyTerm(this.maxPolicyTerm, this.minPolicyTerm);
      }
    });

    this.smartScholarForm
      .get("proposer_dob")
      ?.valueChanges.subscribe((value) => {
        this.pAge = moment().diff(moment(value, "DD-MM-YYYY"), "years");

        this.minPolicyTerm = Math.max(18 - this.age, 8);
        this.maxPolicyTerm = Math.max(
          Math.min(25 - this.age, 65 - this.pAge),
          this.minPolicyTerm,
        );
        if (!isNaN(this.maxPolicyTerm) && !isNaN(this.minPolicyTerm)) {
          this.setPolicyTerm(this.maxPolicyTerm, this.minPolicyTerm);
        }
      });
    combineLatest([
      this.smartScholarForm.get("planType")?.valueChanges,
      this.smartScholarForm.get("policyTerm")?.valueChanges,
    ]).subscribe(([policytype]) => {
      //update ppt
      // this.smartScholarForm.controls.premiumPaymentMode.setValue("Yearly");
      this.pptList = [];
      let minPremiumPayingTerm = 0;
      let maxPremiumPayingTerm = 0;
      if (this.smartScholarForm.controls.planType.value == "Single") {
        this.smartScholarForm.controls.premiumPaymentMode.setValue("Single");
        // this.smartScholarForm.controls.premiumAmount.setValue(75000);
      }
      if (this.smartScholarForm.controls.planType.value == "Regular") {
        this.smartScholarForm.controls.premiumPaymentMode.setValue("Yearly");
      }
      if (this.smartScholarForm.controls.planType.value == "LPPT") {
        this.smartScholarForm.controls.premiumPaymentMode.setValue("Yearly");
        //if lppt minppt=5 & maxppt=policyterm-1
        minPremiumPayingTerm = 5;
        maxPremiumPayingTerm =
          Number(this.smartScholarForm.controls.policyTerm.value) - 1;
      } else {
        minPremiumPayingTerm = Number(
          this.smartScholarForm.controls.policyTerm.value,
        );
        maxPremiumPayingTerm = Number(
          this.smartScholarForm.controls.policyTerm.value,
        );
      }
      for (
        let index = minPremiumPayingTerm;
        index < maxPremiumPayingTerm + 1;
        index++
      ) {
        this.pptList.push(index.toString());
      }
      this.form.premiumPaymentTerm.setValue(minPremiumPayingTerm.toString());
      this.getMinPremiumAmount();
    });

    this.smartScholarForm
      .get("premiumPaymentTerm")
      ?.valueChanges.subscribe((response: any) => {
        this.getMinPremiumAmount();
      });
    this.smartScholarForm
      .get("premiumPaymentMode")
      ?.valueChanges.subscribe((response: any) => {
        this.getMinPremiumAmount();
      });
  }

  //-------------------------validations -------------------------//
  valage(control: AbstractControl) {
    const a = moment();
    const year = moment.duration(a.diff(control.value)).years();
    if (
      year < this.smartScholarData.minAgeLimitForChild ||
      year > this.smartScholarData.maxAgeLimitForChild
    ) {
      return { ageErr1: true };
    }
    return null;
  }

  valpAge(control: AbstractControl) {
    const a = moment();
    // const year = moment.duration(a.diff(control.value)).years();
    const year = moment .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
    .years();
    if (
      year < this.smartScholarData.minAgeLimitForProposer ||
      year > this.smartScholarData.maxAgeLimitForProposer
    ) {
      return { pAge: true };
    }
    return null;
  }

  valPolicyTerm(control: AbstractControl) {
    if (
      control.value > this.maxPolicyTerm ||
      control.value < this.minPolicyTerm
    ) {
      return { policyTermError: true };
    }
    return null;
  }

  valPremiumAmount(control: AbstractControl) {
    if (
      this?.smartScholarForm?.controls.planType.value == "Single" &&
      control.value < 75000
    ) {
      return { premAmtErr: true };
    } else {
      return null;
    }
  }
  valPremiumAmountTxt(control: AbstractControl) {
    let num = control.value.replace(",", "");
    num = Number(num);
    if (
      this?.smartScholarForm?.controls.planType.value == "Single" &&
      num < 75000
    ) {
      return { premAmtErr: "Minimum Premium Amount is 75000" };
    } else if (
      this?.smartScholarForm?.controls.planType.value !== "Single" &&
      this?.smartScholarForm?.controls.premiumPaymentMode.value == "Yearly" &&
      num < 50000
    ) {
      return { premAmtErr: "Minimum Premium Amount is 50,000" };
    } else if (
      this?.smartScholarForm?.controls.planType.value !== "Single" &&
      this?.smartScholarForm?.controls.premiumPaymentMode.value ==
        "Half Yearly" &&
      num < 25000
    ) {
      return { premAmtErr: "Minimum Premium Amount is 25,000" };
    } else if (
      this?.smartScholarForm?.controls.planType.value !== "Single" &&
      this?.smartScholarForm?.controls.premiumPaymentMode.value ==
        "Quarterly" &&
      num < 15000
    ) {
      return { premAmtErr: "Minimum Premium Amount is 15,000" };
    } else if (
      this?.smartScholarForm?.controls.planType.value !== "Single" &&
      this?.smartScholarForm?.controls.premiumPaymentMode.value == "Monthly" &&
      num < 5500
    ) {
      return { premAmtErr: "Minimum Premium Amount is 5,500" };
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
      bluceChipFund;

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
        bluceChipFund !=
      100
    ) {
      return { totalAllocationError: true };
    }

    return null;
  }

  validateMaturityAge(group: AbstractControl) {
    var childAgeSelected = this.age;
    var parentAgeSelected = this.pAge;
    var policyTermSelected = Number(group.get("policyTerm")?.value);
    var maturityAge = childAgeSelected + policyTermSelected;

    if (maturityAge > 25 || maturityAge < 18) {
      return { matError: true };
    } else if (parentAgeSelected + policyTermSelected > 65) {
      return { matError: true };
    }
    return null;
  }

  setPolicyTerm(max: any, min: any) {
    this.policyTermList = [];
    for (let index = min; index <= max; index++) {
      this.policyTermList.push(index);
    }
    this.smartScholarForm.controls.policyTerm.setValue(this.policyTermList[0]);
  }

  getMinPremiumAmount() {
    var paymentMode = this.form.premiumPaymentMode.value;
    switch (paymentMode) {
      case "Single":
        this.minPremiumAmount =
          this.smartScholarData.minPremForSingle.toString();
        this.showText(this.minPremiumAmount);
        this.minPremiumAmount = this.minPremiumAmount.replace(",", "");
        this.form.premiumAmount.setValue(parseInt(this.minPremiumAmount));
        break;
      case "Yearly":
        this.minPremiumAmount =
          this.smartScholarData.minPremForYearly_PPT.toString();
        this.showText(this.minPremiumAmount);
        this.form.premiumAmount.setValue(parseInt(this.minPremiumAmount));

        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForYearly_PPTlessThan8})`;
        break;
      case "Half Yearly":
        this.minPremiumAmount =
          this.smartScholarData.minPremForHalfYearly_PPT.toString();
        this.showText(this.minPremiumAmount);
        this.form.premiumAmount.setValue(parseInt(this.minPremiumAmount));

        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForHalfYearly_PPTlessThan8})`;
        break;
      case "Quarterly":
        // minPremiumAmount = prop.minPremForHalfYearly_PPTlessThan8;
        this.minPremiumAmount =
          this.smartScholarData.minPremForQuarterly_PPT.toString();
        this.showText(this.minPremiumAmount);
        this.form.premiumAmount.setValue(parseInt(this.minPremiumAmount));

        //  premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForQuarterly_PPTlessThan8})`;
        break;
      case "Monthly":
        this.minPremiumAmount =
          this.smartScholarData.minPremForMonthly_PPT.toString();
        this.showText(this.minPremiumAmount);
        this.form.premiumAmount.setValue(parseInt(this.minPremiumAmount));

        // premiumAmountTitle.innerHTML = `Premium Amount (Min. Rs. ${minPremForMonthly_PPTlessThan8})`;
        break;
      default:
        this.minPremiumAmount =
          this.smartScholarData.minPremForSingle.toString();
        break;
    }

    // this.smartScholarForm.controls.premiumAmount.setValue(
    //   Number(this.minPremiumAmount)
    // );
    this.smartScholarForm.controls.premiumAmountTxt.setValue(
      this.showText(this.minPremiumAmount),
    );
  }
  //-------------------- summassured --------------------//

  minmax(val: any) {
    var min = Number(this.minPremiumAmount);
    var max = 500000000;
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.premiumAmountTxt.setValue("75,000");
        this.form.premiumAmount.setValue(75000);
      } else {
        this.form.premiumAmount.setValue(numberValue);
        this.form.premiumAmountTxt.setValue(this.showText(numberValue));
      }
    } else {
      this.form.premiumAmountTxt.setValue("75,000");
      this.form.premiumAmount.setValue(75000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartScholarForm.value.premiumAmount = val;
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

  getSAMF() {
    if (this.form.planType.value == "Single") {
      return 1.25;
    } else {
      return 10;
    }
  }
  onSubmit() {
    this.smartScholarForm.markAllAsTouched();
    if (this.smartScholarForm.valid) {
      let xmlBodyParam = ` <getPremiumSmartScholar xmlns="http://tempuri.org/">
    <isStaff>${
      this.smartScholarForm.controls.staffDiscount.value == "Yes" ? true : false
    }</isStaff>
    <isBancAssuranceDisc>false</isBancAssuranceDisc>
    <age>${this.age}</age>
    <proposerAge>${this.pAge}</proposerAge>
    <gender>${this.form.gender.value}</gender>
    <policyTerm>${this.form.policyTerm.value}</policyTerm>
    <planType>${this.form.planType.value}</planType>
    <premFreqMode>${
      this.form.planType.value == "Single"
        ? "Single"
        : this.form.premiumPaymentMode.value
    }</premFreqMode>
    <premPayingTerm>${
      this.form.planType.value == "Single"
        ? 1
        : this.form.premiumPaymentTerm.value
    }</premPayingTerm>
    <effectivePremium>${this.form.premiumAmount.value}</effectivePremium>
    <premiumAmount>${this.form.premiumAmount.value}</premiumAmount>
    <SAMF>${this.getSAMF()}</SAMF>
    <noOfYrElapsed>5</noOfYrElapsed>
    <perInvEquityFund>${this.form.eFund.value}</perInvEquityFund>
    <perInvEquityOptiFund>${this.form.eoFund.value}</perInvEquityOptiFund>
    <perInvGrowthFund>${this.form.growthFund.value}</perInvGrowthFund>
    <perInvBalancedFund>${this.form.balancedFund.value}</perInvBalancedFund>
    <perInvBondFund>${this.form.bondFund.value}</perInvBondFund>
    <perInvMoneyMarketFund>${
      this.form.moneyMarketFund.value
    }</perInvMoneyMarketFund>
    <perInvTop300Fund>${this.form.topFund.value}</perInvTop300Fund>
    <perInvBondOptimiserFundII>${
      this.form.edt_bondOptimiserFund2.value
    }</perInvBondOptimiserFundII>
    <perInvPureFund>${this.form.edt_pureFund.value}</perInvPureFund>
    <perInvBlueChipFund>${this.form.blueChipFund.value}</perInvBlueChipFund>
    <KFC>false</KFC>
    <channel></channel>
    </getPremiumSmartScholar>`;
      // <perInvIndexFund>0</perInvIndexFund>
      // <perInvPEManagedFund>0</perInvPEManagedFund>
      this.apiServ.callServiceHits("getPremiumSmartScholar", "", "");
      this.formInputsByUser = {
        staffDiscount:
          this.smartScholarForm.controls.staffDiscount.value == "Yes"
            ? true
            : false,
        childAgeEntry: this.age,
        laGender: this.form.lifeAssured_gender.value,
        proposerAgeEntry: this.pAge,
        gender: this.form.gender.value,
        premiumPayingTerm:
          this.form.planType.value == "Single" ? 1 : this.form.policyTerm.value,
      
        plan: this.form.planType.value,
        payingTermOption: this.form.premiumPaymentTerm.value,
        premiumAmount: this.form.premiumAmount.value,
        samf: this.getSAMF(),
        numberOfYear: "",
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
        STR_PLAN_AB: "B",
        PlanName: this.productDetails.productName,
        LaDOB: moment(this.form.dob.value),
        ProposerDOB: moment(this.form.proposer_dob.value),
        TotalPremAmt: this.form.premiumAmount.value,
        Frequency:
          this.form.planType.value == "Single"
            ? "Single"
            : this.form.premiumPaymentMode.value,
        PolicyTerm: this.form.policyTerm.value,
 
        PlanCode: this.productDetails.productCode,
        KFC: "N",
      };

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartScholar,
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
    this.smartScholarForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
