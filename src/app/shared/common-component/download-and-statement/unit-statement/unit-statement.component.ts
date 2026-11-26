import { Component, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import moment from 'moment';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { Router } from '@angular/router';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { PolicyEligibilityService } from '../../../services/policy-eligibility/policy-eligibility.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { UnitstatementService } from './unitstatement.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../double-action-popup/double-action-popup.component';
import { formatDate } from '@angular/common';

@Component({
  selector: 'share-unit-statement',
  standalone: false,
  templateUrl: './unit-statement.component.html',
  styleUrl: './unit-statement.component.scss',
})
export class UnitStatementComponent {

  @Input() inputData: any;
  @Input() loginType: string;
  @Input() personalData: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  isLogin: boolean = false;
  formattedDOB: any;
  dob: string;
  predoc: any;
  policyDataDOC: any
  isSendOnMail: boolean;
  isOTPVerified: boolean = false;
  yesterday: any = "";
  yearList: any[] = [];
  @Input() campaign: boolean;
  @Input() inputObj: any = { policyNumber: "", DOB: "" };
  @Input() policyData: any;
  validationErr: any = "";
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopUpComponent: DoubleActionPopupComponent;
  @Output() validateEmitter = new EventEmitter<boolean>();
  isUlipPolicy: boolean = false;

  unitStatementForm = new FormGroup({
    unitFromDate: new FormControl(),
    unitToDate: new FormControl(),
  });

  constructor(
    private stringsService: StringConstantService,
    private dateService: DateMethodsService,
    private apiService: ApiServiceService,
    private policyService: PolicyDetailsService,
    private otpService: OtpVerificationService,
    public validationService: ValidationService,
    private sendMailService: SendMailService,
    private route: Router,
    private policyEligibilityService: PolicyEligibilityService,
    private sessionStorageServices: SessionStorageService,
    private unitstatmentSer: UnitstatementService,

  ) {
    this.setYesterDay();
  }
  ngOnInit(): void {

    console.log('inputData is', this.inputData)

    console.log("policyData", this.policyData)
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
      // this.isOTPVerified = false;
      this.personalData = {
        customerMobile: "",
        customerEmail: "",
      };
    }
  }

  setYesterDay() {
    this.yesterday = moment().subtract(1, "days").format("YYYY-MM-DD");
  }
  getDDMMYYYY(date: any) {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  // isUnitStatementInputsValidated(): boolean {
  //   ;
  //   this.getPolicyInfo()
  //   const doc = sessionStorage.getItem('DATEOFCOMMENCEMENT');
  //   const policyDOC = this.policyDataDOC;
  //   const effectiveDOC = doc || policyDOC;
  //   console.log("docdocdocdoc", doc)
  //   const fromDateStr = this.unitStatementForm.value.unitFromDate;
  //   const toDateStr = this.unitStatementForm.value.unitToDate;
  //   if (fromDateStr == undefined || fromDateStr == null || fromDateStr?.trim() === "") {
  //     this.validationErr = this.stringsService.fromDateErr;
  //     return false;
  //   } else if (toDateStr == undefined || toDateStr == null || toDateStr?.trim() === "") {
  //     this.validationErr = this.stringsService.toDateErr;
  //     return false;
  //   }
  //   const parseDDMMYYYY = (dateStr: string): Date => {
  //     const [dd, mm, yyyy] = dateStr.split('/');
  //     return new Date(+yyyy, +mm - 1, +dd);
  //   };
  //   const fromDate = parseDDMMYYYY(fromDateStr);
  //   const toDate = parseDDMMYYYY(toDateStr);
  //   if (effectiveDOC) {
  //     const docDate = this.getDDMMYYYY(effectiveDOC);
  //     const docDates = parseDDMMYYYY(docDate);
  //     console.log("const, docDatessss", docDates)
  //     if (fromDate < docDates || toDate < docDates) {
  //       this.validationErr = "From Date and To Date cannot be earlier than Date of Commencement";
  //       return false;
  //     }
  //   }

  //   if (toDate < fromDate) {
  //     this.validationErr = "To Date cannot be earlier than From Date";
  //     return false;
  //   }

  //   const diffDays =
  //     (toDate.getTime() - fromDate.getTime()) /
  //     (1000 * 60 * 60 * 24);

  //   if (diffDays > 180) {
  //     this.validationErr = this.stringsService.unitStatementMaxErr;
  //     return false;
  //   }

  //   const today = new Date(this.yesterday);
  //   today.setHours(0, 0, 0, 0);

  //   if (fromDate > today || toDate > today) {
  //     this.validationErr = "Future dates are not allowed";
  //     return false;
  //   }
  //   this.validationErr = "";
  //   return true;
  // }

  // getPolicyInfo() {
  //   ;
  //   this.unitstatmentSer
  //     .getPolicyDetails(this.inputData)
  //     .then((policyData: any) => {
  //       if (policyData.CustDls != undefined) {
  //         this.policyDataDOC = policyData.CustDls.CustomerPolicyDetails.DOC;
  //         console.log("policyData", policyData)
  //       }
  //     });
  // }
  isValidDDMMYYYY(dateStr: string): boolean {
    if (!dateStr) return false;

    // Must be exactly DD/MM/YYYY
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!regex.test(dateStr)) return false;

    const [dd, mm, yyyy] = dateStr.split('/').map(Number);
    const date = new Date(yyyy, mm - 1, dd);

    return (
      date.getFullYear() === yyyy &&
      date.getMonth() === mm - 1 &&
      date.getDate() === dd
    );
  }


  async isUnitStatementInputsValidated(): Promise<boolean> {
    await this.getPolicyInfo();
    const policyDOC = this.policyDataDOC;
    const effectiveDOC = policyDOC;

    const fromDateStr = this.unitStatementForm.value.unitFromDate;
    const toDateStr = this.unitStatementForm.value.unitToDate;
    if (!this.isValidDDMMYYYY(fromDateStr)) {
      this.validationErr = 'Please enter a valid From Date (DD/MM/YYYY)';
      return false;
    }

    if (!this.isValidDDMMYYYY(toDateStr)) {
      this.validationErr = 'Please enter a valid To Date (DD/MM/YYYY)';
      return false;
    }
    if (!fromDateStr?.trim()) {
      this.validationErr = this.stringsService.fromDateErr;
      return false;
    }

    if (!toDateStr?.trim()) {
      this.validationErr = this.stringsService.toDateErr;
      return false;
    }

    // const parseDDMMYYYY = (dateStr: string): Date => {
    //   const [dd, mm, yyyy] = dateStr.split('/');
    //   return new Date(+yyyy, +mm - 1, +dd);
    // };
    const parseDDMMYYYY = (dateStr: string): Date => {
      const parts = dateStr.includes('/')
        ? dateStr.split('/')
        : dateStr.split('-');

      const [dd, mm, yyyy] = parts;
      return new Date(+yyyy, +mm - 1, +dd);
    };


    const fromDate = parseDDMMYYYY(fromDateStr);
    const toDate = parseDDMMYYYY(toDateStr);

    if (effectiveDOC) {
      const docDate = parseDDMMYYYY(effectiveDOC);
      if (fromDate < docDate || toDate < docDate) {
        this.validationErr =
          "From Date and To Date cannot be earlier than Date of Commencement";
        return false;
      }
    }

    if (toDate < fromDate) {
      this.validationErr = "To Date cannot be earlier than From Date";
      return false;
    }

    const diffDays =
      (toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24);

    if (diffDays > 180) {
      this.validationErr = this.stringsService.unitStatementMaxErr;
      return false;
    }

    //     const today = new Date(this.yesterday);
    //     today.setHours(0, 0, 0, 0);
    //     fromDate.setHours(0, 0, 0, 0);
    // toDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    fromDate.setHours(0, 0, 0, 0);
    toDate.setHours(0, 0, 0, 0);

    // Check current date
    ;
    if (fromDate.getTime() === today.getTime()) {
      this.validationErr = "From date cannot be the current date.";
      return false;
    }

    if (toDate.getTime() === today.getTime()) {
      this.validationErr = "To date cannot be the current date.";
      return false;
    }

    if (fromDate.getTime() === today.getTime() && toDate.getTime() === today.getTime()) {
      this.validationErr = "From Date and To Date cannot be current dates.";
      return false;
    }


    if (fromDate > today && toDate > today) {
      this.validationErr = "From Date and To Date cannot be future dates.";
      return false;
    }
    if (fromDate > today) {
      this.validationErr = "From Date cannot be a future date.";
      return false;
    }

    if (toDate > today) {
      this.validationErr = "To Date cannot be a future date.";
      return false;
    }


    this.validationErr = "";
    return true;
  }



  getPolicyInfo(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.inputData.dob = moment(this.inputData.dob).format("YYYY-MM-DD");
      this.unitstatmentSer
        .getPolicyDetails(this.inputData)
        .then((policyData: any) => {
          if (policyData?.CustDls) {
            this.policyDataDOC =
              policyData.CustDls.CustomerPolicyDetails.DOC;
          }
          resolve();
        })
        .catch(err => reject(err));
    });
  }
  async onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
    if (await this.isUnitStatementInputsValidated()) {
      this.isSendOnMail = isEmail;
      this.proceedForStatement(action, input1, input2);
    }
  }


