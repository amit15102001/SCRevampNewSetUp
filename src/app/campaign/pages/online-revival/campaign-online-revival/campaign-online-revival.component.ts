import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';

import { DisplayPopUpComponent } from
  '../../../../shared/global-component/display-pop-up/display-pop-up.component';

import { PolicyInputWithDobComponent } from
  '../../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';



import { StringConstantService } from
  '../../../../shared/app-string/string-constant.service';

import {
  catchError,
  concat,
  firstValueFrom,
  of,
  toArray
} from 'rxjs';

import { PolicyDetailsService } from
  '../../../../shared/services/policy-details/policy-details.service';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { NavigationExtras, Router } from '@angular/router';
import moment from 'moment';

@Component({
  selector: 'app-campaign-online-revival',
  standalone: false,
  templateUrl: './campaign-online-revival.component.html',
  styleUrl: './campaign-online-revival.component.scss',
})
export class CampaignOnlineRevivalComponent  {
@ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  loginType: any = 'pre'
  openLoginType='pre'
  otpErrorMsg: string = "";
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  customerEmail!: string;
  personalData: any; policyData: any
  uinno: any;
  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  mobileType: any = "MobileNo";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  otpArray = new Array(5);
  selectedPolicy: any;
  isFormOR: boolean = false;
  otp: string | undefined;
  policyNumber: any;
  // showAutoPayDetails: boolean = false;
  // showAutoDebitSuccess: boolean = false;

  constructor(
    private policydetailsevice: PolicyDetailsService,
    private errMsgServiceList: StringConstantService,
    private apiService: ApiServiceService,
     private router: Router,
  ) { }

  ngAfterViewInit() {
  }

  onClickGenerateOTP = () => {
    this.apiService.fromCampaign=true
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    this.inputData = this.PolicyInputWithDob.getData();
    this.apiService.sharedinputData= this.inputData
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs')
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs :inputs
    })
  }

  async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.otp = event.otp
      if(this.inputData.mobileNumber){
        this.personalData = {
          customerMobile: this.inputData.mobileNumber,
          customerEmail: event.userdata.data,
        };
        // this.isShow = true;
      }else if (this.inputData.policyNumber){
        // this.isShow = true;
        console.log('the event is',event)
        
        const uin$ = this.policydetailsevice
        .getproductname(this.inputData.policyNumber, this.inputData.dob, "")!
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
       
        this.selectedPolicy = {
        policyNumber: event.userdata.otherData.POLICYNUMBER,
        unpaidPremium: event.userdata.otherData.PREMIUMFUP,
        productName:'',

        DOB: event.userdata.otherData.HOLDERPERSONDOB,

        customerID: event.userdata.otherData.HOLDERID,
        customerEmail: event.userdata.otherData.EMAILID,

        frequency: "", // static / default (same as policy list)
        policyIssueDate: "",  // not provided by OTP API
        policyProposalNumber: event.userdata.otherData.POLICYPROPOSALNUMBER,

        policySubType: event.userdata.otherData.POLICYTYPESUB,
        policyType: event.userdata.otherData.POLICYTYPE,

        policySumAssured: "", // not available in OTP response
        policyuin: results[0]?.UIN || "",

        premiumAmount: "", // not available here
        status: event.userdata.otherData.POLICYSTATUS ?? event.userdata.otherData.STATUS
      };
         this.policyData = {
        policyNumber: event.userdata.otherData.POLICYNUMBER,
        unpaidPremium: event.userdata.otherData.PREMIUMFUP,
        productName:'',

        DOB: event.userdata.otherData.HOLDERPERSONDOB,

        customerID: event.userdata.otherData.HOLDERID,
        customerEmail: event.userdata.otherData.EMAILID,

        frequency: "", // static / default (same as policy list)
        policyIssueDate: "",  // not provided by OTP API
        policyProposalNumber: event.userdata.otherData.POLICYPROPOSALNUMBER,

        policySubType: event.userdata.otherData.POLICYTYPESUB,
        policyType: event.userdata.otherData.POLICYTYPE,

        policySumAssured: "", // not available in OTP response
        policyuin: results[0]?.UIN || "",

        premiumAmount: "", // not available here
        status: event.userdata.otherData.POLICYSTATUS ?? event.userdata.otherData.STATUS
      };

        
        console.log("selectedPolicy", this.selectedPolicy)
        this.personalData = {
          customerMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
        };
        console.log('personalDatails are', this.policyData,)
        // this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
    this.fetchMyPolicyDetails(this.selectedPolicy)
  }



    onPolicySelect(policy: any) {
      
    this.selectedPolicy = policy;
    this.policyNumber = policy.policyNumber;
    console.log('the selectedPolicy is',this.selectedPolicy)
    if(this.policyNumber != undefined){
      this.uinno = policy?.UIN;
      this.policyData = {
        custMobile: this.inputData.mobileNumber,
        customerEmail: policy?.customerEmail,
        customerID: policy?.customerID,
        customerName: "",
        policyNumber: policy?.policyNumber,
        dob: policy?.DOB,
        unpaidPremium:policy?.unpaidPremium,
        loginType: this.loginType,
        isPolicyEligible: true,
        status: policy?.status,
        policyType: policy?.policyType,
        policySubType: policy?.policySubType,
        policyuin: policy?.policyuin,
        productName: policy?.productName,
        otp: this.otp
      }
      // this.policyData = {
      //   policyNumber: this.selectedPolicy,
      //   mobileNumber: this.inputData.inputmobileNumber,
      //   DOB: this.inputData.dob,
      //   loginType: 'pre',
      //   isFormOR: this.isFormOR,
      //   otp: "",
      // };
    } else {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.validateInputDetailsMsg,
        () => {
          window.location.reload();
        },
      );
    }
    // this.getData()
  }

    fetchMyPolicyDetails(inputs: any) {
    this.policydetailsevice
      .getMyPolicyDetails(inputs.policyNumber, inputs.DOB, 'pre')
      .then(async (myPolicyData: any) => {
        if (
          myPolicyData != "" &&
          myPolicyData?.CustDls?.CustomerPolicyDetails != undefined
        ) {
          var status =
            myPolicyData?.CustDls?.CustomerPolicyDetails?.STATUS?.toLowerCase();

          if (status == "inforce" || status == "in force") {
            // this.navigateToPayrenewal(inputs);
            this ,this.displayPopUpComponent.showPopUp('Premium is not due for Payment')
             this.isShow=false
          } else {
            this.isShow=true
          }
        }
      });
  }
    navigateToPayrenewal(inputs: any) {
    const navigationExtras: NavigationExtras = {
      state: {
        dob: moment(inputs.DOB, "YYYY-MM-DD").format("DD/MM/YYYY"),
        ...(inputs.mobileNumber
          ? { mobile: inputs.mobileNumber }
          : { policy: inputs.policyNumber })
      },
    };
    this.router.navigate(["/pay-renewal"], navigationExtras);
  }
}