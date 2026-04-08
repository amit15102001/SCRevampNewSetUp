import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-pre-updated-debit-date',
  standalone: false,
  templateUrl: './pre-updated-debit-date.component.html',
  styleUrl: './pre-updated-debit-date.component.scss',
})
export class PreUpdatedDebitDateComponent implements AfterViewInit {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  policyObj: any = {};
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
  uinno: any;
  personalData: any;
  otp: string | undefined;

  constructor(
    private errMsgServiceList: StringConstantService,
    private apiservice: ApiServiceService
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

  onOtpResult(event: { success: boolean; otp?: string, userdata?: any }) {
    if (event.success) {
      this.otherData = this.buildOtherData(event.userdata.otherData);
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.getData();
        this.policyData = this.PolicyInputWithDob.getData();
        this.policyData.loginType = this.loginType;
        this.policyData.mobileNumber = this.policyData.mobileNumber;
        this.policyData.policyProposalNumber = this.otherData.policyProposalNumber;
        this.isShow = true;
        this.policyData.otp = event.otp;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.getData();
      this.policyData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.mobileNumber,
        dob: this.policyData.dob,
        loginType: this.loginType,
        otp: this.otp,
        policyProposalNumber: policy.policyProposalNumber,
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
      status: policy.POLICYSTATUS ?? policy.STATUS ?? policy.status,
      policyProposalNumber: policy?.POLICYPROPOSALNUMBER,
    };
  }

  getData() {
    if (this.policyData.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyData.policyNumber,
          "pre",
          this.policyData.dob
        )
        .then(async (response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.isOTPSent = true;
            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
              dob: response?.otherData?.HOLDERPERSONDOB,
            };
          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.errMsgServiceList.validateInputDetailsMsg,
            );
          }

        });
    }
  }
}