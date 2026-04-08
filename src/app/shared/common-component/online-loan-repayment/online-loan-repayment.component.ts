import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { RevivalService } from '../../services/revival/revival.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { PolicyInputWithDobComponent } from '../../global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { formatDate } from '@angular/common';
import moment from 'moment';
import { DocumentsListServiceService } from '../download-and-statement/shared-acknowledgement/documents-list-service.service';
import { PolicyDetailsModel } from './policy-details-model/policy-details-model';
import { OnlineLoanDetailsService } from './online-loan-details.service';
import { Router } from '@angular/router';
import { BasePostComponent } from '../../../post/pages/base-post/base-post.component';

@Component({
  selector: 'app-online-loan-repayment',
  standalone: false,
  templateUrl: './online-loan-repayment.component.html',
  styleUrl: './online-loan-repayment.component.scss',
})
export class OnlineLoanRepaymentComponent extends BasePostComponent implements OnInit {
  todayDate: any;

  constructor(
    private stringsService: StringConstantService,
    private apiService: ApiServiceService,
    public validationService: ValidationService,
    private revivalService: RevivalService,
    private documentService: DocumentsListServiceService,
    private getLoandetailsService: OnlineLoanDetailsService,
    private routerParamService: RouteParamsService,
    private router: Router,
  ) { super()
      this.todayDate =  moment().format('DD/MM/YYYY');
console.log(this.todayDate);
   }

