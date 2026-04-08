import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ActivatedRoute } from '@angular/router';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyEligibilityService } from '../../../shared/services/policy-eligibility/policy-eligibility.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { BaseCampaignComponent } from '../base-campaign/base-campaign.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';

@Component({
  selector: 'app-campaign-fund-value',
  standalone: false,
  templateUrl: './campaign-fund-value.component.html',
  styleUrl: './campaign-fund-value.component.scss',
})
export class CampaignFundValueComponent extends BaseCampaignComponent {
  constructor(
    private apiService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private otpVerificationService: OtpVerificationService,
    private policyEligibilityService: PolicyEligibilityService,
    private productCodeService: ProductCodeService,
    private route: ActivatedRoute,
    private policydetailsevice: PolicyDetailsService,
    
  ) {
    super();
  }
  uinno: any;
  productName: any;
 @ViewChild(PolicyInputWithDobComponent)
  policyInputWithDobComponent: PolicyInputWithDobComponent;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
 @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

   selectedDOB: any;
  isOTPSent = false;
  isOTPVerified = false;
  pageName = "campaign";
  policyDetails: any = {};
  personalDetails: any = {};
  isFormDisabled = false;
  policyNumber: any;
  policyList: any[] = [];
  isPolicyDropdown: boolean = false;
  isMultiple: boolean = false;
   isShow: boolean = false;
  otpArray = new Array(5);
   selectedPolicy: any;
    otp: string | undefined;
    DOB:any;
    inputData:any;
    personalDatails:any;
     @ViewChild('otpPopup') otpPopup!: any;
  override ngOnInit(): void {
    this.getDataFromRoute();
  }

  // get selected policy number if user has came from campaign page
  getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != "" &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
          this.isFormDisabled = true;
        }
      }
    });
  }

  onPolicyNumberChange = (): void => {
    this.isOTPSent = false;
    this.isOTPVerified = false;
  };

  onClickGenerateOTP = () => {
    const inputs = this.policyInputWithDobComponent.getData();
    this.inputData = this.policyInputWithDobComponent.getData();
    if (!this.policyInputWithDobComponent.validateInputs()) {
      return;
    }
    // this.checkPolicyOrMobile(inputs);
      this.otpPopup.openModal({
      logintype: this.openLoginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs,
    });
  };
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
        this.policyDetails = {
          custMobile: userPolicyData?.CONTACT_MOBILE,
          customerEmail: userPolicyData?.EMAILID,
          customerId: userPolicyData?.HOLDERID,
          customerName: '',
          policyNumber: userPolicyData?.POLICYNUMBER,
          dob: userPolicyData?.HOLDERPERSONDOB,
          loginType: this.openLoginType,
          isPolicyEligible: true,
          status: userPolicyData.STATUS,
          policyType: userPolicyData.POLICYTYPE,
          policySubType: userPolicyData.POLICYTYPESUB,
          policyuin: this.uinno,
          // productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
        };
        this.inputData={...this.policyDetails}
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    console.log(policy);
    if (this.selectedPolicy != undefined) {
      this.policyDetails = {
          custMobile: this.inputData.mobileNumber,
          customerEmail: policy?.customerEmail,
          customerId: policy?.customerID,
          customerName: '',
          policyNumber: policy?.policyNumber,
          dob: policy.DOB,
          loginType: 'open',
          isPolicyEligible: true,
          status: policy.status,
          policyType: policy.policyType,
          policySubType: policy.policySubType,
          policyuin: policy.uinno,
          mobileNumber: this.inputData.mobileNumber,
          // productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
        };
         this.inputData={...this.policyDetails}
      
      
    } else {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.validateInputDetailsMsg,
        () => {
          window.location.reload();
        },
      );
    }
  }
}
