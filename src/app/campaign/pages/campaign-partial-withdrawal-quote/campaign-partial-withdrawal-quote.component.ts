import { Component, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { env } from 'face-api.js';

@Component({
  selector: 'app-campaign-partial-withdrawal-quote',
  standalone: false,
  templateUrl: './campaign-partial-withdrawal-quote.component.html',
  styleUrl: './campaign-partial-withdrawal-quote.component.scss',
})
export class CampaignPartialWithdrawalQuoteComponent {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  loginType = "open";
  policyList: any[] = [];
  selectedPolicy: any = "";
  policyData: any;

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
    console.log(inputs, '[INPUT DATA FROM GENERATE OTP:]')
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }

  onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {
      
      if (this.policyData.mobileNumber) {
        console.log('[POLICYDATA MOBILE]:', this.policyData);
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = {
          policyNumber: event.userdata?.otherData?.POLICYNUMBER,
          policyProposalNumber: event.userdata?.otherData?.POLICYPROPOSALNUMBER,
          policyType: event.userdata?.otherData?.POLICYTYPE,
          status: event.userdata?.otherData?.STATUS,
          mobile: event.userdata.mobile,
          email: event.userdata.data,
          loginType: this.loginType,
          otp: event.otp
        }
        this.isShow = true;
        console.log('[POLICY DATA]:', this.policyData, this.inputData, "   this.inputData");
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        loginType: this.loginType,
        policyNumber: policy?.policyNumber,
        proposalNumber: policy?.policyProposalNumber,
        policyType: policy?.policyType,
        status: policy?.status,
        mobile: this.policyData.mobileNumber,
        email: policy?.data,
        otp: ''
      }
      console.log('[AFTER POLICY SELECT]:', this.inputData);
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
