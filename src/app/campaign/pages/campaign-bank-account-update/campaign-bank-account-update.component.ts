import { Component, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';
import { BankAccountService } from '../../../shared/services/bank-account/bank-account.service';
import moment from 'moment';

@Component({
  selector: 'app-campaign-bank-account-update',
  standalone: false,
  templateUrl: './campaign-bank-account-update.component.html',
  styleUrl: './campaign-bank-account-update.component.scss',
})
export class CampaignBankAccountUpdateComponent {
  // @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob: PolicyInputWithDobComponent;
  @ViewChild(PolicyInputWithDobComponent, { static: false })
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent) displayError: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  isOTPSent = false;
  isOTPVerified = false;
  custId: any;
  contactObj: any;
  contactObjafterotpvaliadate: any;
  DOB!: string;
  isShow: boolean = false;

  constructor(
    public routerParamsService: RouteParamsService,
    private bankservice: BankAccountService,
  ) { }

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs')
    this.otpPopup.openModal({
      logintype: "open",
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }

  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {

    if (!event.success) {
      console.log('OTP validation failed');
      return;
    }

    // Determine policy number from input component
    const policno = this.PolicyInputWithDob.policyNumber
      ? this.PolicyInputWithDob.policyNumber
      : this.PolicyInputWithDob.inputPolicyNumber;

    // Format DOB to MM/DD/YYYY
    const dob = this.PolicyInputWithDob.dob
      ? moment(this.PolicyInputWithDob.dob, "DD/MM/YYYY").format("MM/DD/YYYY")
      : moment(this.PolicyInputWithDob.inputs.dob, "YYYY-MM-DD").format("MM/DD/YYYY");

    // Create pipe-separated custId
    const custIdPipe = `${event.userdata?.otherData?.HOLDERID}|${policno}|${event.otp}|${dob}`;
    console.log("custIdPipe", custIdPipe);

    // Build contact object
    this.contactObj = {
      email: event.userdata.data || "",
      mobile: event.userdata.mobile || "",
      policyNumber: event.userdata?.otherData?.POLICYNUMBER || policno,
      dob: event.userdata?.otherData?.HOLDERPERSONDOB || dob,
      holderId: event.userdata?.otherData?.HOLDERID || "",
      otp: event.otp,
      custId: custIdPipe,
    };

    console.log('contactObj', event.userdata);

    // Store holder ID in service
    this.bankservice.setcustData(event.userdata?.otherData?.HOLDERID); 

    // Copy to final object for post-OTP validation use
    this.contactObjafterotpvaliadate = { ...this.contactObj };

    // Show UI section
    this.isShow = true;

    console.log("contactObjafterotpvaliadate", this.contactObjafterotpvaliadate);
  }
}
