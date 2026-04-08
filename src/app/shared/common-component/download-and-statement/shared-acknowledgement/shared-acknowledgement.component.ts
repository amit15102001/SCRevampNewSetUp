import { ChangeDetectorRef, Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { Router } from '@angular/router';
import { SharedTdsDocumentService } from '../../../services/tds-unit-document-service/shared-tds-document.service';
import { PolicyEligibilityService } from '../../../services/policy-eligibility/policy-eligibility.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { formatDate } from '@angular/common';
import moment from 'moment';
import { DocumentsListServiceService } from './documents-list-service.service';

@Component({
  selector: 'app-shared-acknowledgement',
  standalone: false,
  templateUrl: './shared-acknowledgement.component.html',
  styleUrl: './shared-acknowledgement.component.scss',
})
export class SharedAcknowledgementComponent {
  @Input() inputData: any;
  @Input() loginType: string;
  @Input() personalData: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  isLogin: boolean = false;
  formattedDOB: any;
  dob: string;
  isSendOnMail: boolean;
  isOTPVerified: boolean = false;


  constructor(
    private stringsService: StringConstantService,
    private apiService: ApiServiceService,
    private policyService: PolicyDetailsService,
    private documentService: DocumentsListServiceService,
    private otpService: OtpVerificationService,
    public validationService: ValidationService,
    private sendMailService: SendMailService,
    private route: Router,
    private sharedservice: SharedTdsDocumentService,
    private policyEligibilityService: PolicyEligibilityService,
    private sessionStorageServices: SessionStorageService,
        private cdr:ChangeDetectorRef,
  ) { }


  ngOnInit(): void {
    console.log('inputData is', this.inputData)
    this.isLogin = this.loginType == "post" ? true : false;
    if (this.loginType != "post") {

    }

  }
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.["inputObj"]?.currentValue?.policyNumber !==
      changes?.["inputObj"]?.previousValue?.policyNumber ||
      (this.loginType !== "post" &&
        changes?.["inputObj"]?.currentValue?.dob !==
        changes?.["inputObj"]?.previousValue?.dob)
    ) {
      this.isOTPVerified = false;
      this.personalData = {
        customerMobile: "",
        customerEmail: "",
      };
    }

  }


   onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
    this.isSendOnMail = isEmail;
    this.proceedForStatement(action, input1, input2);
   }

  onClickDownloadOLD(action: any, input1: any, input2: any, isEmail: any = false):void {
    
    console.log('year', input1);
    this.isSendOnMail = isEmail;

    if (this.inputData?.policyNumber !== undefined) {

      if (!this.isLogin) {
        try {
          this.formattedDOB = formatDate(
            this.inputData.dob,
            'dd-MMM-yyyy',
            'en-US'
          );

          this.dob = moment(this.inputData.dob, 'YYYY-MM-DD')
            .format('MM/DD/YYYY');
        } catch (e) {
          return ;
        }
      } else {
        this.dob = moment(
          this.sessionStorageServices.getCustomerDOB(),
          'DD-MM-YYYY'
        ).format('MM/DD/YYYY');
      }

      if (this.isLogin && action !== 'PolicyDoc') {

        if (
          this.personalData.customerEmail !== undefined &&
          this.personalData.customerEmail !== null &&
          this.personalData.customerEmail.trim() !== ''
        ) {
          
          this.proceedForStatement(action, input1, input2);
        } else {
          
          // fetch mobile & email first then fetch statement
          this.getMobileEmailBasedOnPolicy().then(() => {
            this.proceedForStatement(action, input1, input2);
          });
        }

      } else {

        if (
          this.personalData.customerMobile !== undefined &&
          this.personalData.customerMobile !== null &&
          this.personalData.customerMobile.trim() !== ''
        ) {
          // this.generateOTPAndProceedFurther(action, input1, input2);
        } else {
          
          // fetch mobile & email first then fetch statement
          this.getMobileEmailBasedOnPolicy().then(() => {
            // this.generateOTPAndProceedFurther(action, input1, input2);
          });
        }

      }
    }
  }

  getMobileEmailBasedOnPolicy() {
    return new Promise<void>((resolve, reject) => {
        let dob: string;

    if (this.loginType === 'post') {
      dob = moment(
        this.sessionStorageServices.getCustomerDOB(),
        'DD-MM-YYYY'
      ).format('YYYY-MM-DD');
    } else {
      dob = moment(
        this.inputData.dob,
        ['MM-DD-YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY'], // safe fallback
        true
      ).format('YYYY-MM-DD');
    }

    console.log('formatted dob:', dob); // ✅ 1994-11-22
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
            // this.doubleActionPopUpComponent.action1 = "skip";
            // this.doubleActionPopUpComponent.action2 = "Update Email";
            // this.doubleActionPopUpComponent.show = true;
            // this.doubleActionPopUpComponent.popUpMsgg =
            "Mail ID not registered for this policy, please use Download Option to generate. or Update your Email";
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


  proceedForStatement(action: any, inputData: any, toDate: any) {
    console.log('inisde')
    this.formattedDOB = formatDate(
          this.inputData.dob,
          "dd-MMM-yyyy",
          "en-US"
        );

    // if (this.inputData?.policyNumber !== undefined) {
    //   if (!this.isLogin) {
    //     this.formattedDOB = formatDate(
    //       this.inputData.dob,
    //       "dd-MMM-yyyy",
    //       "en-US"
    //     );
    //     this.dob = moment(this.inputData.dob, "YYYY-MM-DD").format(
    //       "MM/DD/YYYY"
    //     );
    //   } else
    //     this.dob = moment(
    //       this.sessionStorageServices.getCustomerDOB(),
    //       "DD-MM-YYYY"
    //     ).format("MM/DD/YYYY");
    // }
    // const sessionDob = this.sessionStorageServices.getCustomerDOB(); 
    // console.log('the session DOB is',sessionDob)
    // const FormedDob =  moment( sessionDob,"DD-MM-YYYY").format("MM/DD/YYYY");
    // console.log('the FormedDob DOB is',FormedDob)

      if (action === "PPA") {
      var policyNo =
        this.loginType == "pre"
          ? this.inputData.policyNumber +
          "|" +
          this.inputData.dob +
          "|" +
          this.inputData.otp 
          : this.inputData.policyNumber;
          console.log('the formatted dob', this.formattedDOB)
          console.log('the  dob', this.dob)
          
      this.documentService
        .getRP_Receipt(
          policyNo,
          this.formattedDOB,
          this.loginType,
          this.isSendOnMail
        )
        .then((response: any) => {
          if (this.isSendOnMail) {
            const subject = `Premium payment Acknowledgement - ${this.inputData.policyNumber}`;
            this.sendMailService
              .sendMail(
                "",
                "",
                this.personalData.customerEmail,
                "PA",
                response,
                this.inputData.policyNumber,
                 this.inputData.dob
              )
              .then((response) => {
                if (response == "1")
                  this.displayPopUpComponent.showPopUp(
                    this.stringsService.sendStatementOnEmailSuccess(
                      this.personalData.customerEmail
                    )
                  );
                else this.emailFailureMsg("Premium payment Acknowledgement");
              });
          }
        })
        .catch((err: any) => {
          
          this.displayPopUpComponent.showPopUp(err);
          this.cdr.markForCheck();
        });
    }
  }
   emailFailureMsg(docName: string) {
    this.displayPopUpComponent.showPopUp(
      `Failed to send ${docName} on email. Kindly try again later.`
    );
  }
 
}