  // ngOnInit(): void {
  //   this.getLoanDetailsData();
  // }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.["inputData"]?.currentValue?.policyNumber !==
      changes?.["inputData"]?.previousValue?.policyNumber ||
      changes?.["inputData"]?.currentValue?.dob !==
      changes?.["inputData"]?.previousValue?.dob
    ) {
      // changes found then follow below steps
      this.policyDetails = new PolicyDetailsModel(); // 1. reset state(displayed data) when any change in user inputs
      this.getLoanDetailsData();
      this.todayDate =  moment().format('DD/MM/YYYY');
console.log(this.todayDate);
    }
  }

  timeoutId: any;
  @Output() hideDropdown = new EventEmitter<boolean>();

  ngOnDestroy() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  @Input() inputData: any;
  policyDetails: PolicyDetailsModel = new PolicyDetailsModel();
  showloanDetails: boolean = false;
  showIframe: boolean = false;
  private isRazorPay: boolean = false;
  TXN_STATUS: string = "";
  paymentStatusSucess: boolean = false;
  paymentStatusfailed: boolean = false;
  finalUrl = "";
  // public dropdownMenu: boolean = false;
  amountError: string | null = null;
  apiData: IgetLoanData = {};
  selectedOpt: any;
  enteredAmount: any;
  showViewReceipt = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  onRadioButtonChange(event: any) {
    this.enteredAmount = "";
    this.amountError = "";
  }

  getLoanDetailsData() {
    console.log(this.inputData);
    this.apiService
      .getUserEmailNew(
        "PolicyData",
        this.inputData.policyNumber,
        // this.inputData.loginType,
        this.inputData.dob,
      )
      .subscribe((res: any) => {
        if (res.status == 0) {
          // failure occured
          this.displayPopUpComponent.showPopUp(
            this.stringsService.validateInputDetailsMsg,
            this.goHomePage
          );
        } else {
          this.inputData.proposalNo = res.otherData.POLICYPROPOSALNUMBER;
          this.getLoandetailsService
            .getLoanDetails(this.inputData)
            .subscribe((loanData) => {
              if (loanData == 0) {
                this.displayPopUpComponent.showPopUp(
                  "Service is down at moment, Please try after some time",
                  this.routerParamService.redirectToHome,
                );
                return;
              }
              const result = loanData["NS2:InquiryLoanValuesResponse"].RESULT;
              const loanResponse = loanData["NS2:InquiryLoanValuesResponse"];
              if (result === "OK") {
                const transformedResponse =
                  this.getLoandetailsService.replaceHyphensWithUnderscores(
                    loanResponse,
                  );

                let loanDate =
                  transformedResponse.TableMIR_LOAN_DT_T.MIR_LOAN_DT_T[0];

                const loanAmount = parseFloat(
                  transformedResponse.TableMIR_LOAN_AMT_T.MIR_LOAN_AMT_T[0],
                );
                if (
                  !loanDate ||
                  (typeof loanDate === "string" && loanDate.trim() === "") ||
                  (typeof loanDate === "object" &&
                    Object.keys(loanDate).length === 0) ||
                  isNaN(loanAmount) ||
                  loanAmount <= 0
                ) {
                  this.displayPopUpComponent.showPopUp(
                    "No loan payments are associated with this policy.",
                    this.goHomePage
                  );
                  this.showloanDetails = false;
                } else {
                  this.showloanDetails = true;
                  const [year, month, day] = loanDate.split("-").map(Number);
                  const parsedDate = new Date(year, month - 1, day); // Month is 0-based
                  const formatted = formatDate(
                    parsedDate,
                    "dd/MM/yyyy",
                    "en-IN",
                  );
                  loanDate = formatted;
                }
                const principalOutstanding =
                  parseFloat(transformedResponse.MIR_DV_LOAN_REPAY_AMT) -
                  parseFloat(transformedResponse.MIR_LN_ACC_INT_AMT) -
                  parseFloat(
                    transformedResponse.TableMIR_LOAN_INT_YTD_AMT_T
                      .MIR_LOAN_INT_YTD_AMT_T[0],
                  ) -
                  parseFloat(
                    transformedResponse.TableMIR_INT_DUE_AMT_T
                      .MIR_INT_DUE_AMT_T,
                  );
                const interestOutstanding =
                  parseFloat(transformedResponse.MIR_LN_ACC_INT_AMT) +
                  parseFloat(
                    transformedResponse.TableMIR_LOAN_INT_YTD_AMT_T
                      .MIR_LOAN_INT_YTD_AMT_T[0],
                  ) +
                  parseFloat(
                    transformedResponse.TableMIR_INT_DUE_AMT_T
                      .MIR_INT_DUE_AMT_T,
                  );
                const Overall_Outstanding = parseFloat(
                  transformedResponse.MIR_DV_LOAN_REPAY_AMT,
                );
                // // Assign data to apiData
                this.apiData.LoanDate = loanDate;
                this.apiData.Interest_Outstanding = interestOutstanding;
                this.apiData.Principal_Outstanding = principalOutstanding;
                this.apiData.Overall_Outstanding = Overall_Outstanding;
                this.selectedOpt = this.apiData.Overall_Outstanding;
                this.apiData.policyNumber = this.inputData.policyNumber;
              } else {
                const messageContent = loanResponse.Messages;
                if (messageContent) {
                  this.displayPopUpComponent.showPopUp(
                    messageContent,
                    this.goHomePage
                  );
                  this.showloanDetails = false;
                  this.paymentStatusfailed = false;
                  this.paymentStatusSucess = false;
                }
              }
            });
        }
      });
  }

  redirectToPaymentGateway() {
    let varData =
      this.selectedOpt === "payInAmount"
        ? this.enteredAmount
        : this.selectedOpt;
    let pipeData =
      this.selectedOpt === "payInAmount"
        ? `enteredAmount: ${this.enteredAmount} | principalAmount: ${this.apiData?.Principal_Outstanding} | interestAmount: ${this.apiData?.Interest_Outstanding}`
        : `enteredAmount: ${this.selectedOpt} | principalAmount: ${this.apiData?.Principal_Outstanding} | interestAmount: ${this.apiData?.Interest_Outstanding}`;

    if (this.selectedOpt === "payInAmount") {
      const min = this.apiData?.Interest_Outstanding ?? 0;
      const max = this.apiData?.Overall_Outstanding ?? 0;

      if (
        this.enteredAmount === null ||
        this.enteredAmount === undefined ||
        this.enteredAmount < min ||
        this.enteredAmount > max
      ) {
        this.amountError = `Minimum amount should be interest and Maximum amount Should be Overall Outstanding`; // Set the error message
        return;
      } else {
        this.amountError = null; // Clear the error if the validation passes
      }
    }

    this.apiService
      .callServiceHits(
        "OnlineLoanRepayment",
        pipeData,
        this.apiData.policyNumber,
      )
      .then(() => {
        let formattedDate = formatDate(Date(), "dd-MM-yyyy", "en-IN");
        let loanDateFormat = moment(this.apiData.LoanDate, "DD/MM/YYYY").format(
          "DD-MM-YYYY",
        );
        this.finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${this.apiData.policyNumber}&PremiumAmount=${varData}&date=${formattedDate}&Source=PL&PLDate=${loanDateFormat}`;
        this.showIframe = true; // Only if you want to show iframe
        const utcDate = new Date();
        const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
        const istDate = new Date(utcDate.getTime() + istOffsetMs);
        const convertedDate = istDate.toISOString().replace("Z", "+05:30");
        let jsonData = {
          policyNumber: this.inputData?.policyNumber,
          dob: this.inputData?.dob,
          loginType: this.inputData?.loginType,
          LoanDate: this.apiData?.LoanDate,
          loanAmount: varData,
          userClickTime: convertedDate,
        };
        sessionStorage.setItem("showIframe", JSON.stringify(this.showIframe));
        sessionStorage.setItem("UserLoanDetails", JSON.stringify(jsonData));
        window.location.href = this.finalUrl;
      });
  }

  validateEnteredAmount() {
    if (this.selectedOpt === "payInAmount") {
      const min = this.apiData?.Interest_Outstanding ?? 0;
      const max = this.apiData?.Overall_Outstanding ?? 0;

      if (this.enteredAmount < min || this.enteredAmount > max) {
        this.amountError = `Minimum amount should be interest and Maximum amount Should be Overall Outstanding.`;
      } else {
        this.amountError = null; // Clear the error
      }
    }
  }

  onClickViewReceipt() {
    this.revivalService
      .getRPPaymentStatusGlobal(
        this.inputData.policyNumber,
        moment(this.inputData.dob).format("DD-MMM-YYYY"),
        this.inputData.loginType,
      )
      .then((data: any) => {
        try {
          this.TXN_STATUS =
            data.PolicyData?.Table !== undefined
              ? data.PolicyData.Table.TXN_STATUS
              : "";

          if (
            this.TXN_STATUS == "Success" ||
            this.TXN_STATUS.includes("Success")
          ) {
            this.documentService
              .getLoanRPreceipt_newscrpre_updt(
                this.inputData.policyNumber,
                moment(this.inputData.dob).format("MM/DDYYYY"),
                this.apiData.LoanDate,
                "pre",
              )
              .then((data: any) => {
                window.open(data, "_blank");
                // this.initializeFeedback();
              })
              .catch((error: any) => {
                this.displayPopUpComponent.showPopUp(
                  error,
                  this.goHomePage
                );
              });
          } else {
            this.displayPopUpComponent.showPopUp(
              "Your Payment is Unsuccessful.",
              this.goHomePage
            );
          }
        } catch (e) {
          this.displayPopUpComponent.showPopUp(
            "Your Payment is Unsuccessful.",
            this.goHomePage
          );
        }
      });
  }

  goHomePage = () => {
    if (this.loginType == 'post') {
      this.router.navigate(['post/home']);
    } else {
      this.router.navigate(['/']);
    }
  }
}

export interface IgetLoanData {
  LoanDate?: string;
  Principal_Outstanding?: number;
  Interest_Outstanding?: number;
  Overall_Outstanding?: number;
  policyNumber?: string;
}
