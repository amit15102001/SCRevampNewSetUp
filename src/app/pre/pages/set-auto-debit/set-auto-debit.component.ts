import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-set-auto-debit',
  standalone: false,
  templateUrl: './set-auto-debit.component.html',
  styleUrl: './set-auto-debit.component.scss',
})
export class SetAutoDebitComponent implements AfterViewInit {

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
  otherData: any = null;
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

  onOtpResult(event: { success: boolean; otp?: string, userdata?: any }) {
    if (event.success) {
      this.otp = event.otp;
      this.otherData = this.buildOtherData(event.userdata.otherData);
      // this.otherData = {
      //   policyType: event.userdata.otherData.POLICYTYPE,
      //   status: event.userdata.otherData.POLICYSTATUS ?? event.userdata.otherData.STATUS
      // }
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.mobileNumber = this.policyData.mobileNumber;
        this.inputData.otherData = this.otherData;
        this.isShow = true;
        this.inputData.otp = event.otp;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.otherData = this.buildOtherData(policy);
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.mobileNumber,
        dob: this.policyData.dob,
        loginType: this.loginType,
        otp: this.otp,
        otherData: this.otherData,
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

  private buildOtherData(policy: any): any {
    return {
      policyType: policy.POLICYTYPE ?? policy.policyType,
      status: policy.POLICYSTATUS ?? policy.STATUS ?? policy.status
    };
  }

}