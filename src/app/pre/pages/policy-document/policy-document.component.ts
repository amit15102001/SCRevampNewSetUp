import { ChangeDetectorRef, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';

@Component({
  selector: 'app-policy-document',
  standalone: false,
  templateUrl: './policy-document.component.html',
  styleUrl: './policy-document.component.scss',
})
export class PolicyDocumentComponent {

  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
otpValue:any;

  loginType: any = 'pre'
  otpErrorMsg: string = "";
  customerEmail!: string;
  personalData: any;
  policyData: any
  uinno: any;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  policyList: any[] = [];
  selectedPolicy: any = "";

  constructor(
    private apiservice: ApiServiceService,
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
    private cdr: ChangeDetectorRef
  ) { }

  ngAfterViewInit() {
  }

  onClickGenerateOTP = () => {
    this.policyType = "PolicyData";
    if (this.PolicyInputWithDob.validateInputs()) {
      this.policyData = this.PolicyInputWithDob.getData();
      this.generateOtp(this.PolicyInputWithDob.getData());
    }
  };

  // generateOtp(inputs: any) {

  //   const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
  //   const otp = otpArray.join('');
  //   console.log("otp", otp)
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
  //             otp: ""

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

  generateOtp(inputs: any) {
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
        this.otpValue = event.otp ?? '';

    if (event.success) {
      if (this.policyData.mobileNumber) {
        this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.isShow = true;
        this.getData();
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.policyData.policyNumber = this.selectedPolicy;
      this.getData();
    }
    else {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.validateInputDetailsMsg,
        () => {
          window.location.reload();
        },
      );
    }
  }

  getData() {
    if (this.policyData.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyData.policyNumber,
          "pre",
          this.policyData.dob
        )
        .then(async (response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.isOTPSent = true;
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
            this.uinno = results[0]?.CustDls?.Table?.UIN;
            this.inputData = {
              custMobile: response.mobile,
              customerEmail: response.data,
              customerID: response.otherData.HOLDERID,
              customerName: "",
              policyNumber: response.otherData.POLICYNUMBER,
              dob: response.otherData.HOLDERPERSONDOB,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: response.otherData.STATUS,
              policyType: response.otherData.POLICYTYPE,
              policySubType: response.otherData.POLICYTYPESUB,
              policyuin: this.uinno,
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
              otp: this.otpValue

            }
            console.log("policyData", this.policyData)
            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };
            this.cdr.detectChanges();
            console.log('personalDatails are', this.policyData,)
            return this.inputData;

          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.errMsgServiceList.validateInputDetailsMsg,
            );
          }

        });
    }
  }
}

