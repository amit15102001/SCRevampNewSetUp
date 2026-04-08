import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-claim-tracker',
  standalone: false,
  templateUrl: './claim-tracker.component.html',
  styleUrl: './claim-tracker.component.scss',
})
export class ClaimTrackerComponent implements AfterViewInit {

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

  constructor(
    private errMsgServiceList: StringConstantService,

  ) { }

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
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.mobileNumber = this.policyData.mobileNumber;
        this.isShow = true;
         this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.mobileNumber,
        dob: this.policyData.dob,
        loginType: this.loginType,
        otp: event.otp,
      };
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
        otp: "",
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


