import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouteReuseStrategy } from '@angular/router';
import moment from 'moment';
import { PassThrough } from "stream";
import { LoanQuoteService } from '../../shared/common-component/loan-quotation/loan-quote.service';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { AvailLoanService } from '../../shared/services/avail-loan/avail-loan.service';
import { EncryptionService } from '../../shared/services/encryption/encryption.service';
import { LoanDataService } from '../../shared/services/loan-data/loan-data.service';
import { RouteParamsService } from '../../shared/services/route-params/route-params.service';
import { ValidationService } from '../../shared/services/validation-Service/validation.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { PolicyService } from '../../shared/services/user-policies/policy.service';
import { LoanDataModel } from '../../shared/services/loan-data/loan-data-model';

@Component({
  selector: 'app-loan-request',
  standalone: false,
  templateUrl: './loan-request.component.html',
  styleUrl: './loan-request.component.scss',
})
export class LoanRequestComponent {
  @ViewChild("loanAmountInput", { static: false }) loanAmountInput!: ElementRef;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  policyNoList: any[];
  loanamount: any = "";
  splno: any;
  loanValidation1: any;
  //sanidhya campaign loan 20/11/25
  custdataID: string;
  CampPolicyNumber: any;
  IsDemat: any;
  cProductName: any;
  selectedpolicyNumber: any;

  constructor(
    private policyService: PolicyService,
    private loanQuoteService: LoanQuoteService,
    private availLoanService: AvailLoanService,
    private sessionStorageService: SessionStorageService,
    private routerParamService: RouteParamsService,
    public validationService: ValidationService,
    private loanService: LoanDataService,
    private encryptDecryptService: EncryptionService,
    private apiService: ApiServiceService,
    private route: ActivatedRoute,
    private router: Router
  ) {

  }

  policyObj: any;
  loginType: any = "post";

  loanEligiblePolicyList: any = [];
  selectedloanPolicyObj: any;
  firstScreenPartA: boolean = false;
  firstScreenPartb: boolean = false;
  loanAmount: any = "";
  interestRate: any ;
  maxLoanAmount: any ;
  maxLoanAmountCheckBox: any;
  loanAmountError: any = "";
  _triggerApiOnPopupClose = true;
  ///sendto7
  custID: any;
  data: any;
  ///sendto7
  CampaignCall: boolean = false;
  loanObj: LoanDataModel;
  parseInt = parseInt;
  parseFloat = parseFloat;
  ngOnInit(): void {

    this.loanService.loanData$.subscribe((data) => {
      this.loanObj = data;
      this.custID = this.sessionStorageService.getCustomerId();
      this.apiService.loanAmtCamp = this.loanObj.loanDetails?.loanAmount;
      //sanidhya campaign loan 20/11/25
      if (this.custID == "") {
        this.CampaignCall = true;
        this.loginType = "open";
        // this.loanService.clearData();
        var id = sessionStorage.getItem("CustId");
        this.custdataID = this.encryptDecryptService.decryptUsingAES256(id);
        this.route.queryParams.subscribe((params: any) => {
          this.CampPolicyNumber = params["policy"];
        });
      } else {
        this.loginType = "post";
      }
    });

    this.createEligiblePolicyList();
  }

