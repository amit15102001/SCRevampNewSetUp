import {
  Component,
  EventEmitter,
  HostListener,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { Router } from "@angular/router";
import { SaralJeevanBimaProperties } from "./saral-jeevan-bima-properties";
import moment from "moment";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
import { NgForm } from "@angular/forms";
@Component({
  selector: "app-saral-jeevan-bima",
  templateUrl: "./saral-jeevan-bima.component.html",
  styleUrls: ["./saral-jeevan-bima.component.css"],
  standalone: false,
})
export class SaralJeevanBimaComponent implements OnInit {
  moment = moment;
  policyTermList!: string[];

  productDetails: any | undefined;
  uinNum: any | undefined;
  product_Name: any | undefined;

  policyListElement: any;
  policyTerm: any;
  premiumFrequencListElement: any | undefined;
  premiumFrequency: any;
  paymentOptionListElement: any;
  premiumPaymentOption: any;
  premiumPaymentTerm: any;
  payingTermElement: any;
  Yes: any;
  No: any;

  gender = "Male";
  genderErrId = "";
  ageErrId = "";
  dob: any;
  sumAssured: any;
  maturityAgeErrId = "";
  policyTermErrId = "";
  sumAssuredErrId = "";
  staffDiscount: boolean = false;

  date: any; // rename var to date
  keralaResident: any;
  premiumFrequencyDivId = false;
  premiumPaymentTermDivId = false;
  saSlider: any = 500000; // move to properties
  // formInputsByUser: any;
  dob1: any;
  productCode: any;
  popUpDiv = false;
  keralaResidentDiv = false;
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
  @ViewChild("picker") picker: any;
  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;
  @ViewChild('saralJeevanBimaForm') saralJeevanBimaForm!: NgForm;

  constructor(
    public stringConstantService: StringConstantService,
    public router: Router,
    public deviceVerificationService: DeviceVerificationService,
    public apiServiceService: ApiServiceService,
    public serviceListService: ServiceListService,
    private premiumCalculatorService: PremiumCalculatorService,
    private productData: ProductDataService
  ) {}

  ngAfterViewInit() {
    this.saralJeevanBimaForm.form.valueChanges?.subscribe(() => {
      this.onFormChange();
    });
  }

  saralJeevanProp: SaralJeevanBimaProperties = new SaralJeevanBimaProperties();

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
  ngOnInit(): void {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.initializeData();
    this.initArrayList();
    this.commaSeperator();
  }

  initializeData() {
    this.productData.allProductList.forEach((category: any) => {
      this.productDetails = category.products.filter((product: any) => {
        return product.productCode === this.saralJeevanProp.product_code;
      });
    });

    this.productDetails =
      this.productDetails.length > 0 ? this.productDetails[0] : {};
    this.product_Name = this.productDetails.productName;
    this.uinNum = this.productDetails.uinNumber;
    this.productCode = this.productDetails.productCode;
  }

  initArrayList() {
    this.premiumPaymentOption =
      this.saralJeevanProp.premiumPaymentOptionList[0];

    this.premiumFrequency = this.saralJeevanProp.premiumFrequencyList[0];

    this.policyTermList = new Array<string>();
    for (
      let i = this.saralJeevanProp.minPolicyTermLimit;
      i <= this.saralJeevanProp.maxPolicyTermLimit;
      i++
    ) {
      this.policyTermList.push(i.toString());
    }

    this.policyTerm = parseInt(this.policyTermList[0]);

    this.premiumPaymentTerm = this.saralJeevanProp.premiumPaymentTermList[0];

    this.sumAssured = this.saSlider;
  }

  onPaymentOptionChange() {
    if (this.premiumPaymentOption === "Single") {
      this.premiumPaymentTermDivId = false;
    } else if (this.premiumPaymentOption === "Regular") {
      this.premiumFrequencyDivId = true;
      this.premiumPaymentTermDivId = false;
    } else if (this.premiumPaymentOption === "LPPT") {
      this.premiumFrequencyDivId = true;
      this.premiumPaymentTermDivId = true;
    }
  }

  onChangeSASlider() {
    this.sumAssured = this.saSlider;
  }

  calculateAge(bday: any) {
    bday = moment(bday, "DD/MM/YYYY");
    var age = moment().diff(bday, "years");
    if (
      age < this.saralJeevanProp.minAgeLimit ||
      age > this.saralJeevanProp.maxAgeLimit
    ) {
      this.ageErrId = this.stringConstantService.getAgeLimitErr(
        this.saralJeevanProp.minAgeLimit,
        this.saralJeevanProp.maxAgeLimit
      );
      return false;
    }
    if (Number.isNaN(age) || age == undefined) {
      this.ageErrId = this.stringConstantService.getAgeLimitErr(
        this.saralJeevanProp.minAgeLimit,
        this.saralJeevanProp.maxAgeLimit
      );

      return false;
    }
    this.ageErrId = "";
    return age;
  }

  validatePolicyTerm() {
    const age = moment().diff(this.dob, "years");
    if (Number(this.policyTerm) + age > 70) {
      this.maturityAgeErrId = this.stringConstantService.getMaturityAgeErr(
        this.saralJeevanProp.maturityAge
      );
      return false;
    }
    this.maturityAgeErrId = "";
    return true;
  }

  generateQuotationNumber(productCode: any) {
    return new Promise((resolve, reject) => {
      let quotationNumber = "";

      resolve(quotationNumber);
    }).catch((error) => {
      alert("plese try again");
    });
  }

  validatForm() {
    // this.onFormChange()
    if (
      this.validateGender() &&
      this.calculateAge(this.dob) &&
      this.validatePolicyTerm() &&
      this.valPremiumPayingTerm() &&
      this.validateSumAssured()
    ) {
      this.ApiCall();
    }
  }

  ApiCall() {
    let serviceName = this.serviceListService.apiNameList.saralJeevanBima;

    var ppt = "";
    if (this.premiumPaymentOption == "Single") {
      ppt = "1";
    } else if (this.premiumPaymentOption == "Regular") {
      ppt = this.policyTerm;
    } else {
      ppt = this.premiumPaymentTerm;
    }

    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <staff>${this.staffDiscount}</staff>
        <age>${this.calculateAge(this.dob)}</age>
        <gender>${this.gender}</gender>
        <PremiumPaymentTerm>${ppt}</PremiumPaymentTerm>
        <policyTerm>${this.policyTerm}</policyTerm>
        <premfreq>${this.premiumPaymentOption == "Regular" || this.premiumPaymentOption == "LPPT" ? this.premiumFrequency : "Single"}</premfreq>
        <PremiumPayOption>${this.premiumPaymentOption}</PremiumPayOption>
        <sumAssured>${this.getSumAssured()}</sumAssured>
        <IsBackdate>false</IsBackdate>
        <Backdate></Backdate>
        <IsMines>false</IsMines>

        <KFC>false</KFC>
        </${serviceName}>`;

    this.formInputsByUser = {
      staff_discount: this.staffDiscount,
      proposerName: this.fName() + " " + this.MName() + " " + this.LName(),
      age: this.calculateAge(this.dob),
      gender: this.gender,
      policyTerm: this.policyTerm,
      premiumFrequency:
        this.premiumPaymentOption == "Single"
          ? "Single"
          : this.premiumFrequency,
      sumAssured: this.getSumAssured(),
      PremiumPaymentTerm: ppt,
      premiumPaymentOption: this.premiumPaymentOption,
      premfreq:
        this.premiumPaymentOption == "Single"
          ? "Single"
          : this.premiumFrequency,
      quotationNumber: "",
      staffDiscount: this.staffDiscount,
      CustTitle: this.getTitle(),
      CustFirstName: this.fName(),
      CustMiddleName: this.MName(),
      CustLastName: this.LName(),
      CustMobile: this.getMobileNo(),
      CustEmailID: this.getEmail(),
      LaDOB: this.dob,
      ProposerDOB: "",
      BasicSA: this.getSumAssured(),
      PolicyTerm: this.policyTerm,
      KFC: this.getIsKeralaResident(),
    };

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
      });
  }

  onFormChange() {
    if (this.showSuccess) {
      this.obj.showSuccess = false;
      this.productObject.emit(this.obj);
    }
  }

  validateGender() {
    if (
      this.gender != "Female" &&
      this.gender != "Male" &&
      this.gender != "Third Gender"
    ) {
      this.genderErrId = this.stringConstantService.genderError;
      return false;
    } else {
      this.genderErrId = "";
      return true;
    }
  }

  valPremiumPayingTerm() {
    if (this.premiumPaymentOption == "LPPT") {
      if (this.premiumPaymentTerm == 5) {
        if (this.policyTerm < 10) {
          this.policyTermErrId = this.stringConstantService.getPolicyTermError(
            this.premiumPaymentTerm,
            this.saralJeevanProp.minPTForPpt5,
            this.saralJeevanProp.minPTForPpt10,
            this.saralJeevanProp.maxPolicyTermLimit
          );
          return false;
        }
      } else if (this.premiumPaymentTerm == 10) {
        if (this.policyTerm < 15) {
          this.policyTermErrId = this.stringConstantService.getPolicyTermError(
            this.premiumPaymentTerm,
            this.saralJeevanProp.minPTForPpt5,
            this.saralJeevanProp.minPTForPpt10,
            this.saralJeevanProp.maxPolicyTermLimit
          );
          return false;
        }
      }
      this.policyTermErrId = "";
    }
    return true;
  }

  validateSumAssured() {
    let errorFlag = "";
    var sumAssured = this.getSumAssured();
    if (isNaN(sumAssured) || sumAssured === undefined || sumAssured === null) {
      //sumAssured === ''
      errorFlag = "nullOrMinSA";
      this.sumAssuredErrId = this.stringConstantService.getSumAssuredErr(
        errorFlag,
        this.saralJeevanProp.minLimitOfSumAssured,
        this.saralJeevanProp.SAMultiple
      );
      return false;
    } else if (sumAssured < this.saralJeevanProp.minLimitOfSumAssured) {
      errorFlag = "nullOrMinSA";
      this.sumAssuredErrId = this.stringConstantService.getSumAssuredErr(
        errorFlag,
        this.saralJeevanProp.minLimitOfSumAssured,
        this.saralJeevanProp.SAMultiple
      );
      return false;
    } else if (sumAssured % 50000 !== 0) {
      errorFlag = "multipleSA";
      this.sumAssuredErrId = this.stringConstantService.getSumAssuredErr(
        errorFlag,
        this.saralJeevanProp.minLimitOfSumAssured,
        this.saralJeevanProp.SAMultiple
      );

      return false;
    } else {
      this.sumAssuredErrId = "";
    }

    var temp = this.sumAssured;
    const sa = temp.replaceAll(",", ""); // no need to sa, adjust here

    this.saSlider = String(sa);
    return true;
  }

  commaSeperator() {
    this.sumAssured = Number(this.sumAssured).toLocaleString("en-IN");
  }

  getEmail() {
    return "";
  }

  getConfirmEmail() {
    return "";
  }

  getMobileNo() {
    return "";
  }

  getSumAssured() {
    var sum = this.sumAssured;
    sum = sum.toString().replace(/,/g, "");
    sum = Number(sum);
    return parseInt(sum, 10);
  }

  // getIsstaffDiscount() {
  //   this.staffDiscount = this.staffDiscount == "tr" ? true : false;
  //   return this.staffDiscount;
  // }

  getIsKeralaResident() {
    this.keralaResident = this.keralaResident == "Yes" ? true : false;
    return this.keralaResident;
  }

  fName() {
    return "";
  }

  MName() {
    return "";
  }

  LName() {
    return "";
  }

  getTitle() {
    return "";
  }
  
  showDatePicker() {
    let self = this;
    setTimeout(() => {
      self.picker.open();
    }, 50);
  }
  formatDates(input: any) {
    var dob = input?.target?.value;
    if (input.key == "Backspace") {
      dob = dob;
    } else {
      dob = dob.replaceAll(/[a-zA-Z]/g, "");
      if (dob?.length >= 2 && dob?.length < 5) {
        dob = dob.replaceAll("/", "");
        var date = dob.slice(0, 2);
        var month = dob.length > 2 ? dob.slice(2) : "";
        if (Number(date) <= 31 && Number(date) >= 1) dob = date + "/" + month;
        else dob = "";
      } else if (dob?.length >= 5 && dob?.length < 7) {
        var month = dob.split("/");
        // var year = ""
        if (month.length == 3) year = month[2];
        else year = dob.length > 5 ? month[1].slice(2) : "";
        month[1] = month[1].slice(0, 2);
        if (!(month[0] <= 31)) dob = "";
        else if (Number(month[1]) >= 1 && Number(month[1]) <= 12)
          dob = month[0] + "/" + month[1] + "/" + year;
        else dob = month[0] + "/";
      } else if (dob?.length <= 10 && dob?.length >= 7) {
        var year = dob.split("/");
        if (!(year[1] <= 12)) dob = year[0] + "/";
        else if (
          !(
            year[2] >= 1900
          ) &&
          dob.length == 10
        ) {
          dob = year[0] + "/" + year[1] + "/";
        } else if (/[a-zA-Z]/g.test(year[2])) {
          dob = year[0] + "/" + year[1] + "/";
        }

        let date = moment(dob, "DD/MM/YYYY");
        if (date == moment()) {
          dob = "";
        }
      } else if (/[a-zA-Z]/g.test(dob)) dob = "";
      {
        let date = moment(dob, "DD/MM/YYYY");
        if (date == moment()) {
          dob = "";
        } else if (/[a-zA-Z]/g.test(dob)) dob = "";
      }
    }

    this.dob = dob;
  }

  onDateKeyPress(event: KeyboardEvent) {
    const allowed = /^[0-9/]$/; // allow only digits and separators

    if (!allowed.test(event.key)) {
      event.preventDefault();  // block letters, special chars, spaces
    }
  }

  onDatePaste(event: ClipboardEvent) {
    const pasteData = event.clipboardData?.getData('text') ?? '';

    if (!/^[0-9/-]+$/.test(pasteData)) {
      event.preventDefault(); // block invalid paste
    }
  }
}
