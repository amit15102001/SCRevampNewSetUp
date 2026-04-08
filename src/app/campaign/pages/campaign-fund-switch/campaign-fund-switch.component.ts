import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
@Component({
  selector: 'app-campaign-fund-switch',
  standalone: false,
  templateUrl: './campaign-fund-switch.component.html',
  styleUrl: './campaign-fund-switch.component.scss',
})
export class CampaignFundSwitchComponent {
 @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  loginType: any = 'pre'

  otpErrorMsg: string = "";
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  customerEmail!: string;
  personalData: any; policyData: any
  uinno: any;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  mobileType: any = "MobileNo";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);
  selectedPolicy: any;
  isFormOR: boolean = false;
  otp: string | undefined;
  openLoginType='open'
  // showAutoPayDetails: boolean = false;
  // showAutoDebitSuccess: boolean = false;

  constructor(
    private policydetailsevice: PolicyDetailsService,
    private errMsgServiceList: StringConstantService,
    public apiservice: ApiServiceService
  ) { }

  ngAfterViewInit() {
  }

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    this.inputData = this.PolicyInputWithDob.getData();
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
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
      this.apiservice.FromCampaign=true
      this.otp = event.otp
      if(this.inputData.mobileNumber){
        this.personalData = {
          customerMobile: this.inputData.mobileNumber,
          customerEmail: event.userdata.data,
        };
        this.isShow = true;
      }else if (this.inputData.policyNumber){
        const uin$ = this.policydetailsevice
        .getproductname(this.inputData.policyNumber, this.inputData.dob, "")!
        .pipe(
          catchError((error) => {
            console.error("Error fetching UIN:", error);
            return of(null);
          }),
        );

        const results = await firstValueFrom(
          concat(uin$).pipe(
            toArray(),
            catchError((error) => {
              console.error("Error in one of the Observables:", error);
              return of([null, null]);
            }),
          ),
        );
        this.uinno = results[0]?.CustDls?.Table?.UIN;
        this.policyData = {
          custMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
          customerID: event.userdata.otherData.HOLDERID,
          customerName: "",
          policyNumber: event.userdata.otherData.POLICYNUMBER,
          dob: event.userdata.otherData.HOLDERPERSONDOB,
          loginType: this.loginType,
          isPolicyEligible: true,
          status: event.userdata.otherData.STATUS,
          policyType: event.userdata.otherData.POLICYTYPE,
          policySubType: event.userdata.otherData.POLICYTYPESUB,
          policyuin: this.uinno,
          productName: results[0]?.PRODUCT_NAME,
          otp: event.otp
        }
        console.log("policyData", this.policyData)
        this.personalData = {
          customerMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
        };
        console.log('personalDatails are', this.policyData,)
        this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if(this.selectedPolicy != undefined){
      this.uinno = policy?.UIN;
      this.policyData = {
        custMobile: this.inputData.mobileNumber,
        customerEmail: policy?.customerEmail,
        customerID: policy?.customerID,
        customerName: "",
        policyNumber: policy?.policyNumber,
        dob: policy?.DOB,
        loginType: this.loginType,
        isPolicyEligible: true,
        status: policy?.status,
        policyType: policy?.policyType,
        policySubType: policy?.policySubType,
        policyuin: policy?.policyuin,
        productName: policy?.productName,
        otp: this.otp
      }
      this.personalData = {
              customerMobile: this.inputData.mobileNumber,
              customerEmail: policy?.customerEmail,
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
