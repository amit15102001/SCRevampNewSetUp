import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';
import { PolicyDocumentSerService } from './policy-document-ser.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { PolicyEligibilityService } from '../../../services/policy-eligibility/policy-eligibility.service';
import moment from 'moment';
import { formatDate } from '@angular/common';
import { PremiumCertificateService } from '../premium-certificate/premium-certificate.service';
import { DoubleActionPopupComponent } from '../../../global-component/double-action-popup/double-action-popup.component';

@Component({
  selector: 'share-policy-document',
  standalone: false,
  templateUrl: './policy-document.component.html',
  styleUrl: './policy-document.component.scss',
})
export class PolicyDocumentComponent implements OnInit, OnChanges {
  @Output() validateEmitter = new EventEmitter<boolean>();
  @Input() inputData: any = { policyNumber: "", DOB: "" };
  // @Input() inputData: any;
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
  isSendOnMail: boolean;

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

  policyInfo: any;

  constructor(
    private stringsService: StringConstantService,
    private apiService: ApiServiceService,
    private policyService: PolicyDetailsService,
    private policydocumentServ: PolicyDocumentSerService,
    private otpService: OtpVerificationService,
    public validationService: ValidationService,
    private sendMailService: SendMailService,
    private route: Router,
    private policyEligibilityService: PolicyEligibilityService,
    private sessionStorageServices: SessionStorageService,
    private premiumCertificateService: PremiumCertificateService,
  ) {
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.["inputData"]?.currentValue?.policyNumber !==
      changes?.["inputData"]?.previousValue?.policyNumber ||
      (this.loginType !== "post" &&
        changes?.["inputData"]?.currentValue?.dob !==
        changes?.["inputData"]?.previousValue?.dob)
    ) {
      this.getPolicyInfo();
      this.personalData = {
        customerMobile: "",
        customerEmail: "",
      };
    }

  }

  ngOnInit(): void {
    this.isLogin = this.loginType == "post" ? true : false;
    // if (this.loginType != "post") {
    //   this.initializeDropdowns();
    // }
    console.log("inputDatainputData", this.inputData)

  }







  //////////////////////////////////sss 29/10/25 sendingyear dynamically according to policy////////////////////////////////
  getPolicyInfo() {


    this.premiumCertificateService
      .getPolicyDetails(this.inputData)
      .then((policyData: any) => {
        if (policyData.CustDls != undefined) {
          policyData = policyData.CustDls;
          this.policyInfo = policyData.CustomerPolicyDetails;
        }
      });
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








  onClickDownload(action: any, input1: any, input2: any, isEmail: boolean = false) { debugger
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

      if (
        this.personalData.customerEmail !== undefined &&
        this.personalData.customerEmail !== null &&
        this.personalData.customerEmail?.trim() !== ""
      ) {
        this.proceedForStatement(action, input1, input2);
      } else {
        // fetch mobile & email first then fetch statement
        this.getMobileEmailBasedOnPolicy().then(() => {
          this.proceedForStatement(action, input1, input2);
        });
      }
    } else {
      console.log('policy not found')
    }
  }

  // onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
  //   console.log('year', input1);
  //   this.isSendOnMail = isEmail;

  //   this.proceedForStatement(action, input1, input2,isEmail);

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
  getMobileEmailBasedOnPolicy() {
    return new Promise<void>((resolve, reject) => {
      var dob =
        this.loginType == "post"
          ? moment(
            this.sessionStorageServices.getCustomerDOB(),
            "DD-MM-YYYY"
          ).format("YYYY-MM-DD")
          : moment(this.inputData.dob, "MM/DD/YYYYY").format("MM-DD-YYYY");
      this.apiService
        .getUserEmail(
          "PolicyNo",
          this.inputData?.policyNumber,
          this.loginType,
          dob
        )
        .then((result: any) => {
          if (
            result?.mobile == undefined ||
            result?.mobile == null ||
            result?.mobile?.trim() == ""
          ) {
            this.displayPopUpComponent.showPopUp(
              this.stringsService.mobileNotRegistered
            );
            reject();
          } else if (
            (result?.data == undefined ||
              result?.data == null ||
              result?.data?.trim() == "") &&
            this.isSendOnMail
          ) {
            this.doubleActionPopupComponent.action1 = "skip";
            this.doubleActionPopupComponent.action2 = "Update Email";
            this.doubleActionPopupComponent.popUpMsgg = "Mail ID not registered for this policy, please use Download Option to generate. or Update your Email";
            this.doubleActionPopupComponent.show = true;
          } else {
            this.personalData = {
              customerMobile: result.mobile,
              customerEmail: result.data,
            };
            resolve();
          }
        });
    });
  }

  // update email routAction
  skip() { }

  updateEmailAction() {
    if (this.loginType == "post") this.route.navigate([`post/update-email`]);
    else this.route.navigate(["/update-email"]); //change the route
  }



  // fetch statement
  proceedForStatement(action: any, inputData: any, toDate: any) {
    console.log("this.inputData", this.inputData)
    // this.isSendOnMail = isEmail;
    this.inputData.policypipe =
      this.loginType == "pre"
        ? this.inputData.policyNumber +
        "|" +
        this.inputData.dob +
        "|" +
        // this.OTPInput.otp
        this.inputData.otp
        : this.inputData.policyNumber;
    this.policydocumentServ
      .getPolicyDocDownload(this.inputData, this.loginType, this.isSendOnMail)
      .then((response: any) => {
        if (this.isSendOnMail) {
          ;
          const subject = `Policy Document - ${this.inputData.policyNumber}`;
          ;
          this.sendMailService
            .sendMail(
              response.pdf64,
              response.filename + ".pdf",
              this.inputData.customerEmail,
              "PD",
              "",
              this.inputData.policyNumber,
              this.inputData.dob
            )
            .then((response) => {
              ;
              if (response == "1")
                this.displayPopUpComponent.showPopUp(
                  this.stringsService.sendStatementOnEmailSuccess(
                    this.inputData.customerEmail
                  )
                );
              else this.emailFailureMsg("Policy Document");
            });
        }
      })
      .catch((err: any) => {
        this.displayPopUpComponent.showPopUp(err);
      });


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