// sss uat
 proceedForStatement(action: any, inputData: any, toDate: any) {
    
    if (this.isLogin) {
      this.unitstatmentSer
        .generateUnitStatement(
          inputData,
          toDate,
          this.inputData.policyNumber,
          this.isSendOnMail,
          this.personalData.customerEmail,
          this.inputData.dob || this.personalData.dob,
          this.personalData.customerMobile
        )
        .then((response: any) => {
          if (this.isSendOnMail)
            this.displayPopUpComponent.showPopUp(response);
        });
    } else {
      this.policyService
        .showPolDet_scServicenew(
          this.inputData.policyNumber,
          this.inputData.dob || this.personalData.dob,
          "pre"
        )
        .then((myPolicyData: any) => {
          console.log("myPolicyDatamyPolicyDatamyPolicyData", myPolicyData)
          
          this.policyData = {

            policySubType: myPolicyData?.CustDls?.CustomerPolicyDetails?.POLICYTYPE

          }
          this.policyData.POLICYTYPE = this.policyData.policyType;
          this.isUlipPolicy =
            this.policyEligibilityService.isEligibleForUnitStatement(this.policyData);
          if (this.policyEligibilityService.isEligibleForUnitStatement(this.policyData)) {
            this.isUlipPolicy = true;
            this.unitstatmentSer
              .generateUnitStatement(
                inputData,
                toDate,
                this.inputData.policyNumber,
                this.isSendOnMail,
                this.personalData.customerEmail,
                this.inputData.dob || this.personalData.dob,
                this.personalData.customerMobile
              )
              .then((response: any) => {
                if (this.isSendOnMail)
                  this.displayPopUpComponent.showPopUp(response);
              });
          } else {
            this.isUlipPolicy = false;
            this.displayPopUpComponent.showPopUp(
              this.stringsService.unitStatementExcErr
            );
          }


        });
    }

  }

