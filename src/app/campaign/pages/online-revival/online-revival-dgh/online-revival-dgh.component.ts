import { Component, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { StringConstantService } from '../../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { NavigationExtras, Router } from '@angular/router';
import { PolicyDetailsService } from '../../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
@Component({
  selector: 'app-online-revival-dgh',
  standalone: false,
  templateUrl: './online-revival-dgh.component.html',
  styleUrl: './online-revival-dgh.component.scss',
})
export class OnlineRevivalDghComponent {
 @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  DOB!: string;
  inputData: any;
  policyType: any = "PolicyData";
  isOTPSent = false;
  isOTPVerified = false;
  isShow: boolean = false;
  loginType = "pre";
  policyList: any[] = [];
  selectedPolicy: any = "";
  policyData: any;
  policyNo = ''
  // showDghForm: boolean = false;
  mobileDOB: { mobile: any; dob: any; };
  preLoginType: any = 'pre';  
  POLICYNUMBER: any;
  DOBEntered: any;
  uinno: any;
  SeletedpolicyData: { custMobile: any; customerEmail: any; customerID: any; customerName: string; policyNumber: any; dob: any; loginType: string; isPolicyEligible: boolean; status: any; policyType: any; policySubType: any; policyuin: any; productName: any; otp: string | undefined; };

  constructor(private errMsgServiceList: StringConstantService,
    private apiService: ApiServiceService,
    private router: Router,
    private policydetailsevice: PolicyDetailsService,
    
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

  generateOtp(inputs: any) {
    this.POLICYNUMBER=inputs.policyNumber,
    this.DOBEntered=inputs.dob
    console.log(inputs, 'inputs')
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs: inputs
    })
  }

  async onOtpResult(event: { success: boolean; otp?: string,userdata?:any }) {
    if (event.success) {
      if (this.policyData.mobileNumber) {
        // this.isShow = true;
      } else if (this.policyData.policyNumber) {
        this.isOTPSent = false;
        this.isOTPVerified = true;
        this.inputData = this.PolicyInputWithDob.getData();
        this.inputData.loginType = this.loginType;
        this.inputData.mobileNumber = this.policyData.mobileNumber;
        // this.isShow = true;
      }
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
              this.uinno = results[0]?.CustDls?.Table?.UIN;
      this.SeletedpolicyData = {
          custMobile: event.userdata.mobile,
          customerEmail: event.userdata.data,
          customerID: event.userdata.otherData.HOLDERID,
          customerName: "",
          policyNumber: event.userdata.otherData.POLICYNUMBER,
          dob: event.userdata.otherData.HOLDERPERSONDOB,
          loginType: this.loginType,
          isPolicyEligible: true,
          status: event.userdata.otherData.STATUS,
          policyType: event.userdata.otherData.POLICYTYPE,
          policySubType: event.userdata.otherData.POLICYTYPESUB,
          policyuin: this.uinno,
          productName: results[0]?.PRODUCT_NAME,
          otp: event.otp
        }
      console.log(this.policyData,this.isShow, 'rererer')
      this.onClickRevivalQuotation()
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if (this.selectedPolicy != undefined) {
      this.inputData = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.policyData.mobileNumber,
        dob: this.policyData.dob,
        loginType: this.loginType,
        otp: "",
      };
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
    onClickRevivalQuotation() {
    if (this.PolicyInputWithDob.validateInputs()) {
      var inputs = this.PolicyInputWithDob.getData();
      this.apiService.getUserEmail('PolicyData', inputs.policyNumber, this.preLoginType, inputs.dob).then((response: any) => {
        let dob = response?.otherData?.HOLDERPERSONDOB;
        if (dob !== undefined && dob !== null && dob?.trim() !== "") {
          this.policyNo = inputs.policyNumber;
          this.mobileDOB = {
            mobile: response.mobile,
            dob: dob,
          };
          // this.showDghForm= true
          this.isShow = true;
          this.onApplyForRevival()
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.checkPolicyNoandDOB,
          );
        }
      })

    }
  }

    async onApplyForRevival() {

      this.apiService.fromCampaign=true
 

      const isValid = await this.onClickRevivalQuotationMData();
    if (!isValid) return;

    const navigationExtras: NavigationExtras = {
      state: {
        policyNo: this.POLICYNUMBER,
        selectedPolicy: this.SeletedpolicyData,
        mobileDOB: this.mobileDOB
      }
    };
      console.log('AAA', this.POLICYNUMBER)
      this.router.navigate(
        ["/campaign/online-revival-declaration"],
        navigationExtras
      );
    
   
  }

    async onClickRevivalQuotationMData(): Promise<boolean> {
  try {
    const response: any = await this.apiService.getUserEmail(
      'PolicyData',
      this.POLICYNUMBER,
      'pre',
      this.DOBEntered
    );

    let dob = response?.otherData?.HOLDERPERSONDOB;

    if (dob && dob.trim() !== "") {
      this.mobileDOB = {
        mobile: response.mobile,
        dob: dob,
      };
      return true;
    } else {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.checkPolicyNoandDOB
      );
      return false;
    }

  } catch (error) {
    this.displayPopUpComponent.showPopUp(
      this.errMsgServiceList.technicalFailureMsg
    );
    return false;
  }
}
}
