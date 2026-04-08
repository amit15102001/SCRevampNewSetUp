import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-payment-history',
  standalone: false,
  templateUrl: './payment-history.component.html',
  styleUrl: './payment-history.component.scss',
})
export class PaymentHistoryComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;

  otpErrorMsg: string = "";
  otpArray = new Array(5);
  isShow: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  policyObj: any;
  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

  ) { }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }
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

  onClickGenerateOTP = () => {
    
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  generateOtp(inputs: any) {
    
    console.log(inputs, 'inputs')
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
                console.log(response, 'response')
                if (response == 1) {
                  this.isOTPSent = true;
                  this.bsModal.show();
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
      this.closeModalManually()
      this.bsModal.hide();
      let policyData: any = this.PolicyInputWithDob.getData();
      if (policyData.policyNumber) {
        this.policyObj = {
          policyNumber: this.inputData.PolicyNumber,
          loginType: this.inputData.loginType,
        };
        this.isOTPSent = false;
        this.isOTPVerified = true;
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
