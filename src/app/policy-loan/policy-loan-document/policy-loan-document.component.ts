import { formatCurrency } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Tooltip } from 'bootstrap';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../shared/global-component/double-action-popup/double-action-popup.component';
import { AvailLoanService } from '../../shared/services/avail-loan/avail-loan.service';
import { LoanDataService } from '../../shared/services/loan-data/loan-data.service';
import { PdfServiceService } from '../../shared/services/pdf-service/pdf-service.service';
import { RouteParamsService } from '../../shared/services/route-params/route-params.service';
import { SendMailService } from '../../shared/services/send-mail/send-mail.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { LoanDataModel } from '../../shared/services/loan-data/loan-data-model';
import { NumbertowordsService } from '../../shared/services/numbers-to-words/numbertowords.service';
import { EsignService } from '../../shared/services/e-sign/esign.service';

@Component({
  selector: 'app-policy-loan-document',
  standalone: false,
  templateUrl: './policy-loan-document.component.html',
  styleUrl: './policy-loan-document.component.scss',
})
export class PolicyLoanDocumentComponent implements OnInit {



  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  city: any;


  constructor(
    private pdfService: PdfServiceService,
    public NumbersToWordService: NumbertowordsService,
    private sendmailService: SendMailService,
    private loanService: LoanDataService,
    private esignService: EsignService,
    private availLoanService: AvailLoanService,
    private routerParamService: RouteParamsService,
    public router: Router,
    private sanitizer: DomSanitizer,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,

  ) {

  }
  @ViewChild('tooltipDiv', { static: false }) tooltipDiv!: ElementRef;
  private tooltipInstance!: Tooltip;

  ngAfterViewInit() {
    const tooltipElement = this.tooltipDiv.nativeElement;
    this.tooltipInstance = new Tooltip(tooltipElement);
  }



  showTooltip(element: HTMLElement, event: Event) {
    event.stopPropagation();
    if (!this.tooltipInstance) {
      this.tooltipInstance = new Tooltip(element);
    }
    this.tooltipInstance.show();
  }
  loanObj: LoanDataModel
  isModalVisible: boolean = false;
  modalHeader: string = '';
  modalContent: string = '';
  Number = Number
  iAgreeFlag: boolean = false
  isTermsAndConditionViewed: boolean = false
  selectedType: any;
  currLat: any;
  currLng: any;
  todaydate = new Date()
  formattedDate = this.formatDateToDDMMYYYY(this.todaydate);
    pdfData: string;



  showtext: boolean = false
 

