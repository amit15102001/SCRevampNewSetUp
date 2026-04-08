import { formatCurrency } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { AvailLoanService } from '../../services/avail-loan/avail-loan.service';
import { FileUploadService } from '../../services/file-upload-Service/file-upload.service';
import { LoanDataModel } from '../../services/loan-data/loan-data-model';
import { LoanDataService } from '../../services/loan-data/loan-data.service';
import { PdfServiceService } from '../../services/pdf-service/pdf-service.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { UserDetailsService } from '../../services/user-detail/user-details.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { EsignService } from '../../services/e-sign/esign.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-track-loan-details',
  standalone: false,
  templateUrl: './track-loan-details.component.html',
  styleUrl: './track-loan-details.component.scss',
})
export class TrackLoanDetailsComponent implements  OnChanges {

  @Input() policyObj: any;
  @Input() loginType: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  loanObj: any;
  customerDetails: any;
  address: string;
  cityzipcode: string;
  loanAckId: any;
  loanDisDetails: any;


  constructor(
    private availTrackLoanService: AvailLoanService,
    private sessionStorageService: SessionStorageService,
    private esignService: EsignService,
    private fileUploadService: FileUploadService,
    private routerParameterService: RouteParamsService,
    private loanDataService: LoanDataService,
    private validationService: ValidationService,
    private pdfService: PdfServiceService,
    private loanService: LoanDataService,
    private apiService: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private router:Router,
    private routerParamService : RouteParamsService
  ) { }
  loanOj: LoanDataModel;
  trackLoanObj = {
    loanApplicationDate: '',
    loanAmount: '',
    policyNumber: '',
    status: '',
    isApplicationPresent: false,
    stage: '',
  };
  loanDet:any;
  showCompeleteApplicationButton: boolean = false;
  showEsignLinkButton: boolean = false;
  showdisbursmentbutton: boolean = false;
  eSignLinkButton = '';
  showEsignDownloadButton: boolean = false;
  custID: any;
  todaydate = new Date();
  loanDisbursementDate: any;
  formattedDate = this.formatDateToDDMMYYYY(this.todaydate);
  ngOnInit(): void {
    console.log(this.policyObj,"policyObj")

    const customerDetails = this.sessionStorageService.getCustomerDetails();
    this.address =
      [customerDetails?.HOLDER_COMMUNICATION_ADDRESS1, customerDetails?.HOLDER_COMMUNICATION_ADDRESS2, customerDetails?.HOLDER_COMMUNICATION_ADDRESS3]
        .filter(Boolean) // Removes null, undefined, or empty strings
        .join(', ');
    this.cityzipcode = [customerDetails?.HOLDER_COMMUNICATION_CITY, customerDetails?.HOLDER_COMMUNICATION_STATE, customerDetails?.HOLDER_COMMUNICATION_PINCODE]
      .filter(Boolean) // Removes null, undefined, or empty strings
      .join(', ');

    console.log(customerDetails, "this.personalDetailsAdd ")

    this.loanDataService.loanData$.subscribe((data) => {
      this.loanOj = data;
    });
    this.loanDataService.saveData({
      policy: {
        policyNumber: this.policyObj.policyNumber,
        custId: this.sessionStorageService.getCustomerId(),
      },
    });
    this.getLoanStatus();
    console.log(this.policyObj, 'uyuyy');
    console.log(this.loanOj, 'this.loanOj');
  }

  ngOnChanges(changes: SimpleChanges) {
  if (changes['policyObj'] && !changes['policyObj'].firstChange) {
    console.log("Policy changed:", this.policyObj);

    if (this.policyObj?.policyNumber) {
      this.loanDataService.saveData({
        policy: {
          policyNumber: this.policyObj.policyNumber,
          custId: this.sessionStorageService.getCustomerId(),
        },
      });
      console.log(this.policyObj,"  console.log(this.policyObj, 'uyuyy');")

      this.getLoanStatus(); // reload loan data
    }
  }
}


