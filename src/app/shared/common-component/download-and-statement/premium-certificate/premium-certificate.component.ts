import { ChangeDetectorRef, Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { PremiumCertificateService } from './premium-certificate.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { formatDate } from '@angular/common';
import moment from 'moment';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';

@Component({
  selector: 'app-premium-certificate',
  standalone: false,
  templateUrl: './premium-certificate.component.html',
  styleUrl: './premium-certificate.component.scss',
})
export class PremiumCertificateComponent {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

  @Input() inputData: any;
  @Input() loginType: string;

  isSendOnMail: boolean;
  isLogin: boolean = false;
  dob: any;
  formattedDOB: any;
  personalData: any = {
    customerMobile: "",
    customerEmail: "",
  };
  policyInfo: any;
  yearList: any[] = [];
  visibleYears: number[] = [];
  selectedYear: string = '';
  visibleYearslength: boolean = false;

  constructor(
    private cd: ChangeDetectorRef,
    private apiService: ApiServiceService,
    private premiumCertificateService: PremiumCertificateService,
    private sendMailService: SendMailService,
    private stringsService: StringConstantService,
    private sessionStorageServices: SessionStorageService,
  ) { }

  ngOnInit(): void {
    this.isLogin = this.loginType == "post" ? true : false;
    this.initializeDropdowns();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputData']?.currentValue) {
      if (this.inputData?.policyNumber && this.loginType == "post") {
        this.loadDetails();
      };
      this.getPolicyInfo();
    }
  }

  initializeDropdowns() {
    // set year drop down for PPC document
    var today = new Date();
    var currentYear = today.getFullYear();
    var currentMonth = today.getMonth(); // + 2;

    if (currentMonth > 2) {
      var nextYear = currentYear + 1;
      var prevYear = currentYear - 1;
      this.yearList.push(currentYear + "-" + nextYear.toString().substring(2));
      this.yearList.push(prevYear + "-" + currentYear.toString().substring(2));
    } else {
      var prevYear = currentYear - 1;
      var befPrevYear = currentYear - 2;
      this.yearList.push(prevYear + "-" + currentYear.toString().substring(2));
      this.yearList.push(befPrevYear + "-" + prevYear.toString().substring(2));
    }
    this.selectedYear = this.yearList[0];
    // console.log('YearList', this.yearList);

    if (this.yearList?.length > 3) {
      // console.log("llll", this.yearList?.length);
      this.updateVisibleYearsPPC();
    } else {
      // console.log("llleeel", this.yearList?.length, this.yearList);
      this.visibleYears = this.yearList;
    }
  }

  loadDetails() {
    // console.log(this.inputData?.policyNumber);
    let customerDetails = this.sessionStorageServices.getCustomerDetails();
    var encryptedPolicyList: any =
      this.sessionStorageServices.getUserPolicies();
    if (typeof encryptedPolicyList === "string") {
      encryptedPolicyList = JSON.parse(encryptedPolicyList);
    }
    if (Array.isArray(encryptedPolicyList)) {
      const matchedPolicy = encryptedPolicyList.find(
        (policy: any) => policy.policyNumber === this.inputData?.policyNumber
      );

      if (matchedPolicy) {
        const issueDate = matchedPolicy.policyIssueDate;
        console.log("Matched Policy Issue Date:", issueDate);

        // Assign to your variable
        // this.policyIssueDate = issueDate;
        this.generateYearList(issueDate);
      } else {
        console.log(
          "No matching policy found for policyNo:",
          this.inputData?.policyNumber
        );
      }
    } else {
      console.log("Invalid policy list format:", encryptedPolicyList);
    }
    console.log(this.inputData?.policyNumber);

    console.log(customerDetails, "customerDetails", encryptedPolicyList);
  }

  generateYearList(issueDateStr: string) {
    this.yearList = []; // clear old values

    // convert DD-MM-YYYY or YYYY-MM-DD to date safely
    let parts = issueDateStr.includes("-")
      ? issueDateStr.split("-")
      : [issueDateStr];
    let year =
      parts[2]?.length === 4
        ? parseInt(parts[2]) // if DD-MM-YYYY
        : parseInt(parts[0]); // if YYYY-MM-DD

    const today = new Date();
    const currentYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;

    for (let y = year; y <= currentYear; y++) {
      const nextYear = (y + 1).toString().substring(2);
      this.yearList.push(`${y}-${nextYear}`);
    }
    this.yearList.reverse();

    // set latest year by default
    this.selectedYear = this.yearList[0];
    console.log('genYearList', this.yearList);

    if (this.yearList?.length > 3) {
      console.log("llll", this.yearList?.length);

      this.updateVisibleYearsPPC();
    } else {
      console.log("llleeel", this.yearList?.length);

      this.visibleYears = this.yearList;
    }


  }

  updateVisibleYearsPPC() {
    const firstHalf = this.yearList.slice(0, 3);
    const otherHalf = this.yearList.slice(3);

    this.visibleYears = [...firstHalf, ...otherHalf];
    this.visibleYearslength = true;
  }

  getPolicyInfo() {
    this.premiumCertificateService
      .getPolicyDetails(this.inputData)
      .then((policyData: any) => {
        if (policyData.CustDls != undefined) {
          policyData = policyData.CustDls;
          this.policyInfo = policyData.CustomerPolicyDetails;
          this.cd.detectChanges();
        }
      });
  }

  onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
    this.isSendOnMail = isEmail;
    this.proceedForStatement(action, input1, input2);
  }

  // proceedForStatement(action: any, inputValue: any, toDate: any) {

  //   // DOB formates
  //   if (this.inputData?.policyNumber !== undefined) {
  //     if (!this.isLogin) {
  //       this.formattedDOB = formatDate(
  //         this.inputData.dob,
  //         "dd-MMM-yyyy",
  //         "en-US"
  //       );
  //       this.dob = moment(this.inputData.dob, "YYYY-MM-DD").format(
  //         "MM/DD/YYYY"
  //       );
  //     } else
  //       this.dob = moment(
  //         this.inputData.dob,
  //         "MM-DD-YYYY"
  //       ).format("MM/DD/YYYY");
  //   }

  //   if (action === "PPC") {
  //     var policyNo =
  //       this.loginType == "pre"
  //         ? this.inputData.policyNumber +
  //         "|" +
  //         this.dob +
  //         "|" +
  //         "12345"
  //         : this.inputData.policyNumber;
  //     const dobFormatted = this.formatDOBtoMMDDYYYY(this.dob);

  //     if (!dobFormatted) {
  //       console.error("Invalid DOB. Cannot proceed with PDF download.");
  //       return; // Stop execution if DOB is invalid
  //     }

  //     this.premiumCertificateService
  //       .downloadPPCPDF(
  //         policyNo,
  //         inputValue,
  //         this.formattedDOB,
  //         this.loginType,
  //         this.isSendOnMail,
  //         dobFormatted
  //       )!
  //       .then((data: any) => {
  //         console.log(data,'data')
  //         if (this.isSendOnMail) {
  //           var dob =
  //             this.loginType == "post"
  //               ? moment(
  //                 this.inputData.dob
  //               ).format("YYYY-MM-DD")
  //               : this.inputData.dob;
  //           this.apiService
  //             .getUserEmail(
  //               "PolicyNo",
  //               this.inputData?.policyNumber,
  //               this.loginType,
  //               dob
  //             )
  //             .then((result: any) => {
  //               this.personalData = {
  //                 customerMobile: result.mobile,
  //                 customerEmail: result.data,
  //               };
  //           console.log(this.personalData,'this.personalData1')

  //             });
  //           // this.cd.detectChanges()
  //           console.log(this.personalData,'this.personalData2')
  //           this.sendMailService
  //             .sendMail(
  //               data,
  //               `${this.inputData.policyNumber}_PPC.pdf`,
  //               this.personalData.customerEmail,
  //               "PC",
  //               "",
  //               this.inputData.policyNumber,
  //               this.dob
  //             )
  //             .then((response) => {
  //               if (response == "1")
  //                 this.displayPopUpComponent.showPopUp(
  //                   this.stringsService.sendStatementOnEmailSuccess(
  //                     this.personalData.customerEmail,
  //                   )
  //                 );
  //               else this.emailFailureMsg("Premium Paid Certificate");
  //             });
  //         }
  //       })
  //       .catch((err: any) => {
  //         this.displayPopUpComponent.showPopUp(err);
  //         this.cd.detectChanges();
  //       });
  //   }
  // }

  async proceedForStatement(action: any, inputValue: any, toDate: any) {
    try {
      // ---------- DOB FORMATTING ----------
      if (this.inputData?.policyNumber !== undefined) {
        if (!this.isLogin) {
          this.formattedDOB = formatDate(
            this.inputData.dob,
            'dd-MMM-yyyy',
            'en-US'
          );

          this.dob = moment(this.inputData.dob, 'YYYY-MM-DD').format(
            'MM/DD/YYYY'
          );
        } else {
          this.dob = moment(
            this.inputData.dob,
            'MM-DD-YYYY'
          ).format('MM/DD/YYYY');
        }
      }

      // ---------- PPC ACTION ----------
      if (action !== 'PPC') return;

      const policyNo =
        this.loginType === 'pre'
          ? `${this.inputData.policyNumber}|${this.dob}|12345`
          : this.inputData.policyNumber;

      const dobFormatted = this.formatDOBtoMMDDYYYY(this.dob);

      if (!dobFormatted) {
        console.error('Invalid DOB. Cannot proceed with PDF download.');
        return;
      }

      // ---------- DOWNLOAD PDF ----------
      const data: any =
        await this.premiumCertificateService.downloadPPCPDF(
          policyNo,
          inputValue,
          this.formattedDOB,
          this.loginType,
          this.isSendOnMail,
          dobFormatted
        );

      console.log(data, 'PDF data');

      if (!this.isSendOnMail) return;

      // ---------- GET USER EMAIL ----------
      const dobForEmail =
        this.loginType === 'post'
          ? this.inputData.dob
          : this.inputData.dob;

      const result: any = await this.apiService.getUserEmail(
        'PolicyNo',
        this.inputData?.policyNumber,
        this.loginType,
        dobForEmail
      );

      // ---------- SET PERSONAL DATA ----------
      this.personalData = {
        customerMobile: result.mobile,
        customerEmail: result.data,
      };

      // ---------- SEND MAIL ----------
      const response: any = await this.sendMailService.sendMail(
        data,
        `${this.inputData.policyNumber}_PPC.pdf`,
        this.personalData.customerEmail,
        'PC',
        '',
        this.inputData.policyNumber,
        this.dob
      );

      if (response === '1') {
        this.displayPopUpComponent.showPopUp(
          this.stringsService.sendStatementOnEmailSuccess(
            this.personalData.customerEmail
          )
        );
      } else {
        this.emailFailureMsg('Premium Paid Certificate');
      }
    } catch (err: any) {
      console.error(err);
      this.displayPopUpComponent.showPopUp(err);
    }
  }

  formatDOBtoMMDDYYYY(dob: string): string {
    const date = new Date(dob);

    if (isNaN(date.getTime())) {
      console.error("Invalid date format received:", dob);
      return "";
    }

    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${month}${day}${year}`;
  }

  emailFailureMsg(docName: string) {
    this.displayPopUpComponent.showPopUp(
      `Failed to send ${docName} on email. Kindly try again later.`
    );
  }

}