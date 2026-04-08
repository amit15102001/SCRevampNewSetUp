import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { BasePreComponent } from '../base-pre/base-pre.component';
import { DoubleActionPopupComponent } from '../../../shared/global-component/double-action-popup/double-action-popup.component';

@Component({
  selector: 'app-pay-premium',
  standalone: false,
  templateUrl: './pay-premium.component.html',
  styleUrl: './pay-premium.component.scss'
})
export class PayPremiumComponent extends BasePreComponent implements OnInit {
  // @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DoubleActionPopupComponent) doubleActionComponent: DoubleActionPopupComponent;
  otpErrorMsg: string = "";
  isShow: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  // @ViewChild(PayRenewalComponent) payRenewalComponent: PayPremiumComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  DOB!: string;
  inputData: any;
  isSaharaWithoutMobile: boolean = false;
  policyType: any = "global";
  mobileType: any = "MobileNo";
  policyObj: any;
  isFormOR: boolean = false;
  policyList: any[] = [];
  selectedPolicy: any = "";
  policyData: any;
  policyNo: any;
  otp: any;

  constructor(
    private router: Router,
    private errMsgServiceList: StringConstantService,
  ) { 
    super();
  }

  override ngOnInit(): void {
    this.getDataFromRoute();
  }

  getDataFromRoute() {
    if (history.state?.policy !== "" && history.state?.policy !== undefined) {
      setTimeout(() => {
        this.PolicyInputWithDob.policyInputComponent.inputPolicyNumber =
          history.state?.policy;
        this.policyNo = history.state?.policy;
        this.PolicyInputWithDob.dateForm.controls['dob'].setValue(history.state?.dob);
        this.isFormOR = true;
        this.onClickGenerateOTP();
      }, 500);
    }
  }

  onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "global";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.policyData = this.PolicyInputWithDob.getData();
      this.generateOtp(this.policyData);
    }else{
      var policyData: any = this.PolicyInputWithDob.getData();
      let policyNo = policyData.policyNumber;
      if (policyNo.length != 11) {
        if (policyNo.length == 8)
          this.PolicyInputWithDob.policyInputComponent.inputPolicyNumber =
            "SIL" + policyNo;
        else {
          policyNo = policyNo.replaceAll("^0+", "");
          policyNo = "SIL" + policyNo.padStart(8, "0");
          this.PolicyInputWithDob.policyInputComponent.inputPolicyNumber =
            policyNo;
          this.PolicyInputWithDob.policyInputComponent.policyErrMsg =
            "";
          this.policyType = "Sahara";
          this.generateOtp(this.PolicyInputWithDob.getData());
        }
      }
    }
  };

  generateOtp(inputs: any) { 
    console.log(inputs, 'inputs')
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: this.policyType,
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs :inputs
    })
  }

  onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.otp = event.otp;
      if(this.policyData.mobileNumber){
        this.isShow = true;
      }else if (this.policyData.policyNumber){
        console.log(event,'eventttt')
        this.policyObj = {
          policyNumber: this.policyData.policyNumber,
          DOB: this.policyData.dob,
          loginType: 'pre',
          isCampaign: false,
          mobileNo: event.userdata.mobile,
          emailId: event.userdata.data,
          otp: event.otp,
          policytype: event.userdata.otherData.POLICYTYPE,
          policytypesub: event.userdata.otherData.POLICYTYPESUB,
          status: event.userdata.otherData.POLICYSTATUS,
        };
        this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  handledWithoutOTP(value: boolean){
    if(value){
      if (this.policyData.policyNumber.includes("SIL")) {
        this.proceedWithoutOTP();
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

  proceedWithoutOTP = () => {
    this.isSaharaWithoutMobile = true;
    this.policyObj = {
      policyNumber: this.policyData.policyNumber,
      mobileNumber: this.policyData.inputmobileNumber,
      DOB: this.policyData.dob,
      loginType: 'pre',
      isFormOR: this.isFormOR,
      otp: "",
    };
  };

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if(this.selectedPolicy != undefined){
      this.policyObj = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.inputmobileNumber,
        DOB: this.policyData.dob,
        loginType: 'pre',
        isFormOR: this.isFormOR,
        otp: this.otp,
        policytype: policy?.policyType,
        policytypesub: policy?.policySubType,
        status: policy?.status,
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

  showPopups(msg: any) {
    msg = msg.msg ? msg.msg : msg;
    if (msg == "Policy is not eligible for EFT") {
      this.displayPopUpComponent.showPopUp(msg, () => {
        this.resetToFirstPage();
      });
    } else if (msg == this.errMsgServiceList.preloginReviveMsg) {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.preloginReviveMsg,
        this.redirectionService.bind(this, msg.policy),
      );
    } else if('emandate'== msg) {
      this.doubleActionComponent.action1 = "No";
      this.doubleActionComponent.action2 = "Yes";
      this.doubleActionComponent.show = true;
      this.doubleActionComponent.popUpMsgg = 'Your policy is already registered for <b>Auto Debit</b> of your Renewal Premium. Would you still like to proceed with <b>Premium Payment</b> now';
    } else {
      this.displayPopUpComponent.showPopUp(msg, () => {
        if (!this.selectedPolicy) {
          this.resetToFirstPage();
        }
      });
    }
  }

  resetToFirstPage() {
    this.isSaharaWithoutMobile = false;
    this.policyObj = null;
    if (this.PolicyInputWithDob) {
      this.PolicyInputWithDob.clearData();
    }
    this.router.navigate(["/"]);
  }

  redirectionService = (policyNo: any) => {
    this.router.navigate(["/campaign/online-revival"], {
      queryParams: {
        policy: policyNo,
      },
    });
  };
}
