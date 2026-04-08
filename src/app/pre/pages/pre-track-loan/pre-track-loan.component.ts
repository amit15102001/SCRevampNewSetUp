import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import moment from 'moment';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyVerificationService } from '../../../shared/services/policy-verification/policy-verification.service';
import { BasePreComponent } from '../base-pre/base-pre.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';

@Component({
  selector: 'app-pre-track-loan',
  standalone: false,
  templateUrl: './pre-track-loan.component.html',
  styleUrl: './pre-track-loan.component.scss',
})
export class PreTrackLoanComponent extends BasePreComponent implements OnInit {

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @ViewChild('otpPopup') otpPopup!: any;

  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  otp: any;
  policyObj: any;
  isOTPSent = false;
  isOTPVerified = false;
  policyType: any = "PolicyData";
  isSaharaWithoutMobile: boolean = false;
  custMobile: any;
  inputData: any = {};
  DOB!: string;
  isShow: boolean = false;


  constructor(
    private route: ActivatedRoute,
    private policyVerificationService: PolicyVerificationService,
    private stringConstantService: StringConstantService,
    private dateMethodService: DateMethodsService,
    private otpVerificationService: OtpVerificationService,
    private apiService: ApiServiceService,
  ) {
    super();
  }

  override ngOnInit(): void { }




  getdata() {
    this.PolicyInputWithDob.getData();
    this.inputData = this.PolicyInputWithDob.getData();
    console.log(this.PolicyInputWithDob.getData(), "this.PolicyInputWithDob.getData()", this.inputData)
    const formattedDob = moment(this.inputData.dob, "DD/MM/YYYY").format(
      "YYYY-MM-DD",
    );
    console.log(formattedDob, "fofofik", this.inputData.dob)
  }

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

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    this.inputData = this.PolicyInputWithDob.getData();
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };

  onclickGetButton(OTP: string) {
    if (this.PolicyInputWithDob.validateInputs()) {
      this.inputData = this.PolicyInputWithDob.getData();
      this.policyVerificationService
        .validatePolicy(
          this.inputData.policyNumber,
          this.dateMethodService.dateDDShortMonthYYYYFromYYYYMMDD(this.inputData.dob),
        )
        .then((response) => {
          if (response) {
           
            return true;
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.unvrifiedPolicy,
            );
            return false;
          }
        });
    }
  }



  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {
      //////////////////////////////////////
       this.policyObj = {
              policyNumber: this.inputData.policyNumber,
              DOB: this.inputData.dob,
              loginType: this.loginType,
              otp: event?.otp,
              policyType:event?.userdata?.otherData.POLICYTYPE,
              policySubType:event.userdata?.otherData.POLICYTYPESUB
            };
      console.log(event.userdata,"event",event.otp ,    this.policyObj)
      this.isSaharaWithoutMobile = false;
      this.custMobile = event.userdata.mobile;
      this.inputData = this.PolicyInputWithDob.getData();
      this.otp = event.otp;
      this.onclickGetButton(this.otp);
      this.isShow = true
      ////////////////////////////////////
      //  this.apiService.HolderPolicy = event.userdata?.otherData;
      //       this.custId = event.userdata?.otherData.HOLDERID;
      //       this.custDob = event.userdata?.otherData?.HOLDERPERSONDOB;
      //       this.custPolicyNumber = event.userdata?.otherData?.POLICYNUMBER;
      //       this.apiService.custMobileNumber = event.userdata?.otherData?.CONTACT_MOBILE;
      //       this.apiService.policyNumberForKams = event.userdata?.otherData?.POLICYNUMBER;
      //       this.apiService.praposalNumberForCamp =
      //         event.userdata?.otherData?.POLICYPROPOSALNUMBER;
      //       this.apiService.praposalNumberForCamp =
      //         event.userdata?.otherData?.POLICYPROPOSALNUMBER;
      //       this.apiService.custIdforCamp = event.userdata?.otherData.HOLDERID;
      //       this.apiService.custDobforCamp = event.userdata?.otherData?.HOLDERPERSONDOB;

      //        this.policyData = {
      //         policyNumber: event.userdata?.otherData?.POLICYNUMBER,
      //         policyType: event.userdata?.otherData?.POLICYTYPE,
      //         status: event.userdata?.otherData?.POLICYSTATUS,
      //         dob: event.userdata?.otherData?.HOLDERPERSONDOB,
      //         otp: "",
      //       };

    }

    else {
      console.log('OTP validation failed');
    }
  }
}
