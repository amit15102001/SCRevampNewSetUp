import {
  Component,
  EventEmitter,
  HostListener,
  OnDestroy,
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
import { Subscription } from "rxjs";
import { formatDate } from "@angular/common";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "smart-annuity-income",
    templateUrl: "./smart-annuity-income.component.html",
    styleUrls: ["./smart-annuity-income.component.css"],
    standalone: false
})
export class smartAnnuityIncome implements OnInit, OnDestroy {
  //vn
  productCat: any;
  productDetails: any;
  firstAnuAge: number[] = [];
  secondAnuAge: number[] = [];
  annuityPayouts: string[] = ["Monthly", "Quarterly", "Half-Yearly", "Yearly"];
  annuityOptionForSingle: string[] = [
    "Single Life Annuity",
    "Single Life Annuity with Return of Purchase Price",
    "NPS- Family Income (Single Life)",
  ];
  annuityOptionForJoint: string[] = [
    "Joint Life Annuity",
    "Joint Life Annuity with Return of Purchase Price",
    "NPS- Family Income (Joint Life)",
  ];
  annuityOptions: string[] = [...this.annuityOptionForSingle];
  subscription: Subscription[] = [];
  minAnuAmt = 1000;
  isMobile: any;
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

  smartAnnuityIncome = new FormGroup(
    {
      staffDiscount: new FormControl("no", Validators.required),
      planType: new FormControl("Immediate Annuity", Validators.required),
      lifeType: new FormControl("singleLife", Validators.required),
      channelDetails: new FormControl("Direct Marketing", Validators.required),
      firstAnuAge: new FormControl(18, Validators.required),
      firstAnnuitantGender: new FormControl("Male", Validators.required),
      secondAnuAge: new FormControl(18),
      secondAnuGender: new FormControl("Male"),
      annuityPayoutMode: new FormControl(
        this.annuityPayouts[0],
        Validators.required,
      ),
      annuityOption: new FormControl(
        "Single Life Annuity",
        Validators.required,
      ),
      optFor: new FormControl("Premium Amount", Validators.required),
      annuityAmountTxt: new FormControl(this.minAnuAmt, [
        Validators.required,
        this.annuityAmtVal.bind(this),
      ]),
      annuityAmountSldr: new FormControl(this.minAnuAmt, Validators.required),
    },
    {
      validators: [this.maxAgeDiffForJoint.bind(this)],
    },
  );

  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  constructor(
    private premiumCalc: PremiumCalculatorService,
    private productData: ProductDataService,
    private serviceListService: ServiceListService,
    private deviceVerificationService: DeviceVerificationService,
  ) {}

  annuityAmtVal(control: AbstractControl) {
    return control.value == null || control.value == undefined
      ? { annuityEmpty: true }
      : control.value < 1000 || control.value > 100000000
        ? { annuityMinMaxErr: true }
        : null;
  }