  async createEligiblePolicyList() {
    this.loanEligiblePolicyList = [];
    //sanidhya campaign loan 20/11/25
    // Clear the list initially
    if (this.CampaignCall) {
      var id = sessionStorage.getItem("CustId");
      var data = this.encryptDecryptService.decryptUsingAES256(id);
      this.firstScreenPartA = true;
    }

    try {
      //sanidhya campaign loan 20/11/25

      if (this.CampaignCall) {
        if (!this.selectedloanPolicyObj) {
          this.selectedloanPolicyObj = {};
        }

        this.selectedloanPolicyObj.policyNumber =
          this.apiService.policyNumberForKams;
        this.selectedpolicyNumber = this.apiService.policyNumberForKams;

        const isValid = await this.checkAllValidations(
          this.selectedloanPolicyObj,
        );
        console.log("Validation result:", isValid);
      } else {
        // Fetch all policies
        const response: any = await this.policyService.getAllPolicies(
          "",
          this.loginType,
        );
        this.policyObj = response;

        // Filter eligible policies
        const eligiblePolicy = await Promise.all(
          this.policyObj.map(async (policyObj: any) => {
            console.log("Checking policy:", policyObj.policyNumber);

            // Check if the policy is valid
            const isValid = await this.checkAllValidations(policyObj);
            console.log("Validation result:", isValid);

            // Return the policy if valid, otherwise null
            return isValid ? policyObj : null;
          }),
        );

        // Filter out null values (only eligible policies remain)
        this.loanEligiblePolicyList = eligiblePolicy.filter(
          (policy: any) => policy !== null,
        );

        console.log("Eligible policies:", this.loanEligiblePolicyList);

        // If no eligible policies, show a popup
        if (this.loanEligiblePolicyList.length === 0) {
          this.displayPopUpComponent.showPopUp(
            "No Policy is eligible for Loan",
            () => this.routerParamService.redirectToHome(this.loginType)
            ,
          );
        }
      }
    } catch (error) {
      console.error("Error creating eligible policy list:", error);
      // Handle errors gracefully, e.g., display a generic error message
    }
  }

  ///sendto7
  //  emjpjhetxQR8W72fYymHMHl/J+B9TZp1UL+RBCosVhks/RLbYpQljm6gdytVrMLzpuqqI5S3inH88RhVgOeQWupZGwbrj2Jr0hJW8Eef6N/BroB1TOxsE3UN4OaSqG/ImsLtE4QKri8+8WT558I6689ewcVbpjf6Y2wewRMLfkMClaXma2DrLQu7YCOJ1sRUoiz9D+G0OFSYAmzCZz8a0r7FWVl0HVJvmNQGvmEE1mKGeDxtag9BsIUs3RGOsPvODQ9F54ffmg7+fXo+GwlHNtddMjeZR+OOr0j6pD232yHShu/ve3mLol40A2RTJdr0MU7bP5TUwE9V7f5kKZ2Sjgr+lDzwAZgznUdELd9Dt9cNyKDBOzsEqGGm4mERQpZCOopDvMqaeJdDytZmsSWieiFd3jDdx0abuR7jUgmUmQSs6HvYC7lWG/ulj6C2SyCxqHg1JDcD8pWIS3X9YKHvSa5l52nTI8onN43+jQBDRG5fHUse2CvdtHLNc/v9yAxsNV3SIwuh4pgPs2CFpWXwHCrrO86NLzA4VgNrbf/kcUkJnfY2OSljeI5xQfc8C5CjBd64E5S663Uy6CX1PjVEJT43x8js7eP9viJTKLUElACzmfnhPgG5mrdOrW0y5xRODRgCbhDN06mLZ3tGyo/tLk863VVqA1kHdY+nQx+2k/32wrkaqEjmdhIJX4BzoCvU3fXVdtSZlcRy2I9uGoiaMUdrJd0OGZbednvQ9iDP6/L7S5jjk+xK2bX6zL5IlnHbMUQ5cebjtO3f1ruP4RExDq2AR793wwBE+Rln7KxY13kH22ab+Hdk2KFmtGFccCmWGohGcPg5H3mMmmdTX1jXOcbBfjLbPc+4mmwTIlSoVYYEkDR9SnVthVgAoTehxWu5KmI55A36hW6Z2kP78BAy9s9JgrgjTHgZbwm9bdB9+8U=
  ///sendto7

  checkAllValidations(policyObj: any): Promise<boolean> {
    return new Promise(async (resolve, reject) => {
      try {
        const loanValidation: any =
          await this.availLoanService.validateLoanFromDigipa(
            policyObj.policyNumber,
            "V",
          );

        console.log(
          "Validation response for:",
          policyObj.policyNumber,
          loanValidation,
        );
        policyObj.loanValidationResult = loanValidation?.RESULT;
        this.IsDemat = loanValidation?.RESULT; //sanidhya campaign loan 20/11/25

        if (
          loanValidation?.RESULT === "SUCCESS" ||
          loanValidation?.RESULT === "Active Loan Request is already present."
        ) {
          this.firstScreenPartA = true;
          resolve(true); // Policy is eligible
        } else {
          resolve(false); // Policy is not eligible
          //sanidhya campaign loan 20/11/25
          if (this.CampaignCall) {
            this.displayPopUpComponent.showPopUp(
              "Policy is not eligible",
              this.routerParamService.redirectToCamp,
            );
          }
        }
      } catch (error) {
        console.error(
          "Validation failed for policy:",
          policyObj.policyNumber,
          error,
        );
        resolve(false); // Treat errors as ineligible
      }
    });
  }

