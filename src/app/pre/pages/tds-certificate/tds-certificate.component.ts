import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Modal } from 'bootstrap';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';

@Component({
  selector: 'app-tds-certificate',
  standalone: false,
  templateUrl: './tds-certificate.component.html',
  styleUrl: './tds-certificate.component.scss',
})
export class TdsCertificateComponent {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  otpErrorMsg: string = '';
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = 'PolicyData';
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);
  @ViewChild('otpPopup') otpPopup!: any;
  loginType = 'pre';
  selectedPolicy: any = '';
  // showAutoPayDetails: boolean = false;
  // showAutoDebitSuccess: boolean = false;

  constructor(
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
  ) {}

  onClickGenerateOTP = () => {
    console.log(
      this.PolicyInputWithDob.getData(),
      'this.PolicyInputWithDob.getData()',
    );
    this.policyType = 'PolicyData';
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };
  generateOtp(inputs: any) {
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs,
    });
  }
  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {
      console.log(event.userdata);
      let policyData: any = this.PolicyInputWithDob.getData();
      console.log(policyData);
      if (policyData.mobileNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.otp = event.otp;
        this.isShow = true;
      }
      if (policyData.policyNumber) {
        const uin$ = this.policydetailsevice
          .getPolicyUIN(policyData.policyNumber, policyData.dob, '')!
          .pipe(
            catchError((error) => {
              console.error('Error fetching UIN:', error);
              return of(null);
            }),
          );
        const results = await firstValueFrom(
          concat(uin$).pipe(
            toArray(),
            catchError((error) => {
              console.error('Error in one of the Observables:', error);
              return of([null, null]);
            }),
          ),
        );
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.otp = event.otp;
        this.isShow = true;
        this.inputData.policyType = event.userdata.policyType;
        this.inputData.customerEmail = event.userdata.data;
        ((this.inputData.policyType = event.userdata.otherData.POLICYTYPE),
          (this.inputData.policySubType =
            event.userdata.otherData.POLICYTYPESUB),
          (this.inputData.productName =
            results[0]?.CustDls?.Table?.PRODUCTNAME),
          (this.inputData.otp = event.otp));
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  onPolicySelect(policy: any) {
    console.log(policy);
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.inputData.mobileNumber,
        dob: this.inputData.dob,
        loginType: 'pre',
        // isFormOR: this.isFormOR,
        otp: '',
        policyType: policy.policyType,
        customerEmail: policy.customerEmail,
        productName: policy.productName,
      };
    } else {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.validateInputDetailsMsg,
        () => {
          window.location.reload();
        },
      );
    }
  }
}
