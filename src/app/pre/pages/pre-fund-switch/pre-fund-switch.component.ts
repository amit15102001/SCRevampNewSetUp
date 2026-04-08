import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-pre-fund-switch',
  standalone: false,
  templateUrl: './pre-fund-switch.component.html',
  styleUrl: './pre-fund-switch.component.scss',
})
export class PreFundSwitchComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpErrorMsg: string = "";
  isShow: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;

  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  policyObj: any;
  policyData: any;
  personalData: any;
  openLoginType: any = "open";
  otpArray = new Array(5);
  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

  ) { }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }


  ngOnInit(): void {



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
            // this.policyData = {
            //   custMobile: response.mobile,
            //   custEmail: response.data,
            //   customerId: response.otherData.HOLDERID,
            //   customerName: "",
            //   currentPAN: "",
            //   PolicyNumber: response.otherData.POLICYNUMBER,
            //   loginType: 'pre',
            //   dob: response.otherData.HOLDERPERSONDOB,
            // };

            this.policyData = {
              policyNumber: response?.otherData?.POLICYNUMBER,
              policyType: response?.otherData?.POLICYTYPE,
              status: response?.otherData?.POLICYSTATUS,
              dob: response?.otherData?.HOLDERPERSONDOB,
              otp: "",
              customerID: response?.otherData?.HOLDERID
            };
            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };

            this.otpVerificationService
              .generateOTPGlobal(
                this.policyData.custMobile,
                this.policyData.custEmail
              )
              .then((response) => {
                console.log(response, 'response')
                if (response == 1) {
                  this.isOTPSent = true;
                  this.bsModal.show();
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.getOTPSentMsg(
                  //     this.policyData.custMobile,
                  //     this.policyData.custEmail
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
          policyNumber: this.policyData.PolicyNumber,
          DOB: this.policyData.dob,
          loginType: this.policyData.loginType,
          isCampaign: false,
          mobileNo: this.policyData.custMobile,
          emailId: this.policyData.custEmail,
          otp: otp,
          customerID: this.policyData.customerId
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
