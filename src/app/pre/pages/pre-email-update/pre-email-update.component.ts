import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-pre-email-update',
  standalone: false,
  templateUrl: './pre-email-update.component.html',
  styleUrl: './pre-email-update.component.scss',
})
export class PreEmailUpdateComponent implements AfterViewInit {
  // @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  otpErrorMsg: string = "";
  isShow: boolean = false;
  showSuccess: boolean = false;
  showNewEmailPage: boolean = false;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  // @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  otpArray = new Array(5);
  isOTPSent = false;
  isOTPVerified = false;
  showAutoPayDetails: boolean = false;
  showAutoDebitSuccess: boolean = false;
  mobileNo: any;
  email: any;
  personalDatails: any = {};
  loginType: any = "pre";
  constructor(private router: Router, private apiservice: ApiServiceService, private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

  ) { }

  ngAfterViewInit() {
    // this.bsModal = new Modal(this.otpModal.nativeElement);
  }
  // moveToNext(event: any, index: number) {
  //   const input = event.target;
  //   const value = input.value;

  //   if (value && index < this.otpInputs.length - 1) {
  //     const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
  //     nextInput.focus();
  //   }

  //   if (!value && index > 0) {
  //     const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
  //     previousInput.focus();
  //   }
  // }

  // validateOTPAndProceed() {

  //   const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
  //   const otp = otpArray.join('');

  //   if (otp.length < 5 || otpArray.some(val => val === '')) {
  //     this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
  //   } else {
  //     this.otpErrorMsg = '';
  //     this.closeModalManually();
  //     this.bsModal.hide();
  //     // Need to add here api call to validate otp
  //     // from Page1 -> Page2
  //     this.isShow = true;
  //     this.showNewEmailPage = false;
  //     this.showSuccess = false;
  //   }
  // }

   validateOTPAndProceed() {

    // const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    // const otp = otpArray.join('');

    // if (otp.length < 5 || otpArray.some(val => val === '')) {
    //   this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    // } else {
    //   this.otpErrorMsg = '';
    //   this.closeModalManually();
    //   this.bsModal.hide();
      // Need to add here api call to validate otp
      // from Page1 -> Page2
      this.isShow = true;
      this.showNewEmailPage = false;
      this.showSuccess = false;
    // }
  }

    onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
     console.log("userdata",event.userdata);
      this.personalDatails = {
              custMobile: event.userdata?.mobile,
              customerEmail: event.userdata?.data,
              customerId: event.userdata?.otherData?.HOLDERID,
              customerName: "",
              policyNumber: event.userdata?.otherData?.POLICYNUMBER,
              dob: event.userdata?.otherData?.HOLDERPERSONDOB,
              loginType: 'open',
            };
      this.isShow = true;
      this.showNewEmailPage = false;
      this.showSuccess = false;

    } else {
      console.log('OTP validation failed');
    }
  }

  onshowNewEmailPage(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = event;
    this.showSuccess = false;
  }

  onShowSuccess(event: boolean) {
    this.isShow = false;
    this.showNewEmailPage = false;
    this.showSuccess = event;
  }


  onClickGenerateOTP = () => {
    


    setTimeout(() => {
      console.log("personalData:", this.personalDatails);
      console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
      this.policyType = "PolicyData";
      if (this.PolicyInputWithDob.validateInputs()) {

        this.generateOtp(this.PolicyInputWithDob.getData());
      }
    }, 0);
  };

  // Added by Amit Kadam
  // This function handles OTP generation based on either mobile number or policy number.
  generateOtp(inputs: any) {
        console.log(inputs, 'inputs')

    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob
    })
    // if (inputs.policyNumber) {
    //   this.apiservice
    //     .getUserEmail(
    //       this.policyType,
    //       inputs.policyNumber,
    //       "pre",
    //       inputs.dob
    //     )
    //     .then((response: any) => {
    //       console.log(response, 'response')
    //       // this.apiservice.mobileNo= response.CONTACT_MOBILE
    //       // this.apiservice.email= response.data
    //       // this.isSaharaWithoutMobile = false;
    //       if (
    //         response?.mobile != undefined &&
    //         response?.mobile != null &&
    //         response?.mobile?.trim() != ""
    //       ) {
    //         let personalData = {
    //           customerMobile: response.mobile,
    //           customerEmail: response.data,
    //         };
    //         this.personalDatails = {
    //           custMobile: response.mobile,
    //           customerEmail: response.data,
    //           customerId: response.otherData.HOLDERID,
    //           customerName: "",
    //           PolicyNumber: response.otherData.POLICYNUMBER,
    //           dob: response.otherData.HOLDERPERSONDOB,
    //           loginType: 'open',
    //         };

    //         this.otpVerificationService
    //           .generateOTPGlobal(
    //             personalData.customerMobile,
    //             personalData.customerEmail
    //           )
    //           .then((response) => {
    //             console.log(response, 'response')
    //             if (response == 1) {
    //               this.isOTPSent = true;
    //               this.bsModal.show();
    //               // this.displayPopUpComponent.showPopUp(
    //               //   this.errMsgServiceList.getOTPSentMsg(
    //               //     personalData.customerMobile,
    //               //     personalData.customerEmail
    //               //   )
    //               // );
    //               this.isOTPVerified = false;
    //               // setTimeout(() => {
    //               //   this.otpVerificationService.disableOTPBtn(
    //               //     this.generateOTPBtn,
    //               //     this.otpTimerComponent,
    //               //     "anchor",
    //               //     this.onClickGenerateOTP
    //               //   );
    //               // }, 1000);
    //               // window.alert('OTP sent sucessfully')
    //             } else {
    //               this.isOTPSent = false;
    //               this.isOTPVerified = false;
    //               // this.displayPopUpComponent.showPopUp(
    //               //   this.errMsgServiceList.serviceFailureMsg,
    //               //   // this.reloadstate
    //               //   this.routerParamsService.redirectToPreLoginHome,
    //               // );
    //             }
    //           });
    //       }
    //       else {
    //         this.displayPopUpComponent.showPopUp(
    //           this.errMsgServiceList.validateInputDetailsMsg,

    //         );
    //       }

    //     });
    // }
  }

  get maskedMobile(): string {
    if (!this.personalDatails?.custMobile) return '';

    const mobile = this.personalDatails.custMobile.toString();

    // last 2 digits visible (88) → rest masked as '*'
    return mobile.replace(/.(?=.{2})/g, '*');
  }

  // closeModalManually() {
  //   const modal = document.getElementById("otpModal");
  //   if (modal) {
  //     modal.classList.remove("show");
  //     modal.style.display = "none";
  //   }

  //   // Remove dark overlay manually
  //   const backdrops = document.getElementsByClassName("modal-backdrop");
  //   while (backdrops.length > 0) {
  //     backdrops[0].parentNode?.removeChild(backdrops[0]);
  //   }

  //   // Remove body lock styles
  //   document.body.classList.remove('modal-open');
  //   document.body.style.overflow = "";
  //   document.body.style.paddingRight = "";
  // }

}
