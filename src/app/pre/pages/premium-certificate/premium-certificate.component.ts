import { Component, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'pre-app-premium-certificate',
  standalone: false,
  templateUrl: './premium-certificate.component.html',
  styleUrl: './premium-certificate.component.scss',
})
export class PremiumCertificateComponent {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  loginType = "pre";
  policyList: any[] = [];
  selectedPolicy: any = "";
  policyData: any;
  otp: string | undefined;

  constructor(private errMsgServiceList: StringConstantService) { }

  ngAfterViewInit() {
  }

  onClickGenerateOTP = () => {
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.policyData = this.PolicyInputWithDob.getData();
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  generateOtp(inputs: any) {
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      this.otp = event.otp;
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.mobileNumber = this.policyData.mobileNumber;
        this.inputData.otp = event.otp;
        this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.mobileNumber,
        dob: this.policyData.dob,
        loginType: this.loginType,
        otp: this.otp,
      };
    }
    else {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.validateInputDetailsMsg,
        () => {
          window.location.reload();
        },
      );
    }
  }

}