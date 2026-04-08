import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';

@Component({
  selector: 'app-unit-statement',
  standalone: false,
  templateUrl: './unit-statement.component.html',
  styleUrl: './unit-statement.component.scss',
})
export class UnitStatementComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  loginType: any = 'pre'
  @ViewChild('otpPopup') otpPopup!: any;

  currentOtpInputs: any;
  otpErrorMsg: string = "";
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  customerEmail!: string;
  personalData: any; policyData: any
  otpUserData: any;
  otpValue: string = '';

  uinno: any;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  mobileType: any = "MobileNo";

  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);
  selectedPolicy: any = "";

  constructor(
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,



  ) { }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }





  onClickGenerateOTP = () => {

    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {

      this.policyData = this.PolicyInputWithDob.getData();
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };


  // generateOtp(inputs: any) {
  //   console.log(inputs, 'inputs')
  //   if (inputs.policyNumber) {
  //     this.apiservice
  //       .getUserEmail(
  //         this.policyType,
  //         inputs.policyNumber,
  //         "pre",
  //         inputs.dob
  //       )
  //       .then(async (response: any) => {
  //         if (
  //           response?.mobile != undefined &&
  //           response?.mobile != null &&
  //           response?.mobile?.trim() != ""
  //         ) {
  //           this.isOTPSent = true;
  //           this.bsModal.show();
  //           const uin$ = this.policydetailsevice
  //             .getPolicyUIN(inputs.policyNumber, inputs.dob, "")!
  //             .pipe(
  //               catchError((error) => {
  //                 console.error("Error fetching UIN:", error);
  //                 return of(null);
  //               }),
  //             );

  //           const results = await firstValueFrom(
  //             concat(uin$).pipe(
  //               toArray(),
  //               catchError((error) => {
  //                 console.error("Error in one of the Observables:", error);
  //                 return of([null, null]);
  //               }),
  //             ),
  //           );
  //           this.uinno = results[0]?.CustDls?.Table?.UIN;
  //           this.policyData = {
  //             custMobile: response.mobile,
  //             customerEmail: response.data,
  //             customerID: response.otherData.HOLDERID,
  //             customerName: "",
  //             policyNumber: response.otherData.POLICYNUMBER,
  //             dob: response.otherData.HOLDERPERSONDOB,
  //             loginType: this.loginType,
  //             isPolicyEligible: true,
  //             status: response.otherData.STATUS,
  //             policyType: response.otherData.POLICYTYPE,
  //             policySubType: response.otherData.POLICYTYPESUB,
  //             policyuin: this.uinno,
  //             productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
  //             otp: "",

  //           }
  //           console.log("policyData", this.policyData)
  //           this.personalData = {
  //             customerMobile: response.mobile,
  //             customerEmail: response.data,
  //           };

  //           this.cdr.detectChanges();
  //           console.log('personalDatails are', this.policyData,)

  //         }
  //         else {

  //           this.displayPopUpComponent.showPopUp(
  //             this.errMsgServiceList.validateInputDetailsMsg,
  //           );
  //         }

  //       });
  //   }
  // }

  // validateOTPAndProceed() {

  //   const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
  //   const otp = otpArray.join('');
  //   console.log("otp", otp)


  //   if (otp.length < 5 || otpArray.some(val => val === '')) {
  //     this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
  //   } else {
  //     this.otpErrorMsg = '';
  //     this.closeModalManually()
  //     this.bsModal.hide();
  //     // Need to add here api call to validate otp

  //     let policyData: any = this.PolicyInputWithDob.getData();
  //     if (policyData.policyNumber) {
  //       this.isOTPSent = false;
  //       this.isOTPVerified = true;
  //       this.inputData = this.PolicyInputWithDob.getData();
  //       this.inputData.loginType = "pre";
  //       this.isShow = true;



  //     }
  //     if (this.policyData) {
  //       this.policyData.otp = otp;
  //     }
  //     console.log("this.policyData--testing", this.policyData)
  //   }
  // }


  // 

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs')
    this.currentOtpInputs = inputs;
    console.log("  this.currentOtpInputs", this.currentOtpInputs)
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }
  getMMDDYYYY(date: any) {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const year = d.getFullYear();
    return `${month}/${day}/${year}`;
  }


  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {

      if (this.policyData.mobileNumber) {
        // 
        this.otpUserData = event.userdata;
        this.otpValue = event.otp ?? '';
        this.isShow = true;

        console.log("this.policyData", this.policyData)
        console.log("isShow && policyData.mobileNumber", this.isShow && this.policyData.mobileNumber)
      } else if (this.policyData.policyNumber) {

        const uin$ = this.policydetailsevice
          .getPolicyUIN(this.policyData.policyNumber, this.policyData.dob, "")!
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
        this.policyData = {
          custMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
          customerID: event.userdata.otherData.HOLDERID,
          policyNumber: event.userdata.otherData.POLICYNUMBER,
          dob: event.userdata.otherData.HOLDERPERSONDOB,
          loginType: "pre",
          isPolicyEligible: true,
          status: event.userdata.otherData.STATUS,
          policyType: event.userdata.otherData.POLICYTYPE,
          policySubType: event.userdata.otherData.POLICYTYPESUB,
          policyuin: this.uinno,
          productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
          otp: event.otp

        }
        this.personalData = {
          customerMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
        };

        console.log("this.policyData", this.policyData)
        this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  // onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
  //   if (event.success) {
  //     
  //     if (this.policyData.mobileNumber) {
  //       // 
  //       this.otpUserData = event.userdata;
  //       this.otpValue = event.otp ?? '';
  //       this.isShow = true;

  //       console.log("this.policyData", this.policyData)
  //       console.log("isShow && policyData.mobileNumber", this.isShow && this.policyData.mobileNumber)
  //     } else if (this.policyData.policyNumber) {
  //       
  //       this.policyData = {
  //         custMobile: event.userdata.mobile,
  //         customerEmail: event.userdata.data,
  //         customerID: event.userdata.otherData.HOLDERID,
  //         policyNumber: event.userdata.otherData.POLICYNUMBER,
  //         dob: event.userdata.otherData.HOLDERPERSONDOB,
  //         loginType: "pre",
  //         isPolicyEligible: true,
  //         status: event.userdata.otherData.STATUS,
  //         policyType: event.userdata.otherData.POLICYTYPE,
  //         policySubType: event.userdata.otherData.POLICYTYPESUB,
  //         policyuin: this.uinno,
  //         // productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
  //         otp: event.otp

  //       }
  //       this.personalData = {
  //         customerMobile: event.userdata.mobile,
  //         customerEmail: event.userdata.data,
  //       };

  //       console.log("this.policyData", this.policyData)
  //       this.isShow = true;
  //     }
  //   } else {
  //     console.log('OTP validation failed');
  //   }
  // }

  onPolicySelect(policy: any) {

    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {

      this.selectedPolicy = policy.policyNumber;

      this.policyData = {
        custMobile: this.otpUserData.mobile,
        customerEmail: this.otpUserData.data,
        customerID: this.otpUserData.otherData.HOLDERID,
        policyNumber: policy.policyNumber,
        dob: this.otpUserData.otherData.HOLDERPERSONDOB,
        loginType: 'pre',
        isPolicyEligible: true,
        status: policy.status,
        // policyType: this.otpUserData.otherData.POLICYTYPE,
        policyType: policy.policyType,
        policySubType: this.otpUserData.otherData.POLICYTYPESUB,
        policyuin: this.uinno,
        otp: this.otpValue,
        productName: policy.productName
      };

      this.personalData = {
        customerMobile: this.currentOtpInputs.mobileNumber,
        customerEmail: this.otpUserData.data,
        dob: this.getMMDDYYYY(this.currentOtpInputs.dob)
        // dob:  this.currentOtpInputs.dob
      };
      // this.policyData = {
      //   policyNumber: this.selectedPolicy,
      //   mobileNumber: this.policyData.inputmobileNumber,
      //   DOB: this.policyData.dob,
      //   loginType: 'pre',
      //   // isFormOR: this.isFormOR,
      //   otp: "",
      // };

      console.log("this.policyDatathis.policyDatathis.policyDatathis.policyData", this.policyData)
    }
  }

}

