import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';

@Component({
  selector: 'app-campaign-update-email',
  standalone: false,
  templateUrl: './campaign-update-email.component.html',
  styleUrl: './campaign-update-email.component.scss',
})
export class CampaignUpdateEmailComponent {
 @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  otpErrorMsg: string = "";
  isShow: boolean = false;
  showSuccess: boolean = false;
  showNewEmailPage: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  policyData: any;
  isOTPSent = false;
  isOTPVerified = false;
  showAutoPayDetails: boolean = false;
  showAutoDebitSuccess: boolean = false;
  mobileNo: any;
  email: any;
  personalDatails: any = {};
  loginType: any = "open";
  constructor(private router: Router, private apiservice: ApiServiceService, private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,
  ) { }


  validateOTPAndProceed() {
    this.isShow = true;
    this.showNewEmailPage = false;
    this.showSuccess = false;
  }


  onshowNewEmailPage(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = event;
    this.showSuccess = false;
  }

  onShowSuccess(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = false;
    this.showSuccess = event;
  }


  onClickGenerateOTP = () => {
    setTimeout(() => {
      console.log("personalData:", this.personalDatails);
      console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
      this.policyType = "PolicyData";
      if (this.PolicyInputWithDob.validateInputs()) {
        this.policyData = this.PolicyInputWithDob.getData();

        this.generateOtp(this.PolicyInputWithDob.getData());
      }
    }, 0);
  };

  // Added by Amit Kadam
  // This function handles OTP generation based on either mobile number or policy number.
  generateOtp(inputs: any) {
    
    console.log(inputs, 'inputs')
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
      
      if (this.policyData.mobileNumber || this.policyData.policyNumber) {
        this.personalDatails = {
          custMobile: event.userdata?.mobile,
          customerEmail: event.userdata?.data,
          customerId: event.userdata?.otherData?.HOLDERID,
          customerName: "",
          policyNumber: event.userdata?.otherData?.POLICYNUMBER,
          dob: event.userdata?.otherData?.HOLDERPERSONDOB,
          loginType: 'open',
        };
        this.isShow = true;
        this.showNewEmailPage = false;
        this.showSuccess = false;
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  // onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
  //   if (event.success) {
  //     if (this.policyData.mobileNumber) {
  //       this.personalDatails = {
  //         custMobile: event.userdata?.mobile,
  //         customerEmail: event.userdata?.data,
  //         customerId: event.userdata?.otherData?.HOLDERID,
  //         customerName: "",
  //         policyNumber: event.userdata?.otherData?.POLICYNUMBER,
  //         dob: event.userdata?.otherData?.HOLDERPERSONDOB,
  //         loginType: 'open',
  //       };
  //       this.isShow = true;
  //       this.showNewEmailPage = false;
  //       this.showSuccess = false;
  //     } else if (this.policyData.policyNumber) {
  //       console.log("userdata", event.userdata);
  //       this.personalDatails = {
  //         custMobile: event.userdata?.mobile,
  //         customerEmail: event.userdata?.data,
  //         customerId: event.userdata?.otherData?.HOLDERID,
  //         customerName: "",
  //         policyNumber: event.userdata?.otherData?.POLICYNUMBER,
  //         dob: event.userdata?.otherData?.HOLDERPERSONDOB,
  //         loginType: 'open',
  //       };
  //       this.isShow = true;
  //       this.showNewEmailPage = false;
  //       this.showSuccess = false;
  //     }
  //   } else {
  //     console.log('OTP validation failed');
  //   }
  // }


  get maskedMobile(): string {
    if (!this.personalDatails?.custMobile) return '';
    const mobile = this.personalDatails.custMobile.toString();
    return mobile.replace(/.(?=.{2})/g, '*');
  }

}