  getLoanQuote(proposalNumber: any) {
    this.splno = "";
    this.loanService.clearData();
    return new Promise(async (resolve, reject) => {
      await this.loanQuoteService
        .getLoanQuotationFromServer(proposalNumber, this.loginType)
        .then((response: any) => {
          console.log("response loan quote", response);
          try {
            if (response.status == 1) {
              if (Number(response?.data[0]?.MIR_NET_LOAN_PAY_AMT) >= 10000) {
                resolve(response?.data[0]);
                this.loanamount = Number(
                  response?.data[0]?.MIR_NET_LOAN_PAY_AMT,
                );
                this.splno = response?.data[0]?.MIR_NET_LOAN_PAY_AMT;
                this.cProductName = response?.data[0]?.MIR_PLAN_ID; //sanidhya campaign loan 20/11/25

                console.log(
                  "loanmaount1",
                  this.splno,
                  response?.data[0]?.MIR_NET_LOAN_PAY_AMT,
                );
              } else {
                resolve("");
              }
            } else if (response.status == 2) {
              // failure\
              this.displayPopUpComponent.showPopUp(
                response.data,
                () => this.routerParamService.redirectToHome(this.loginType)
              );
            } else if (response.status == 0) {
              {
                this.displayPopUpComponent.showPopUp(response.data);
                const interval = setInterval(() => {
                  const popupGone = !document.getElementById("alerttextParaId"); // or check visibility
                  if (popupGone) {
                    clearInterval(interval);
                    // this.router.navigate(["/post"]);
                    // this.routerParamService.redirectToHome;
                    () => this.routerParamService.redirectToHome(this.loginType)

                  }
                }, 300);

                return;
              }
            } else if (response.status == 4) {
              {
                this.displayPopUpComponent.showPopUp(
                  "No loan is possible for this plan",
                  this.redirectonSamePage);

                return;
              }
            }
          } catch (error) {
            resolve("");
          }
        });
    });
  }

  redirectonSamePage = () => {
    this.router.navigate(['post/policy-loan'])
  }

  // async onApplyButton(policyObj: any){
  async onApplyButton() {
    if (this.CampaignCall) {
      var result = this.IsDemat;
      if (result === "SUCCESS") {
        await this.getLoanQuote(this.apiService.praposalNumberForCamp);
        console.log(
          "Eligible Policy Selected:",
          this.selectedloanPolicyObj.productName,
        );
      }
    } else {
      var result = this.selectedloanPolicyObj?.loanValidationResult;
      if (result === "SUCCESS") {
        await this.getLoanQuote(
          this.selectedloanPolicyObj.policyProposalNumber,
        );
        console.log(
          "Eligible Policy Selected:",
          this.selectedloanPolicyObj.productName,
        );
      }
    }

    if (result === "Active Loan Request is already present.") {
      this.displayPopUpComponent.showPopUp(
        "Loan Application is in progress",
        this.redirectonSamePage

      );
      const interval = setInterval(() => {
        if (!this.displayPopUpComponent.show) {
          clearInterval(interval);
          this.redirectonSamePage
        }
      }, 200);
      return;
    }
  }

