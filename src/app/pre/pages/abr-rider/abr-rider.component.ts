import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Modal } from 'bootstrap';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { AbrRiderServiceService } from './abr-rider-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-abr-rider',
  standalone: false,
  templateUrl: './abr-rider.component.html',
  styleUrl: './abr-rider.component.scss',
})
export class AbrRiderComponent {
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
  constructor(
    private errMsgServiceList: StringConstantService,
    private policydetailsevice: PolicyDetailsService,
    private abrRiderService: AbrRiderServiceService,
    private userDetailsService: UserDetailsService,
    private router: Router,
    private route: ActivatedRoute,
    private apiService: ApiServiceService,
  ) {}
  ngOnInit(): void {
    this.getDataFromRoute();
  }
  // getDataFromRoute() {
  //   this.route.queryParams.subscribe((params: any) => {
  //     if (params.policy != undefined && params.policy != null) {
  //       var policyNumber = params.policy;
  //       if (
  //         policyNumber != "" &&
  //         policyNumber != undefined &&
  //         policyNumber !== null
  //       ) {
  //         // this.policyNumber = policyNumber; // policy number found in query params
  //       }
  //     }
  //      this.apiService.callServiceHits(
  //           `BitlyLink`,
  //           `${params.policy}`,
  //           `${params.policy}`,
  //         );
  //   });
  // }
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
      this.apiService.callServiceHits(
        `BitlyLink`,
        `${params.policy}`,
        `${params.policy}`,
      );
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
      console.log(policyData);
      var custIdPipeabr =
        sucessData.HOLDERID + '|' + sucessData.POLICYNUMBER + '|' + event.otp!;
      // console.log(custIdPipe)
      sucessData.custIdPipeabr = custIdPipeabr;
      this.allPolicyData = await this.abrRiderService.getAllPolicies(
        'inforce',
        'pre',
        '',
        sucessData,
      );
      console.log(this.allPolicyData);
      sucessData.custIdPipeabr = custIdPipeabr;
      this.allPolicyDataafterfilter = await this.allPolicyData.filter(
        (policy: any) => {
          // console.log('policy', policy, policydata);

          return policy.policyNumber == sucessData.POLICYNUMBER;
        },
      );
      console.log(this.allPolicyDataafterfilter);
      this.holderPersonalDetails =
        await this.userDetailsService.getCustomerDetailsHome(
          'open',
          custIdPipeabr,
        );
      if (this.allPolicyDataafterfilter?.length == 0) {
        this.displayPopUpComponent.showPopUp(
          'Unable to fetch policy. Please reload the page and try again',
        );
        // sessionStorage.clear();
        // window.location.reload();
        return;
      }
      if (policyData.mobileNumber) {
        // this.isOTPSent = false;
        // this.isOTPVerified = true;
        // this.inputData = this.PolicyInputWithDob.getData();
        // this.inputData.loginType = this.loginType;
        // this.inputData.otp = event.otp;
        // this.isShow = true;
        // policyData: this.allPolicyDataafterfilter[0];
        this.isShow = true;
        this.inputData = {
          policyNumber: sucessData.POLICYNUMBER,
          dob: policyData.dob,
          policyData: this.allPolicyDataafterfilter[0],
          loginType: this.loginType,
          otp: event.otp!,
          customerid: sucessData?.HOLDERID,
          mobileNumber: sucessData?.CONTACT_MOBILE,
        };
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
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.otp = event.otp;
        this.isShow = true;
        this.inputData.policyType = event.userdata.policyType;
        this.inputData.customerEmail = event.userdata.data;
        ((this.inputData.policyData = this.allPolicyDataafterfilter[0]),
          (this.inputData.customerid = sucessData?.HOLDERID),
          ((this.inputData.policyType = event.userdata.otherData.POLICYTYPE),
          (this.inputData.policySubType =
            event.userdata.otherData.POLICYTYPESUB),
          (this.inputData.productName =
            results[0]?.CustDls?.Table?.PRODUCTNAME),
          (this.inputData.otp = event.otp)));
      }
    } else {
      console.log('OTP validation failed');
    }
  }
  async onPolicySelect(policy: any) {
    console.log(policy);
    this.selectedPolicy = policy.policyNumber;
    this.allPolicyDataafterfilter = this.allPolicyData.filter(
      (p: any) => p.policyNumber === this.selectedPolicy,
    );
    this.isShow = true;
    console.log(this.allPolicyDataafterfilter);
    console.log(this.selectedPolicy);
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.inputData.mobileNumber,
        dob: this.inputData.dob,
        loginType: 'pre',
        // isFormOR: this.isFormOR,
        otp: '',
        policyType: policy.policyType,
        customerEmail: policy.customerEmail,
        productName: policy.productName,
        policyData: this.allPolicyDataafterfilter[0],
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
