import { formatCurrency } from "@angular/common";
import {
  Component,
  OnInit,
  ViewChild,
  EventEmitter,
  HostListener,
  Output,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
} from "@angular/forms";
import moment from "moment";
import { RinnRakshaProperties } from "../rinn-raksha/rin-raksha-properties";
import { NewrinrakshaservService } from "../newrinrakshaserv.service";
import { ProductDataService } from "../../../../shared/app-string/product-data.service";
import { ServiceListService } from "../../../../shared/app-string/service-list.service";
import { DisplayPopUpComponent } from "../../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../../shared/services/device-verification/device-verification.service";
import { PremiumCalculatorService } from "../../../services/premium-calculator/premium-calculator.service";

@Component({
  selector: "app-new-rin-raksha",
  standalone: false,
  templateUrl: "./new-rin-raksha.component.html",
  styleUrl: "./new-rin-raksha.component.css",
})
export class NewRinRakshaComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  productCat: any;
  productDetails: any;
  moment = moment;
  productName: any;
  productCode: any;
  uin: any;
  showSuccess: boolean = false;
  successJson: any;
  showEmiResult = false;
  showEmiResultforsurkha = false;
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

  constructor(
    public pdfService: NewrinrakshaservService,
    private premCalc: PremiumCalculatorService,
    private servList: ServiceListService,
    private productData: ProductDataService,
    public deviceVerificationService: DeviceVerificationService,
    // public productemi:ProductemiService
  ) {}

  rinnData = new RinnRakshaProperties();

  interestRateList: any;
  coBorrowerList: any;

  public rinnRakshaForm = new FormGroup(
    {
      staff_discount: new FormControl("false"),
      planType: new FormControl("Single"),
      loanType: new FormControl("Home Loan"),
      loanSubCat: new FormControl("Personal Loan"),
      membershipDate: new FormControl(
        moment().format("YYYY-MM-DD"),
        Validators.required,
      ),
      disbursementDate: new FormControl(
        moment().format("YYYY-MM-DD"),
        Validators.required,
      ),
      loanAmount: new FormControl(0, [Validators.required]),
      txtLoanAmountText: new FormControl("0"),
      loanTerm: new FormControl(0),
      interestRate: new FormControl(),
      surkshaInterestRate: new FormControl(),
      coverInterestRate: new FormControl(),
      Moratorium: new FormControl("false"),
      moratoriumPeriod: new FormControl(3),
      interestPayment: new FormControl("No"),
      coBorrowerOption: new FormControl("Only Primary Borrower"),
      coBorrsecondaryBorrowerDOBrm: new FormControl(""),
      option: new FormControl("1"),
      firstBorrowerLoanShare: new FormControl(0),
      secondBorrowerLoanShare: new FormControl(0),
      thirdBorrowerLoanShare: new FormControl(0),
      premiumPaid: new FormControl("Bank"),
      premiumFreqMode: new FormControl("Single"),
      primaryBorrowerDOB: new FormControl("", Validators.required),
      secondaryBorrowerDOB: new FormControl(""),
      thirdBorrowerDOB: new FormControl(""),
      emi: new FormControl(0),
      totalInterest: new FormControl(0),
      totalPayment: new FormControl(0),
      emiforsurksha: new FormControl(0),
      totalPaymentforsurksha: new FormControl(0),
      totalInterestforsurksha: new FormControl(0),
    },
    {
      validators: [
        this.validateLoanAmount.bind(this),
        this.valdisburstmentMembershipdate.bind(this),
        this.validateBorrowerAge.bind(this),
        this.validateLoanTerm.bind(this),
        this.validateMoratoriumPeriod.bind(this),
        this.valBorrowerLoanShare.bind(this),
      ],
    },
  );

  //-------------------------------------Validations ----------------------------//
  divErrLoanAmt: any;
  validateLoanAmount(group: AbstractControl) {
    let loanType = group.get("loanType")?.value;
    let loanAmount = group.get("loanAmount")?.value;
    let planType = group.get("planType")?.value;
    if (planType == "Single") {
      if (loanAmount == 0) {
        this.divErrLoanAmt = "Please enter Loan Amount";
        return { errLoanAmt: true };
      } else if (loanType === "Home Loan" && loanAmount < 10000) {
        this.divErrLoanAmt = `Please enter valid Loan Amount(Min. limit is Rs.10,000)`;
        return { errLoanAmt: true };
      } else if (loanType === "Personal Loan") {
        let loanSubType = group.get("loanSubCat")?.value;
        if (loanSubType === "Mortgage Loan") {
          if (
            loanAmount < this.rinnData.minPersonalLoanEquityMortage ||
            loanAmount > this.rinnData.maxPersonalLoanMortage
          ) {
            this.divErrLoanAmt = `Please enter Loan Amount in the range of ${formatCurrency(this.rinnData.minPersonalLoanEquityMortage, "en-IN", "₹ ", "", "1.2-2")} to
            ${formatCurrency(this.rinnData.maxPersonalLoanMortage, "en-IN", "₹ ", "", "1.2-2")}`;
            return { errLoanAmt: true };
          }
        } else if (loanSubType === "Personal Loan") {
          if (
            loanAmount < this.rinnData.minLoanAmt ||
            loanAmount > this.rinnData.maxPersonalLoan
          ) {
            this.divErrLoanAmt = `Please enter Loan Amount in the range of ${formatCurrency(this.rinnData.minLoanAmt, "en-IN", "₹ ", "", "1.2-2")} to ${formatCurrency(this.rinnData.maxPersonalLoan, "en-IN", "₹ ", "", "1.2-2")}`;
            return { errLoanAmt: true };
          }
        } else if (loanSubType === "Home Loan Equity") {
          if (
            loanAmount < this.rinnData.minPersonalLoanEquityMortage ||
            loanAmount > this.rinnData.maxPersonalLoanEquity
          ) {
            this.divErrLoanAmt = `Please enter Loan Amount in the range of ${formatCurrency(this.rinnData.minPersonalLoanEquityMortage, "en-IN", "₹ ", "", "1.2-2")} to ${formatCurrency(this.rinnData.maxPersonalLoanEquity, "en-IN", "₹ ", "", "1.2-2")}`;
            return { errLoanAmt: true };
          }
        }
      } else if (
        loanType == "Vehicle Loan" &&
        (loanAmount < this.rinnData.minLoanAmt ||
          loanAmount > this.rinnData.maxVehicleLoan)
      ) {
        this.divErrLoanAmt = `Please enter Loan Amount in the range of Rs. ${formatCurrency(this.rinnData.minLoanAmt, "en-IN", "₹ ", "", "1.2-2")} to Rs. ${formatCurrency(this.rinnData.maxVehicleLoan, "en-IN", "₹ ", "", "1.2-2")}`;
        return { errLoanAmt: true };
      } else if (
        loanType ===
          "Education Loan" /* && spnr_bankOption.getSelectedItem().toString().equals("Associate Bank") */ &&
        (loanAmount < this.rinnData.minLoanAmt ||
          loanAmount > this.rinnData.maxEducationLoanAmtForStaff) &&
        group.get("staff_discount")?.value == "true"
      ) {
        this
          .divErrLoanAmt`Please enter Loan Amount in the range of Rs. ${formatCurrency(this.rinnData.minLoanAmt, "en-IN", "₹ ", "", "1.2-2")} to Rs. ${formatCurrency(this.rinnData.maxEducationLoanAmtForStaff, "en-IN", "₹ ", "", "1.2-2")}`;
        return { errLoanAmt: true };
      } else if (
        loanType ===
          "Education Loan" /* && spnr_bankOption.getSelectedItem().toString().equals("Associate Bank") */ &&
        loanAmount < this.rinnData.minLoanAmt &&
        !(group.get("staff_discount")?.value == "true")
      ) {
        this.divErrLoanAmt = `Please enter Loan Amount (Min. limit is Rs. ${formatCurrency(this.rinnData.minLoanAmt, "en-IN", "₹ ", "", "1.2-2")})`;

        return { errLoanAmt: true };
      }
    }
    return null;
  }

  str_SBI_home_loan_type: any;
  errorStr: any;
  valdisburstmentMembershipdate(group: AbstractControl) {
    let membershipDate = group.get("membershipDate")?.value;
    let disbursementDate = group.get("disbursementDate")?.value;
    //if (rb_bank_type_SBI.isChecked()) {
    //str_rinnraksha_dob_disbursement = disbursementDate.getText().toString();
    var diffDays = moment
      .duration(moment(membershipDate).diff(disbursementDate))
      .days();
    var loanType = group.get("loanType")?.value;
    if (loanType === "Home Loan") {
      if (diffDays <= 90 && diffDays <= 365) {
        this.str_SBI_home_loan_type = "New Home Loan";
      } else {
        this.str_SBI_home_loan_type = "Old Home Loan";
      }
    }

    if (disbursementDate == "") {
      this.errorStr = "Please Select Date of First Disbursement";
    } else if (diffDays > 90 && loanType != "Home Loan") {
      this.errorStr = "Product not allowed for old Loans more than 3 Month";
    }
    //        else if (diffDays > 90 && loanType.getSelectedItem().toString().equals("Home Loan") ) {
    //            error = "Product not allowed for old Loans more than 3 Month";
    //        }
    else if (diffDays > 1095 && loanType == "Home Loan") {
      this.errorStr = "Product not allowed for old Loans more than 3 Years";
    } else if (diffDays > 1095 && loanType == "Home Loan") {
      this.errorStr = "Product not allowed for old Loans more than 3 Years";
    }

    if (this.errorStr != "" && this.errorStr != undefined) {
      return { errorMsg: true };
    }
    return null;
  }

  dobErrorMsg: any;
  validateBorrowerAge(group: AbstractControl) {
    var minAgeLimit = this.rinnData.minAge_HomeLoan,
      maxAgeLimit = this.rinnData.maxAge_HomeLoan,
      ageBorrower = 0;
    let loanType = group.get("loanType")?.value;
    let loanSubCat = group.get("loanSubCat")?.value;
    let coBorrower = group.get("coBorrowerOption")?.value;
    if (loanType === "Home Loan") {
      minAgeLimit = this.rinnData.minAge_HomeLoan;
      maxAgeLimit = this.rinnData.maxAge_HomeLoan;
    } else if (loanType === "Personal Loan") {
      minAgeLimit = this.rinnData.minAge_PersonalLoan;
      maxAgeLimit = this.rinnData.maxAge_PersonalLoan;

      if (loanSubCat === "Home Loan Equity") {
        minAgeLimit = this.rinnData.minAge_PersonalLoan_HomeLoanEquity;
        maxAgeLimit = this.rinnData.maxAge_PersonalLoan_HomeLoanEquity;
      }
    } else if (loanType === "Vehicle Loan") {
      minAgeLimit = this.rinnData.minAge_VehicleLoan;
      maxAgeLimit = this.rinnData.maxAge_VehicleLoan;
    } else if (loanType === "Education Loan") {
      minAgeLimit = this.rinnData.minAge_EducationLoan;
      maxAgeLimit = this.rinnData.maxAge_EducationLoan;
    }
    if (coBorrower == "Only Primary Borrower") {
      ageBorrower = moment().diff(
        moment(group.get("primaryBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { primDob: true };
      }
    } else if (coBorrower == "2 Co-Borrowers") {
      ageBorrower = moment().diff(
        moment(group.get("primaryBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { primDob: true };
      }
      ageBorrower = moment().diff(
        moment(group.get("secondaryBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { secDob: true };
      }
    } else if (coBorrower == "3 Co-Borrowers") {
      ageBorrower = moment().diff(
        moment(group.get("primaryBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { primDob: true };
      }
      ageBorrower = moment().diff(
        moment(group.get("secondaryBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { secDob: true };
      }
      ageBorrower = moment().diff(
        moment(group.get("thirdBorrowerDOB")?.value, "DD-MM-YYYY"),
        "years",
      );
      if (ageBorrower < minAgeLimit || ageBorrower > maxAgeLimit) {
        this.dobErrorMsg =
          "Please enter a valid Date of Birth for Primary. Min age limit is " +
          minAgeLimit +
          " yrs & max is " +
          maxAgeLimit +
          "yrs";
        return { trdDob: true };
      }
    }
    return null;
  }

  errLoanTerm: any;
  validateLoanTerm(group: AbstractControl) {
    let loanTerm = group.get("loanTerm")?.value;
    let isStaff = group.get("staff_discount")?.value;
    let loanType = group.get("loanType")?.value;
    let loanSubType = group.get("loanSubCat")?.value;
    let coBorrowerOption = group.get("coBorrowerOption")?.value;

    let primaryBorrowrDOB = group.get("primaryBorrowerDOB")?.value;
    let secondBorrowrDOB = group.get("secondaryBorrowerDOB")?.value;
    let thirdBorrowerDOB = group.get("thirdBorrowerDOB")?.value;
    let maxLoanTerm = 0;
    let minLoanTerm;
    let primaryBorrowerAge = moment().diff(
      moment(primaryBorrowrDOB, "DD-MM-YYYY"),
      "years",
    );
    let secondaryBorrowerAge = moment().diff(
      moment(secondBorrowrDOB, "DD-MM-YYYY"),
      "years",
    );
    let thirdBorrowerAge = moment().diff(
      moment(thirdBorrowerDOB, "DD-MM-YYYY"),
      "years",
    );
    if (
      primaryBorrowrDOB == "" &&
      (secondBorrowrDOB == "" || secondBorrowrDOB == null) &&
      (thirdBorrowerDOB == "" || thirdBorrowerDOB == null)
    ) {
      return null;
    }
    if (loanType === "Home Loan") {
      if (isStaff == "true") {
        if (coBorrowerOption == "Only Primary Borrower") {
          maxLoanTerm = Math.min(840 - primaryBorrowerAge * 12, 360);
        } else if (coBorrowerOption == "2 Co-Borrowers") {
          maxLoanTerm = Math.min(
            840 - primaryBorrowerAge * 12,
            Math.min(840 - secondaryBorrowerAge * 12, 360),
          );
        } else if (coBorrowerOption == "3 Co-Borrowers") {
          maxLoanTerm = Math.min(
            Math.min(
              840 - primaryBorrowerAge * 12,
              840 - secondaryBorrowerAge * 12,
            ),
            Math.min(840 - thirdBorrowerAge * 12, 360),
          );
        }

        if (loanTerm < 96 || loanTerm > maxLoanTerm) {
          this.errLoanTerm =
            "Please enter valid Loan Term [Min.96 Months & Max." +
            maxLoanTerm +
            " Months]";
          return { errLoanTerm: true };
        }
      } else {
        if (coBorrowerOption === "Only Primary Borrower") {
          maxLoanTerm = Math.min(900 - primaryBorrowerAge * 12, 360);
        } else if (coBorrowerOption === "2 Co-Borrowers") {
          maxLoanTerm = Math.min(
            900 - primaryBorrowerAge * 12,
            Math.min(900 - secondaryBorrowerAge * 12, 360),
          );
        } else if (coBorrowerOption === "3 Co-Borrowers") {
          maxLoanTerm = Math.min(
            Math.min(
              900 - primaryBorrowerAge * 12,
              900 - secondaryBorrowerAge * 12,
            ),
            Math.min(900 - thirdBorrowerAge * 12, 360),
          );
        }

        if (loanTerm < 96 || loanTerm > maxLoanTerm) {
          this.errLoanTerm =
            "Please enter valid Loan Term [Min.96 Months & Max." +
            maxLoanTerm +
            " Months]";
          return { errLoanTerm: true };
        }
      }
    } else if (loanType === "Personal Loan") {
      if (loanSubType === "Personal Loan" || loanSubType === "Mortgage Loan") {
        if (coBorrowerOption === "Only Primary Borrower") {
          maxLoanTerm = Math.min(840 - primaryBorrowerAge * 12, 120);
        } else if (coBorrowerOption === "2 Co-Borrowers") {
          maxLoanTerm = Math.min(
            840 - primaryBorrowerAge * 12,
            Math.min(840 - secondaryBorrowerAge * 12, 120),
          );
        } else if (coBorrowerOption === "3 Co-Borrowers") {
          maxLoanTerm = Math.min(
            Math.min(
              840 - primaryBorrowerAge * 12,
              840 - secondaryBorrowerAge * 12,
            ),
            Math.min(840 - thirdBorrowerAge * 12, 120),
          );
        }
      } else {
        if (coBorrowerOption === "Only Primary Borrower") {
          maxLoanTerm = Math.min(840 - primaryBorrowerAge * 12, 360);
        } else if (coBorrowerOption === "2 Co-Borrowers") {
          maxLoanTerm = Math.min(
            840 - primaryBorrowerAge * 12,
            Math.min(840 - secondaryBorrowerAge * 12, 360),
          );
        } else if (coBorrowerOption === "3 Co-Borrowers") {
          maxLoanTerm = Math.min(
            Math.min(
              840 - primaryBorrowerAge * 12,
              840 - secondaryBorrowerAge * 12,
            ),
            Math.min(840 - thirdBorrowerAge * 12, 360),
          );
        }
      }

      if (loanSubType === "Home Loan Equity") {
        minLoanTerm = 36;
      } else {
        minLoanTerm = 24;
      }

      if (loanTerm < minLoanTerm || loanTerm > maxLoanTerm) {
        this.errLoanTerm =
          "Please enter valid Loan Term [Min." +
          minLoanTerm +
          " Months & Max." +
          maxLoanTerm +
          " Months]";
        return { errLoanTerm: true };
      }
    } else if (loanType === "Vehicle Loan") {
      if (coBorrowerOption === "Only Primary Borrower") {
        maxLoanTerm = Math.min(840 - primaryBorrowerAge * 12, 180);
      } else if (coBorrowerOption === "2 Co-Borrowers") {
        maxLoanTerm = Math.min(
          840 - primaryBorrowerAge * 12,
          Math.min(840 - secondaryBorrowerAge * 12, 180),
        );
      } else if (coBorrowerOption === "3 Co-Borrowers") {
        maxLoanTerm = Math.min(
          Math.min(
            840 - primaryBorrowerAge * 12,
            840 - secondaryBorrowerAge * 12,
          ),
          Math.min(840 - thirdBorrowerAge * 12, 180),
        );
      }

      if (loanTerm < 36 || loanTerm > maxLoanTerm) {
        this.errLoanTerm =
          "Please enter valid Loan Term [Min.36 Months & Max." +
          maxLoanTerm +
          " Months]";
        return { errLoanTerm: true };
      }
    } else if (loanType === "Education Loan") {
      if (coBorrowerOption === "Only Primary Borrower") {
        maxLoanTerm = Math.min(840 - primaryBorrowerAge * 12, 240);
      } else if (coBorrowerOption === "2 Co-Borrowers") {
        maxLoanTerm = Math.min(
          840 - primaryBorrowerAge * 12,
          Math.min(840 - secondaryBorrowerAge * 12, 240),
        );
      } else if (coBorrowerOption === "3 Co-Borrowers") {
        maxLoanTerm = Math.min(
          Math.min(
            840 - primaryBorrowerAge * 12,
            840 - secondaryBorrowerAge * 12,
          ),
          Math.min(840 - thirdBorrowerAge * 12, 240),
        );
      }

      if (loanTerm < 36 || loanTerm > maxLoanTerm) {
        this.errLoanTerm =
          "Please enter valid Loan Term [Min.36 Months & Max." +
          maxLoanTerm +
          " Months]";
        return { errLoanTerm: true };
      }
    }
    return null;
  }

  errMoraPeriod: any;
  validateMoratoriumPeriod(group: AbstractControl) {
    let loanType = group.get("loanType")?.value;
    let loanTerm = group.get("loanTerm")?.value;
    let moratoriumPeriod = group.get("moratoriumPeriod")?.value;

    if (loanType === "Education Loan") {
      if (loanTerm < moratoriumPeriod) {
        this.errMoraPeriod =
          "Please enter Moratorium Period less than Loan Term.";
        return { errMoraPeriod: true };
      } else if (parseInt(loanTerm) - parseInt(moratoriumPeriod) < 12) {
        this.errMoraPeriod =
          "Please enter Moratorium Period less than " +
          (parseInt(loanTerm) - 12);
        return { errMoraPeriod: true };
      }
    }

    return null;
  }

  errLoanShare: any;
  valBorrowerLoanShare(group: AbstractControl) {
    var sumAssured1,
      sumAssured2,
      sumAssured3 = 0;

    let loanType = group.get("loanType")?.value;
    let coBorrowerOption = group.get("coBorrowerOption")?.value;
    let option = group.get("option")?.value;
    let loanAmt = group.get("loanAmount")?.value;

    if (
      loanType === "Home Loan" &&
      option === "2" &&
      (coBorrowerOption === "Only Primary Borrower" ||
        coBorrowerOption === "2 Co-Borrowers")
    ) {
      var loanSharePerc1, loanSharePerc2, loanSharePerc3, sum;

      let loanShare1 = group.get("firstBorrowerLoanShare")?.value;
      let loanShare2 = group.get("secondBorrowerLoanShare")?.value;
      let loanShare3 = group.get("thirdBorrowerLoanShare")?.value;

      loanSharePerc1 = parseInt(loanShare1);
      loanSharePerc2 = parseInt(loanShare2);

      sumAssured1 = (loanSharePerc1 / 100) * loanAmt;
      sumAssured2 = (loanSharePerc2 / 100) * loanAmt;

      if (coBorrowerOption === "3 Co-Borrowers") {
        loanSharePerc3 = parseInt(loanShare3);
        sumAssured3 = (loanSharePerc3 / 100) * loanAmt;
        sum = loanSharePerc1 + loanSharePerc2 + loanSharePerc3;
      } else sum = loanSharePerc1 + loanSharePerc2;

      if (sum != 100) {
        this.errLoanShare =
          "Sum of the Borrower Loan Share in Percentage should be equal to 100";
        return { errLoanShare: true };
      } else {
        if (sumAssured1 < 10000) {
          this.errLoanShare =
            "Sum Assured for Borrower should not be less than Rs.10,000";
          return { errLoanShare: true };
        }
        if (sumAssured2 < 10000) {
          this.errLoanShare =
            "Sum Assured for Co-Borrower 1 should not be less than Rs.10,000";
          return { errLoanShare: true };
        }
        if (sumAssured3 < 10000 && coBorrowerOption === "2") {
          this.errLoanShare =
            "Sum Assured for Co-Borrower 2 should not be less than Rs.10,000";
          return { errLoanShare: true };
        }
      }
    }
    return null;
  }

  get form() {
    return this.rinnRakshaForm.controls;
  }

  isMobile: any;
  ngOnInit(): void {
    this.productCat = this.productData.allProductList.filter(
      (product) => product.productCategory == "Group Loan Protection Plans",
    )[0];
    this.productDetails = this.productCat.products.filter(
      (product: any) => product.productCode == "70",
    )[0];
    this.productName = this.productDetails.productName;
    this.productCode = this.productDetails.productCode;
    this.uin = this.productDetails.uinNumber;
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;

    // this.rinnRakshaForm.get('loanType')?.valueChanges.subscribe((response)=>{
    // })
    this.rinnRakshaForm.valueChanges.subscribe(() => {
      this.calculateEMI();
      this.calculateEMIforsurksha();
    });
    this.rinnRakshaForm.get("option")?.valueChanges.subscribe((response) => {
      let option = response;
      let coBorrowerOption = this.form.coBorrowerOption.value;

      if (option == "1") {
        this.rinnRakshaForm.get("firstBorrowerLoanShare")?.clearValidators();
        this.rinnRakshaForm.get("secondBorrowerLoanShare")?.clearValidators();
        this.rinnRakshaForm.get("thirdBorrowerLoanShare")?.clearValidators();
      } else {
        if (coBorrowerOption === "2 Co-Borrowers") {
          this.rinnRakshaForm.get("firstBorrowerLoanShare")?.clearValidators();
          this.rinnRakshaForm
            .get("firstBorrowerLoanShare")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm.get("secondBorrowerLoanShare")?.clearValidators();
          this.rinnRakshaForm
            .get("secondBorrowerLoanShare")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm.get("thirdBorrowerLoanShare")?.clearValidators();
        } else if (coBorrowerOption === "3 Co-Borrowers") {
          this.rinnRakshaForm.get("firstBorrowerLoanShare")?.clearValidators();
          this.rinnRakshaForm
            .get("firstBorrowerLoanShare")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm.get("secondBorrowerLoanShare")?.clearValidators();
          this.rinnRakshaForm
            .get("secondBorrowerLoanShare")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm.get("thirdBorrowerLoanShare")?.clearValidators();
          this.rinnRakshaForm
            .get("thirdBorrowerLoanShare")
            ?.setValidators([Validators.required]);
        }
      }
    });
    this.rinnRakshaForm
      .get("coBorrowerOption")
      ?.valueChanges.subscribe((response) => {
        if (response === "3 Co-Borrowers") {
          this.rinnRakshaForm.get("secondaryBorrowerDOB")?.clearValidators();
          this.rinnRakshaForm
            .get("secondaryBorrowerDOB")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm
            .get("secondaryBorrowerDOB")
            ?.updateValueAndValidity();
          this.rinnRakshaForm.get("thirdBorrowerDOB")?.clearValidators();
          this.rinnRakshaForm
            .get("thirdBorrowerDOB")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm.get("thirdBorrowerDOB")?.updateValueAndValidity();
        } else if (response === "2 Co-Borrowers") {
          this.rinnRakshaForm.get("secondaryBorrowerDOB")?.clearValidators();
          this.rinnRakshaForm
            .get("secondaryBorrowerDOB")
            ?.setValidators([Validators.required]);
          this.rinnRakshaForm
            .get("secondaryBorrowerDOB")
            ?.updateValueAndValidity();
          this.rinnRakshaForm.get("thirdBorrowerDOB")?.clearValidators();
        } else {
          this.rinnRakshaForm.get("secondaryBorrowerDOB")?.clearValidators();
          this.rinnRakshaForm.get("thirdBorrowerDOB")?.clearValidators();
        }
      });
    this.rinnRakshaForm
      .get("Moratorium")
      ?.valueChanges.subscribe((response) => {
        if (response == "true") {
          this.setmoratoriumPeriod();
        }
      });

    this.setInterestRange();
    this.bindCoBorrowerOption();
    this.setmoratoriumPeriod();
  }

  minmax(val: any, min: any, max: any) {
    //removing commas from number
    var parts = val.toString().split(",");
    val = parts.join("");

    if (!isNaN(Number(val))) {
      var numberValue = Number(val);
      if (numberValue < min || numberValue > max) {
        this.form.txtLoanAmountText.setValue("0");
        this.form.loanAmount.setValue(0);
      } else {
        this.form.loanAmount.setValue(numberValue);
        this.form.txtLoanAmountText.setValue(this.showText(numberValue));
      }
    } else {
      this.form.txtLoanAmountText.setValue("0");
      this.form.loanAmount.setValue(0);
    }
  }

  //Only Number block
  showText(val: any) {
    this.rinnRakshaForm.value.loanAmount = val;
    var parts = val.toString().split(".");
    var len = parts[0].length;
    if (len <= 3) {
      this.form.txtLoanAmountText.setValue(val);
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    var OnlyNumber = str2.concat("," + str1);
    this.form.txtLoanAmountText.setValue(OnlyNumber);

    return OnlyNumber;
  }

  setInterestRange() {
    this.interestRateList = [];
    var loanType = this.form.loanType.value;
    if (this.form.staff_discount.value == "true") {
      this.interestRateList = this.rinnData.staffInterestRateRange.filter(
        (loan) => loan.loan == loanType,
      )[0];
      this.form.interestRate.setValue(
        this.interestRateList.interestRateRange[0].interestRateString,
      );
    } else {
      if (loanType == "Personal Loan") {
        var subLoan = this.form.loanSubCat.value;
        this.interestRateList = this.rinnData.nonStaffPersonalLoan.filter(
          (loan) => loan.value == subLoan,
        )[0];
        this.form.interestRate.setValue(
          this.interestRateList.interestRateRange[0].interestRateString,
        );
      } else {
        this.interestRateList = this.rinnData.nonStaffInterestRateRange.filter(
          (loan) => loan.loan == loanType,
        )[0];
        this.form.interestRate.setValue(
          this.interestRateList.interestRateRange[0].interestRateString,
        );
      }
    }
    this.setCoverRate();
  }

  setCoverRate() {
    var staff = this.form.staff_discount.value;
    var rate;
    var interestRate = this.form.interestRate.value;
    if (staff == "true") {
      rate = this.rinnData.staffInterestRateRange
        .filter((a) => a.loan == this.form.loanType.value)[0]
        .interestRateRange.filter(
          (x) => x.interestRateString == interestRate,
        )[0];
      this.form.coverInterestRate.setValue(rate.coverInterestRate);
    } else {
      var loanType = this.form.loanType.value;
      if (loanType == "Personal Loan") {
        var subLoan = this.form.loanSubCat.value;
        rate = this.rinnData.nonStaffPersonalLoan
          .filter((loan) => loan.value == subLoan)[0]
          .interestRateRange.filter(
            (x) => x.interestRateString == interestRate,
          )[0];
        this.form.coverInterestRate.setValue(rate.coverInterestRate);
      } else {
        rate = this.rinnData.nonStaffInterestRateRange
          .filter((loan) => loan.loan == loanType)[0]
          .interestRateRange.filter(
            (x) => x.interestRateString == interestRate,
          )[0];
        this.form.coverInterestRate.setValue(rate.coverInterestRate);
      }
    }
  }

  calculateEMI() {
    const P = this.rinnRakshaForm.get("loanAmount")?.value || 0;
    const R = (this.rinnRakshaForm.get("interestRate")?.value || 0) / 12 / 100;
    const N = this.rinnRakshaForm.get("loanTerm")?.value || 0;

    if (P > 0 && R > 0 && N > 0) {
      const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      const totalPayment = emi * N;
      const totalInterest = totalPayment - P;

      this.rinnRakshaForm.patchValue(
        {
          emi: emi,
          totalPayment: totalPayment,
          totalInterest: totalInterest,
        },
        { emitEvent: false },
      );
      this.showEmiResult = true;
    } else {
      this.rinnRakshaForm.patchValue(
        {
          emi: 0,
          totalPayment: 0,
          totalInterest: 0,
        },
        { emitEvent: false },
      );
      this.showEmiResult = false;
    }
  }
  // calculateEMI() {
  // const P = this.rinnRakshaForm.get('loanAmount')?.value || 0;
  // const R = (this.rinnRakshaForm.get('interestRate')?.value || 0) / 12 / 100;
  // const N = (this.rinnRakshaForm.get('loanTerm')?.value || 0) * 12;

  // if (P > 0 && R >= 0 && N > 0) {
  //   const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
  //   const totalPayment = emi * N;
  //   const totalInterest = totalPayment - P;

  //   this.rinnRakshaForm.patchValue(
  //     { emi, totalPayment, totalInterest },
  //     { emitEvent: false }
  //   );

  //   // send data to service
  //   this.productemi.setEmiData({ emi, totalPayment, totalInterest });

  // } else {
  //   this.rinnRakshaForm.patchValue(
  //     { emi: 0, totalPayment: 0, totalInterest: 0 },
  //     { emitEvent: false }
  //   );

  //   this.productemi.setEmiData({ emi: 0, totalPayment: 0, totalInterest: 0 });
  // }}
  calculateEMIforsurksha() {   
     const emi = this.rinnRakshaForm.get("emi")?.value || 0;


    // const P = this.rinnRakshaForm.get("loanAmount")?.value || 0;
    const R =
      (this.rinnRakshaForm.get("surkshaInterestRate")?.value || 0) / 12 / 100;
    const N = this.rinnRakshaForm.get("loanTerm")?.value || 0;

    if (emi > 0 && R > 0 && N > 0) {
      const emiforsurksha =
        (emi * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      const totalPaymentforsurksha = emiforsurksha * N;
      const totalInterestforsurksha = totalPaymentforsurksha - emi;

      this.rinnRakshaForm.patchValue(
        {
          emiforsurksha: emiforsurksha,
          totalPaymentforsurksha: totalPaymentforsurksha,
          totalInterestforsurksha: totalInterestforsurksha,
        },
        { emitEvent: false }, // prevent infinite loop
      );
      this.showEmiResultforsurkha = true;
    } else {
      this.rinnRakshaForm.patchValue(
        {
          emiforsurksha: 0,
          totalPaymentforsurksha: 0,
          totalInterestforsurksha: 0,
        },
        { emitEvent: false },
      );
      this.showEmiResultforsurkha = false;
    }
  }

  bindCoBorrowerOption() {
    var loanType = this.form.loanType.value;
    this.coBorrowerList = this.rinnData.coBorrowerOptionsList.filter(
      (x) => x.value == loanType,
    )[0];
    this.form.coBorrowerOption.setValue("Only Primary Borrower");
  }
  moratoriumPeriodList: any;
  setmoratoriumPeriod() {
    let loanType = this.form.loanType.value;
    let min = 3;
    let max = 48;
    this.moratoriumPeriodList = [];
    if (this.form.staff_discount.value == "true") {
      if (loanType == "Home Loan") {
        min = this.rinnData.minMoratoriumHomeLoan_Staff;
        max = this.rinnData.maxMoratoriumHomeLoan_Staff;
      }
      if (loanType == "Education Loan") {
        min = this.rinnData.minMoratoriumEducationLoan;
        max = this.rinnData.maxMoratoriumEducationLoan;
      }
    } else {
      if (loanType == "Home Loan") {
        min = this.rinnData.minMoratoriumHomeLoan_NonStaff;
        max = this.rinnData.maxMoratoriumHomeLoan_NonStaff;
      }
      if (loanType == "Education Loan") {
        min = this.rinnData.minMoratoriumEducationLoan;
        max = this.rinnData.maxMoratoriumEducationLoan;
      }
    }

    for (let index = min; index <= max; index++) {
      this.moratoriumPeriodList.push(index);
    }
    this.form.moratoriumPeriod.setValue(min);
  }

  onSubmit() {
    this.rinnRakshaForm.markAllAsTouched();
    let value = moment(
      this.form.primaryBorrowerDOB.value,
      "DD-MM-YYYY",
    ).toString();
    let primaryBorrowerAge = Number(moment().diff(value, "years"));

    value = moment(
      this.form.secondaryBorrowerDOB.value,
      "DD-MM-YYYY",
    ).toString();
    let secondaryBorrowerAge = Number(moment().diff(value, "years"));

    value = moment(this.form.thirdBorrowerDOB.value, "DD-MM-YYYY").toString();
    let thirdBorrowerAge = Number(moment().diff(value, "years"));

    if (this.rinnRakshaForm.valid) {
      let xmlBodyParam = `<getPremiumRinnRakshaNew xmlns="http://tempuri.org/">
      <DOB_Borrower1>${this.form.primaryBorrowerDOB.value == "" ? "" : moment(moment(this.form.primaryBorrowerDOB.value, "DD-MM-YYYY")).format("MM/DD/YYYY")}</DOB_Borrower1>
      <DOB_Borrower2>${this.form.secondaryBorrowerDOB.value == "" ? "" : moment(moment(this.form.secondaryBorrowerDOB.value, "DD-MM-YYYY")).format("MM/DD/YYYY")}</DOB_Borrower2>
      <DOB_Borrower3>${this.form.thirdBorrowerDOB.value == "" ? "" : moment(moment(this.form.thirdBorrowerDOB.value, "DD-MM-YYYY")).format("MM/DD/YYYY")}</DOB_Borrower3>
      <membershipDate>${moment(this.form.membershipDate.value).format("MM/DD/YYYY")}</membershipDate>
      <coBorrowerOption>${this.form.coBorrowerOption.value}</coBorrowerOption>
      <moratoPeriod>${this.form.moratoriumPeriod.value}</moratoPeriod>
      <loanAmount>${this.form.loanAmount.value}</loanAmount>
      <loanTerm>${this.form.loanTerm.value}</loanTerm>
      <loanType>${this.form.loanType.value}</loanType>
      <loanSubCategory>${this.form.loanType.value == "Personal Loan" ? this.form.loanSubCat.value : ""}</loanSubCategory>
      <interestRateRange>${this.form.interestRate.value}</interestRateRange>
      <isMoratoChecked>${this.form.Moratorium.value == "false" ? "No" : "Yes"}</isMoratoChecked>
      <premPaidBy>${this.form.premiumPaid.value}</premPaidBy>
      <isIntPayDuringMorato>${this.form.interestPayment.value}</isIntPayDuringMorato>
      <CIR>${this.form.coverInterestRate.value}</CIR>
      <isForStaff>${this.form.staff_discount.value == "true" ? "yes" : "no"}</isForStaff>
      <isJKResident>No</isJKResident>
      <option>${this.form.option.value}</option>
      <isCoBorrower>${this.form.coBorrowerOption.value}</isCoBorrower>
      <LoanShareBorrower1>${this.form.firstBorrowerLoanShare.value}</LoanShareBorrower1>
      <LoanShareBorrower2>${this.form.secondBorrowerLoanShare.value}</LoanShareBorrower2>
      <LoanShareBorrower3>${this.form.thirdBorrowerLoanShare.value}</LoanShareBorrower3>
      <Premfreq>${this.form.premiumFreqMode.value}</Premfreq>
      <KFC>false|Yes</KFC>
    </getPremiumRinnRakshaNew>`;

      this.formInputsByUser = {
        staff: this.form.staff_discount.value == "true" ? "Staff" : "Non-Staff",
        planType: this.form.planType.value,
        loanType: this.form.loanType.value,
        subCategory: this.form.loanSubCat.value,
        membershipDate: moment(this.form.membershipDate.value).format(
          "DD-MM-YYYY",
        ),
        disbursementDate: moment(this.form.disbursementDate.value).format(
          "DD-MM-YYYY",
        ),
        loanAmount: this.form.loanAmount.value,
        isMoratorium: this.form.Moratorium.value == "false" ? "No" : "Yes",
        loanTerm: this.form.loanTerm.value,
        interestRange: this.interestRateList.interestRange,
        interestRate: this.form.interestRate.value,
        isIntPayDuringMoratoStr:
          this.form.Moratorium.value == "false" ? "No" : "Yes",
        isIntPayDuringMorato:
          this.form.Moratorium.value == "false" ? "No" : "Yes",
        optionStr: this.form.option.value,
        coBorrowerOption: this.form.coBorrowerOption.value,
        moratoriumPeriod: this.form.moratoriumPeriod.value,
        premPaidBy: this.form.premiumPaid.value,
        CIR: this.form.coverInterestRate.value,
        isJKResident: "No",
        Premfreq: this.form.premiumFreqMode.value,
        primaryBorrowrAge: isNaN(primaryBorrowerAge)
          ? null
          : primaryBorrowerAge,
        secondaryBorrowrAge: isNaN(secondaryBorrowerAge)
          ? null
          : secondaryBorrowerAge,
        ternaryBorrowrAge: isNaN(thirdBorrowerAge) ? null : thirdBorrowerAge,
      };
      var inputObj = {
        formInputsByUser: this.formInputsByUser,
        productDetails: this.productDetails,
        requestBody: xmlBodyParam,
      };
      console.log("inputs", inputObj);
      this.premCalc
        .calculatePremiumAPICall(inputObj, this.servList.apiNameList.rinnRaksha)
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
    this.rinnRakshaForm.valueChanges.subscribe(() => {
      if (this.showSuccess) {
        this.showSuccess = false;
        this.obj.showSuccess = this.showSuccess;
        this.productObject.emit(this.obj);
      }
    });
  }

  // downloadPdf() {
  //   if (this.rinnRakshaForm.valid) {
  //     this.pdfService.generatePdf(this.rinnRakshaForm.value);
  //   } else {
  //     alert("Form is invalid");
  //   }
  // }

  downloadPdf() {
    if (this.rinnRakshaForm.valid) {
      // Calculate ages
      const primaryDOB = this.rinnRakshaForm.get("primaryBorrowerDOB")?.value;
      const secondaryDOB = this.rinnRakshaForm.get(
        "secondaryBorrowerDOB",
      )?.value;
      const thirdDOB = this.rinnRakshaForm.get("thirdBorrowerDOB")?.value;

      const primaryBorrowerAge = primaryDOB
        ? moment().diff(moment(primaryDOB, "DD-MM-YYYY"), "years")
        : null;
      const secondaryBorrowerAge = secondaryDOB
        ? moment().diff(moment(secondaryDOB, "DD-MM-YYYY"), "years")
        : null;
      const thirdBorrowerAge = thirdDOB
        ? moment().diff(moment(thirdDOB, "DD-MM-YYYY"), "years")
        : null;
      const isMoratorium =
        this.rinnRakshaForm.get("Moratorium")?.value === "true" ||
        this.rinnRakshaForm.get("Moratorium")?.value === "Yes";

      // Prepare object for PDF
      const formInputsByUser = {
        ...this.rinnRakshaForm.value,
        primaryBorrowrAge: primaryBorrowerAge,
        secondaryBorrowrAge: secondaryBorrowerAge,
        ternaryBorrowrAge: thirdBorrowerAge,
        moratoriumPeriod: isMoratorium
          ? this.rinnRakshaForm.get("moratoriumPeriod")?.value
          : "NA",
        staff:
          this.rinnRakshaForm.get("staff_discount")?.value === "true"
            ? "Staff"
            : "Non-Staff",
      };

      // Generate PDF
      this.pdfService.generatePdf(formInputsByUser);
    } else {
      alert("Form is invalid");
    }
  }
}
// downloadPdf() {
//     this.pdfService.createPDFGeneralMethod(
//       this.formInputsByUser,
//       this.successJson,
//       this.productDetails
//     )
//     .then((response: any) => {
//       if (response.pdfFlag == "true") {
//         // this.sendReportServiceCall(response.data);
//       } else {
//       }
//     })
//     .catch((message: any) => {
//       console.error(message);
//     });

// }
//  downloadPdf() {
//   if (this.rinnRakshaForm.invalid) {
//     alert("Please fill the required fields before downloading PDF.");
//     return;
//   }

//   const formData = this.rinnRakshaForm.value;

//   const doc = new jsPDF();

//   doc.setFontSize(16);
//   doc.text("Rinn Raksha Loan Application", 10, 10);

//   doc.setFontSize(12);
//   let y = 20;

//   Object.entries(formData).forEach(([key, value]) => {
//     if (value !== null && value !== "") {
//       doc.text(`${key}: ${value}`, 10, y);
//       y += 8; // space between lines
//     }
//   });

//   // Save PDF
//   doc.save("RinnRakshaForm.pdf");
// }
