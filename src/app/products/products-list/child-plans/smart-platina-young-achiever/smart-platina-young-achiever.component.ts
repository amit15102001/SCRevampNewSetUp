import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import moment from "moment";
import { formatDate } from "@angular/common";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-smart-platina-young-achiever",
  standalone: false,
  templateUrl: "./smart-platina-young-achiever.component.html",
  styleUrls: ["./smart-platina-young-achiever.component.css"],
})
export class SmartPlatinaYoungAchieverComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails: any;
  moment = moment;
  productName: any;
  productCode: any;
  uin: any;
  minLAAgeLimit = 18;
  maxLAAgeLimit = 65;

  minChildAgeLimit = 0;
  maxChildAgeLimit = 15;
  minPolicyTermLimit = 15;
  maxPolicyTermLimit = 25;
  minSALimit = 50000;
  maxSALimit = 999900000;

  maturityAge = 42;
  policyTermList: any[] = [];
  PPT = 18;
  showPPT = true;

  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  premiumFrequencyList = ["Yearly", "Half Yearly", "Monthly"];
  PPTList = [7, 10];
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

  smartPlatinaYoungAchieverForm = new FormGroup(
    {
      staffDiscount: new FormControl("false", Validators.required),
      LAGender: new FormControl("Male", Validators.required),
      LADOB: new FormControl("", [
        Validators.required,
        this.valLAAge.bind(this),
      ]),
      childDOB: new FormControl("", [
        Validators.required,
        this.valChildAge.bind(this),
      ]),
      childGender: new FormControl("Male", [Validators.required]),
      policyTerm: new FormControl("15", [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      PPT: new FormControl(7, [Validators.required]),
      sumAssured: new FormControl(this.minSALimit, [Validators.required]),
      sumAssuredText: new FormControl(this.showText(this.minSALimit), [
        Validators.required,
      ]),
    },
    { validators: [this.setMaturityAge] },
  );

  OnlyNumber: string;
  sum: number;
  showRiders = false;
  isMobile: any;

  constructor(
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) {}

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Child Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "3Y",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    for (let i = this.minPolicyTermLimit; i <= this.maxPolicyTermLimit; i++)
      this.policyTermList.push(i.toString());

    this.smartPlatinaYoungAchieverForm.controls.LADOB.valueChanges.subscribe(
      (val) => {
        val = moment(val, "DD-MM-YYYY").toString();
        this.maturityAge = moment().diff(val, "years");
        +this.smartPlatinaYoungAchieverForm.getRawValue().policyTerm!;
      },
    );

    this.smartPlatinaYoungAchieverForm.controls.childDOB.valueChanges.subscribe(
      (val) => {
        val = moment(val, "DD-MM-YYYY").toString();
        const childAge = moment().diff(val, "years");
        console.log("childAge", childAge);

        // if (childAge > 0 && childAge <= 13) {
        //   this.smartPlatinaYoungAchieverForm.controls.policyTerm.patchValue(
        //     this.policyTerm - childAge,
        //   );
        //   this.smartPlatinaYoungAchieverForm.controls.PPT.patchValue(
        //     this.PPT - childAge,
        //   );
        // }
      },
    );

    // this.smartPlatinaYoungAchieverForm.controls.premiumFrequency.valueChanges.subscribe(
    //   (val) => {
    //     if (val == "Single") {
    //       this.showPPT = false;
    //     } else {
    //       this.showPPT = true;
    //     }
    //   },
    // );
  }

  valLAAge(control: AbstractControl) {
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const year = moment().diff(value, "years");
    if (
      year < this.minLAAgeLimit ||
      year > this.maxLAAgeLimit ||
      year == null
    ) {
      return { LADOBErr: true };
    }
    return null;
  }

  valChildAge(control: AbstractControl) {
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
    let value = moment(control.value, "DD-MM-YYYY").toString();
    const childAge = moment().diff(value, "years");
    if (selectedDate.isAfter(a, "day")) {
      return { childDOBErr: true };
    }
    // if (
    //   childAge < this.minChildAgeLimit ||
    //   childAge > this.maxChildAgeLimit ||
    //   childAge == null
    // ) {
    if ((days < 30 && month == 0 && year == 0) || year > 15) {
      return { childDOBErr: true };
    } else {
      return null;
    }
  }

  setMaturityAge(group: AbstractControl) {
    let value = moment(group.value.childDOB, "DD-MM-YYYY").toString();
    const LAAge = moment().diff(value, "years");
    const term = Number(group.getRawValue().policyTerm);
    const maturityAge = LAAge + term;
    console.log("maturityAge", maturityAge);

    // if (maturityAge >= 18 && maturityAge <= 35) {
    // } else {
    //   return { maturityAgeErr: true };
    // }

    if (maturityAge <= 17 || maturityAge >= 36) {
      return { maturityAgeErr: true };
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
    this.smartPlatinaYoungAchieverForm.controls.sumAssuredText.patchValue(
      this.showText(this.sum),
    );
    this.smartPlatinaYoungAchieverForm.controls.sumAssured.patchValue(this.sum);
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
    this.smartPlatinaYoungAchieverForm.controls.LADOB!.markAsDirty();
    this.smartPlatinaYoungAchieverForm.controls.childDOB?.markAsDirty();
    this.smartPlatinaYoungAchieverForm.markAllAsTouched();

    if (this.smartPlatinaYoungAchieverForm.status == "VALID") {
      this.calculatePremiumAPICall();
    }
  }

  calculatePremiumAPICall() {
    var PlanCode = "SCI";
    let staffDiscount = "";

    if (this.smartPlatinaYoungAchieverForm.value.staffDiscount === "true") {
      staffDiscount = "Yes";
    } else {
      staffDiscount = "No";
    }
    this.formInputsByUser = {
      staffDiscount: staffDiscount,
      age: moment().diff(
        moment(this.smartPlatinaYoungAchieverForm.value.LADOB, "DD-MM-YYYY"),
        "years",
      ),
      childAge: moment().diff(
        moment(this.smartPlatinaYoungAchieverForm.value.childDOB, "DD-MM-YYYY"),
        "years",
      ),
      gender: this.smartPlatinaYoungAchieverForm.value.LAGender,
      chilGender: this.smartPlatinaYoungAchieverForm.value.childGender,
      policyTerm: this.smartPlatinaYoungAchieverForm.getRawValue().policyTerm,
      premiumFrequency:
        this.smartPlatinaYoungAchieverForm.getRawValue().premiumFrequency,

      premiumPayingTerm: `${
        this.smartPlatinaYoungAchieverForm.value.premiumFrequency == "Single"
          ? "1"
          : this.smartPlatinaYoungAchieverForm.getRawValue().PPT
      }`,
      sumAssured: this.smartPlatinaYoungAchieverForm.value.sumAssured,
      IsBackdate: false,
      Backdate: "",
      quotationNumber: "",
      PlanName: this.productDetails.productName,
      TotalPremAmt: "",
      PlanCode: PlanCode,
      KFC: "N",
      jkResident: "N",
    };

    let serviceTag = this.servList.apiNameList.smartPlatinaYoungAchiever;
    if (this.smartPlatinaYoungAchieverForm.valid) {
      let xmlBodyParam = `
    <${serviceTag} xmlns="http://tempuri.org/">
    <isStaff>${this.smartPlatinaYoungAchieverForm.value.staffDiscount}</isStaff>  
      <isJKResident>false</isJKResident>
      <age>${moment().diff(
        moment(this.smartPlatinaYoungAchieverForm.value.childDOB, "DD-MM-YYYY"),
        "years",
      )}</age>
      <gender>${this.smartPlatinaYoungAchieverForm.value.LAGender}</gender>
      <policyTerm>${
        this.smartPlatinaYoungAchieverForm.getRawValue().policyTerm
      }</policyTerm>
      <premPayingTerm>${
        this.smartPlatinaYoungAchieverForm.getRawValue().PPT
      }</premPayingTerm>
      <premfreq>${
        this.smartPlatinaYoungAchieverForm.value.premiumFrequency
      }</premfreq>
      <premAmt>${this.smartPlatinaYoungAchieverForm.value.sumAssured}</premAmt>
      <PolicyHolderAge>${moment().diff(
        moment(this.smartPlatinaYoungAchieverForm.value.LADOB, "DD-MM-YYYY"),
        "years",
      )}</PolicyHolderAge>
  <PolicyHolderAge>${this.smartPlatinaYoungAchieverForm.value.LAGender}</PolicyHolderAge>
     <IsBackdate></IsBackdate>
      <Backdate></Backdate>
      <IsMines></IsMines>
      <KFC>false</KFC>
    </${serviceTag}>`;

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(inputObj, serviceTag)
        .then((response) => {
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
            console.log(this.obj);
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
    this.smartPlatinaYoungAchieverForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
