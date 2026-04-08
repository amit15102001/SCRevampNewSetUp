import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Modal } from 'bootstrap';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';

@Component({
  selector: 'app-campaign-set-auto-deactivate',
  standalone: false,
  templateUrl: './campaign-set-auto-deactivate.component.html',
  styleUrl: './campaign-set-auto-deactivate.component.scss',
})
export class CampaignSetAutoDeactivateComponent {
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
  loginType = 'open';
  selectedPolicy: any = '';
  constructor(
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
    private route:ActivatedRoute
  ) {}
  ngOnInit(): void {
     this.getDataFromRoute();
  }

   getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != "" &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          // this.policyNumber = policyNumber; // policy number found in query params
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
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.PolicyInputWithDob.getData());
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
    this.inputData = undefined
    console.log(event.userdata)
    if (event.success) {
      let policyData: any = this.PolicyInputWithDob.getData();
      if (policyData.mobileNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.otp = event.otp;
        this.isShow = true;
         this.inputData.customerId=event.userdata.otherData.HOLDERID;
         this.inputData.mobileNumber=policyData.mobileNumber
      }
      if (policyData.policyNumber) {
        console.log(policyData);
        const uin$ = this.policydetailsevice
          .getPolicyUIN(policyData.policyNumber, policyData.dob, '')!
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
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.otp = event.otp;
        this.isShow = true;
        this.inputData.policyType = event.userdata.policyType;
        this.inputData.productName = results[0]?.CustDls?.Table?.PRODUCTNAME;
         this.inputData.customerId=event.userdata.otherData.HOLDERID
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  onPolicySelect(policy: any) {
    let mob = this.inputData.mobileNumber
    let bday = this.inputData.dob
    this.inputData = undefined
    this.selectedPolicy = policy.policyNumber;
    console.log(policy)
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: mob,
        dob: bday,
        loginType: 'open',
        // isFormOR: this.isFormOR,
        otp: '',
        productName: policy?.productName,
        policyType: policy.policyType,
        customerId:policy.HOLDERID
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
}
