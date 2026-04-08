import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { AbrRiderServiceService } from '../abr-rider/abr-rider-service.service';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';

@Component({
  selector: 'app-abr-status',
  standalone: false,
  templateUrl: './abr-status.component.html',
  styleUrl: './abr-status.component.scss',
})
export class AbrStatusComponent {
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
  allPolicyData: any;
  allPolicyDataafterfilter: any;
  holderPersonalDetails: any;
  isAbrDataShow: boolean = false;
  policyDetails: any;
  constructor(
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.getDataFromRoute();
  }
  getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != '' &&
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
      const currentRoute = this.router?.url;
      if (currentRoute.includes('/abr-Rider')) {
        sessionStorage.clear();
      }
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
    if (event.success) {
      let sucessData = event.userdata?.otherData;
      console.log(sucessData);
      let policyData: any = this.PolicyInputWithDob.getData();
      if (policyData.mobileNumber) {
        // this.isOTPSent = false;
        // this.isOTPVerified = true;
        // this.inputData = this.PolicyInputWithDob.getData();
        // this.inputData.loginType = this.loginType;
        // this.inputData.otp = event.otp;
        // this.isShow = true;
        // policyData: this.allPolicyDataafterfilter[0];
        this.isShow = true;
        this.policyDetails = {
          proposalNo: sucessData.POLICYPROPOSALNUMBER,
          dob: policyData.dob,
          loginType: this.loginType,
          policyNo: sucessData.POLICYNUMBER,
          mobileNumber: sucessData?.CONTACT_MOBILE,
        };
        this.isAbrDataShow = true;
      }
      console.log(this.inputData);
      if (policyData.policyNumber) {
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
        this.isShow = true;
        this.policyDetails = {
          proposalNo: sucessData.POLICYPROPOSALNUMBER,
          dob: policyData.dob,
          loginType: this.loginType,
          policyNo: sucessData.POLICYNUMBER,
        };
        this.isAbrDataShow = true;
        console.log(this.policyDetails);
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  async onPolicySelect(policy: any) {
    console.log(policy);
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.isShow = true;
      this.policyDetails = {
        proposalNo: policy.policyProposalNumber,
        dob: this.policyDetails.dob,
        loginType: this.loginType,
        policyNo: this.selectedPolicy,
      };
      this.isAbrDataShow = true;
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