  ngOnInit(): void {
    console.log(this.todaydate)
    console.log(this.formattedDate)
    console.log(this.formatDateToDDMMYYYY(this.todaydate))
    this.getCurrentLocation();
    this.loanService.loanData$.subscribe(data => {
      this.loanObj = data
      console.log(this.loanObj, this.loanObj.bankDetails?.formValues?.bankAccType, "this.loanObj")
      if (data.isRedirectedToEsign) {
        this.esignService.getEsignStatus(data?.isPolicyHolderSignied?.esignPHDocId).then((response: any) => {
          if (response?.signerSigningStatus == 'Signed') {
            //sanidhya campaign loan 20/11/25
            if (this.apiService.FromCampaign) {
              this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you.Once e-signing done by witness, we shall process further. Check updates in <b>TRACK LOAN</b>.
Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`, this.routerParamService.redirectToCamp)
            } else {

              this.displayPopUpComponent.showPopUp(`Thank you for completing signing of the document. We have sent the document to Witness as selected by you.Once e-signing done by witness, we shall process further. Check updates in <b>TRACK LOAN</b>.
                Please note that this link is valid only for 24 HRs and the request will be rejected thereafter. You will then have to restart the process`, this.routerParamService.redirectToPostLoginHome )
            }
          }
          else {
            if (this.apiService.FromCampaign) {
              this.displayPopUpComponent.showPopUp('You have not done document esigning. Please proceed again through Track Loan.', this.routerParamService.navigate.bind(this, '/pre/track-loan', JSON.stringify({ policy: data.policy?.policyNumber })))
            } else {
              this.displayPopUpComponent.showPopUp('You have not done document esigning. Please proceed again through Track Loan.', this.routerParamService.navigate.bind(this, '/post/policy-loan/track-policy-loan', JSON.stringify({ policy: data.policy?.policyNumber })))
            }
          }

        })
      }
    });

  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {

        this.currLat = position.coords.latitude;
        this.currLng = position.coords.longitude;
        console.log('coordinates', this.currLat, this.currLng)
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${this.currLat}&lon=${this.currLng}`)
          .then(res => res.json())
          .then(data => {
            const city = data.address.city || data.address.town || data.address.village;
            this.city = city;
            console.log('City:', city);
          })
          .catch(err => console.error(err));

      });
    }
    else {
      console.log("Geolocation is not supported by this browser.");
    }
  }

  getFormattedDate(): string {
    const day = this.todaydate.getDate();
    const month = this.todaydate.toLocaleString('default', { month: 'long' });
    const year = this.todaydate.getFullYear();
    const suffix = this.getDaySuffix(day);
    return `Executed on this ${day}${suffix} day of ${month} ${year} at ${this.city ?? '..................'}`;
  }

  getDaySuffix(day: number): string {
    if (day >= 11 && day <= 13) return 'th';
    switch (day % 10) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  }

  formatDateToDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  //Term and Condition modal 

  onClickTermsAndCondition() {
    this.isModalVisible = true
    this.modalHeader = 'Terms and Conditions';
    this.modalContent = '•Rate of Interest on loan will be as decided by SBI Life Insurance Co Ltd from time to time in this regard.<br> •Once the loan is sanctioned , the policy will be assigned in favour of SBI Life Insurance Co Ltd.<br> •Credit of the loan amount in the given bank account will be construed as acknowledgement and proper receipt of the loan by the policyholder.<br> •Interest will be calculated compounding half yearly from the date of disbursement of loan. '
  }

  onCloseModal = (event: any) => {
    this.isModalVisible = false
    this.isTermsAndConditionViewed = true
  }

  // CTA button on I Agree Generate PDF Form 
  onClickIAgree() {
    if (this.iAgreeFlag && this.isTermsAndConditionViewed) this.generateLoanRequestForm(this.loanObj)
  }

  //PDF generation Code for Insta Loan Form
  generateLoanRequestForm = (policyObj: any) => {

    let content = [

      {
        style: "benefitIllustratorHeading",
        table: {
          margin: [0, 5, 0, 0],
          widths: ["auto", "*"],
          alignment: "center",
          border: [false, false, false, false],
          body: [
            [{
              image: `sbiLogo`,
              width: 60,
              align: "left",
              border: [false, false, false, true],
            },
            {
              text: ` LOAN AGAINST POLICY REQUEST FORM `,
              width: 100,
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
        margin: [0, 10, 0, 0],
        table: {
          widths: ['*', "*"],
          alignment: "center",
          body: [
            [
              {
                text: "",
                margin: [0, 5, 0, 3],
                alignment: "center",
                fontSize: 9,
                border: [false, false, false, false],
              },
              {
                text: `Date: ${this.formattedDate}`,
                margin: [0, 5, 0, 3],
                alignment: "right",
                fontSize: 9,
                border: [false, false, false, false],
              },

            ],
            [
              {
                text: `Loan Application for SBI Life Policy No :`,
                margin: [0, 5, 0, 3],
                alignment: "right",
                fontSize: 9,
                border: [false, false, false, false],
              },
              {
                text: ` ${policyObj.policy?.policyNumber}`,
                margin: [0, 5, 0, 3],
                alignment: "left",
                fontSize: 9,
                border: [false, false, false, false],
              },

            ]
          ],
        }
      },
      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ['*'],
          alignment: "center",
          body: [

            [
//changes from eval to Number
              {
                text: `Please grant me an advance of Rs ${formatCurrency(
                  Number(policyObj.loanDetails?.loanAmount?.toString()),
                  "en-IN",
                  " ",
                  "",
                  "1.0-0"
                )}/-(Rupees ${this.NumbersToWordService.numberToWordsIndian(parseFloat(policyObj.loanDetails?.loanAmount))} Only) by way of loan against the above referred policy, on which I agree to pay interest as declared by the Company from time to time.`,
                alignment: "left",
                margin: [2, 5, 0, 0],
                fontSize: 9,
                bold: true,
                border: [true, true, true, false],
              }
            ],
            [{
              text: 'I further agree to place the following endorsement on the policy:',
              alignment: "left",
              margin: [2, 5, 0, 0],
              fontSize: 9,
              border: [true, false, true, false],
            },],
            [{
              text: `“ADVANCE(S) BY WAY OF LOAN WHEN GRANTED AGAINST SECURITY OF THE POLICY SHALL BE MADE BY THE COMPANY ON THE FOLLOWING TERMS & CONDITIONS”:`,
              alignment: "left",
              margin: [2, 5, 0, 0],
              fontSize: 9,
              border: [true, false, true, false],
            },],
            [{
              text: `(1) The policy shall be assigned to and held by the ‘Company’, their successors and assignees as security for the repayment of the Loan together with applicable interest and all expenses which may be incurred in connection therewith.`,
              alignment: "left",
              margin: [5, 5, 0, 0],
              fontSize: 9,
              border: [true, false, true, false],
            },],
            [{
              text: ` (2) In case the policy attains maturity or if a claim has become due on account of death or any other reason or if the policy is surrendered or any supplementary benefit has become payable during the period when the loan or any portion thereof is outstanding, the Company shall be entitled to deduct such outstanding amount together with applicable interest and expenses, from the policy moneys and pay the balance if any to the Nominee/Claimant.`,
              alignment: "left",
              margin: [5, 5, 0, 0],
              fontSize: 9,
              border: [true, false, true, false],
            },],
            [{
              text: `(3) Other than In-Force policy, in case outstanding loan amount including interest exceeds the surrender value, the policy would be foreclosed after giving intimation and reasonable opportunity to the Policyholder to continue the policy.   On such foreclosure, the contract of insurance will stand terminated and all the benefits under the policy shall automatically cease.`,
              alignment: "left",
              margin: [5, 5, 0, 0],
              fontSize: 9,
              border: [true, false, true, false],
            },],
            [
              {
                border: [true, false, true, true],
                columns: [
                  {
                    width: '50%',
                    stack: [
                      { text: 'Name & Signature of Witness', bold: true, fontSize: 9 },
                      // { text: 'Policyholder', bold: true, fontSize: 9 }
                    ],
                    margin: [10, 52, 0, 10],

                  },
                  {
                    width: '50%',
                    stack: [
                      { text: 'Name & Signature of Policyholder', bold: true, alignment: 'right', fontSize: 9 }
                    ],
                    margin: [0, 52, 10, 10],
                  }
                ]
              }
            ],
          ]

        },

      },



      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ['*'],
          body: [
            [
              {
                text: 'Bank Details for Direct Credit (# For NRE accounts, letter from bank is required for direct credit of the payment)',
                alignment: 'center',
                fontSize: 9,
                bold: true,
                border: [true, true, true, false],
                margin: [0, 0, 0, 10]
              }
            ],
            [
              {
                text: `Bank Name: ${policyObj.bankDetails?.bankName}`,
                fontSize: 9,
                border: [true, false, true, false],
                margin: [0, 5]
              }
            ],
            [
              {
                columns: [
                  {
                    width: 'auto',
                    text: 'ACCOUNT TYPE:',
                    fontSize: 9,
                    margin: [0, 0, 5, 0]
                  },
                  {
                    width: '*',
                    text:
                      `${policyObj.bankDetails?.formValues?.bankAccType === 'SAV' ? ' SAVINGS ' : ''} ` +
                      `${policyObj.bankDetails?.formValues?.bankAccType === 'CUR' ? ' CURRENT ' : ''} ` +
                      `${policyObj.bankDetails?.formValues?.bankAccType === 'NRE' ? ' NRE' : ''} `,
                    fontSize: 9,
                    margin: [0, 0, 0, 0]
                  }
                ],
                border: [true, false, true, false],
                margin: [0, 0]
              }

            ],
            [
              {
                text: `Account Number: ${policyObj.bankDetails?.formValues?.bankAccNo}`,
                fontSize: 9,
                border: [true, false, true, false],
                margin: [0, 5]
              }
            ],
            [
              {
                text: `IFS Code: ${policyObj.bankDetails?.formValues?.bankIFSCCode}`,
                fontSize: 9,
                border: [true, false, true, true],
                margin: [0, 5]
              }
            ],

          ]
        }
      },
      { text: '', margin: [0, 30, 0, 0], pageBreak: 'before', },



      {
        style: 'smallFontSize',

        table: {
          margin: [0, 50, 0, 10],
          widths: ['*'],
          alignment: "center",
          body: [
            [
              {
                text: ` Terms and Conditions `,
                alignment: "left",
                fontSize: 10,
                bold: true,
                border: [false, false, false, false],
              },
            ],

            [
              {
                text: `• Rate of Interest on loan will be as decided by SBI Life Insurance Co Ltd from time to time in this regard.`,
                alignment: "left",
                fontSize: 9,
                bold: false,
                margin: [5, 5, 0, 0],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `• Once the loan is sanctioned , the policy will be absolutely assigned in favour of SBI Life Insurance Co Ltd.`,
                alignment: "left",
                fontSize: 9,
                bold: false,
                margin: [5, 5, 0, 0],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `• Credit of the loan amount in the given bank account will be construed as acknowledgement and proper receipt of the loan by the policyholder.`,
                alignment: "left",
                fontSize: 9,
                bold: false,
                margin: [5, 5, 0, 0],
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: `• Interest will be calculated compounding half yearly from the date of disbursement of loan.`,
                alignment: "left",
                fontSize: 9,
                bold: false,
                margin: [5, 5, 0, 0],
                border: [false, false, false, false],
              },
            ],


          ],
        },
      },
      { text: '', margin: [0, 20, 0, 0], },

      {
        style: 'smallFontSize',

        table: {
          widths: ['*'],
          body: [
            [
              {
                text: 'FORM OF ASSIGNMENT OF THE POLICY BY THE POLICY HOLDER IN FAVOUR OF SBI LIFE FOR THE PURPOSE OF LOAN AGAINST THE POLICY',
                bold: true,
                alignment: 'center',
                fontSize: 11,
                border: [true, true, true, true],
                margin: [5, 5, 5, 5],
              },
            ],
            [
              {
                text: `I, ${policyObj.policy?.policyHolderName} the holder of the ${policyObj.policy?.productName} policy bearing No ${policyObj.policy?.policyNumber} issued by SBI Life Insurance Company Ltd., do hereby transfer and assign all my rights and benefits under the policy in favour of the Company for a valuable consideration.`,
                fontSize: 9,
                margin: [5, 10, 5, 0],
                border: [true, false, true, false],
              },
            ],
            [
              {
                text: `I hereby acknowledge that, the assignment is complete and effectual upon the execution of this endorsement. I further acknowledge that any benefits payable under the policy while the assignment is valid and effective shall be utilized by the Company to offset the outstanding loan.`,
                fontSize: 9,
                margin: [5, 5, 5, 5],
                border: [true, false, true, true],
              },
            ],
            [
              {
                text: this.getFormattedDate(),
                fontSize: 9,
                margin: [5, 10, 5, 10],
                border: [true, false, true, false],
              },
            ],
            [
              {
                columns: [
                  { text: 'Name & Signature of Witness', border: [true, true, true, true], margin: [5, 20, 5, 0], alignment: 'left', width: '33%' },
                  {
                    stack: [
                      { text: 'SBI Life Insurance Co Ltd.', bold: true, alignment: 'center' },
                      { text: 'Assignee', alignment: 'center' }
                    ],
                    border: [true, true, true, true],
                    margin: [5, 20, 5, 0],
                    width: '34%',
                  },
                  { text: 'Name & Signature of Policyholder', border: [true, true, true, true], margin: [5, 20, 5, 0], alignment: 'right', width: '33%' },
                ],
                border: [true, false, true, false],
                margin: [0, 25, 0, 0],
                bold: true,
                fontSize: 9
              },
            ],
            [
              {
                columns: [
                  {
                    width: '50%',
                    text: [
                      { text: 'Witness Name: ', bold: true },
                      `${policyObj.witnessDetails?.formValues?.name} \n\n`,
                      { text: 'Date: ', bold: true },
                      `${this.formattedDate}\n\n`,
                      { text: 'Place of Witness: ', bold: true },
                      "................."],
                    fontSize: 9,
                    margin: [5, 0, 5, 5],
                  },
                  {
                    width: '50%',
                    text: `Certified that the contents of the above assignment were explained by me to the Assignor in English language and that he/she affixed his/her signature thereto in my presence after thoroughly understanding the same`,
                    italics: true,
                    fontSize: 9,
                    margin: [5, 20, 5, 0],
                  }
                ],
                columnGap: 10,
                border: [true, false, true, true],
                margin: [0, 0, 0, 10],
              }
            ]
          ],
        },
      }
    ];

    let styles: any = {
      tableSingleRow: {
        fontSize: 15,
        bold: true,
        margin: [0, 5, 0, 15],
      },
      tableLastRow: {
        fontSize: 15,
        bold: true,
        margin: [0, 0, 0, 0],
      },
      unorderedList: {
        margin: [0, 0, 0, 15],
      },
      boldText: {
        bold: true,
      },
      smallFontSize: {
        fontSize: 8,
      },
      noBorderCellStyle: {
        border: [false, false, false, false],
      },
      addressFontStyle: {
        fontSize: 8,
        bold: true,
        alignment: "right",
      },
      benefitIllustratorHeading: {
        fontSize: 12,
        bold: true,
        margin: [0, 5, 0, 0],
      },
      smallestFontSize: {
        fontSize: 6,
      },
      theSmallestFontSizePossible: {
        fontSize: 4,
      },
    }
    const footer = function (currentPage: number, pageCount: number) {
      return {
        margin: [40, 0, 40, 10], // left, top, right, bottom
        fontSize: 5,
        layout: 'noBorders',
        table: {
          widths: ['*'],
          body: [[
            {
              stack: [
                {
                  text: [
                    { text: 'SBI Life Insurance Company Limited | Registered and Corporate Office: ', bold: true },
                    { text: 'Natraj, M.V Road and Western Express Highway Junction, Andheri (East), Mumbai - 400 069. Tel: (022) 61910000.\n' },
                    { text: 'Central Processing Centre: ', bold: true },
                    { text: '7th Level (D Wing) & 8th Level, Seawoods Grand Central, Tower 2, Plot No R-1, Sector 40 Seawoods, Nerul Node, Navi Mumbai – 400706.\n' },
                    { text: 'IRDAI Registration No. 111 | CIN: L99999MH2000PLC129113 | Toll Free No: 1800 267 9090 (Timings: 24X7)', bold: true },
                    { text: '| Visit: ', bold: true },
                    { text: 'www.sbilife.co.in', link: 'http://www.sbilife.co.in', color: 'blue', decoration: 'underline' },
                    { text: ' | E-mail: ', bold: true },
                    { text: 'info@sbilife.co.in', link: 'mailto:info@sbilife.co.in', color: 'blue', decoration: 'underline' }
                  ]
                }

              ]
            }
          ]]
        }
      };
    };

    this.pdfService.generatePDF(content, footer, styles).then((base64pdf) => {
      const pdfString = base64pdf as string;
         this.pdfData = base64pdf as string;
      sessionStorage.setItem('loanPDF', pdfString);
      this.loanService.saveData({

        loanFormPDF: {
          // pdfBase64: base64pdf,
          fileName: this.loanObj.policy?.policyNumber + "_ESIGN_0.pdf"
        }
      })
    });
    console.log({
      content,
      footer,
      styles
    });

  }
  // CTA buttopn on Download PDF Form 
  onDownloadClick() {

    if (this.iAgreeFlag) {
      console.log(this.loanObj);
      var base64pdf = sessionStorage.getItem('loanPDF');
       if (base64pdf == "" || base64pdf == null || base64pdf == undefined) {
        base64pdf = this.pdfData
      }
      this.pdfService.downloadPDF(base64pdf, this.loanObj.loanFormPDF?.fileName)
    }
    else this.displayPopUpComponent.showPopUp('Please Select the Declaration.')

  }

  cancelRequest() {

    this.doubleActionPopupComponent.action1 = "Ok";
    this.doubleActionPopupComponent.action2 = "Cancel";
    const rawHtml = `<span style="font-size: 18px !important;">Your request will be discarded</span>`;
    this.doubleActionPopupComponent.popUpMsgg = this.sanitizer.bypassSecurityTrustHtml(rawHtml) as SafeHtml;
    this.doubleActionPopupComponent.show = true;
  }
  cancelAction() {
    this.availLoanService.getSetLoanStatus('7', this.loanObj).then((res: any) => {
      if (res !== 0 || res !== '0' || res !== undefined || res !== '') {
        //sanidhya campaign loan 20/11/25
        if (this.apiService.FromCampaign) {
          this.router.navigate(["/campaign/avail-loan"]); // Added by Sanidhya
        } else {
          this.router.navigate(["/post/home"]);
        }
      }
      else {
        this.displayPopUpComponent.showPopUp("Please try again", this.routerParamService.redirectToPostLoginHome)
      }

    }).catch((error) => {
      console.log(error, "error in svinstaloan")
      this.displayPopUpComponent.showPopUp("Please try again", this.routerParamService.redirectToPostLoginHome)
    })


  }
  //CTA button on Send Email 
  onSendEmailClick() {
    console.log(this.loanObj?.loanFormPDF?.fileName, this.loanObj, "this.loanObj.loanFormPDF?.fileName")

    if (this.loanObj.policy?.email == "" || this.loanObj.policy?.email == undefined || this.loanObj.policy?.email == null) {
      this.displayPopUpComponent.showPopUp('Please register your Email for E-Sign process.', this.routerParamService.navigate.bind('post/update-email'))
    }
    else {
      var base64 = sessionStorage.getItem('loanPDF');
      this.sendmailService.sendMailNew(base64,
        this.loanObj.loanFormPDF?.fileName,
        'komal.mahale@nusummit.com',
        this.sendmailService.sendMailConfig.coe,
        "",
        "",
        "",
        "",
        "",
        "").then((response) => {
          if (response == 1) this.displayPopUpComponent.showPopUp('Link has been send on mail')
          else this.displayPopUpComponent.showPopUp('Please Try again , Email Send Failed.')
        })
    }
  }

   validationEsignReq(loanpdf: any, policyObj: any): { status: boolean; message: string } {

    var details = this.sessionStorageService.getCustomerDetails();
    var name = details?.HOLDER_FIRSTNAME;
    var mobile: any = this.sessionStorageService.getCustomerMobile();

    if (!loanpdf || loanpdf.trim() === "") {
      return { status: false, message: "Loan PDF cannot be fetched" };
    }

    if (!policyObj?.policy?.policyNumber) {
      return { status: false, message: "Policy No not found" };
    }

    if (!mobile || mobile.trim() === "") {
      return { status: false, message: "Mobile No not found" };
    }

    if (!name || name.trim() === "") {
      return { status: false, message: "Policy holder name not found" };
    }
    if (!policyObj.witnessDetails?.formValues?.email || policyObj.witnessDetails?.formValues?.email.trim() === "") {
      return { status: false, message: "Witness email not found" };
    }
    if (!policyObj.witnessDetails?.formValues?.mobile || policyObj.witnessDetails?.formValues?.mobile.trim() === "") {
      return { status: false, message: "Witness mobile no not found" };
    }
    if (!policyObj.witnessDetails?.formValues?.name || policyObj.witnessDetails?.formValues?.name.trim() === "") {
      return { status: false, message: "Witness name not found" };
    }

    return { status: true, message: "" }; // ✅ all ok
  }



  // CTA button on Proceed with Aadhar E-sign 
 onAadharEsign() {
    const digipayXML = this.availLoanService.getDigipayLoanRequestXML();
    if (this.iAgreeFlag) {

      var loanpdf = sessionStorage.getItem("loanPDF");
      if (loanpdf == "" || loanpdf == null || loanpdf == undefined) {
        loanpdf = this.pdfData
      }

      const validationMsg = this.validationEsignReq(loanpdf, this.loanObj);

      // ❌ stop execution if missing anything
      if (!validationMsg.status) {
        this.displayPopUpComponent.showPopUp(validationMsg.message);
        return;
      }
      if (validationMsg.status == true) {
        this.esignService.getEsignLink(this.loanObj).then((response: any) => {
          console.log(response, "onadharesign")

          if (response != undefined && response != 0) {
            if (response.status == 1) {

              const currentTime = moment().format("YYYY-MM-DD HH:mm:ss Z");

              this.loanService.saveData({
                isRedirectedToEsign: true,
                isPolicyHolderSignied: {
                  esignPHDocId: response?.docid,
                  isPHSigned: true,
                  pHEsignURL: response?.url,
                  signedTimestamp: currentTime
                },

              })
              sessionStorage.setItem('digipayXML', digipayXML)

              console.log("loamobj", this.loanObj)

              this.availLoanService.getSetLoanStatus('3', this.loanObj).then((res) => {
                if (res == 0 || res == '0') {
                  this.displayPopUpComponent.showPopUp("Please try again", this.routerParamService.redirectToPostLoginHome)
                } else {
                  //sanidhya campaign loan 20/11/25
                  // this.sessionStorageService.setItemInSessionStorage('EsignUrl', JSON.stringify({ url: response?.url, docId: response?.docid, isRediredted: true, policy: this.loanObj.policy?.policyNumber, custId: this.loanObj.policy?.custId }))
                  if (this.apiService.FromCampaign) {
                    this.sessionStorageService.setItemInSessionStorage('EsignUrl', JSON.stringify({ url: response?.url, docId: response?.docid, isRediredted: true, policy: this.apiService.policyNumberForKams, custId: this.apiService.custIdforCamp }))
                  } else {
                    this.sessionStorageService.setItemInSessionStorage('EsignUrl', JSON.stringify({ url: response?.url, docId: response?.docid, isRediredted: true, policy: this.loanObj.policy?.policyNumber, custId: this.loanObj.policy?.custId }))
                  }
                  if (this.apiService.FromCampaign) {
                    this.router.navigate(['/campaign/esign-link']);
                  } else {
                    this.router.navigate(['/post/esign-link']);
                  }
                }
              })

            }
          } else if (response == 0 || response == undefined || response == '') {
            this.displayPopUpComponent.showPopUp("Please try again Later with E-sign.")
          }
          else this.displayPopUpComponent.showPopUp("Please try again Later with E-sign.")
        })
      } else {
        this.displayPopUpComponent.showPopUp(validationMsg.message);
        return;
      }


    }
    else this.displayPopUpComponent.showPopUp('Please Select the Declaration.')

  }

}

