import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UpdateMarqueeService } from '../../../shared/services/update-marquee/update-marquee.service';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { FundRedirectionService } from '../../../shared/common-component/fund-redirection/fund-redirection.service';

@Component({
  selector: 'app-campaign-fund-redirection',
  standalone: false,
  templateUrl: './campaign-fund-redirection.component.html',
  styleUrl: './campaign-fund-redirection.component.scss',
})
export class CampaignFundRedirectionComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  policyNumber: any;
  loginType: any = 'open';
  inputData: any;
  policyType: any = 'PolicyData';
  mobileType: any = 'MobileNo';
  personalData: any;
  policyData: any;
  otp: string | undefined;
  isShow: boolean = false;
  uinno: any;
  selectedPolicy: any;
  openLoginType: any = 'campaign';
  personalDatails: any = {};
  fundRedirectionPolicyDetails: any;
  proposlano: any;
  pageName = 'pwq';

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,
    private updateMarqueesevice: UpdateMarqueeService,
    private route: ActivatedRoute,
    public routerParamsService: RouteParamsService,
    private policydetailsevice: PolicyDetailsService,
    private fundRedirectionService: FundRedirectionService,
  ) { }

  ngOnInit(): void {
    // this.updateMarqueesevice
    //   .getMsgString('Fund_Redirection')
    //   .then((response: any) => {
    //     if (response != '' && response != null && response != undefined) {
    //       this.displayPopUpComponent.showPopUp(
    //         response?.APP_MSG,
    //         this.routerParamsService.redirectToHome,
    //       );
    //     }
    //   });
  }

  // get selected policy number if user has came from campaign page
  // getDataFromRoute() {
  //   this.route.queryParams.subscribe((params: any) => {
  //     if (params.policy != undefined && params.policy != null) {
  //       var policyNumber = params.policy;
  //       if (
  //         policyNumber != "" &&
  //         policyNumber != undefined &&
  //         policyNumber !== null
  //       ) {
  //         this.policyNumber = policyNumber; // policy number found in query params
  //       }
  //     }
  //   });
  // }

  // onClickGenerateOTP = () => {
  //   const validationData = this.policyInputWithDobComponent.getData();
  //   if (!this.policyInputWithDobComponent.validateInputs()) return;

  //   this.apiService
  //     .getUserEmail(
  //       "PolicyData",
  //       validationData.policyNumber,
  //       this.openLoginType,
  //       validationData.dob,
  //     )
  //     .then((response: any) => {
  //       const policyDetails = {
  //         PROPOSALNUMBER: response?.otherData?.POLICYPROPOSALNUMBER,
  //         POLICYNO: response?.otherData?.POLICYNUMBER,
  //         POLICYTYPE: response?.otherData?.POLICYTYPE,
  //         POLICYSTATUS: response?.otherData?.POLICYSTATUS,
  //         STATUS: response?.otherData?.POLICYSTATUS,
  //         dob: response?.otherData?.HOLDERPERSONDOB,
  //       };

  //       this.policyData = {
  //         polObject: policyDetails,
  //         loginType: this.openLoginType,
  //         otp: "",
  //       };

  //       if (
  //         response?.mobile != undefined &&
  //         response?.mobile != null &&
  //         response?.mobile?.trim() != ""
  //       ) {
  //         this.personalDatails = {
  //           customerMobile: response.mobile,
  //           customerEmail: response.data,
  //         };

  //         const validationData =
  //           this.fundRedirectionService.isPolicyEligibleForFundRedirection(
  //             policyDetails,
  //           );
  //         if (validationData.isValid) {
  //           this.otpVerificationService
  //             .generateOTPGlobal(
  //               this.personalDatails.customerMobile,
  //               this.personalDatails.customerEmail,
  //             )
  //             .then((response) => {
  //               if (response == 1) {
  //                 this.isOTPSent = true;
  //                 this.isOTPVerified = false;
  //                 this.displayPopUpComponent.showPopUp(
  //                   this.stringConstantService.getOTPSentMsg(
  //                     this.personalDatails.customerMobile,
  //                     this.personalDatails.customerEmail,
  //                   ),
  //                 );
  //                 setTimeout(() => {
  //                   this.otpVerificationService.disableOTPBtn(
  //                     this.generateOTPBtn,
  //                     this.otpTimerComponent,
  //                     "anchor",
  //                     this.onClickGenerateOTP,
  //                   );
  //                 }, 1000);
  //               } else {
  //                 this.isOTPSent = false;
  //                 this.isOTPVerified = false;
  //                 this.displayPopUpComponent.showPopUp(
  //                   this.stringConstantService.serviceFailureMsg,
  //                 );
  //               }
  //             });
  //         } else {
  //           this.displayPopUpComponent.showPopUp(validationData.err);
  //           return;
  //         }
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.mobileNotRegistered,
  //         );
  //         return;
  //       }
  //     });
  // };

  // validateOTPAndProceed() {
  //   if (this.isOTPSent && !this.otpInputComponent.validateOTP()) {
  //     return false;
  //   } else {
  //     this.isOTPVerified = true;
  //     this.policyData.otp = this.otpInputComponent.otp.value!;
  //     this.isOTPSent = false;
  //     this.fundRedirectionPolicyDetails = {
  //       policyNum: this.policyInputWithDobComponent.inputPolicyNumber,
  //       loginType: this.openLoginType,
  //     };
  //     //     this.otpVerificationService
  //     //         .validateOTPGlobal(
  //     //             this.personalDatails.customerMobile,
  //     //             this.otpInputComponent.otp.value!
  //     //         )
  //     //         .then((response) => {

  //     //             if (response == 1) {
  //     //                 this.isOTPVerified = true;
  //     //                 this.policyData.otp = this.otpInputComponent.otp.value!
  //     //                 this.isOTPSent = false;
  //     //                 this.fundRedirectionPolicyDetails = {
  //     //                     policyNum:
  //     //                         this.policyInputWithDobComponent.inputPolicyNumber,
  //     //                     loginType: this.openLoginType,
  //     //                 };
  //     //             } else {
  //     //                 this.displayPopUpComponent.showPopUp(
  //     //                     this.stringConstantService.otpVerificationFailed
  //     //                 );
  //     //             }
  //     //         });
  //   }
  // }

  // onPolicyNumberChange = (event: any): void => {
  //   // this.isOTPSent = false;
  //   // this.isOTPVerified = false;
  // };

  redirectToFalse(event: any) {
    this.policyData = { isPolicyObjAvailable: false, polObject: {} };
    // window.location.reload();
  }

  onClickGenerateOTP = () => {
    console.log('this.PolicyInputWithDob.getData()', this.PolicyInputWithDob.getData());
    this.policyType = 'PolicyData';
    this.inputData = this.PolicyInputWithDob.getData();
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs');
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs,
    });
  }

  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    console.log('event', event);

    this.proposlano = event?.userdata?.otherData?.POLICYPROPOSALNUMBER;
    if (event.success) {
      this.otp = event.otp;

      // this.fundRedirectionPolicyDetails = {
      //   policyNum: event?.userdata?.otherData?.POLICYNUMBER,
      //   loginType: this.openLoginType,
      // };

      const policyDetails = {
        PROPOSALNUMBER: event?.userdata?.otherData?.POLICYPROPOSALNUMBER,
        POLICYNO: event?.userdata?.otherData?.POLICYNUMBER,
        POLICYTYPE: event?.userdata?.otherData?.POLICYTYPE,
        POLICYSTATUS: event?.userdata?.otherData?.POLICYSTATUS,
        STATUS: event?.userdata?.otherData?.POLICYSTATUS,
        dob: event?.userdata?.otherData?.HOLDERPERSONDOB,
      };

      const validationData =
        this.fundRedirectionService.isPolicyEligibleForFundRedirection(
          policyDetails,
        );
      console.log("validationData", validationData);

      // if (validationData.isValid) {
      console.log('this.inputData', this.inputData);

      if (this.inputData.mobileNumber) {
        this.policyData = {
          polObject: policyDetails,
          loginType: this.openLoginType,
          otp: event.otp,
        };
        this.personalDatails = {
          customerMobile: this.inputData.mobileNumber,
          customerEmail: event.userdata.data,
        };
        console.log(
          'this.inputData.mobileNumber',
          this.policyData,
          this.personalDatails,
        );
        this.isShow = true;
      } else {
        this.policyData = {
          polObject: policyDetails,
          loginType: this.openLoginType,
          otp: event.otp,
        };

        this.personalDatails = {
          customerMobile: event?.userdata?.mobile,
          customerEmail: event?.userdata?.data,
        };
        console.log(
          'this.inputData.policyNumber',
          this.policyData,
          this.personalDatails,
        );

        // this.policyData = {
        //   custMobile: event.userdata.mobile,
        //   customerEmail: event.userdata.data,
        //   customerID: event.userdata.otherData.HOLDERID,
        //   customerName: "",
        //   policyNumber: event.userdata.otherData.POLICYNUMBER,
        //   dob: event.userdata.otherData.HOLDERPERSONDOB,
        //   loginType: this.loginType,
        //   isPolicyEligible: true,
        //   status: event.userdata.otherData.STATUS,
        //   policyType: event.userdata.otherData.POLICYTYPE,
        //   policySubType: event.userdata.otherData.POLICYTYPESUB,
        //   productName: results[0]?.PRODUCT_NAME,
        //   otp: event.otp
        // }
      }
      // } else {
      //   this.displayPopUpComponent.showPopUp(validationData.err);
      //   return;
      // }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    console.log('policycycc', policy);

    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      // this.uinno = policy?.UIN;
      // this.policyData = {
      //   custMobile: this.inputData.mobileNumber,
      //   customerEmail: policy?.customerEmail,
      //   customerID: policy?.customerID,
      //   customerName: "",
      //   policyNumber: policy?.policyNumber,
      //   dob: policy?.DOB,
      //   loginType: this.loginType,
      //   isPolicyEligible: true,
      //   status: policy?.status,
      //   policyType: policy?.policyType,
      //   policySubType: policy?.policySubType,
      //   policyuin: policy?.policyuin,
      //   productName: policy?.productName,
      //   otp: this.otp
      // }

      const policyDetails = {
        PROPOSALNUMBER: this.proposlano,
        POLICYNO: policy?.policyNumber,
        POLICYTYPE: policy?.policyType,
        POLICYSTATUS: policy?.status,
        STATUS: policy?.status,
        dob: policy?.DOB,
      };

      const validationData =
        this.fundRedirectionService.isPolicyEligibleForFundRedirection(
          policyDetails,
        );
      console.log("validationData", validationData);

      if (validationData.isValid) {
        this.policyData = {
          polObject: policyDetails,
          loginType: this.openLoginType,
          otp: this.otp,
        };

        this.personalDatails = {
          customerMobile: this.inputData.mobileNumber,
          customerEmail: policy?.customerEmail,
        };

        console.log('onPolicySelect', this.policyData, this.personalDatails);
      } else {
        this.displayPopUpComponent.showPopUp(validationData.err);
        return;
      }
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
