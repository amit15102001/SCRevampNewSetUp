import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-campaign-update-pan',
  standalone: false,
  templateUrl: './campaign-update-pan.component.html',
  styleUrl: './campaign-update-pan.component.scss',
})
export class CampaignUpdatePanComponent {
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  loginType: any = 'open'
  otpErrorMsg: string = "";
  isShow: boolean = false;
  showPanSuccess: boolean = false;
  showPanSuccessMSG: any;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  otpArray = new Array(5);
  constructor() { }

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs')
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs :inputs
    })
  }

  async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.inputData = {
        custMobile: event.userdata?.mobile,
        custEmail: event.userdata?.data,
        customerId: event.userdata.otherData.HOLDERID,
        customerName: "",
        currentPAN: "",
        policyNumber: event.userdata.otherData.POLICYNUMBER,
        loginType: 'open',
        dob: event.userdata.otherData.HOLDERPERSONDOB,
        otp: event.otp
      };
    this.isShow = true;
    } else {
      console.log('OTP validation failed');
    }
  }

  onShowPanSuccess(event: boolean) {
    this.isShow = false;
    this.showPanSuccess = event; // show page4
  }

  onShowPanSuccessMSG(event: any) {
    this.showPanSuccessMSG = event; // show page4
    console.log('showPanSuccessMSG', this.showPanSuccessMSG)
  }
}
