import { Component, ElementRef, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-loan-repayment-pre',
  standalone: false,
  templateUrl: './loan-repayment-pre.component.html',
  styleUrl: './loan-repayment-pre.component.scss',
})
export class LoanRepaymentPreComponent {
  // @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  otpErrorMsg: string = "";
  isShow: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  // private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  otpArray = new Array(5);
  isSaharaWithoutMobile: boolean = false;
  isMobile: boolean = false;
  policyType: any = "PolicyData";
  mobileType: any = "MobileNo";
  loginType: any = "pre";
  isOTPSent = false;
  isOTPVerified = false;
  policyObj: any;
  isFormOR: boolean = false;
  policyList: any[] = [];
  selectedPolicy: any = "";
  policyData: any;

  constructor(
    private router: Router,
    private errMsgServiceList: StringConstantService,
  ) { }

  ngAfterViewInit() {
  }

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.policyData = this.PolicyInputWithDob.getData();
      this.generateOtp(this.policyData);
    }
  };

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
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        // this.inputData = {
        //   policyNumber: this.policyData.policyNumber,
        //   DOB: this.policyData.dob,
        //   loginType: 'pre',
        //   isCampaign: false,
        //   mobileNo: event.userdata.mobile,
        //   emailId: event.userdata.data,
        //   otp: event.otp,
        // };
        this.inputData = this.PolicyInputWithDob.getData();
          this.inputData.loginType = this.loginType;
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
        loginType: 'pre',
        isFormOR: this.isFormOR,
        otp: "",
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