///sssprod
  // proceedForStatement(action: any, inputData: any, toDate: any) {

  //   if (this.isLogin) {
  //     this.unitstatmentSer
  //       .generateUnitStatement(
  //         inputData,
  //         toDate,
  //         this.inputData.policyNumber,
  //         this.isSendOnMail,
  //         this.personalData.customerEmail,
  //         this.inputData.dob || this.personalData.dob,
  //         this.personalData.customerMobile
  //       )
  //       .then((response: any) => {
  //         if (this.isSendOnMail)
  //           this.displayPopUpComponent.showPopUp(response);
  //       });
  //   } else {
  //     this.policyService
  //       .showPolDet_scServicenew(
  //         this.inputData.policyNumber,
  //         this.inputData.dob || this.personalData.dob,
  //         "pre"
  //       )
  //       .then((myPolicyData: any) => {
  //         console.log("myPolicyDatamyPolicyDatamyPolicyData", myPolicyData)

  //         this.policyData = {

  //           policySubType: myPolicyData?.CustDls?.CustomerPolicyDetails?.POLICYTYPE

  //         }
  //         this.policyData.POLICYTYPE = this.policyData.policyType;
  //         this.isUlipPolicy =
  //           this.policyEligibilityService.isEligibleForUnitStatement(this.policyData);
  //         // if (this.policyEligibilityService.isEligibleForUnitStatement(this.policyData)) {
  //         //   this.isUlipPolicy = true;
  //         //   this.unitstatmentSer
  //         //     .generateUnitStatement(
  //         //       inputData,
  //         //       toDate,
  //         //       this.inputData.policyNumber,
  //         //       this.isSendOnMail,
  //         //       this.personalData.customerEmail,
  //         //       this.inputData.dob || this.personalData.dob,
  //         //       this.personalData.customerMobile
  //         //     )
  //         //     .then((response: any) => {
  //         //       if (this.isSendOnMail)
  //         //         this.displayPopUpComponent.showPopUp(response);
  //         //     });
  //         // } else {
  //         //   this.isUlipPolicy = false;
  //         //   this.displayPopUpComponent.showPopUp(
  //         //     this.stringsService.unitStatementExcErr
  //         //   );
  //         // }
  //         if (this.policyEligibilityService.isEligibleForUnitStatement(this.policyData)) {
  //           this.isUlipPolicy = true;
  //           // this.unitstatmentSer
  //           //   .generateUnitStatement(
  //           //     inputData,
  //           //     toDate,
  //           //     this.inputData.policyNumber,
  //           //     this.isSendOnMail,
  //           //     this.personalData.customerEmail,
  //           //     this.inputData.dob || this.personalData.dob,
  //           //     this.personalData.customerMobile
  //           //   )
  //           //   .then((response: any) => {
  //           //     if (this.isSendOnMail)
  //           //       this.displayPopUpComponent.showPopUp(response);
  //           //   });
  //           debugger;
  //           console.log("policyDatapolicyDatapolicyData", this.policyData)
  //           const formattedDate = moment(this.inputData.dob).format('MM/DD/YYYY');

  //           this.inputObj.policypipe = this.inputData.policyNumber +
  //             "|" +
  //             formattedDate +
  //             "|" +
  //             this.inputData.otp
  //           this.unitstatmentSer.generateUnitStatement2(inputData,
  //             toDate, this.inputObj.policypipe, this.isSendOnMail).then((response: any) => {
  //               let unitStatementURL = response;
  //               if (this.isSendOnMail) {
  //                 this.sendMailService
  //                   .sendMail(
  //                     "",
  //                     "",
  //                     this.personalData.customerEmail,
  //                     "US",
  //                     unitStatementURL,
  //                     this.inputObj.policyNumber,
  //                     this.dob,
  //                   )
  //                   .then((response) => {
  //                     if (response == "1") {

  //                       this.displayPopUpComponent.showPopUp(
  //                         this.stringsService.sendStatementOnEmailSuccess(
  //                           this.personalData.customerEmail,
  //                         ),
  //                       );
  //                       this.stringsService.sendStatementOnEmailSuccess(this.personalData.customerEmail);
  //                     }
  //                     else {
  //                       this.displayPopUpComponent.showPopUp(
  //                         "Failed to send Unit Statement on email. Kindly try again later."

  //                       )

  //                     }
  //                   });
  //               }

  //             }).catch((err: any) => {
  //               this.displayPopUpComponent.showPopUp(err);
  //             });
  //         } else {
  //           this.isUlipPolicy = false;
  //           this.displayPopUpComponent.showPopUp(
  //             this.stringsService.unitStatementExcErr
  //           );
  //         }


  //       });
  //   }

  // }
  getMobileEmailBasedOnPolicy() {
    return new Promise<void>(async (resolve, reject) => {
      var dob =
        this.loginType == 'post'
          ? moment(
            this.sessionStorageServices.getCustomerDOB(),
            'DD-MM-YYYY'
          ).format('YYYY-MM-DD')
          : this.policyData.dob;
      await this.apiService
        .getUserEmail(
          'PolicyNo',
          this.policyData?.policyNumber,
          this.loginType,
          dob

        )
        .then((result: any) => {
          if (
            result?.mobile == undefined ||
            result?.mobile == null ||
            result?.mobile?.trim() == ''
          ) {
            this.displayPopUpComponent.showPopUp(
              this.stringsService.mobileNotRegistered
            );
            reject();
          } else if (
            (result?.data == undefined ||
              result?.data == null ||
              result?.data?.trim() == '') &&
            this.isSendOnMail
          ) {
            this.doubleActionPopUpComponent.action1 = 'skip';
            this.doubleActionPopUpComponent.action2 = 'Update Email';
            this.doubleActionPopUpComponent.show = true;
            this.doubleActionPopUpComponent.popUpMsgg =
              'Mail ID not registered for this policy, please use Download Option to generate. or Update your Email';
            reject();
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
  loadDetails() {
    console.log(this.inputObj?.policyNumber);
    let customerDetails = this.sessionStorageServices.getCustomerDetails();
    var encryptedPolicyList: any =
      this.sessionStorageServices.getUserPolicies();
    if (typeof encryptedPolicyList === "string") {
      encryptedPolicyList = JSON.parse(encryptedPolicyList);
    }
    if (Array.isArray(encryptedPolicyList)) {
      const matchedPolicy = encryptedPolicyList.find(
        (policy: any) => policy.policyNumber === this.inputObj?.policyNumber
      );
      if (matchedPolicy) {
        const issueDate = matchedPolicy.policyIssueDate;
        console.log("Matched Policy Issue Date:", issueDate);
      } else {
        console.log(
          "No matching policy found for policyNo:",
          this.inputObj?.policyNumber
        );
      }
    } else {
      console.log("Invalid policy list format:", encryptedPolicyList);
    }
    console.log(this.inputObj?.policyNumber);

    console.log(customerDetails, "customerDetails", encryptedPolicyList);
  }
  updateEmailAction() {
    if (this.loginType == 'post') this.route.navigate([`post/update-email`]);
    else this.route.navigate(['/pre/login']); //change the route
  }

}