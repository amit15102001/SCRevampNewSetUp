import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { DocumentListService } from '../../documents-list/document-list.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import moment from 'moment';
import { formatDate } from '@angular/common';
import { DoubleActionPopupComponent } from '../../../global-component/double-action-popup/double-action-popup.component';

@Component({
  selector: 'app-renewal-premium',
  standalone: false,
  templateUrl: './renewal-premium.component.html',
  styleUrl: './renewal-premium.component.scss',
})
export class RenewalPremiumComponent {
  @Output() validateEmitter = new EventEmitter<boolean>();
  @Input() inputData: any;
  @Input() isUlipPolicy: boolean;
  @Input() loginType: string;
  @Input() personalData: any = {
    customerMobile: "",
    customerEmail: "",
  };
  isLogin: boolean = false;
  formattedDOB: any;
  isOTPVerified: boolean = false;
  panCardNo: any;
  OTPInput: any = {};
  otpSentMsg: string = "";
  isSendOnMail: boolean = false;
  policyIssueDate: any;
  campaign: boolean = false;
  yesterday: any = "";
  assesmentYear: any = "";
  dob: any;
  maxHeight = "150 px";
  visibleYears: number[] = [];
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(DoubleActionPopupComponent) doubleActionPopupComponent: DoubleActionPopupComponent;

