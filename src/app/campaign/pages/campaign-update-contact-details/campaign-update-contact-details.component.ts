import { Component, OnInit, ViewChild } from '@angular/core';
import { BaseCampaignComponent } from '../base-campaign/base-campaign.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { ActivatedRoute } from '@angular/router';
import { UpdateEmailPANService } from '../../../shared/services/update-email-pan/update-email-pan.service';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-campaign-update-contact-details',
  standalone: false,
  templateUrl: './campaign-update-contact-details.component.html',
  styleUrl: './campaign-update-contact-details.component.scss',
})
export class CampaignUpdateContactDetailsComponent
  extends BaseCampaignComponent
  implements OnInit
{
  constructor(
    private apiService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private otpVerificationService: OtpVerificationService,
    private route: ActivatedRoute,
    private updateemailpanservice: UpdateEmailPANService,
  ) {
    super();
  }
  @ViewChild(PolicyInputWithDobComponent)
  policyInputWithDobComponent: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
    @ViewChild('otpPopup') otpPopup!: any;
  policyObj: any;
  inputData: any;
  policyNumber: any;
  isOTPSent = false;
  isOTPVerified = false;
  personalDatails: any = {};
  mobileType: any = "MobileNo";
  policyList: any[] = [];
  selectedDOB: any;
  isMultiple: boolean = false;
  isPolicyDropdown: boolean = false;
  loginType: any = 'open';
  DOB!: any;


  override ngOnInit(): void {
    this.getDataFormRoute();
  }

  // get selected policy number if user has came from campaign page
  getDataFormRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != "" &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
        }
      }
    });
  }

   onClickGenerateOTP = () => {
    console.log(this.policyInputWithDobComponent.getData(), 'this.policyInputWithDobComponent.getData()')
    if (this.policyInputWithDobComponent.validateInputs()) {
      this.generateOtp(this.policyInputWithDobComponent.getData());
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
    console.log("userdata",event.userdata);
    
    if (event.success) {

        this.personalDatails = {
        custMobile: event.userdata?.mobile,
        custEmail: event.userdata?.data,
        customerId: event.userdata.otherData.HOLDERID,
        customerName: "",
        currentPAN: "",
        PolicyNumber: event.userdata.otherData.POLICYNUMBER,
        loginType: 'open',
        dob: event.userdata.otherData.HOLDERPERSONDOB,
        otp: event.otp
      };

       const pipeCustDob =
        this.personalDatails.customerId +
        "|" +
        this.personalDatails.PolicyNumber +
        "|" +
        event.otp! +
        "|" +
        this.personalDatails.dob;

      const data: any = await this.updateemailpanservice.getCustomerDetails_sc(
        pipeCustDob,
        this.personalDatails?.loginType
      );

      console.log("getCustomerDetails_scres", data);

      if (data != "0") {
        if (data.PR_EMAIL !== "" || data.PR_EMAIL == undefined) {
          this.personalDatails.customerName = data.PR_FULL_NM;
           this.isMultiple = true;
      this.isOTPVerified = true;
      this.isOTPSent = true;
        }
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.serviceFailureMsg
        );
      }

     
    } else {
      console.log('OTP validation failed');
    }
  }

}
