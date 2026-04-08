import { formatDate } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import moment from 'moment';
import { Subscription } from 'rxjs';

import { TdsCertificateService } from './tds-certificate.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../double-action-popup/double-action-popup.component';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { SharedTdsDocumentService } from '../../../services/tds-unit-document-service/shared-tds-document.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';

@Component({
  selector: 'app-tds-certificate-details',
  standalone: false,
  templateUrl: './tds-certificate-details.component.html',
  styleUrl: './tds-certificate-details.component.scss',
})
export class TdsCertificateDetailsComponent {
  quarterOption: any[] = [];
  tdsForm = new FormGroup({
    panCard: new FormControl(),
    assesmentYear: new FormControl(''),
  });
  @Output() validateEmitter = new EventEmitter<boolean>();
  @Input() isUlipPolicy: boolean;
  @Input() loginType: string;
  @Input() personalData: any = {
    customerMobile: '',
    customerEmail: '',
  };
  tdsValidationErr: any = '';
  tdsValdiationErrAssesementYeard: any = '';
  yesterday: any = '';
  assesmentYear: any = '';
  isLogin: boolean = false;
  formattedDOB: any;
  // isOTPVerified: boolean = false;
  panCardNo: any;
  dob: any;
  isSendOnMail: boolean;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopUpComponent: DoubleActionPopupComponent;
  subscriptionSubmitAction!: Subscription;

