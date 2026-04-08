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
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
    selector: "app-new-smart-samriddhi",
    templateUrl: "./new-smart-samriddhi.component.html",
    styleUrls: ["./new-smart-samriddhi.component.css"],
    standalone: false
})
export class NewSmartSamriddhiComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  productCat: any;
  productDetails: any;
  moment = moment;

  isToShowProposerDetails: any;
  age: any;
  frequencys: any = ["Yearly", "Monthly"];
  terms: any = [12, 15, 20];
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
  //--------------------Form Controls ----------------------------//

  public smartSmariddhi = new FormGroup(
    {
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage]),
      proposer_dob: new FormControl("", [
        Validators.nullValidator,
        this.valpAge,
      ]),
      proposerGender: new FormControl("Male"),
      policyTerm: new FormControl(12, [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      premiumPayingTerm: new FormControl({ value: 6, disabled: true }),
      sumAssured: new FormControl(12000),
      sumAssuredtext: new FormControl("12,000", [
        Validators.required,
        this.mutipleof,
      ]),
    },
    { validators: [this.validateMaturity, this.validateSumAssured.bind(this)] },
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
      (product: any) => product.productCode == "2P",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.smartSmariddhi.get("dob")?.valueChanges.subscribe((value) => {
      var years = moment
        .duration(moment().diff(moment(value, "DD/MM/YYYY")))
        .years();
        console.log("yyyo",years);

      if (years >= 3 && years < 50) {
        this.age = moment
          .duration(moment().diff(moment(value, "DD/MM/YYYY")))
          .years();
          console.log("yyy",years);
          
       
     } else this.age = null;
      if (years < 18) {
        this.isToShowProposerDetails = true;
        this.smartSmariddhi.controls.proposer_dob.addValidators(this.valpAge);
        this.smartSmariddhi.controls.proposer_dob.updateValueAndValidity();
      } else {
        this.isToShowProposerDetails = false;
        this.smartSmariddhi.controls.proposer_dob.removeValidators(
          this.valpAge,
        );
        this.smartSmariddhi.controls.proposer_dob.updateValueAndValidity();
      }
    });

    this.smartSmariddhi.controls.policyTerm.valueChanges.subscribe((value) => {
      this.smartSmariddhi.controls.premiumPayingTerm.setValue(
        value == 12 ? 6 : value == 15 ? 7 : 10,
      );
    });
  }

  get f() {
    return this.smartSmariddhi.controls;
  }

  valage(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);

    const a = moment();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    const days = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .days();
    const month = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .months();
    if (
      (days < 30 && month == 0 && year == 0) ||
      year > 50 ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { ageErr1: true };
    }
    return null;
  }

  valpAge(control: AbstractControl) {
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const a = moment();
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || isNaN(year) || !inputDate.isValid()) {
      return { pAge: true };
    }
    return null;
  }

  validateMaturity(group: AbstractControl) {
    const policyTerm = group.get("policyTerm")?.value;
     const date = moment(group.get("dob")?.value, "DD/MM/YYYY");
    const year = moment.duration(moment().diff(date)).years();

    const maturity = year + Number(policyTerm);

    if (maturity > 65 || maturity < 18) {
      return { matErr: true };
    } else {
      return null;
    }
  }
 

  validateSumAssured(group: AbstractControl) {
    var sumAssured = group.get("sumAssured")?.value;
    var txt = group.get("sumAssuredtext")?.value;
    var parts = txt.toString().split(",");
    txt = parts.join("");
    if (txt == sumAssured) {
      if (sumAssured < 12000 || sumAssured > 75000) {
        return { sumAssuredErr: true };
      }
    } else {
      if (txt < 12000|| sumAssured > 75000) {
        return { sumAssuredErr: true };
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
      if (numberValue % 1000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  //-------------------- summassured --------------------//

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      // if (numberValue < min || numberValue > max) {
      //   this.f.sumAssuredtext.setValue("12,000");
      //   this.f.sumAssured.setValue(12000);
      // } else {
        this.f.sumAssured.setValue(numberValue);
        this.f.sumAssuredtext.setValue(this.showText(numberValue));
      // }
    } else {
      this.f.sumAssuredtext.setValue("12,000");
      this.f.sumAssured.setValue(12000);
    }
  }

  //Only Number block
  showText(val: any) {
    this.smartSmariddhi.value.sumAssured = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.f.sumAssuredtext.setValue(OnlyNumber);
    return OnlyNumber;
  }

  onSubmit() {
    this.smartSmariddhi.markAllAsTouched();
    if (this.smartSmariddhi.valid) {
      var DOB = this.f.dob.value;
      // var formattedDOB = formatDate(DOB!, 'dd-MMM-yyyy', 'en-US');
      this.age = moment
        .duration(moment().diff(moment(DOB, "DD/MM/YYYY")))
        .years();
      var xmlBodyParam = ` <getPremiumNewSmartSamriddhi5 xmlns="http://tempuri.org/">
      <age>${this.age}</age>
      <gender>${this.f.gender.value}</gender>
      <policyTerm>${this.f.policyTerm.value}</policyTerm>
      <premfreq>${this.f.premiumFrequency.value}</premfreq>
      <premPayingTerm>${
        this.smartSmariddhi.getRawValue().premiumPayingTerm
      }</premPayingTerm>
      <premAmt>${this.f.sumAssured.value}</premAmt>
      <IsBackdate></IsBackdate>
      <Backdate></Backdate>
      <IsMines></IsMines>
      <KFC>false</KFC>
      </getPremiumNewSmartSamriddhi5>`;
      this.apiServ.callServiceHits("getPremiumNewSmartSamriddhi5", "", "");

      this.formInputsByUser = {
        age: this.age,
        gender: this.f.gender.value,
        premiumFrequency: this.f.premiumFrequency.value,
        policyTerm: this.f.policyTerm.value,
        premiumPayingTerm: this.smartSmariddhi.getRawValue().premiumPayingTerm,
        premiumAmount: this.f.sumAssured.value,
        quotationNumber: "",
        LaDOB: moment(this.f.dob.value).format("DD-MM-yyyy"),
        PlanName: this.productDetails.productName,
        ProposerDOB: moment(this.f.proposer_dob.value).format("DD-MM-yyyy"),
        proposer_age: moment
          .duration(
            moment().diff(moment(this.f.proposer_dob.value, "DD/MM/YYYY")),
          )
          .years(),
        proposer_gender: this.f.proposerGender.value,
        BasicSA: "0",
        TotalPremAmt: this.f.sumAssured.value,
        Frequency: this.f.premiumFrequency.value,
        PolicyTerm: this.f.policyTerm.value,
        PremPayingTerm: this.smartSmariddhi.getRawValue().premiumPayingTerm,
        PlanCode: "2P",
        KFC: "N",
        userType: "",
      };

      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.newSmartSamridhi,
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
    this.smartSmariddhi.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