  maxAgeDiffForJoint(group: AbstractControl) {
    // console.log("Group", group);
    if (group.value.lifeType == "jointLife") {
      const secondAnuAge = Number(group.value.secondAnuAge);
      if (Math.abs(group.value.firstAnuAge - secondAnuAge) > 30) {
        return {
          ageDiffErr:
            "Age difference between Annuitants should not be more than 30",
        };
      } else {
        return null;
      }
    }
    return null;
  }

  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Retirement Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3H",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    for (let i = 18; i <= 100; i++) {
      this.firstAnuAge.push(i);
    }

    for (let i = 18; i <= 100; i++) {
      this.secondAnuAge.push(i);
    }

    //On Life Type Change
    this.smartAnnuityIncome.controls.lifeType.valueChanges.subscribe(
      (lifeType: string | null) => {
        this.annuityOptions.length = 0;
        this.annuityOptions =
          lifeType == "singleLife" ? this.singleLife() : this.jointLife();
        this.smartAnnuityIncome.controls.annuityOption.setValue(
          this.annuityOptions[0],
        );
      },
    );

    // annutity amount
    this.subscription.push(
      this.smartAnnuityIncome.controls.annuityAmountSldr.valueChanges.subscribe(
        (amtSlider: any) => {
          console.log("Slider Amt:", amtSlider);
          this.smartAnnuityIncome.controls.annuityAmountTxt.patchValue(
            amtSlider,
            {
              emitEvent: false,
            },
          );
        },
      ),
    );
    this.subscription.push(
      this.smartAnnuityIncome.controls.annuityAmountTxt.valueChanges.subscribe(
        (amtTxt: any) => {
          console.log("Annutiy amountt Txt:", amtTxt);
          this.smartAnnuityIncome.controls.annuityAmountSldr.patchValue(amtTxt);
        },
      ),
    );
    //set annuity amount on payoutmode change
    // this.smartAnnuityIncome.controls.annuityPayoutMode.valueChanges.subscribe(
    //   (payoutMode) => {

    //     payoutMode == "Monthly"
    //       ? this.setAnuAmtForPayoutMode(1000)
    //       : payoutMode == "Half-Yearly"
    //         ? this.setAnuAmtForPayoutMode(6000)
    //         : payoutMode == "Quarterly"
    //           ? this.setAnuAmtForPayoutMode(3000)
    //           : this.setAnuAmtForPayoutMode(12000);
    //     console.log("annuity payomut mode:", payoutMode);
    //   }
    // );
  }

  // setAnuAmtForPayoutMode(amt: number) {
  //   this.minAnuAmt = amt;
  //   this.smartAnnuityIncome.controls.annuityAmountTxt.setValue(amt);
  //   this.smartAnnuityIncome.controls.annuityAmountSldr.setValue(amt);
  // }

  singleLife() {
    this.smartAnnuityIncome.controls.secondAnuAge.clearValidators();
    this.smartAnnuityIncome.controls.secondAnuGender.clearValidators();
    return [...this.annuityOptionForSingle];
  }

  jointLife() {
    this.smartAnnuityIncome.controls.secondAnuAge.setValue(18);
    this.smartAnnuityIncome.controls.secondAnuGender.setValue("Male");
    this.smartAnnuityIncome
      .get("secondAnuAge")
      ?.setValidators(Validators.required);
    this.smartAnnuityIncome
      .get("secondAnuGender")
      ?.setValidators(Validators.required);
    this.smartAnnuityIncome.controls.secondAnuAge.updateValueAndValidity();
    this.smartAnnuityIncome.controls.secondAnuGender.updateValueAndValidity();
    return [...this.annuityOptionForJoint];
  }

  onSumit() {
    console.log("On submit:", this.smartAnnuityIncome);
    this.smartAnnuityIncome.markAllAsTouched();
    this.smartAnnuityIncome.valid ? this.callApiCall() : "";
  }
  getAnnuityStartDate() {
    let mode = this.smartAnnuityIncome.controls.annuityPayoutMode.value;
    let monthMultiplier = 1;

    switch (mode) {
      case "Yearly":
        monthMultiplier = 12;
        break;
      case "Half-Yearly":
        monthMultiplier = 6;
        break;
      case "Quarterly":
        monthMultiplier = 3;
        break;
      case "Monthly":
        monthMultiplier = 1;
        break;
    }
    let annuityStartDate = new Date(
      new Date().setMonth(new Date().getMonth() + monthMultiplier),
    );
    return formatDate(annuityStartDate, "dd/MM/yyyy", "en-US");
  }
  callApiCall() {
    // let serviceName = "getPremiumAnnuityPlus_New_NPS";
    let serviceName = "getPremiumAnnuityPlus_New_NPS4";
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
    <isStaff>${
      this.smartAnnuityIncome.controls.staffDiscount.value == "no"
        ? "false"
        : "true"
    }</isStaff>
    <annuityPlanType>${
      this.smartAnnuityIncome.controls.planType.value
    }</annuityPlanType>
    <sourceOfBusiness>NPS</sourceOfBusiness>
    <channelDetails>${
      this.smartAnnuityIncome.controls.channelDetails.value
    }</channelDetails>
    <modeOfAnnuityPayout>${
      this.smartAnnuityIncome.controls.annuityPayoutMode.value == "Half-Yearly"
        ? "Half Yearly"
        : this.smartAnnuityIncome.controls.annuityPayoutMode.value
    }</modeOfAnnuityPayout>
    <lifeType>${
      this.smartAnnuityIncome.controls.lifeType.value == "singleLife"
        ? "Single Life"
        : "Joint Life"
    }</lifeType>
    <ageOfFirstAnnuitant>${
      this.smartAnnuityIncome.controls.firstAnuAge.value
    }</ageOfFirstAnnuitant>
    <genderOfFirstAnnuitant>${
      this.smartAnnuityIncome.controls.firstAnnuitantGender.value
    }</genderOfFirstAnnuitant>
    <ageOfSecondAnnuitant>${
      this.smartAnnuityIncome.controls.secondAnuAge.value
    }</ageOfSecondAnnuitant>
    <genderOfSecondAnnuitant>${
      this.smartAnnuityIncome.controls.secondAnuGender.value
    }</genderOfSecondAnnuitant>
    <optFor>Premium Amount</optFor>
    <vestingAmount>${
      this.smartAnnuityIncome.controls.annuityAmountTxt.value
    }</vestingAmount>
    <annuityOption>${
      this.smartAnnuityIncome.controls.annuityOption.value ==
      "NPS- Family Income (Single Life)"
        ? "Family Income - Single Life Annuity with Return of Purchase Price"
        : this.smartAnnuityIncome.controls.annuityOption.value ==
            "NPS- Family Income (Joint Life)"
          ? "Family Income - Joint Life Annuity with Return of Purchase Price"
          : this.smartAnnuityIncome.controls.annuityOption.value
    }</annuityOption>
    <service>Part B</service> </${serviceName}>`;
    // let annuityOpt;
    // if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "NPS- Family Income (Single Life)"
    // ) {
    //   annuityOpt = "NPS-Family Option (Single Life)";
    // } else if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "Joint Life Annuity"
    // ) {
    //   annuityOpt = "Life and Last Survivor - 100% Income";
    // } else if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "Joint Life Annuity with Return of Purchase Price"
    // ) {
    //   annuityOpt =
    //     "Life and Last Survivor - 100% Income with Refund of Purchase Price";
    // } else if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "NPS- Family Income (Joint Life)"
    // ) {
    //   annuityOpt = "NPS-Family Option (Joint Life)";
    // } else if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "Single Life Annuity"
    // ) {
    //   annuityOpt = "Life Annuity";
    // } else if (
    //   this.smartAnnuityIncome.controls.annuityOption.value ==
    //   "Single Life Annuity with Return of Purchase Price"
    // ) {
    //   annuityOpt = "Life Annuity with Return of Purchase Price";
    // } else {
    //   annuityOpt = this.smartAnnuityIncome.controls.annuityOption.value;
    // }
    // requestBody += `<annuityOption>${annuityOpt}</annuityOption>
    // <service>Part B</service> </${serviceName}>`;

    let formInputsByUser = {
      staff: this.smartAnnuityIncome.value.staffDiscount ? "Yes" : "No",
      lifeType:
        this.smartAnnuityIncome.value.lifeType == "singleLife"
          ? "Single Life"
          : "Joint Life",
      firstAnuAge: this.smartAnnuityIncome.value.firstAnuAge,
      firstAnnnuitantGender: this.smartAnnuityIncome.value.firstAnnuitantGender,
      annuityPayout: this.smartAnnuityIncome.value.annuityPayoutMode,
      optFor: this.smartAnnuityIncome.value.optFor,
      annuityAmountTxt: this.smartAnnuityIncome.value.annuityAmountTxt,
      secondAnnuitantAge:
        this.smartAnnuityIncome.value.lifeType == "jointLife"
          ? this.smartAnnuityIncome.value.secondAnuAge
          : "",
      secondAnnuitantGender:
        this.smartAnnuityIncome.value.lifeType == "jointLife"
          ? this.smartAnnuityIncome.value.secondAnuGender
          : "",
      purchasePrice: this.smartAnnuityIncome.value.annuityAmountTxt ?? 0,
      annuityOption: this.smartAnnuityIncome.value.annuityOption,
      annuityPayoutDate: this.getAnnuityStartDate(),
    };

    const inputObj = {
      requestBody: requestBody,
      formInputsByUser: formInputsByUser,
      productDetails: this.productDetails,
    };

    this.premiumCalc
      .calculatePremiumAPICall(inputObj, serviceName)
      .then((response: any) => {
        if (response == undefined || response == null) {
          this.errormsg.emit("Something went wrong. Please try again later.");
          return;
        } else if (response.errCode == "1") {
          this.displayPopUp.showPopUp(response.errMsg);
        } else if (typeof response === "object") {
          this.showSuccess = true;
          this.obj = {
            showSuccess: this.showSuccess,
            formInputsByUser: formInputsByUser,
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
    this.smartAnnuityIncome.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe subscription
    this.subscription.map((subs: Subscription) => {
      subs.unsubscribe();
    });
  }
}