  @ViewChild('generateOTPBtn') generateOTPBtn: ElementRef;
  @Input() policyData: any;
  constructor(
    public validationService: ValidationService,
    private sharedservice: SharedTdsDocumentService,
    private stringsService: StringConstantService,
    private sessionStorageServices: SessionStorageService,
    private apiService: ApiServiceService,
    private tdsCertificate: TdsCertificateService,
    private route: Router
  ) {
    // this.subscriptionSubmitAction =
    //   this.sharedservice.submitActionBehaviorSubjectObservable.subscribe(
    //     (sharedSubmitAction: any) => {
    //       if (sharedSubmitAction.action == 'TDS') {
    //         this.assesmentYear = sharedSubmitAction.assesmentyr;
    //         this.onClickDownload1(
    //           sharedSubmitAction.action,
    //           sharedSubmitAction.input1,
    //           sharedSubmitAction.input2,
    //           sharedSubmitAction.isEmail
    //         );
    //       }
    //       // if (sharedSubmitAction.action == 'Unit') {
    //       //   this.onClickDownload(
    //       //     sharedSubmitAction.action,
    //       //     sharedSubmitAction.input1,
    //       //     sharedSubmitAction.input2,
    //       //     sharedSubmitAction.isEmail
    //       //   );
    //       // }
    //     }
    //   );
    this.setYesterDay();
  }
  setYesterDay() {
    this.yesterday = moment().subtract(1, 'days').format('YYYY-MM-DD');
  }
  ngOnInit(): void {
    this.initializeDropdownsTds();
    console.log(this.policyData);
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['policyData']?.currentValue) {
      console.log('Policy data:', this.policyData);
    }
  }

  initializeDropdownsTds() {
    // set quarter dropdown for TDS document
    var today = new Date();
    //this.tdsForm.get('year')?.patchValue(this.yearList[0]);
    let currentYr = today.getFullYear();
    let lastyr = (currentYr - 1).toString();
    let nextYr = (currentYr + 1).toString();
    let strCurrentYr = currentYr.toString();
    for (let index = 1; index <= 8; index++) {
      if (index <= 4) {
        this.quarterOption[index - 1] = {
          title: `Quarter-${index} ${lastyr}-${strCurrentYr.slice(2)}`,
          value: `Q${index}_${lastyr}-${strCurrentYr.slice(2)}`,
        };
      } else {
        this.quarterOption[index - 1] = {
          title: `Quarter-${index - 4} ${currentYr}-${nextYr.slice(2)}`,
          value: `Q${index - 4}_${currentYr}-${nextYr.slice(2)}`,
        };
      }
    }
    // END
  }

  // isTdsInputsValidated() {
  //   const pan = this.tdsForm.value.panCard;
  //   const assesmentYear = this.tdsForm.value.assesmentYear;

  //   if (pan == undefined || pan == null || pan == '' || pan.length < 10) {
  //     this.tdsValidationErr = this.stringsService.enterValidPAN;
  //     return false;
  //   } else if (!this.validationService.alphabetValidationRegexGlobal(pan)) {
  //     this.tdsValidationErr = this.stringsService.enterValidPAN;
  //     return false;
  //   } else if (assesmentYear == '') {
  //       this.tdsValidationErr = '';
  //     this.tdsValdiationErrAssesementYeard =
  //       this.stringsService.emptyAssesmentErr;
  //     return false;
  //   }
  //   this.tdsValidationErr = '';
  //   this.tdsValdiationErrAssesementYeard = '';
  //   return true;
  // }
  // isTdsInputsValidated() {
  //   const pan = this.tdsForm.value.panCard;
  //   const assesmentYear = this.tdsForm.value.assesmentYear;
  //   const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

  //   if (!pan || !panRegex.test(pan.toUpperCase())) {
  //     this.tdsValidationErr = this.stringsService.enterValidPAN;
  //     this.tdsValdiationErrAssesementYeard = ''; // clear AY error
  //     return false;
  //   }

  //   // PAN validation
  //   if (!pan || pan.length < 10) {
  //     this.tdsValidationErr = this.stringsService.enterValidPAN;
  //     this.tdsValdiationErrAssesementYeard = ''; //  clear AY error
  //     return false;
  //   } else if (!this.validationService.alphabetValidationRegexGlobal(pan)) {
  //     this.tdsValidationErr = this.stringsService.enterValidPAN;
  //     this.tdsValdiationErrAssesementYeard = ''; //  clear AY error
  //     return false;
  //   }

  //   // PAN valid → clear PAN error
  //   this.tdsValidationErr = '';

  //   // Assessment Year validation
  //   if (!assesmentYear) {
  //     this.tdsValdiationErrAssesementYeard =
  //       this.stringsService.emptyAssesmentErr;
  //     return false;
  //   }

  //   // All valid → clear both
  //   this.tdsValdiationErrAssesementYeard = '';
  //   return true;
  // }
  isTdsInputsValidated() {
    const pan = this.tdsForm.value.panCard;
    const assesmentYear = this.tdsForm.value.assesmentYear;

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

    // PAN validation
    if (!pan || !panRegex.test(pan.toUpperCase())) {
      this.tdsValidationErr = this.stringsService.enterValidPAN;
      this.tdsValdiationErrAssesementYeard = ''; // clear AY error
      return false;
    }

    // PAN valid → clear PAN error
    this.tdsValidationErr = '';

    // Assessment Year validation
    if (!assesmentYear) {
      this.tdsValdiationErrAssesementYeard =
        this.stringsService.emptyAssesmentErr;
      return false;
    }

    // All valid → clear both
    this.tdsValdiationErrAssesementYeard = '';
    return true;
  }

  async onClickDownload1(
    action: any,
    input1: any,
    input2: any,
    isEmail: any = false
  ) {
    console.log('hi');

    console.log(this.personalData, this.policyData);
    this.isSendOnMail = isEmail;
    this.validateEmitter.emit(); // validate form fields of parent component

    if (this.policyData?.policyNumber !== undefined) {
      if (!this.isLogin) {
        try {
          this.formattedDOB = formatDate(
            this.policyData.dob,
            'dd-MMM-yyyy',
            'en-US'
          );
          this.dob = moment(this.policyData.dob, 'YYYY-MM-DD').format(
            'MM/DD/YYYY'
          );
          this.dob=this.policyData.dob;
        } catch (e) {
          return;
        }
      } else
        this.dob = moment(
          this.sessionStorageServices.getCustomerDOB(),
          'DD-MM-YYYY'
        ).format('MM/DD/YYYY');

      if (this.isLogin && !(action === 'PolicyDoc')) {
        if (
          this.personalData.customerEmail !== undefined &&
          this.personalData.customerEmail !== null &&
          this.personalData.customerEmail?.trim() !== ''
        ) {
          this.proceedForStatement(action, input1, input2);
        } else {
          // fetch mobile & email first then fetch statement
          await this.getMobileEmailBasedOnPolicy()
            .then(() => {
              this.proceedForStatement(action, input1, input2);
            })
            .catch(() => {
              // do nothing — popup already shown
            });
        }
      } else {
        if (
          this.personalData.customerMobile !== undefined &&
          this.personalData.customerMobile !== null &&
          this.personalData.customerMobile?.trim() !== ''
        ) {
          // this.generateOTPAndProceedFurther(action, input1, input2);
          // this.onOTPVerification
          this.proceedForStatement(action, input1, input2);
        } else {
          this.proceedForStatement(action, input1, input2);

          // fetch mobile & email first then fetch statement
          // this.getMobileEmailBasedOnPolicy().then(() => {
          //   this.generateOTPAndProceedFurther(action, input1, input2);
          // });
        }
      }
    }
  }
  // update email routAction

  updateEmailAction() {
    if (this.loginType == 'post') this.route.navigate([`post/update-email`]);
    else this.route.navigate(['/pre/login']); //change the route
  }

  // fetch statement
  proceedForStatement(action: any, inputData: any, toDate: any) {
    // console.log(
    //   this.policyData,
    //   this.personalData,
    //   this.isSendOnMail,
    //   this.dob
    // );
    if(this.policyData.loginType=="pre"){
      this.dob=moment(this.policyData.dob,'YYYY-MM-DD').format('MM/DD/YYYY');
    }
    if (action === 'TDS') {
      console.log(
        this.policyData.policyNumber,
        inputData,
        this.assesmentYear,
        this.dob || this.policyData.dob,
        this.policyData.loginType,
        this.policyData.otp,
        this.isSendOnMail,
        this.policyData.customerEmail
      );
      this.tdsCertificate
        .getTDSDOC(
          this.policyData.policyNumber,
          inputData,
          this.assesmentYear,
          this.dob,
          this.policyData.loginType,
          this.policyData.otp || '',
          this.isSendOnMail,
          this.policyData.customerEmail
        )
        .then((result: any) => {
          if (this.isSendOnMail) {
            console.log(result);
            this.displayPopUpComponent.showPopUp(result);
          }
        })
        .catch((err: any) => {
          console.log(err);
          this.displayPopUpComponent.showPopUp(err);
        });
    }
  }

  // emailFailureMsg(docName: string) {
  //   this.displayPopUpComponent.showPopUp(
  //     `Failed to send ${docName} on email. Kindly try again later.`
  //   );
  // }

  // onClickDownload(action: any, input1: any, input2: any, isEmail: any = false) {
  //   console.log(
  //     action,
  //     input1,
  //     input2,
  //     isEmail,
  //     this.tdsForm.value.assesmentYear
  //   );
  //   if (this.isTdsInputsValidated()) {
  //     const myObject = {
  //       action: action,
  //       input1: input1,
  //       input2: input2,
  //       isEmail: isEmail,
  //       assesmentyr: this.tdsForm.value.assesmentYear,
  //     };
  //     this.sharedservice.sharedSubmitActionObject(myObject);
  //   }
  // }
  onClickDownload(
    action: string,
    input1: any,
    input2: any,
    isEmail = false
  ): void {
    if (!this.isTdsInputsValidated()) return;

    this.assesmentYear = this.tdsForm.value.assesmentYear!;
    this.onClickDownload1(action, input1, input2, isEmail);
  }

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
  // generateOTPAndProceedFurther = (
  //   action: string = this.OTPInput.action,
  //   input1: string = this.OTPInput.input1,
  //   input2: string = this.OTPInput.input2
  // ): void => {
  //   this.sendOTP(
  //     this.personalData.customerMobile,
  //     this.personalData.customerEmail
  //   ).then((response) => {
  //     if (response == 1) {
  //       this.showOTP_PopUp(action, input1, input2);
  //     } else {
  //       this.displayPopUpComponent.showPopUp(
  //         this.stringsService.serviceFailureMsg
  //       );
  //     }
  //   });
  // };
  // sendOTP(customerMobile: any, customerEmail: any) {
  //   return new Promise((resolve, reject) => {
  //     this.otpService
  //       .generateOTPGlobal(customerMobile, customerEmail)
  //       .then((response: any) => {
  //         resolve(response);
  //       });
  //   });
  // }

  // display otp sent popup & take otp input
  // showOTP_PopUp(action: any, input1: any, input2: any) {
  //   this.OTPInput = {
  //     OTPMsg: this.stringsService.getOTPSentMsg(
  //       this.personalData.customerMobile,
  //       this.personalData.customerEmail
  //     ),
  //     mobile: this.personalData.customerMobile,
  //     action: action,
  //     input1: input1,
  //     input2: input2,
  //     DOB: this.formattedDOB,
  //     otp: '',
  //     noValidate:
  //       action == 'RPR' ||
  //       action == 'Unit' ||
  //       (action === 'PolicyDoc' && this.isLogin)
  //         ? false
  //         : true,
  //   };

  //   this.otpSentMsg = this.stringsService.getOTPSentMsg(
  //     this.personalData.customerMobile,
  //     this.personalData.customerEmail
  //   );
  // }
}