  constructor(
    private stringsService: StringConstantService,
    private apiService: ApiServiceService,
    private documentListService: DocumentListService,
    public validationService: ValidationService,
    private sendMailService: SendMailService,
    private route: Router,
    private sessionStorageServices: SessionStorageService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.["inputData"]?.currentValue?.policyNumber !==
      changes?.["inputData"]?.previousValue?.policyNumber ||
      (this.loginType !== "post" &&
        changes?.["inputData"]?.currentValue?.dob !==
        changes?.["inputData"]?.previousValue?.dob)
    ) {
      this.personalData = {
        customerMobile: "",
        customerEmail: "",
      };
    }

  }

  ngOnInit(): void {
    this.isLogin = this.loginType == "post" ? true : false;
  }

  loadDetails() {
    console.log(this.inputData?.policyNumber);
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
        this.policyIssueDate = issueDate;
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

  onClickDownload(action: any, input1: any, input2: any, isEmail: boolean = false) {
    this.isSendOnMail = isEmail;
    this.validateEmitter.emit(); // validate form fields of parent component
    if (this.inputData?.policyNumber !== undefined) {
      if (!this.isLogin) {
        try {
          this.formattedDOB = formatDate(
            this.inputData.dob,
            "dd-MMM-yyyy",
            "en-US"
          );
          this.dob = this.inputData.dob
          console.log('DOBBBB', this.inputData.dob)
        } catch (e) {
          return;
        }
      } else {
        console.log('DOBB', this.sessionStorageServices.getCustomerDOB())
        // this.dob = this.sessionStorageServices.getCustomerDOB();
        this.dob = moment(this.sessionStorageServices.getCustomerDOB(), "DD-MM-YYYY").format(
          "MM/DD/YYYY"
        );
      }

      this.proceedForStatement(action, input1, input2);

      // if (
      //   this.personalData.customerEmail !== undefined &&
      //   this.personalData.customerEmail !== null &&
      //   this.personalData.customerEmail?.trim() !== ""
      // ) {
        
      // } else {
      //   // fetch mobile & email first then fetch statement
      //   this.getMobileEmailBasedOnPolicy().then(() => {
      //     this.proceedForStatement(action, input1, input2);
      //   });
      // }
    } else {
      console.log('policy not found')
    }
  }

  // onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
  //   console.log('year', input1);

  //   this.proceedForStatement(action, input1, input2);

  //   // this.isSendOnMail = isEmail;
  //   // this.validateEmitter.emit(); // validate form fields of parent component

  //   // if (this.inputData?.policyNumber !== undefined) {
  //   //   if (!this.isLogin) {
  //   //     try {
  //   //       this.formattedDOB = formatDate(
  //   //         this.inputData.dob,
  //   //         "dd-MMM-yyyy",
  //   //         "en-US"
  //   //       );
  //   //       this.dob = moment(this.inputData.dob, "YYYY-MM-DD").format(
  //   //         "MM/DD/YYYY"
  //   //       );
  //   //     } catch (e) {
  //   //       return false;
  //   //     }
  //   //   } else
  //   //     this.dob = moment(
  //   //       this.sessionStorageServices.getCustomerDOB(),
  //   //       "DD-MM-YYYY"
  //   //     ).format("MM/DD/YYYY");

  //   //   if (this.isLogin && !(action === "PolicyDoc")) {
  //   //     if (
  //   //       this.personalData.customerEmail !== undefined &&
  //   //       this.personalData.customerEmail !== null &&
  //   //       this.personalData.customerEmail?.trim() !== ""
  //   //     ) {
  //   //       this.proceedForStatement(action, input1, input2);
  //   //     } else {
  //   //       // fetch mobile & email first then fetch statement
  //   //       this.getMobileEmailBasedOnPolicy().then(() => {
  //   //         this.proceedForStatement(action, input1, input2);
  //   //       });
  //   //     }
  //   //   } else {
  //   //     // if (
  //   //     //   this.personalData.customerMobile !== undefined &&
  //   //     //   this.personalData.customerMobile !== null &&
  //   //     //   this.personalData.customerMobile?.trim() !== ""
  //   //     // ) {
  //   //     //   this.generateOTPAndProceedFurther(action, input1, input2);
  //   //     // } else {
  //   //     //   // fetch mobile & email first then fetch statement
  //   //     //   this.getMobileEmailBasedOnPolicy().then(() => {
  //   //     //     this.generateOTPAndProceedFurther(action, input1, input2);
  //   //     //   });
  //   //     // }
  //   //   }
  //   // }


  // }

  // get mobile & email based on policy
  // customerEmail
  // custMobile
  // getMobileEmailBasedOnPolicy() {
  //   return new Promise<void>((resolve, reject) => {
  //     var dob =
  //       this.loginType == "post"
  //         ? this.sessionStorageServices.getCustomerDOB() : moment(this.inputData.dob, "MM/DD/YYYYY").format(
  //           "DD-MM-YYYY"
  //         );
  //     this.apiService
  //       .getUserEmail(
  //         "PolicyNo",
  //         this.inputData?.policyNumber,
  //         this.loginType,
  //         dob
  //       )
  //       .then((result: any) => {
  //         if (
  //           result?.mobile == undefined ||
  //           result?.mobile == null ||
  //           result?.mobile?.trim() == ""
  //         ) {
  //           this.displayPopUpComponent.showPopUp(
  //             this.stringsService.mobileNotRegistered
  //           );
  //           reject();
  //         } else if (
  //           (result?.data == undefined ||
  //             result?.data == null ||
  //             result?.data?.trim() == "") &&
  //           this.isSendOnMail
  //         ) {
  //           this.doubleActionPopupComponent.action1 = "skip";
  //           this.doubleActionPopupComponent.action2 = "Update Email";
  //           this.doubleActionPopupComponent.popUpMsgg = "Mail ID not registered for this policy, please use Download Option to generate. or Update your Email";
  //           this.doubleActionPopupComponent.show = true;
  //         } else {
  //           this.personalData = {
  //             customerMobile: result.mobile,
  //             customerEmail: result.data,
  //           };
  //           resolve();
  //         }
  //       });
  //   });
  // }

  // update email routAction

  skip() {

  }

  updateEmailAction() {
    if (this.loginType == "post") this.route.navigate([`post/update-email`]);
    else this.route.navigate(["/update-email"]); //change the route
  }

  proceedForStatement(action: any, inputData: any, toDate: any) { debugger
    var ranPolicy = "";
    let pol = this.inputData.policyNumber.split("");
    var counter = 0;
    for (let i = 1; i <= 35; i++) {
      if (i % 3 == 0) {
        ranPolicy = ranPolicy + pol[counter];
        counter++;
      } else {
        ranPolicy = ranPolicy + parseInt((Math.random() * 10).toString(), 10);
      }
    }
    var rprStatementUrl = `https://sbilposservices.sbilife.co.in/rpr.aspx?pol=${ranPolicy}`;
    if (this.isSendOnMail) {
      if (
        this.inputData?.custMobile == undefined ||
        this.inputData?.custMobile == null ||
        this.inputData?.custMobile?.trim() == ""
      ) {
        this.displayPopUpComponent.showPopUp(
          this.stringsService.mobileNotRegistered
        );
      } else if (
        (this.inputData?.customerEmail == undefined ||
          this.inputData?.customerEmail == null ||
          this.inputData?.customerEmail?.trim() == "")
      ) {
        this.doubleActionPopupComponent.action1 = "skip";
        this.doubleActionPopupComponent.action2 = "Update Email";
        this.doubleActionPopupComponent.popUpMsgg = "Mail ID not registered for this policy, please use Download Option to generate. or Update your Email";
        this.doubleActionPopupComponent.show = true;
      }else{
        const subject = `Renewal Premium Receipt - ${this.inputData.policyNumber}`;
        this.sendMailService
          .sendMail(
            "",
            "",
            this.inputData.customerEmail,
            "RR",
            rprStatementUrl,
            this.inputData.policyNumber,
            this.dob
          )
          .then((response) => {
            if (response == "1")
              this.displayPopUpComponent.showPopUp(
                this.stringsService.sendStatementOnEmailSuccess(
                  this.inputData.customerEmail
                )
              );
            else this.emailFailureMsg("Renewal Premium Receipt");
        });
      }
    } else {
      if (!this.isLogin) {
        let policyPipe = this.inputData.policyNumber + '|' + this.inputData.dob + '|' + this.inputData.otp
        this.documentListService
          .getRPRpre(policyPipe, this.loginType)
          .then((res: any) => {
            console.log('renewal-receipt', res)
            if (res != 0 && res != '' && res != undefined && res != null) {
              this.downloadPdf(res, 'Renewal-Premium-Receipt.pdf');
            } else {
              this.displayPopUpComponent.showPopUp('No Data Found');
            }
            this.documentListService.openStatement(res);
          });
      } else {
        this.documentListService
          .getRPR(this.inputData.policyNumber, this.loginType)
          .then((res: any) => {
            console.log('renewal-receipt', res)
            if (res != 0 && res != '' && res != undefined && res != null) {
              this.downloadPdf(res, 'Renewal-Premium-Receipt.pdf');
            } else {
              this.displayPopUpComponent.showPopUp('No Data Found');
            }
            this.documentListService.openStatement(res);
          });
      }



    }
  }

  downloadPdf(url: string, fileName: string = 'document.pdf'): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;   // forces download
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  emailFailureMsg(docName: string) {
    this.displayPopUpComponent.showPopUp(
      `Failed to send ${docName} on email. Kindly try again later.`
    );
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
}
