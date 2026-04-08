import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { LoanDataService } from '../../../shared/services/loan-data/loan-data.service';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';
import { UpdateEmailPANService } from '../../../shared/services/update-email-pan/update-email-pan.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { BaseCampaignComponent } from '../base-campaign/base-campaign.component';

@Component({
  selector: 'app-campaign-avail-loan',
  standalone: false,
  templateUrl: './campaign-avail-loan.component.html',
  styleUrl: './campaign-avail-loan.component.scss',
})
export class CampaignAvailLoanComponent extends BaseCampaignComponent
  implements OnInit
{
  dobTosend: any;
  dob: any;
  isCampaign: boolean = false;
  custId: any;
  custDob: any;
  custPolicyNumber: any;
  JsonResponse: any;
  holderPersonDOB: any;
  panDetails: any;
  mobileType: any = "MobileNo";
  mobileNo: any;
  ResponseList: any;
  policyNumberForMob: any;
  currentPAN: any;
  otp: string | undefined;
  policyType: string;
   DOB!: string;

  constructor(
    private apiService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private otpVerificationService: OtpVerificationService,
    private route: ActivatedRoute,
    public routerParamsService: RouteParamsService,
    private router: Router,
    private encryptDecryptService: EncryptionService,
    private updateemailpanservice: UpdateEmailPANService,
    private loanDataService: LoanDataService,
  ) {
    super();
  }
    @ViewChild('otpPopup') otpPopup!: any;

 @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;


 
  isOTPSent = false;
  isOTPVerified = false;
  personalData: any = {};
  policyData: any;
  pageName = "campaign";
  policyNumber: any;
  moment = moment;
  userDetaildata: any = {};
   inputData: any;
    isShow: boolean = false;
    loginType="pre";

  override ngOnInit(): void {
    this.loanDataService.clearData();
  
  }

 

    getdata(){
      this.PolicyInputWithDob.getData();
         this.inputData = this.PolicyInputWithDob.getData();
      console.log(this.PolicyInputWithDob.getData(),"this.PolicyInputWithDob.getData()", this.inputData)
       const formattedDob = moment( this.inputData.dob, "DD/MM/YYYY").format(
          "YYYY-MM-DD",
        );
        console.log(formattedDob,"fofofik",this.inputData.dob)
    }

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

   onClickGenerateOTP = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
    this.inputData = this.PolicyInputWithDob.getData();
    if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };




 

  
  async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      ////////////////////////////////////
   this.apiService.HolderPolicy = event.userdata?.otherData;
        this.custId = event.userdata?.otherData.HOLDERID;
        this.custDob = event.userdata?.otherData?.HOLDERPERSONDOB;
        this.custPolicyNumber = event.userdata?.otherData?.POLICYNUMBER;
        this.apiService.custMobileNumber = event.userdata?.otherData?.CONTACT_MOBILE;
        this.apiService.policyNumberForKams = event.userdata?.otherData?.POLICYNUMBER;
        this.apiService.praposalNumberForCamp =
          event.userdata?.otherData?.POLICYPROPOSALNUMBER;
        this.apiService.praposalNumberForCamp =
          event.userdata?.otherData?.POLICYPROPOSALNUMBER;
        this.apiService.custIdforCamp = event.userdata?.otherData.HOLDERID;
        this.apiService.custDobforCamp = event.userdata?.otherData?.HOLDERPERSONDOB;

         this.policyData = {
          policyNumber: event.userdata?.otherData?.POLICYNUMBER,
          policyType: event.userdata?.otherData?.POLICYTYPE,
          status: event.userdata?.otherData?.POLICYSTATUS,
          dob: event.userdata?.otherData?.HOLDERPERSONDOB,
          otp: "",
        };
        this.isShow=true;
        this.personalData = {
          customerEmail: event.userdata.data,
          customerMobile: event.userdata.mobile,
        };

         this.otp = event.otp;
                     this.apiService.sharedOTp =  event.otp;
                      this.apiService.FromCampaign = true;

                       sessionStorage.setItem(
              "CustId",
              this.encryptDecryptService.encryptUsingAES256(this.custId),
            );

            //  sessionStorage.setItem('CustId', this.custId);
            var id = sessionStorage.getItem("CustId");
             var data = this.encryptDecryptService.decryptUsingAES256(id);

            const custIdPipe =
              this.custId +
              "|" +
              this.custPolicyNumber +
              "|" +
              this.otp +
              "|" +
              this.custDob;
            console.log(custIdPipe, "custIdPipe", this.otp);

             this.updateemailpanservice
              .getCustomerDetails_sc(custIdPipe, "open")
              .then((response2: any) => {
                console.log("resgetCustomerDetails_sc", response2);

                this.panDetails = response2;
                this.apiService.currentPAN = response2.HOLDERPANNUMBER;
                this.apiService.fullname = response2.PR_FULL_NM;
                this.apiService.emailCamp = response2.PR_EMAIL;
                console.log(
                  "shared details fetched",
                  this.apiService.currentPAN,
                  this.apiService.fullname,
                );
                console.log("PAN details fetched", this.panDetails);

                setTimeout(() => {
                  this.router.navigate(["campaign/policy-loan"], {
                    queryParams: { policy: this.custPolicyNumber },
                  });
                }, 1000);
              });
            
      //////////////////////////////////////
     
        this.policyData = {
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
          // productName: results[0]?.PRODUCT_NAME,
          otp: event.otp
        }
         this.inputData = {
      proposalNumber:event.userdata.otherData.POLICYPROPOSALNUMBER,
      policyNumber: event.userdata.otherData.POLICYNUMBER,
      loginType: "open",
      // };
    }
        
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicyNumberChange = (event: any): void => {
    this.isOTPSent = false;
    this.isOTPVerified = false;
  };

  noPolicyDiv(event: any) {
    this.onPolicyNumberChange(event);
  }
}
