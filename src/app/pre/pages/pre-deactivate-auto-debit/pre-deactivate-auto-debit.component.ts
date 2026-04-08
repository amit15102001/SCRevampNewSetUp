import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { Modal } from 'bootstrap';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-pre-deactivate-auto-debit',
  standalone: false,
  templateUrl: './pre-deactivate-auto-debit.component.html',
  styleUrl: './pre-deactivate-auto-debit.component.scss',
})
export class PreDeactivateAutoDebitComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpErrorMsg: string = "";
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  policyData: any;
  policyObj: any = {};
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);

  constructor(
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,
    private cd: ChangeDetectorRef,
  ) { }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }

  onClickGenerateOTP = () => {
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };
  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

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
          console.log(response, 'response')
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            let personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };
            this.policyObj = {
              customerMobile: response.mobile,
              customerEmail: response.data,
              policyProposalNumber: response?.otherData?.POLICYPROPOSALNUMBER,
              customerId: response?.otherData?.HOLDERID,
            }
            this.otpVerificationService
              .generateOTPGlobal(
                personalData.customerMobile,
                personalData.customerEmail
              )
              .then((response) => {
                if (response == 1) {
                  this.isOTPSent = true;
                  this.bsModal.show();
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.getOTPSentMsg(
                  //     personalData.customerMobile,
                  //     personalData.customerEmail
                  //   )
                  // );
                  this.cd.detectChanges();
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
                  this.displayPopUpComponent.showPopUp(
                    this.errMsgServiceList.serviceFailureMsg,
                  );
                }
              });
          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.errMsgServiceList.validateInputDetailsMsg,
              // this.reloadstate,
              // this.routerParamsService.redirectToPreLoginHome,
              //  () => {
              //   window.location.reload();
              // }
            );
            // alert(this.errMsgServiceList.validateInputDetailsMsg)
            // // this.displayPopUpComponent.showPopUp(
            // //   this.errMsgServiceList.validateInputDetailsMsg,
            // // );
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
      this.closeModalManually()

      this.otpErrorMsg = '';
      this.bsModal.hide();
      // Need to add here api call to validate otp
      let policyData: any = this.PolicyInputWithDob.getData();
      if (policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.policyData = this.PolicyInputWithDob.getData();
        this.policyData.loginType = "pre";
        this.policyData.policyProposalNumber = this.policyObj.policyProposalNumber;
        this.policyData.customerMobile = this.policyObj.customerMobile;
        this.policyData.customerEmail = this.policyObj.customerEmail;
        this.policyData.customerId = this.policyObj.customerId,
          this.isShow = true;
      }
    }
  }

  closeModalManually() {
    const modal = document.getElementById("otpModal");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName("modal-backdrop");
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }
}
