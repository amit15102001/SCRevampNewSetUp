import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DocumentListService } from '../../../shared/common-component/documents-list/document-list.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { GroupCisService } from '../../../shared/services/group-cis/group-cis.service';

@Component({
  selector: 'app-campaign-abr-cis-regional',
  standalone: false,
  templateUrl: './campaign-abr-cis-regional.component.html',
  styleUrl: './campaign-abr-cis-regional.component.scss',
})
export class CampaignAbrCisRegionalComponent implements OnInit {
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  loginType: any = 'pre'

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
  isDownloadable : boolean = false;
  policyDocBase64: any;
  // showAutoPayDetails: boolean = false;
  // showAutoDebitSuccess: boolean = false;

  constructor(
  private groupCisService:GroupCisService,
     private router:Router,
     private apiService:ApiServiceService,
     private documentsService:DocumentListService,
     private pdfservice:PdfServiceService,
     private stringConstant:StringConstantService
  ) { }
  ngOnInit(): void {
  }


 

  // onClickGenerateOTP = () => {
  //   console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
  //   this.policyType = "PolicyData";
  //   this.inputData = this.PolicyInputWithDob.getData();
  //   if (this.PolicyInputWithDob.validateInputs()) {
  //     this.generateOtp(this.inputData);
  //   }
  // };

  // generateOtp(inputs: any) {
  //   console.log(inputs, 'inputs')
  //   this.otpPopup.openModal({
  //     logintype: this.loginType,
  //     otptype: 'global',
  //     policynumber: inputs.policyNumber,
  //     dob: inputs.dob,
  //     inputs :inputs
  //   })
  // }

  getdata(){
    this.PolicyInputWithDob.getData();
       this.inputData = this.PolicyInputWithDob.getData();
    console.log(this.PolicyInputWithDob.getData(),"this.PolicyInputWithDob.getData()", this.inputData)
     const formattedDob = moment( this.inputData.dob, "DD/MM/YYYY").format(
        "YYYY-MM-DD",
      );
      console.log(formattedDob,"fofofik",this.inputData.dob)
  }

    onclickDownloadButton() {
      this.PolicyInputWithDob.getData();
       this.inputData = this.PolicyInputWithDob.getData();
    

      const policyObj = {
        policyNumber: this.inputData.policyNumber,
        dob: this.inputData.dob,
        policypipe: this.inputData.policyNumber+ "_CIS_RIDER_R",
        policyNumberd: this.inputData.policyNumber + "_CIS_RIDER_R",
      };
      this.apiService
        .getUserEmail("PolicyNo", policyObj.policyNumber, "open", this.inputData.dob)
        .then((result: any) => {
         this.groupCisService
            .getPolicyDocDownload(policyObj, "open", true)
            .then((result: any) => {
              if (result?.pdf64) {
                this.groupCisService
                  .saveCIS(policyObj.policyNumber)
                  .then((response: any) => {
                    if (response == 1) {
                      this.policyDocBase64 = result.pdf64;
                      this.pdfservice.downloadPDF(
                        result.pdf64,
                        `${policyObj.policyNumberd}`,
                      );
                    } else if (response == 2) {
                      this.displayPopUpComponent.showPopUp(
                        "Consent Already Exist.",
                        this.redirectToParent,
                      );
                    } else {
                      this.displayPopUpComponent.showPopUp(
                        this.stringConstant.serviceFailureMsg,
                      );
                    }
                  });
              } else {
                this.displayPopUpComponent.showPopUp(
                  "Data not found",
                  this.redirectToParent(),
                );
              }
            })
            .catch((err: any) => {
              this.displayPopUpComponent.showPopUp(err);
            });
        });
    }
  

   redirectToParent() {
    console.log("redirect");
    this.router.navigate(["/campaign/abr-cis-regional"]);
    this.isDownloadable = false;
  }

  // async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
  //   if (event.success) {
  //     console.log(event,"event")
  //     console.log(event.userdata,"userdata")
  //     this.otp = event.otp
  //     if(this.inputData.mobileNumber){
  //       this.personalData = {
  //         customerMobile: this.inputData.mobileNumber,
  //         customerEmail: event.userdata.data,
  //       };
  //       this.isShow = true;
  //     }else if (this.inputData.policyNumber){
  //       const uin$ = this.policydetailsevice
  //       .getproductname(this.inputData.policyNumber, this.inputData.dob, "")!
  //       .pipe(
  //         catchError((error) => {
  //           console.error("Error fetching UIN:", error);
  //           return of(null);
  //         }),
  //       );

  //       const results = await firstValueFrom(
  //         concat(uin$).pipe(
  //           toArray(),
  //           catchError((error) => {
  //             console.error("Error in one of the Observables:", error);
  //             return of([null, null]);
  //           }),
  //         ),
  //       );
  //       this.policyData = {
  //         custMobile: event.userdata.mobile,
  //         customerEmail: event.userdata.data,
  //         customerID: event.userdata.otherData.HOLDERID,
  //         customerName: "",
  //         policyNumber: event.userdata.otherData.POLICYNUMBER,
  //         dob: event.userdata.otherData.HOLDERPERSONDOB,
  //         loginType: this.loginType,
  //         isPolicyEligible: true,
  //         status: event.userdata.otherData.STATUS,
  //         policyType: event.userdata.otherData.POLICYTYPE,
  //         policySubType: event.userdata.otherData.POLICYTYPESUB,
  //         productName: results[0]?.PRODUCT_NAME,
  //         otp: event.otp
  //       }
  //        this.inputData = {
  //     proposalNumber:event.userdata.otherData.POLICYPROPOSALNUMBER,
  //     policyNumber: event.userdata.otherData.POLICYNUMBER,
  //     loginType: "open",
  //     // };
  //   }
  //       console.log("policyData", this.policyData)
  //       this.personalData = {
  //         customerMobile: event.userdata.mobile,
  //         customerEmail: event.userdata.data,
  //       };
  //       console.log('personalDatails are', this.policyData,)
  //       this.isShow = true;
  //     }
  //   } else {
  //     console.log('OTP validation failed');
  //   }
  // }

}
