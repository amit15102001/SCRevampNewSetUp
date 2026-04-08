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
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";

@Component({
  selector: "app-smart-platina-assure",
  templateUrl: "./smart-platina-assure.component.html",
  styleUrls: ["./smart-platina-assure.component.css"],
  standalone: false
})
export class SmartPlatinaAssureComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  moment = moment;
  formheader: any;
  age: any;
  childage: any;
  proposerAge: any;
  rqdob: any;
  year: any;
  month: any;
  ageErrId: any;
  parentAgeErrId: any;
  isLAMinor: any;
  OnlyNumber: any;
  AnnPre: any = 50000;
  minRiderSA = 50000;
  policyTermOptionList: [];
  adbRiderTermId: any;
  adbSumAssuredErrorId: any;
  appdbTermErrId: any;
  appdbSumAssuredErrorId: any;
  appdbRiderTermList: any[];
  adbRiderTermList: any[];
  maxvalue: any;
  riderSAMax: any;
  showSuccess: boolean = false;
  successJson: any;
  formInputsByUser: any;
  currentSlide: number = 0;
  showScrollToTop = false; // Keeps track of the current slide
  obj: any;
  productCat: any;
  productDetails: any;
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
    private productData: ProductDataService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    public deviceVerificationService: DeviceVerificationService,
  ) { }

  public SmartPlatinaAssureForm = new FormGroup(
    {
      staff_discount: new FormControl("false", Validators.required),
      gender: new FormControl("Male", Validators.required),
      dob: new FormControl("", [Validators.required, this.valage]),
      plan: new FormControl("Option A (Endowment Option)", [
        Validators.required,
      ]),
      policyTerm: new FormControl(15, [Validators.required]),
      premiumFrequency: new FormControl("Yearly"),
      premiumPayingTerm: new FormControl({ value: 7, disabled: true }, [
        Validators.required,
      ]),
      proposerDOB: new FormControl("", [
        Validators.nullValidator,
        this.valPAge,
      ]),
      annPremiumText: new FormControl("50,000", [
        Validators.required,
        this.mutipleof,
      ]),
      proposerGender: new FormControl("Male"),
      annPremium: new FormControl(50000),
      showADB: new FormControl(false),
      ADBTerm: new FormControl(7),
      ADBSA: new FormControl(),
      showAPPDB: new FormControl(false),
      APPDBTerm: new FormControl(7),
      APPDBSA: new FormControl(),
    },
    {
      validators: [
        this.maturityValidation,
        this.validateADBTermRider.bind(this),
        this.validateAPPDTermRider.bind(this),
        this.validateADBRiderSumAssured.bind(this),
        this.validateAPPDBRiderSumAssured.bind(this),
      ],
    },
  );

  isMobile: any;

  ngOnInit() {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Savings Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "2K",
    )[0];
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    let maturityLimit =
      this.age + this.SmartPlatinaAssureForm.get("policyTerm");
    this.SmartPlatinaAssureForm.get("annPremiumText")?.valueChanges.subscribe(
      (response: any) => {
        //removing commas from number
        let parts = response.toString().split(",");
        let val = parts.join("");

        //Min max logic
        if (!isNaN(Number(val))) {
          let numberValue = Number(val);

          if (numberValue < 50000 || numberValue > 500000000) {
            this.OnlyNumber = "50,000";
            this.AnnPre = 50000;
          } else {
            this.AnnPre = numberValue;
          }
        } else {
          this.OnlyNumber = "50,000";
          this.AnnPre = 50000;
        }
      },
    );

    this.SmartPlatinaAssureForm.get("dob")?.valueChanges.subscribe(
      (response: any) => {
        console.log("dob:", response);
        const inputDate = moment(response, "DD/MM/YYYY", true);
        this.age = moment().diff(moment(response, "DD/MM/YYYY"), "years");
        const a = moment();
        const year = moment
          .duration(a.diff(moment(response, "DD/MM/YYYY")))
          .years();
        const days = moment
          .duration(a.diff(moment(response, "DD/MM/YYYY")))
          .days();
        const month = moment
          .duration(a.diff(moment(response, "DD/MM/YYYY")))
          .months();
        if (
          ((days < 30 && month == 0 && year == 0) ||
            (year < 18 && year >= 0)) &&
          inputDate.isValid()
        ) {
          this.isLAMinor = "Show";
          this.SmartPlatinaAssureForm.controls.proposerDOB.addValidators(
            this.valPAge,
          );
          this.SmartPlatinaAssureForm.controls.proposerDOB.updateValueAndValidity();
        } else {
          this.isLAMinor = "";
          this.SmartPlatinaAssureForm.controls.proposerDOB.removeValidators(
            this.valPAge,
          );
          this.SmartPlatinaAssureForm.controls.proposerDOB.updateValueAndValidity();
        }
      },
    );

    this.SmartPlatinaAssureForm.get("proposerDOB")?.valueChanges.subscribe(
      (response: any) =>
      (this.proposerAge = moment().diff(
        moment(response, "DD/MM/YYYY"),
        "years",
      )),
    );

    this.SmartPlatinaAssureForm.get("policyTerm")?.valueChanges.subscribe(
      (response: any) => {
        this.SmartPlatinaAssureForm.controls.premiumPayingTerm.setValue(
          response == 15 ? 7 : 10,
        );
        response = parseInt(response);
        this.SmartPlatinaAssureForm.patchValue({
          ADBTerm: this.SmartPlatinaAssureForm.get("premiumPayingTerm")?.value,
          APPDBTerm:
            this.SmartPlatinaAssureForm.get("premiumPayingTerm")?.value,
        });
      },
    );

    this.SmartPlatinaAssureForm.get("showADB")?.valueChanges.subscribe(
      (value) => {
        if (value == true) {
          this.SmartPlatinaAssureForm.get("ADBSA")?.addValidators(
            Validators.required,
          );
        } else {
          this.SmartPlatinaAssureForm.get("ADBSA")?.clearValidators();
        }
      },
    );

    this.SmartPlatinaAssureForm.get("showAPPDB")?.valueChanges.subscribe(
      (value) => {
        if (value == true) {
          this.SmartPlatinaAssureForm.get("APPDBSA")?.addValidators(
            Validators.required,
          );
        } else {
          this.SmartPlatinaAssureForm.get("APPDBSA")?.clearValidators();
        }
      },
    );

    //   this.onADBRiderUpdateTerm();
    //   this.onATPDBRiderUpdateTerm();
  }

  get f() {
    return this.SmartPlatinaAssureForm.controls;
  }

  valage(control: AbstractControl) {
    const a = moment();
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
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
      year > 60 ||
      year == null ||
      isNaN(year) ||
      !inputDate.isValid()
    ) {
      return { ageErr1: true };
    }
    return null;
  }

  valPAge(control: AbstractControl) {
    const a = moment();
    const inputDate = moment(control.value, "DD/MM/YYYY", true);
    const year = moment
      .duration(a.diff(moment(control.value, "DD/MM/YYYY")))
      .years();
    if (year < 18 || year > 100 || isNaN(year) || !inputDate.isValid()) {
      return { pAge: true };
    }
    return null;
  }

  mutipleof(control: AbstractControl) {
    //removing commas from number
    let parts = control.value.toString().split(",");
    let val = parts.join("");
    //Min max logic
    if (!isNaN(Number(val))) {
      let numberValue = Number(val);
      if (numberValue % 1000 != 0) {
        return { multipleErr: true };
      }
      return null;
    }
    return { invalidInput: true };
  }

  maturityValidation(group: AbstractControl) {
    const date = group.get("dob")?.value;
    const year = moment
      .duration(moment().diff(moment(date, "DD/MM/YYYY")))
      .years();
    const term = group.get("policyTerm")?.value;
    let maturityAge = year + Number(term);

    if (maturityAge < 18 || maturityAge > 75) {
      return { maturityAgeErrId: true };
    }
    return null;
  }

  //---------------Start AnnualPermium Logic -----------------------//
  minmax(val: any, min: any, max: any) {
    //removing commas from number
    let parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      let numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.f.annPremiumText.setValue("50,000");
        this.f.annPremium.setValue(min);
      } else {
        this.f.annPremium.setValue(numberValue);
        this.f.annPremiumText.setValue(this.showText(numberValue));
      }
    } else {
      this.f.annPremiumText.setValue("50,000");
      this.f.annPremium.setValue(min);
    }
  }

  //Only Number block
  showText(val: any) {
    this.SmartPlatinaAssureForm.value.annPremium = val;
    let parts = val.toString().split(".");
    let len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    let str1 = parts[0].substring(len - 3, len);
    let str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    let OnlyNumber = str2.concat("," + str1);
    this.f.annPremiumText.setValue(OnlyNumber);

    return OnlyNumber;
  }

  validateADBTermRider(form: AbstractControl): { [s: string]: boolean } | null {
    if (
      form?.get("ADBTerm")?.value > form?.get("policyTerm")?.value ||
      form?.get("ADBTerm")?.value < form?.get("premiumPayingTerm")?.value
    ) {
      // console.log('inside if')
      this.adbRiderTermId = `Minimum and maximum term for ADB ${form?.get("premiumPayingTerm")?.value
        } and ${form?.get("policyTerm")?.value}  years.`;
      return { adbRiderTermIds: true };
    }
    return null;
  }

  validateAPPDTermRider(
    form: AbstractControl,
  ): { [s: string]: boolean } | null {
    let ADBTerm = form?.get("APPDBTerm")?.value,
      policyTerm = form?.get("policyTerm")?.value,
      PPT = form?.get("premiumPayingTerm")?.value;

    if (ADBTerm > policyTerm || ADBTerm < PPT) {
      this.appdbTermErrId = `Minimum and maximum term for APPDB ${PPT} and ${policyTerm}  years.`;
      return { appdbTermErrIds: true };
    }
    return null;
  }

  validateADBRiderSumAssured(group: AbstractControl) {
    if (group.value.showADB) {
      let adbSumAssured = group.get("ADBSA")?.value;
      let sumAssured = group.get("annPremium")?.value;
      let PPT = group.get("premiumPayingTerm")?.value;
      let maturityFactor: number = this.getMaturityFactor();

      let maxSumassured = Math.min(
        maturityFactor * PPT * sumAssured * 3,
        20000000,
      );

      if (
        isNaN(adbSumAssured) ||
        adbSumAssured === undefined ||
        adbSumAssured === null ||
        adbSumAssured === ""
      ) {
        this.adbSumAssuredErrorId = `Please enter ADB Rider Sum Assured.`;
        return { adbSumAssuredErrorId: true };
      } else if (
        adbSumAssured < this.minRiderSA ||
        adbSumAssured > maxSumassured
      ) {
        this.adbSumAssuredErrorId = `Enter Sum assured for ADB Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(this.minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxSumassured,
        )}.`;
        return { adbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateAPPDBRiderSumAssured(group: AbstractControl) {
    if (group.value.showAPPDB) {
      let appdbSumAssured = group.get("APPDBSA")?.value;
      let sumAssured = group.get("annPremium")?.value;
      let PPT = group.get("premiumPayingTerm")?.value;
      let maturityFactor: number = this.getMaturityFactor();
      let maxSumassured = Math.min(maturityFactor * PPT * sumAssured, 15000000);

      if (
        appdbSumAssured === undefined ||
        appdbSumAssured === null ||
        appdbSumAssured === ""
      ) {
        this.appdbSumAssuredErrorId = `Please enter APPD Rider Sum Assured.`;
        return { appdbSumAssuredErrorId: true };
      } else if (
        appdbSumAssured < this.minRiderSA ||
        appdbSumAssured > maxSumassured
      ) {
        this.appdbSumAssuredErrorId = `Enter Sum assured for APPD Rider between ${new Intl.NumberFormat(
          "en-IN",
        ).format(this.minRiderSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxSumassured,
        )}.`;
        return { appdbSumAssuredErrorId: true };
      }
    }
    return null;
  }

  validateRiderSA = (control: AbstractControl) => {
    const sumAssured = control.value;

    if (sumAssured === undefined || sumAssured === null || sumAssured === "") {
      return { sumAssuredErrorId: true };
    }

    if (sumAssured < this.minRiderSA || sumAssured > this.riderSAMax) {
      return { sumAssuredErrorId: true };
    }

    // ✅ VALID CASE
    return null;
  };

  // validateRiderSA = (control: AbstractControl) => {
  //   let sumAssured = control.value;

  //   if (sumAssured === undefined || sumAssured === null || sumAssured === "") {
  //     // this.sumAssuredErrorId = `Please enter APPDB Rider Sum Assured.`;
  //     return { sumAssuredErrorId: true };
  //   } else if (sumAssured < this.minRiderSA || sumAssured > this.riderSAMax) {
  //     return { sumAssuredErrorId: true };
  //   }
  // };

  getMaturityFactor(): number {
    let ppt = this.SmartPlatinaAssureForm?.getRawValue()?.premiumPayingTerm;
    let age = this.SmartPlatinaAssureForm?.value?.dob
      ? moment
        .duration(
          moment().diff(
            moment(this.SmartPlatinaAssureForm?.value?.dob, "DD/MM/YYYY"),
            "years",
          ),
        )
        .years()
      : 0;
    let maturityFactor;

    if (ppt == 7) {
      if (age <= 17) {
        maturityFactor = 1.2;
      } else if (age <= 40) {
        maturityFactor = 1.2;
      } else if (age <= 50) {
        maturityFactor = 1.1;
      } else if (age <= 55) {
        maturityFactor = 1;
      } else if (age <= 60) {
        maturityFactor = 0.9;
      } else {
        maturityFactor = 1;
      }
    } else if (ppt == 10) {
      if (age <= 17) {
        maturityFactor = 1.45;
      } else if (age <= 40) {
        maturityFactor = 1.45;
      } else if (age <= 50) {
        maturityFactor = 1.35;
      } else if (age <= 55) {
        maturityFactor = 1.25;
      } else if (age <= 60) {
        maturityFactor = 1; // NA
      } else {
        maturityFactor = 1;
      }
    } else {
      maturityFactor = 1;
    }

    return maturityFactor;
  }

  //---------------end Annual Premium Logic -----------------------//

  api: any;
  onSubmit() {
    this.SmartPlatinaAssureForm.markAllAsTouched();
    if (this.SmartPlatinaAssureForm.status == "VALID") {
      let xmlBodyParam = `<getPremiumSmartPlatinaAssure8 xmlns="http://tempuri.org/">
                            <isStaff>${this.SmartPlatinaAssureForm.value.staff_discount
        }</isStaff>
                            <age>${this.age}</age>
                            <gender>${this.SmartPlatinaAssureForm.value.gender
        }</gender>
                            <policyTerm>${this.SmartPlatinaAssureForm.value.policyTerm
        }</policyTerm>
                            <premfreq>${this.SmartPlatinaAssureForm.value.premiumFrequency
        }</premfreq>
                            <premAmt>${this.AnnPre}</premAmt>
                            <IsBackdate>false</IsBackdate>
                            <Backdate></Backdate>
                            <IsMines>false</IsMines>
                            <KFC>false</KFC>
                            <isADB>${this.SmartPlatinaAssureForm.value.showADB
        }</isADB>
                            <ADBTerm>${this.SmartPlatinaAssureForm.value.showADB
          ? this.SmartPlatinaAssureForm.value.ADBTerm
          : 0
        }</ADBTerm>
                            <ADB_SA>${this.SmartPlatinaAssureForm.value.showADB
          ? this.SmartPlatinaAssureForm.value.ADBSA
          : 0
        }</ADB_SA>
                            <isAPPDB>${this.SmartPlatinaAssureForm.value.showAPPDB
        }</isAPPDB>
                            <APPDBTerm>${this.SmartPlatinaAssureForm.value.showAPPDB
          ? this.SmartPlatinaAssureForm.value.APPDBTerm
          : 0
        }</APPDBTerm>
                            <APPDB_SA>${this.SmartPlatinaAssureForm.value.showAPPDB
          ? this.SmartPlatinaAssureForm.value.APPDBSA
          : 0
        }</APPDB_SA>
                          </getPremiumSmartPlatinaAssure8>`;

      this.formInputsByUser = {
        age: this.age,
        gender: this.SmartPlatinaAssureForm.value.gender,
        premiumFrequency: this.SmartPlatinaAssureForm.value.premiumFrequency,
        policyTerm: this.SmartPlatinaAssureForm.value.policyTerm,
        premiumPayingTerm:
          this.SmartPlatinaAssureForm.getRawValue().premiumPayingTerm,
        premiumAmount: this.SmartPlatinaAssureForm.value.annPremium,
        staffDiscount: this.SmartPlatinaAssureForm.value.staff_discount,
        LaDOB: this.SmartPlatinaAssureForm.value.dob,
        PlanName: "SBI Life- Smart Platina Assure",
        ProposerDOB: this.SmartPlatinaAssureForm.value.proposerDOB
          ? this.SmartPlatinaAssureForm.value.proposerDOB
          : "",
        proposerAge: this.SmartPlatinaAssureForm.value.proposerDOB
          ? moment
            .duration(
              moment().diff(moment(this.f.proposerDOB.value, "DD/MM/YYYY")),
            )
            .years()
          : "",
        sumAssured: this.SmartPlatinaAssureForm.value.annPremium,
        viewOfADBRiderOption: this.SmartPlatinaAssureForm.value.showADB,
        adbRiderDetails: {
          adbTerm: this.SmartPlatinaAssureForm.value.ADBTerm,
          adbSumAssured: this.SmartPlatinaAssureForm.value.ADBSA,
        },
        viewOfappdbiderOption: this.SmartPlatinaAssureForm.value.showAPPDB,
        appdbRiderDetails: {
          appdbTerm: this.SmartPlatinaAssureForm.value.APPDBTerm,
          appdbSumAssured: this.SmartPlatinaAssureForm.value.APPDBSA,
        },
      };

      let inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      this.premCalc
        .calculatePremiumAPICall(
          inputObj,
          this.servList.apiNameList.smartPlatinaAssure,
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
    this.SmartPlatinaAssureForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }
}