  redirectToSamepage = (loginType?: any) => {
    

    if (loginType == "post") {
     this.router.navigate(['/post/policy-loan/track-policy-loan'])
    } else {
      this.router.navigate(['/Home'])
    }

  };
//   redirectToSamepage = () => {
//   this.router.navigate(
//     this.loginType === 'post'
//       ? ['policy-loan/track-policy-loan']
//       : ['/track-loan']
//   );
// };
  //  removeLoan() {
  //   this.availTrackLoanService.getSetLoanStatus('7', this.data)

  // }



  formatDateToDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  async getLoanStatus() {

    await this.availTrackLoanService
      .getSetLoanStatus('', this.loanOj, true)
      .then(async (response: any) => {

        if (response !== 0 || response !== '0' || response !== undefined || response !== '') {
           this.custID = response?.Table?.DETAIL?.policy?.custId;
          this.loanAckId = response?.Table?.LOAN_ACK_ID;
          console.log(this.loanAckId, "LOAN_ACK_ID");
          this.loanDet=response;
          console.log(this.loanDet, "LOAN_ACK_ID");
          //  const data :any= {
          const policyData: any = {
            policyNumber: this.policyObj.policyNumber,
            ackNo: this.loanAckId,
          };
          // };
          this.availTrackLoanService.getLoanDisbursementDetails(policyData).then((response) => {
            this.loanDisDetails = response
            this.loanDisbursementDate = moment(
              this.loanDisDetails?.Table?.PAYMENT_DATE
            ).format('DD/MM/YYYY');
            // var abc=this.apiService.xmlToJson(response, "LoanDisburse");
            console.log(response, this.loanDisbursementDate, "loanDetails.loandisbursement")
          })
          console.log(response, "resss")
           if (this.loginType == "pre") {
            var custPipe = this.custID+"|"+this.policyObj.policyNumber+"|"+this.policyObj.otp
            this.userDetailsService
              .getCustomerDetailsHome("open", custPipe)
              .then((response: any) => {
                const customerDetails = response;
                this.address = [
                  customerDetails?.HOLDER_COMMUNICATION_ADDRESS1,
                  customerDetails?.HOLDER_COMMUNICATION_ADDRESS2,
                  customerDetails?.HOLDER_COMMUNICATION_ADDRESS3,
                ]
                  .filter(Boolean) // Removes null, undefined, or empty strings
                  .join(", ");

                this.cityzipcode = [
                  customerDetails?.HOLDER_COMMUNICATION_CITY,
                  customerDetails?.HOLDER_COMMUNICATION_STATE,
                  customerDetails?.HOLDER_COMMUNICATION_PINCODE,
                ]
                  .filter(Boolean) // Removes null, undefined, or empty strings
                  .join(", ");
              });
          }
          if (response?.Table != '' && response?.Table != undefined) {
            response = response?.Table;
            this.trackLoanObj.policyNumber = response?.POLICY_NO;
            this.trackLoanObj.loanAmount =
              response?.DETAIL?.loanDetails.loanAmount;
            this.trackLoanObj.loanApplicationDate = moment(
              response?.CREATED_DATE
            ).format('DD-MMM-YYYY');
            this.trackLoanObj.stage = response?.STAGE_NO;
            if (typeof response?.DETAIL === 'object') {
              this.loanDataService.saveData(response?.DETAIL);
            }


            if (Number(this.trackLoanObj?.stage) < 5) {
              if (
                !this.validationService.checkIf24HoursPassed(
                  response?.CREATED_DATE
                )
              ) {
                this.trackLoanObj.isApplicationPresent = true;
                switch (this.trackLoanObj.stage) {
                  case '1':
                    this.trackLoanObj.status = 'Bank Account Confirmation';
                    this.showCompeleteApplicationButton = true;
                    break;
                  case '2':
                    this.trackLoanObj.status = 'Witness Details Confirmed';
                    this.showCompeleteApplicationButton = true;
                    break;
                  case '3':
                    this.trackLoanObj.status = 'Policyholder signing';
                    const esignStatusResponse =
                      (await this.esignService.getEsignStatus(
                        response?.POLICY_HOLDER_DOC_ID
                      )) as {
                        status?: string;
                        signerEmailAddress?: string;
                        signerSigningStatus?: string;
                        nomineeEmailAddress?: string;
                        nomineeSigningStatus?: string;
                      };
                    console.log('eSign API response:', esignStatusResponse);
                    // await this.esignService.getEsignStatus(response?.POLICY_HOLDER_DOC_ID).then((response: any) => {
                    // if (response?.status === 'Signed') {

                    //   this.updatePolicyHolderStatus()
                    // }
                    if (esignStatusResponse?.status === 'Signed') {
                      // this.updatePolicyHolderStatus();
                      this.availTrackLoanService
                        .getSetLoanStatus('5', this.loanOj)
                        .then((response: any) => {
                          if (response !== 0 || response !== '0' || response !== undefined || response !== '') {
                            console.log(response, "response")
                            this.trackLoanObj.status = "Application In Progress"
                            this.showEsignDownloadButton = true;
                          } else {
                            this.displayPopUpComponent.showPopUp("Please try again",  () => this.routerParamService.redirectToHome(this.loginType))
                          }
                        });
                    } else {
                      if (
                        esignStatusResponse?.signerSigningStatus == 'Signed' &&
                        this.sessionStorageService.getItemFromSessionStorage(
                          'isRedirectedToProtean'
                        ) == 'true'
                      ) {
                        this.displayPopUpComponent
                          .showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you. Once e-signing done by witness, we will intimate you further.
                    Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`, () => this.routerParamService.redirectToHome(this.loginType));
                        this.sessionStorageService.removeItemInSessionStorage(
                          'isRedirectedToProtean'
                        );
                      }
                      this.trackLoanObj.status =
                        esignStatusResponse?.signerSigningStatus == 'Signed'
                          ? 'Witness signing pending'
                          : 'Policy Holder signing pending';
                      this.eSignLinkButton =
                        esignStatusResponse?.signerSigningStatus == 'Signed'
                          ? 'Re-send Witness E-sign Link'
                          : 'Proceed With Aadhar E-sign';
                      this.showEsignLinkButton = true;
                    }
                    // })
                    break;
                  default:
                    this.trackLoanObj.isApplicationPresent = false;
                    this.displayPopUpComponent.showPopUp(
                      'No Loan Request present.', 
  () => this.redirectToSamepage(this.loginType)
                    );
                    break;
                }
              } else if (
                this.validationService.checkIf24HoursPassed(
                  response?.CREATED_DATE
                )
              ) {
                const signedTimestamp = this.loanOj.isPolicyHolderSignied
                  ?.signedTimestamp
                  ? this.loanOj.isPolicyHolderSignied?.signedTimestamp?.toString()
                  : '';
                if (
                  Number(response?.STAGE_NO) == 3 &&
                  !this.validationService.checkIf24HoursPassed(signedTimestamp)
                ) {
                  console.log('sssss', this.loanOj);

                  this.trackLoanObj.isApplicationPresent = true;
                  switch (this.trackLoanObj.stage) {
                    case '3':
                      this.trackLoanObj.status = 'Policyholder signing';
                      await this.esignService
                        .getEsignStatus(response?.POLICY_HOLDER_DOC_ID)
                        .then((response: any) => {
                          if (response?.status === 'Signed') {
                            console.log(response?.status, 'SIigned');
                            this.availTrackLoanService
                              .getSetLoanStatus('5', this.loanOj)
                              .then((response: any) => {
                                if (response !== 0 || response !== '0' || response !== undefined || response !== '') {
                                  this.trackLoanObj.status = "Application In Progress"
                                  this.showEsignDownloadButton = true;
                                } else {
                                  this.displayPopUpComponent.showPopUp("Please try again",  () => this.routerParamService.redirectToHome(this.loginType))

                                }

                              });


                            // this.updatePolicyHolderStatus(); ----- onlu use if need to push case manually 
                          } else {
                            if (
                              response?.signerSigningStatus == 'Signed' &&
                              this.sessionStorageService.getItemFromSessionStorage(
                                'isRedirectedToProtean'
                              ) == 'true'
                            ) {
                              this.displayPopUpComponent
                                .showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you. Once e-signing done by witness, we will intimate you further.
                    Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`);
                              this.sessionStorageService.removeItemInSessionStorage(
                                'isRedirectedToProtean'
                              );
                            }
                            this.trackLoanObj.status =
                              response?.signerSigningStatus == 'Signed'
                                ? 'Witness signing pending'
                                : 'Policy Holder signing pending';
                            this.eSignLinkButton =
                              response?.signerSigningStatus == 'Signed'
                                ? 'Re-send Witness E-sign Link'
                                : 'Proceed With Aadhar E-sign';
                            this.showEsignLinkButton = true;
                          }
                        });
                      break;
                    default:
                      this.trackLoanObj.isApplicationPresent = false;
                      this.displayPopUpComponent.showPopUp(
                        'No Loan Request present.',
                      () => this.redirectToSamepage(this.loginType)
                      );
                      break;
                  }
                } else
                   this.loanDet = "0"
                  this.displayPopUpComponent.showPopUp(
                    'Your Request has been Auto Cancelled',
                    () => this.redirectToSamepage(this.loginType)
                  );
              }
            } else if (Number(this.trackLoanObj?.stage) >= 5) {

              switch (this.trackLoanObj.stage) {
                case '5':
                  this.trackLoanObj.isApplicationPresent = true;
                  this.showEsignDownloadButton = true;
                  this.trackLoanObj.status = 'Application In Progress';
                  this.availTrackLoanService
                    .validateLoanFromDigipa(this.trackLoanObj.policyNumber, 'S')
                    .then((response: any) => {
                      if (response?.RESULT == 'Loan Disbursed') {
                        this.availTrackLoanService
                          .getSetLoanStatus('6', this.loanOj)
                          .then((response) => {
                            this.trackLoanObj.status = 'Loan Disbursed';
                            this.showdisbursmentbutton = true;

                          });
                      } else if (response?.RESULT == 'Rejected') {
                        this.availTrackLoanService
                          .getSetLoanStatus('10', this.loanOj)
                          .then((response) => {
                            this.trackLoanObj.status = 'Rejected by user';
                          });
                      }

                    });
                  break;
                case '6':
                  const data: any = {
                    policyData: {
                      policyNumber: this.trackLoanObj.policyNumber,
                      ackNo: this.loanAckId
                    }
                  };
                  this.availTrackLoanService.getLoanDisbursementDetails(data).then((response) => {
                    console.log(response, "loanDetails.loandisbursement")
                  })
                  this.trackLoanObj.isApplicationPresent = true;
                  this.showdisbursmentbutton = true;
                  this.showEsignDownloadButton = true;
                  this.trackLoanObj.status = 'Loan Disbursed';
                  break;
                ////new change ///rejected case
                case '9':
                  this.trackLoanObj.isApplicationPresent = true;
                  this.showdisbursmentbutton = false;
                  this.showEsignDownloadButton = false;
                  this.trackLoanObj.status = 'Esign rejected by policyholder';
                  break;
                ///new change
                case '10':
                  this.trackLoanObj.isApplicationPresent = true;
                  this.showdisbursmentbutton = false;
                  this.showEsignDownloadButton = false;
                  this.trackLoanObj.status = 'Rejected by user';
                  break;
                default:
                  this.trackLoanObj.isApplicationPresent = false;
                  this.displayPopUpComponent.showPopUp(
                    'No Loan Request present.',
                   () => this.redirectToSamepage(this.loginType)
                  );
                  break;

              }
            }

            else
              this.displayPopUpComponent.showPopUp(
                'No Loan Request present.',
                 () => this.redirectToSamepage(this.loginType)
              );
          } else
            this.displayPopUpComponent.showPopUp(
              'No Loan Request present.',
          () => this.redirectToSamepage(this.loginType)
            );
        }
        else {
          this.displayPopUpComponent.showPopUp("Please try again",  () => this.routerParamService.redirectToHome(this.loginType))
        }
      });
  }

