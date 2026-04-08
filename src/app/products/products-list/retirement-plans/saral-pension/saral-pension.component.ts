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
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-saral-pension",
    templateUrl: "./saral-pension.component.html",
    styleUrls: ["./saral-pension.component.css"],
    standalone: false
})
export class SaralPensionComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;
  // productName = this.productDetails.productName;
  // productCode = this.productDetails.productCode;
  // uin = this.productDetails.uinNumber;

  sourceOfBusinessList = [
    "Vesting/Death/Surrender of existing SBI Life's pension policy",
    "Open Market Option (Any other Life Insurance Company Pension Policy)",
    "New Proposal",
  ];
  // sourceOfBusinessList = ['New Proposal'];

  annuityPayoutModeList = ["Monthly", "Quarterly", "Half Yearly", "Annual"];
  onlyNumber = "1,000";
  sum = 1000;

  minPAgeLimit = 18;
  maxPAgeLimit = 100;

  minAAgeLimit = 40;
  maxAAgeLimit = 80;
  minPremiumAmt = 1000;
  maxPremiumAmt = 10000000;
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

  public saralPensionForm = new FormGroup({
    staffDiscount: new FormControl("false", Validators.required),
    proposerGender: new FormControl("Male", Validators.required),
    proposerDOB: new FormControl("", [
      Validators.required,
      this.valProposerAge.bind(this),
    ]),
    isFASameAsProposer: new FormControl("No", Validators.required),
    FAGender: new FormControl("Male", Validators.required),
    FADOB: new FormControl("", [
      Validators.required,
      this.valAnnuitantAge.bind(this),
    ]),

    SAGender: new FormControl("Male"),
    SADOB: new FormControl(""),

    sourceOfBusiness: new FormControl(
      "Vesting/Death/Surrender of existing SBI Life's pension policy",
      Validators.required,
    ),
    annuityPayoutMode: new FormControl("Monthly", Validators.required),
    annuityOption: new FormControl("Option1", [Validators.required]),
    proposalDate: new FormControl(
      { value: formatDate(Date(), "yyyy-MM-dd", "en-US"), disabled: true },
      [Validators.required],
    ),
    premiumAmount: new FormControl(this.minPremiumAmt, [
      Validators.required,
      this.valPremiumAmt.bind(this),
    ]),
    premiumAmountText: new FormControl(this.onlyNumber, [
      Validators.required,
      this.mutipleof,
    ]),
  });

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Retirement Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2R",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.saralPensionForm.controls.isFASameAsProposer.valueChanges.subscribe(
      (value) => {
        if (value == "Yes") {
          this.minPAgeLimit = 40;
          this.maxPAgeLimit = 80;
        } else {
          this.minPAgeLimit = 18;
          this.maxPAgeLimit = 100;
        }
        this.saralPensionForm.controls.proposerDOB.updateValueAndValidity();
      },
    );
    this.saralPensionForm.controls.annuityOption.valueChanges.subscribe(
      (val) => {
        if (val == "Option1") {
          this.saralPensionForm.controls.SAGender.clearValidators();
          this.saralPensionForm.controls.SADOB.clearValidators();
        } else {
          this.saralPensionForm.controls.SAGender.setValidators([
            Validators.required,
          ]);
          this.saralPensionForm.controls.SADOB.setValidators([
            Validators.required,
            this.valAnnuitantAge.bind(this),
          ]);
        }
        this.saralPensionForm.controls.SADOB.updateValueAndValidity();
        this.saralPensionForm.controls.SAGender.updateValueAndValidity();
      },
    );

    this.saralPensionForm.controls.annuityPayoutMode.valueChanges.subscribe(
      (value) => {
        switch (value) {
          case "Annual":
            this.minPremiumAmt = 12000;
            break;
          case "Half Yearly":
            this.minPremiumAmt = 6000;
            break;
          case "Quarterly":
            this.minPremiumAmt = 3000;
            break;
          case "Monthly":
            this.minPremiumAmt = 1000;
            break;
        }
        this.saralPensionForm.controls.premiumAmount.patchValue(
          this.minPremiumAmt,
        );
        this.saralPensionForm.controls.premiumAmountText.patchValue(
          this.showText(this.minPremiumAmt),
        );
      },
    );

    this.saralPensionForm.controls.proposerDOB.valueChanges.subscribe((val) => {
      if (this.saralPensionForm.value.isFASameAsProposer == "Yes") {
        this.saralPensionForm.controls.FADOB.patchValue(val);
      }
    });
    this.saralPensionForm.controls.proposerGender.valueChanges.subscribe(
      (val) => {
        if (this.saralPensionForm.value.isFASameAsProposer == "Yes") {
          this.saralPensionForm.controls.FAGender.patchValue(val);
        }
      },
    );
    this.saralPensionForm.controls.isFASameAsProposer.valueChanges.subscribe(
      (val) => {
        if (val == "Yes") {
          this.saralPensionForm.controls.FAGender?.setValue(
            this.saralPensionForm.value.proposerGender!,
          );
          this.saralPensionForm.controls.FADOB?.setValue(
            this.saralPensionForm.value.proposerDOB!,
          );

          this.saralPensionForm.controls.FAGender.disable();
          this.saralPensionForm.controls.FADOB.disable();
        } else {
          this.saralPensionForm.controls.FAGender.enable();
          this.saralPensionForm.controls.FAGender.setValue("Male");
          this.saralPensionForm.controls.FADOB.enable();
          this.saralPensionForm.controls.FADOB.setValue("");
        }
      },
    );
  }

  valProposerAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    if (year < this.minPAgeLimit || year > this.maxPAgeLimit || year == null) {
      return { ProposerDOBErr: true };
    }
    return null;
  }
  valAnnuitantAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    if (year < this.minAAgeLimit || year > this.maxAAgeLimit || year == null) {
      return { AnnDOBErr: true };
    }
    return null;
  }

  valPremiumAmt(control: AbstractControl) {
    if (control.value < this.minPremiumAmt) {
      return { premAmtErr: true };
    }
    return null;
  }

  mutipleof(control: AbstractControl) {
    var parts = control.value.toString().split(",");
    var val = parts.join("");
    //Min max logic
    if (isNaN(Number(val))) {
      return { invalidInput: true };
    }
    return null;
  }

  //-------------------- summassured --------------------//
  minmax(val: any) {
    // removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");
    // Min max logic
    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (
        numberValue < this.minPremiumAmt ||
        numberValue > this.maxPremiumAmt
      ) {
        // this.onlyNumber =
        this.showText(this.minPremiumAmt);
        // this.sum = this.minPremiumAmt;
      } else {
        this.sum = numberValue;
        this.showText(numberValue);
      }
    } else {
      // this.onlyNumber =
      this.showText(this.minPremiumAmt);
      // this.sum = this.minPremiumAmt;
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
    this.onlyNumber = str2.concat("," + str1);
    this.saralPensionForm.controls.premiumAmount.patchValue(val);
    this.saralPensionForm.controls.premiumAmountText.patchValue(
      this.onlyNumber,
    );
    return this.onlyNumber;
  }

  validateForm() {
    this.saralPensionForm.controls.proposerDOB.markAsDirty();
    this.saralPensionForm.controls.FADOB.markAsDirty();
    this.saralPensionForm.controls.SADOB.markAsDirty();
    this.saralPensionForm.controls.premiumAmount.markAsDirty();
    this.saralPensionForm.markAllAsTouched();

    if (this.saralPensionForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var staffStatus, staffRebate, annuityAmtPayableHeader, payoutMonth;
    var serviceTag = this.servList.apiNameList.saralPension;
    let FADOB = moment(
      this.saralPensionForm.getRawValue().FADOB,
      "DD-MM-YYYY",
    ).toString();
    let SADOB = moment(
      this.saralPensionForm.getRawValue().SADOB,
      "DD-MM-YYYY",
    ).toString();
    let proposerDOB = moment(
      this.saralPensionForm.getRawValue().proposerDOB,
      "DD-MM-YYYY",
    ).toString();
    let xmlBodyParam = ` <${serviceTag} xmlns="http://tempuri.org/">
    <isStaff>${this.saralPensionForm.value.staffDiscount}</isStaff>
    <isJkResident>false</isJkResident>
    <SouceofBuss>${this.saralPensionForm.value.sourceOfBusiness}</SouceofBuss>
    <ChannelD></ChannelD>
    <payoutMode>${this.saralPensionForm.value.annuityPayoutMode}</payoutMode>
    <annuityOption>${this.saralPensionForm.value.annuityOption}</annuityOption>
    <fAnnuitantAge>${moment().diff(FADOB, "years")}</fAnnuitantAge>
    <sAnnuitantAge>${
      this.saralPensionForm.value.annuityOption == "Option2"
        ? moment().diff(SADOB, "years")
        : ""
    }</sAnnuitantAge>
    <fAnnuitantGender>${
      this.saralPensionForm.getRawValue().FAGender
    }</fAnnuitantGender>
    <sAnnuitantGender>${
      this.saralPensionForm.value.annuityOption == "Option2"
        ? this.saralPensionForm.value.SAGender
        : ""
    }</sAnnuitantGender>
    <SumAssured>${this.saralPensionForm.value.premiumAmount}</SumAssured>
    <AdditionalAmt></AdditionalAmt>
    <IsBackdate>03/04/2020</IsBackdate>
    <IsMines></IsMines>
    <KFC>false</KFC>
  </${serviceTag}>`;

    if (this.saralPensionForm.value.staffDiscount == "true") {
      staffStatus = "sbi";
      staffRebate = "0.02";
    } else {
      staffStatus = "none";
      staffRebate = "0.00";
    }
    var minAnnuity;
    if (this.saralPensionForm.value.annuityPayoutMode == "Monthly") {
      annuityAmtPayableHeader = "every month";
      payoutMonth = 1;
    } else if (this.saralPensionForm.value.annuityPayoutMode == "Quarterly") {
      annuityAmtPayableHeader = "every Quarter";
      payoutMonth = 3;
    } else if (this.saralPensionForm.value.annuityPayoutMode == "Half Yearly") {
      annuityAmtPayableHeader = "every half year";
      payoutMonth = 6;
    } else if (this.saralPensionForm.value.annuityPayoutMode == "Annual") {
      annuityAmtPayableHeader = "every year";
      payoutMonth = 12;
    }

    this.formInputsByUser = {
      isStaff: this.saralPensionForm.value.staffDiscount,
      age: moment().diff(proposerDOB, "years"),
      gender: this.saralPensionForm.value.FAGender,
      dob: formatDate(FADOB!, "dd-MMM-yyyy", "en-US"),
      staffStatus: staffStatus,
      staffRebate: staffRebate,
      quotationNumber: "",
      PlanName: this.productDetails.productName,
      firstAnnuitantAge: moment().diff(FADOB, "years"),
      secondAnnuitantAge:
        this.saralPensionForm.value.annuityOption == "Option2"
          ? moment().diff(SADOB, "years")
          : "NA",
      annuityOption: this.saralPensionForm.value.annuityOption,
      sourceOfBusiness: this.saralPensionForm.value.sourceOfBusiness,
      annuityPayoutMode: this.saralPensionForm.value.annuityPayoutMode,
      annuityAmtPayableHeader: annuityAmtPayableHeader,
      payoutMonth: payoutMonth,

      ProposerDOB: this.saralPensionForm.value.proposerDOB,
      TotalPremAmt: this.saralPensionForm.value.premiumAmount,
      Frequency: this.saralPensionForm.value.annuityPayoutMode,
      PlanCode: "APLUS",
      KFC: "N",
      userType: "",
    };
    var inputObj = {
      formInputsByUser: this.formInputsByUser,
      productDetails: this.productDetails,
      requestBody: xmlBodyParam,
    };

    this.premCalc
      .calculatePremiumAPICall(inputObj, serviceTag)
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
    this.saralPensionForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
