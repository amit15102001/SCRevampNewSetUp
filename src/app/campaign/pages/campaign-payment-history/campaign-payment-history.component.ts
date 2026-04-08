import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-campaign-payment-history',
  standalone: false,
  templateUrl: './campaign-payment-history.component.html',
  styleUrl: './campaign-payment-history.component.scss',
})
export class CampaignPaymentHistoryComponent implements AfterViewInit {
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  otpErrorMsg: string = "";
  otpArray = new Array(5);
  isShow: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  policyObj: any;
    selectedPolicy: any;
    policyData: any
  uinno: any;
otp: string | undefined;

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

  ) { }

  ngAfterViewInit() {
  }


  onClickGenerateOTP = () => {
    
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    this.inputData = this.PolicyInputWithDob.getData()
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };

  generateOtp(inputs: any) {
    
    console.log(inputs, 'inputs')

      this.otpPopup.openModal({
      logintype: "open",
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs : inputs
    })
  }

    onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.otp = event.otp;
            console.log("event",event);
            this.isShow = true;
        this.policyObj = {
          policyNumber: event?.userdata?.otherData?.POLICYNUMBER,
          loginType: "open",
          dob: event?.userdata?.otherData?.HOLDERPERSONDOB,
          mobile: event?.userdata?.otherData?.CONTACT_MOBILE
        };

    } else {
      console.log('OTP validation failed');
    }
  }



    onPolicySelect(policy: any) {
      console.log("policy",policy);
      
    this.selectedPolicy = policy.policyNumber;
    if(this.selectedPolicy != undefined){
      this.policyObj = {
        policyNumber: this.selectedPolicy,
        loginType: "open",
        dob:policy?.DOB,
        mobile: this.inputData?.mobileNumber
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

