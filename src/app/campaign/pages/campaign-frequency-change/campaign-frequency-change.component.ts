import { Component, ElementRef, EventEmitter, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Modal } from 'bootstrap';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';
import { UpdateMarqueeService } from '../../../shared/services/update-marquee/update-marquee.service';

@Component({
  selector: 'app-campaign-frequency-change',
  standalone: false,
  templateUrl: './campaign-frequency-change.component.html',
  styleUrl: './campaign-frequency-change.component.scss',
})
export class CampaignFrequencyChangeComponent {
 @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  otpErrorMsg: string = '';
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  DOB!: string;
  inputData: any;
  policyType: any = 'PolicyData';
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);
  @ViewChild('otpPopup') otpPopup!: any;
  loginType = 'pre';
  selectedPolicy: any = '';
  @Output() showSuccessPage = new EventEmitter<boolean>();
  personalDatails: any = {};
  policyNumber: any;
  dob: any;
  pageName: string = '';
  policies: any;
  uinno: any;
  showSuccess: boolean = false;
  policyFromUrl!: string;
  dobFromUrl!: string;
  constructor(
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
    private route: ActivatedRoute,
    public routerParamsService: RouteParamsService,
    private updateMarqueesevice: UpdateMarqueeService,
  ) {}
  ngOnInit(): void {
    this.updateMarqueesevice
      .getMsgString('Frequence_Change')
      .then((response: any) => {
        if (response != '' && response != null && response != undefined) {
          this.displayPopUpComponent.showPopUp(
            response?.APP_MSG,
            this.routerParamsService.redirectToHome,
          );
        }
      });
    this.getDataFromRoute();
  }

  // get selected policy number if user has came from campaign page
  getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != '' &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
        }
      }
    });
  }
  onClickGenerateOTP = () => {
    console.log(
      this.PolicyInputWithDob.getData(),
      'this.PolicyInputWithDob.getData()',
    );
    this.policyType = 'PolicyData';
    this.inputData = this.PolicyInputWithDob.getData();
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };
  generateOtp(inputs: any) {
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs,
    });
  }
  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    console.log(event.userdata);
    if (event.success) {
      const userPolicyData = event.userdata?.otherData;
      if (this.inputData.mobileNumber) {
        this.isShow = true;
      }
      if (this.inputData.policyNumber) {
        const uin$ = this.policydetailsevice
          .getPolicyUIN(this.inputData.policyNumber, this.inputData.dob, '')!
          .pipe(
            catchError((error) => {
              console.error('Error fetching UIN:', error);
              return of(null);
            }),
          );

        const results = await firstValueFrom(
          concat(uin$).pipe(
            toArray(),
            catchError((error) => {
              console.error('Error in one of the Observables:', error);
              return of([null, null]);
            }),
          ),
        );
        this.isShow = true;
        this.personalDatails = {
          custMobile: userPolicyData?.CONTACT_MOBILE,
          customerEmail: userPolicyData?.EMAILID,
          customerId: userPolicyData?.HOLDERID,
          customerName: '',
          policyNumber: userPolicyData?.POLICYNUMBER,
          dob: userPolicyData?.HOLDERPERSONDOB,
          loginType: 'pre',
          isPolicyEligible: true,
          status: userPolicyData.STATUS,
          policyType: userPolicyData.POLICYTYPE,
          policySubType: userPolicyData.POLICYTYPESUB,
          policyuin: this.uinno,
          // productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
        };
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    console.log(policy);
    if (this.selectedPolicy != undefined) {
      this.personalDatails = {
          custMobile: this.inputData.mobileNumber,
          customerEmail: policy?.customerEmail,
          customerId: policy?.customerID,
          customerName: '',
          policyNumber: policy?.policyNumber,
          dob: policy.DOB,
          loginType: 'pre',
          isPolicyEligible: true,
          status: policy.status,
          policyType: policy.policyType,
          policySubType: policy.policySubType,
          policyuin: policy.uinno,
          mobileNumber: this.inputData.mobileNumber,
          // productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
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
//   onPolicySelect(policy: any) {
//   if (!policy?.policyNumber) {
//     this.displayPopUpComponent.showPopUp(
//       this.errMsgServiceList.validateInputDetailsMsg,
//       () => window.location.reload()
//     );
//     return;
//   }

//   this.selectedPolicy = policy.policyNumber;

//   //  Update only what is required
//   this.personalDatails = {
//     ...this.personalDatails,
//     policyNumber: policy.policyNumber,
//     policyType: policy.policyType,
//   };
// }

  onShowSuccess(value: boolean) {
    this.showSuccess = value;
  }
}