redirectHome = () => {
  if(this.loginType == 'post'){

    this.router.navigate(['/post/home']); 
  }else{

  this.router.navigate(['/']); 
  }
};


  onCompeteApplication = () => {
    if (this.loginType == 'post')
      this.routerParameterService.navigate('/post/policy-loan');
    else
      this.displayPopUpComponent.showPopUp(
        'Please login to complete the loan application.',
        this.routerParameterService.navigate.bind(this, '/')
      );
  };


  resendESignLink() {
    if (this.eSignLinkButton == 'Proceed With Aadhar E-sign') {
      this.sessionStorageService.setItemInSessionStorage(
        'isRedirectedToProtean',
        'true'
      );
      window.location.href =
        this.loanOj.isPolicyHolderSignied?.pHEsignURL ?? '';
    } else {
      this.esignService
        .getResentEsignLink(this.loanOj.isPolicyHolderSignied?.esignPHDocId)
        .then((response: any) => {
          if (response?.status == 1) {
            console.log(response?.status, 'response?.status');

            this.displayPopUpComponent.showPopUp(
              'Link has Been sent on Witness Email/Mobile NO.'
            );
          } else this.displayPopUpComponent.showPopUp('Failed to sent link.');
        });
    }
  }

  downLoanEsignDocument() {
    this.esignService
      .getEsignStatusPDF(this.loanOj.isPolicyHolderSignied?.esignPHDocId)
      .then((response: any) => {
        if (response?.success == 'Success') {
          if (
            response?.base64String.length != 0 ||
            response?.base64String.length != "" ||
            response?.base64String.length != undefined
          ) {
            this.pdfService.downloadPDF(
              response?.base64String,
              this.loanOj.policy?.policyNumber + "_ESIGN_0.pdf",
            );
          } else {
            this.displayPopUpComponent.showPopUp("Document Download Failed.");
          }
        } else
          this.displayPopUpComponent.showPopUp('Document Download Failed.');
      });
  }

  downloadLoanDisbursementLetter() {


    this.generateLoanDisbursementLetter(this.loanOj).then(
      (base64pdf: string) => {
        const byteCharacters = atob(base64pdf);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });
        const fileName = `${this.loanOj.policy?.policyNumber}_DISBURSEMENT.pdf`;

        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = fileName;
        link.click();

        setTimeout(() => window.URL.revokeObjectURL(link.href), 100);
      }
    );
  }

  // <---------------------------Loan disbursment PDF ------------------------>
  generateLoanDisbursementLetter = (policyObj: any) => {
    let content = [
      {
        style: "benefitIllustratorHeading",
        table: {
          widths: ["auto", "*"],
          body: [
            [
              {
                image: `sbiLogo`,
                width: 60,
                alignment: "left",
                border: [false, false, false, true],
              },
              {
                text: ` POLICY LOAN DISBURSEMENT LETTER `,
                alignment: "center",
                margin: [0, 15, 0, 0],
                border: [false, false, false, true],
              },
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        table: {
          widths: ["*"],
          body: [
            [
              {
                text: `Registered & Corporate Office: Natraj, M.V. Road, & Western Express Highway Junction, Andheri (East), Mumbai - 400 069. IRDAI Reg. No. 111 | Toll Free No: 1800 267 9090 | Website: www.sbilife.co.in | Email: info@sbilife.co.in | CIN: L99999MH2000PLC129113`,
                alignment: "center",
                fontSize: 7,
                color: "grey",
                border: [true, false, true, true],
              },
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        margin: [0, 20, 0, 0],
        table: {
          widths: ["*"],
          body: [
            [
              {
                text: `Date: ${this.formattedDate}`,
                alignment: "right",
                border: [false, false, false, false],
                fontSize: 9,
              },
            ],
            [
              {
                text: `To`,
                margin: [0, 10, 0, 2],
                fontSize: 9,
                bold: true,
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `${policyObj?.policy?.policyHolderName}\n${this.address}\n${this.cityzipcode}\n${policyObj?.policy?.mobileNo}`,
                margin: [0, 0, 0, 10],
                fontSize: 9,
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `Subject: Policy Loan Disbursement Advice for your SBI Life Policy number ${policyObj?.policy?.policyNumber}`,
                fontSize: 9,
                bold: true,
                margin: [0, 5, 0, 5],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `Dear ${policyObj?.policy?.policyHolderName},`,
                fontSize: 9,
                margin: [0, 5, 0, 5],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `Thank you for trusting SBI Life as your preferred Life Insurance partner. We are pleased to inform you that your request for a loan against your insurance policy has been processed successfully. Below are the details of your loan disbursement:`,
                fontSize: 9,
                margin: [0, 5, 0, 5],
                border: [false, false, false, false],
              },
            ],
            [
              {
                ul: [
                  `Policy Number: ${policyObj.policy?.policyNumber}`,
                  `Loan Amount Approved: ₹ ${formatCurrency(
                    this.loanDisDetails?.Table?.NET_PAYMENT,
                    "en-IN",
                    " ",
                    "",
                    "1.0-0",
                  )}`,
                  `Disbursement Date: ${this.loanDisbursementDate}`,
                  `Interest Rate: ${policyObj.loanDetails?.interestRate}`,
                ],
                fontSize: 9,
                margin: [10, 5, 0, 10],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `We have credited the amount into your bank account as per the following details:`,
                fontSize: 9,
                margin: [0, 5, 0, 5],
                border: [false, false, false, false],
              },
            ],
            [
              {
                ul: [
                  `Bank Name: ${this.loanDisDetails?.Table?.BANK_NAME}`,
                  `Account Number: ${this.loanDisDetails?.Table?.BANK_AC_NUMBER}`,
                  `Transaction Reference Number: ${this.loanDisDetails?.Table?.PAYMENT_NO}`,
                ],
                fontSize: 9,
                margin: [10, 5, 0, 10],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `Important Information:`,
                bold: true,
                fontSize: 9,
                margin: [0, 10, 0, 5],
                border: [false, false, false, false],
              },
            ],
            ...[
              `(1) The policy shall be assigned absolutely to and held by the ‘Company’, their successors and assignees as security for the repayment of the Loan together with applicable interest and all expenses.`,
              `(2) In case of maturity or death claim or surrender, SBI Life shall deduct the outstanding loan + interest before settlement.`,
              `(3) If the loan exceeds surrender value, the policy will be foreclosed after intimation.`,
              `(4) Interest will be calculated compounding half yearly from the loan disbursement date.`,
              `(5) Loan interest rate is as decided by SBI Life from time to time.`,
            ].map((line) => [
              {
                text: line,
                fontSize: 9,
                margin: [10, 2, 0, 0],
                border: [false, false, false, false],
              },
            ]),
            [
              {
                text: `Please ensure timely repayment to avoid impacts on your policy benefits.`,
                fontSize: 9,
                margin: [0, 10, 0, 10],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `Thanking You,\n\nSBI Life Insurance Co. Ltd.\nApne Liye. Apno Ke Liye`,
                fontSize: 9,
                margin: [0, 10, 0, 0],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `This is a system-generated letter and does not require a signature.`,
                italics: true,
                fontSize: 8,
                margin: [0, 10, 0, 0],
                border: [false, false, false, false],
              },
            ],
          ],
        },
      },
    ];

    let styles = {
      benefitIllustratorHeading: {
        fontSize: 12,
        bold: true,
        margin: [0, 5, 0, 0],
      },
      smallFontSize: { fontSize: 8 },
    };

    const footer = function (currentPage: number, pageCount: number) {
      return {
        margin: [40, 0, 40, 10],
        fontSize: 5,
        layout: 'noBorders',
        table: {
          widths: ['*'],
          body: [
            [
              {
                stack: [
                  {
                    text: [
                      {
                        text: 'SBI Life Insurance Company Limited | Registered and Corporate Office: ',
                        bold: true,
                      },
                      'Natraj, M.V Road and Western Express Highway Junction, Andheri (East), Mumbai - 400 069.\n',
                      { text: 'Central Processing Centre: ', bold: true },
                      'Seawoods Grand Central, Navi Mumbai – 400706.\n',
                      {
                        text: 'IRDAI Reg. No. 111 | CIN: L99999MH2000PLC129113 | Toll Free: 1800 267 9090 (24X7) | ',
                      },
                      {
                        text: 'www.sbilife.co.in',
                        link: 'http://www.sbilife.co.in',
                        color: 'blue',
                        decoration: 'underline',
                      },
                      ' | ',
                      {
                        text: 'info@sbilife.co.in',
                        link: 'mailto:info@sbilife.co.in',
                        color: 'blue',
                        decoration: 'underline',
                      },
                    ],
                  },
                ],
              },
            ],
          ],
        },
      };
    };

    return this.pdfService.generatePDF(
      content,
      footer,
      styles
    ) as Promise<string>;
    // .then((base64pdf) => {
    //   const pdfString = base64pdf as string;
    //   sessionStorage.setItem('loanDisbursementPDF', pdfString);
    // this.loanService.saveData({
    //   loanDisbursementPDF: {
    //     fileName: `${policyObj.policy?.policyNumber}_DISBURSEMENT.pdf`
    //   }
    // });
    // });
  };


  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.loanDataService.clearData();
  }



  // <--------------------------Code need to be remove in Production  --------------------->
  async pushToDigiPay(): Promise<boolean> {
    console.log('pushToDigiPay');
    if (typeof this.loanOj === 'object') {


      const isPushed = await this.availTrackLoanService.pushLoanDetailsToDigiPay(this.loanOj).then((response: any) => {
        if (response != '0' && typeof response === 'object') {
          if (response?.status?.toLocaleLowerCase() == 'success') {
            this.displayPopUpComponent.showPopUp(response?.statusMsg)
            return true
          }
          else {
            this.displayPopUpComponent.showPopUp(response.statusMsg)
            return false;

          }

        }
        else this.displayPopUpComponent.showPopUp('Service is down at the moment, please try after some time.', this.routerParameterService.redirectToHome); return false
      })

      return isPushed
    } else {
      this.displayPopUpComponent.showPopUp('Please Resubmit the Request.');
      return false;
    }
  }

  async updatePolicyHolderStatus() {
    console.log('updatePolicyHolderStatus');
    if (this.loanOj != undefined && this.loanOj != null) {
      var isDigipayHit = await this.pushToDigiPay();
      if (isDigipayHit) {
        this.loanDataService.saveData({ isAppliationInProgress: true });
        this.availTrackLoanService
          .getSetLoanStatus('5', this.loanOj)
          .then((response: any) => {
            if (response !== 0 || response !== '0' || response !== undefined || response !== '') {
              this.trackLoanObj.status = 'Application process';
              this.esignService
                .getEsignStatusPDF(
                  this.loanOj.isPolicyHolderSignied?.esignPHDocId
                )
                .then((response: any) => {
                  console.log(response);
                  if (response?.success == 'Success') {
                    //upload signed  pdf here and hit Digipay service
                    this.fileUploadService
                      .uploadFileDigipayService(
                        response?.base64String,
                        this.loanOj.policy?.policyNumber + '_ESIGN_0.pdf',
                        this.loanOj.policy?.policyNumber,
                        'pdf'
                      )
                      .then((response) => { });
                  }
                });
            } else {
              this.displayPopUpComponent.showPopUp("Please try again", this.routerParameterService.redirectToHome)

            }

          });
      }
    } else
      this.displayPopUpComponent.showPopUp(
        'Please Re-Submit the request',
        this.onCompeteApplication
      );
  }

}
