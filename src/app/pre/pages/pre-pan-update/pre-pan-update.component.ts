import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { Router } from '@angular/router';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-pre-pan-update',
  standalone: false,
  templateUrl: './pre-pan-update.component.html',
  styleUrl: './pre-pan-update.component.scss',
})
export class PrePanUpdateComponent {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;

  otpErrorMsg: string = "";
  isShow: boolean = false;
  showPanSuccess: boolean = false;
  showPanSuccessMSG: any;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  otpArray = new Array(5);
  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

  ) { }


  onClickGenerateOTP = () => {

    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  generateOtp(inputs: any) {
    if (inputs.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          inputs.policyNumber,
          "pre",
          inputs.dob
        )
        .then((response: any) => {
          // this.isSaharaWithoutMobile = false;
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.inputData = {
              custMobile: response.mobile,
              custEmail: response.data,
              customerId: response.otherData.HOLDERID,
              customerName: "",
              currentPAN: "",
              PolicyNumber: response.otherData.POLICYNUMBER,
              loginType: 'open',
              dob: response.otherData.HOLDERPERSONDOB,
            };

            this.otpVerificationService
              .generateOTPGlobal(
                this.inputData.custMobile,
                this.inputData.custEmail
              )
              .then((response) => {
                if (response == 1) {
                  this.isOTPSent = true;
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.getOTPSentMsg(
                  //     this.inputData.custMobile,
                  //     this.inputData.custEmail
                  //   )
                  // );
                  this.isOTPVerified = false;
                  // setTimeout(() => {
                  //   this.otpVerificationService.disableOTPBtn(
                  //     this.generateOTPBtn,
                  //     this.otpTimerComponent,
                  //     "anchor",
                  //     this.onClickGenerateOTP
                  //   );
                  // }, 1000);
                } else {
                  this.isOTPSent = false;
                  this.isOTPVerified = false;
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.serviceFailureMsg,
                  //   // this.reloadstate
                  //   this.routerParamsService.redirectToPreLoginHome,
                  // );
                }
              });
          }
          else {

            this.displayPopUpComponent.showPopUp(
              this.errMsgServiceList.validateInputDetailsMsg,
            );
          }

        });
    }
  }

  validateOTPAndProceed() {
    const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');

    if (otp.length < 5 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    } else {

      this.otpErrorMsg = '';
      let policyData: any = this.PolicyInputWithDob.getData();
      if (policyData.policyNumber) {
        this.inputData.otp = otp;
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.isShow = true;
        this.showPanSuccess = false;
      }
    }
  }

  onShowPanSuccess(event: boolean) {
    this.isShow = false;
    this.showPanSuccess = event;
  }

  onShowPanSuccessMSG(event: any) {
    this.showPanSuccessMSG = event;
  }

}