  async onClickSubmit() {
    console.log("aaaa", this.selectedloanPolicyObj);

    //sanidhya campaign loan 20/11/25
    if (!this.CampaignCall) {
      var policy = this.policyObj.filter(
        (policy: any) =>
          policy.policyNumber == this.selectedloanPolicyObj.policyNumber,
      )[0];
      console.log(policy,"policy")
    }
    let custIdValue;
    let cpolicyNumber;
    let cproposalNumber;
    if (this.apiService.FromCampaign) {
      custIdValue = this.custdataID;
      cpolicyNumber = this.CampPolicyNumber;
      cproposalNumber = this.apiService.praposalNumberForCamp;
    }
    //sanidhya campaign loan 20/11/25

    if (this.CampaignCall) {
      this.loanService.saveData({
        policy: {
          policyHolderName: this.apiService.fullname,

          policyNumber: this.CampPolicyNumber,

          strproposalNumber: this.apiService.praposalNumberForCamp,

          custId: this.custdataID,
          mobileNo: this.sessionStorageService.getCustomerMobile(),
          email: this.sessionStorageService.getCustomerEmail(),
          isValid: false,
          productName: this.cProductName,
        },
      });
    } else {
      this.loanService.saveData({
        policy: {
          policyHolderName: this.sessionStorageService.getHolderName(),
          policyNumber: policy.policyNumber,
          strproposalNumber: policy.policyProposalNumber,
          custId: this.sessionStorageService.getCustomerId(),
          mobileNo: this.sessionStorageService.getCustomerMobile(),
          email: this.sessionStorageService.getCustomerEmail(),
          isValid: false,
          productName: policy.productName,
          policyType:policy.policyType,
          policySubType:policy.policySubType,
          status:policy.status
        },
      });
    }

    let loanStatus = await this.availLoanService
      .getSetLoanStatus("", this.loanObj, true)
      .then((response: any) => {
        if (
          response == 0 ||
          response == "0" ||
          response == undefined ||
          response == ""
        ) {
          return "";
        } else {
          return response?.Table;
        }
      })
      .catch((error) => {
        console.log(error, "error in svinstaloan");
        this.displayPopUpComponent.showPopUp(
          "Please try again",
          () => this.routerParamService.redirectToHome(this.loginType),
        );
        return "";
      });

    ///clear the loan detail section on stage 9
    if (Number(loanStatus?.STAGE_NO) === 9) {
      loanStatus.DETAIL = {}; // or null if preferred
      console.log("loan detail cleared on stage 9");
    }

    console.log(
      "aaaaa",
      Number(loanStatus?.STAGE_NO),
      this.validationService.checkIf24HoursPassed(loanStatus?.CREATED_DATE),
      this.validationService.checkIf24HoursPassed(
        loanStatus?.DETAIL?.isPolicyHolderSignied?.signedTimestamp,
      ),
      loanStatus?.CREATED_DATE,
      loanStatus?.DETAIL?.isPolicyHolderSignied?.signedTimestamp,
    );

    if (
      loanStatus?.STAGE_NO == "" ||
      loanStatus?.STAGE_NO == undefined ||
      loanStatus?.STAGE_NO == null ||
      Number(loanStatus?.STAGE_NO) == 7 ||
      Number(loanStatus?.STAGE_NO) == 8 ||
      Number(loanStatus?.STAGE_NO) == 9 ||
      (Number(loanStatus?.STAGE_NO) <= 3 &&
        this.validationService.checkIf24HoursPassed(
          loanStatus?.CREATED_DATE,
        )) ||
      this.validationService.checkIf24HoursPassed(
        loanStatus?.DETAIL?.isPolicyHolderSignied?.signedTimestamp,
      )
      //  || true
    ) {
      console.log("aaaaaiff");

      this.firstScreenPartA = false;
      this.firstScreenPartb = true;
      //sanidhya campaign loan 20/11/25

      if (this.CampaignCall) {
        await this.availLoanService
          .validateLoanFromDigipa(cpolicyNumber, "I")
          .then((response: any) => {
            this.interestRate = `${response.RESULT != "" ? response.RESULT : 0}%`;
          });
      } else {
        await this.availLoanService
          .validateLoanFromDigipa(policy.policyNumber, "I")
          .then((response: any) => {
            this.interestRate = `${response.RESULT != "" ? response.RESULT : 0}%`;
          });
      }

      console.log("loanmaount", this.loanamount);

      this.maxLoanAmount = parseFloat(this.loanamount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      });

      /////////////this code can be commented//////////////////
      //sanidhya campaign loan 20/11/25

      if (this.CampaignCall) {
        this.availLoanService
          .getLoanEnteredtDetails(cproposalNumber)
          .then((response: any) => {
            if (response.status == "1") {
              this.loanService.saveData({
                exsistingLoanDetails: {
                  isExsistingLoan:
                    response.data[0].Table_MIRLOAN_DTT != "-" ? true : false,
                  loanDate:
                    response.data[0].Table_MIRLOAN_DTT != "-"
                      ? moment(
                        response.data[0].Table_MIRLOAN_DTT,
                        "YYYY-MM-DD",
                      ).format("DD-MMM-YYYY")
                      : "",
                  accruedInterest:
                    response.data[0].MIR_LNACCINT_AMT != "-"
                      ? response.data[0].MIR_LNACCINT_AMT
                      : "0",
                  capitalizedInterest:
                    response.data[0].Table_MIRLOANINTYTD_AMTT != "-"
                      ? response.data[0].Table_MIRLOANINTYTD_AMTT
                      : "0",
                  principalAmount:
                    response.data[0].Table_MIRLOAN_AMTT != "-"
                      ? Number(response.data[0].Table_MIRLOAN_AMTT)
                      : 0,
                  interest:
                    response.data[0].Table_MIRLOANINTP_CTT != "-"
                      ? response.data[0].Table_MIRLOANINTP_CTT
                      : 0 + "%",
                },
              });
            }
          });
      } else {
        this.availLoanService
          .getLoanEnteredtDetails(policy.policyProposalNumber)
          .then((response: any) => {
            if (response.status == "1") {
              this.loanService.saveData({
                exsistingLoanDetails: {
                  isExsistingLoan:
                    response.data[0].Table_MIRLOAN_DTT != "-" ? true : false,
                  loanDate:
                    response.data[0].Table_MIRLOAN_DTT != "-"
                      ? moment(
                        response.data[0].Table_MIRLOAN_DTT,
                        "YYYY-MM-DD",
                      ).format("DD-MMM-YYYY")
                      : "",
                  accruedInterest:
                    response.data[0].MIR_LNACCINT_AMT != "-"
                      ? response.data[0].MIR_LNACCINT_AMT
                      : "0",
                  capitalizedInterest:
                    response.data[0].Table_MIRLOANINTYTD_AMTT != "-"
                      ? response.data[0].Table_MIRLOANINTYTD_AMTT
                      : "0",
                  principalAmount:
                    response.data[0].Table_MIRLOAN_AMTT != "-"
                      ? Number(response.data[0].Table_MIRLOAN_AMTT)
                      : 0,
                  interest:
                    response.data[0].Table_MIRLOANINTP_CTT != "-"
                      ? response.data[0].Table_MIRLOANINTP_CTT
                      : 0 + "%",
                },
              });
            }
          });
      }

      /////////////this code can be commented//////////////////
    } else {
      if (typeof loanStatus?.DETAIL === "object") {
        this.loanService.saveData(loanStatus?.DETAIL);
      }
      switch (loanStatus?.STAGE_NO) {
        case "1":
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            this.displayPopUpComponent.showPopUp(
              "Your BankAccount Confirmation is already done. Please proceed with Witness details.",
              this.routerParamService.navigate.bind(
                this,
                "/campaign/policy-loan/witness-details",
              ),
            );
          } else {
            this.displayPopUpComponent.showPopUp(
              "Your BankAccount Confirmation is already done. Please proceed with Witness details.",
              this.routerParamService.navigate.bind(
                this,
                "/post/policy-loan/witness-details",
              ),
            );
          }
          break;
        case "2":
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            //Added by Sanidhya
            this.displayPopUpComponent.showPopUp(
              "Your Witness Details is Confirmed . Proceed with E-sign.",
              this.routerParamService.navigate.bind(
                this,
                "/campaign/policy-loan/policy-loan-document",
              ),
            );
          } else {
            this.displayPopUpComponent.showPopUp(
              "Your Witness Details is Confirmed . Proceed with E-sign.",
              this.routerParamService.navigate.bind(
                this,
                "/post/policy-loan/policy-loan-document",
              ),
            );
          }
          break;
        case "3":
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            // Added by Sanidhya
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Please Complete your E-sign Process to Proceed Further.",
              this.routerParamService.navigate.bind(this, "/pre/track-loan"),
            );
          } else {
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Please Complete your E-sign Process to Proceed Further.",
              this.routerParamService.navigate.bind(
                this,
                "/post/policy-loan/track-policy-loan",
              ),
            );
          }
          break;
        case "4":
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Your Witness E-Sign is comepeleted Please Proceed With Tack Loan.",
              this.routerParamService.navigate.bind(this, "/pre/track-loan"),
            );
          } else {
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Your Witness E-Sign is comepeleted Please Proceed With Tack Loan.",
              this.routerParamService.navigate.bind(
                this,
                "/post/policy-loan/track-policy-loan",
              ),
            );
          }
          break;
        case "5":
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Loan Application is in progress for this policy.",
              this.routerParamService.navigate.bind(this, "/pre/track-loan"),
            );
          } else {
            this.displayPopUpComponent.buttonName = "Track Loan";
            this.displayPopUpComponent.showPopUp(
              "Loan Application is in progress for this policy.",
              this.routerParamService.navigate.bind(
                this,
                "/post/policy-loan/track-policy-loan",
              ),
            );
          }
          break;
        default:
          break;
      }
    }

    // }
  }

  onChangeLoanAmount(event: any, isCheckBox: boolean = false) {
    this.maxLoanAmountCheckBox = isCheckBox;
    this.loanAmount =
      event.target == ""
        ? ""
        : event.target == undefined
          ? parseInt(event.replace(/[^0-9.]/g, "") || 0)
          : parseInt(event.target.value.replace(/[^0-9.]/g, "") || 0);
    let minLoanAmount = this.loanObj.exsistingLoanDetails?.isExsistingLoan
      ? 10000
      : 20000;
    console.log(minLoanAmount, "minLoanAmount");
    if (this.loanAmount == "" || this.loanAmount === null || this.loanAmount === undefined) {
      this.loanAmountError = "";
      return false;
    }
    else if (
      Number(this.loanAmount) < minLoanAmount ||
      Number(this.loanAmount) >
      Number(this.maxLoanAmount.replace(/[^0-9.]/g, ""))
    ) {
      this.loanAmountError = `Please Enter Loan Amount between ${parseInt(
        minLoanAmount.toString(),
      ).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      })} and  ${this.maxLoanAmount}`;
      this.loanAmount = "";
      this.loanAmountInput.nativeElement.focus();
      return false;
    } else {
      this.loanAmountError = "";
      this.loanAmount = parseInt(this.loanAmount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      });
      return true;
    }
  }

  async onClickOfLoanDetails() {
    if (this.onChangeLoanAmount(this.loanAmount)) {
      await this.loanService.saveData({
        loanDetails: {
          loanAmount: parseFloat(
            this.loanAmount.replace(/[^0-9.]/g, "") || 0,
          ).toString(),
          maximumLoanAmount: parseFloat(
            this.maxLoanAmount.replace(/[^0-9.]/g, "") || 0,
          ).toString(),
          interestRate: this.interestRate,
          isValid: true,
        },
      });
      this.availLoanService
        .getSetLoanStatus("", this.loanObj)
        .then((res: any) => {
          if (res === "NO_QUOTE") {
            console.log("EARLY EXIT CASE");
            this.displayPopUpComponent.showPopUp(
              "Please try again",
              () => this.routerParamService.redirectToHome(this.loginType)
              // this.routerParamService.redirectToHome,
            );
          } else if (res == 0 || res == "0" || res == undefined || res == "") {
            // this.displayPopUpComponent.showPopUp("Please try again",this.routerParamService.redirectToHome)
          } else {
            //sanidhya campaign loan 20/11/25
            if (this.apiService.FromCampaign) {
              // Added by Sanidhya
              this.routerParamService.navigate(
                "/campaign/policy-loan/update-bank-account",
              );
            } else {
              this.routerParamService.navigate(
                "/post/policy-loan/update-bank-account",
              );
            }
          }
        })
        .catch((error) => {
          console.log(error, "error in svinstaloan");
          this.displayPopUpComponent.showPopUp(
            "Please try again",
            // this.routerParamService.redirectToHome,
            () => this.routerParamService.redirectToHome(this.loginType)


          );
        });
    } else
      this.displayPopUpComponent.showPopUp("Please Enter the Loan Amount.");
  }
}
