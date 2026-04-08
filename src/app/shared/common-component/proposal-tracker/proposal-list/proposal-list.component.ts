import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { BasePostComponent } from '../../../../post/pages/base-post/base-post.component';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { DocumentListService } from '../../documents-list/document-list.service';

@Component({
  selector: 'proposal-list',
  standalone: false,
  templateUrl: './proposal-list.component.html',
  styleUrl: './proposal-list.component.scss',
})
export class ProposalListComponent  extends BasePostComponent implements OnInit {
  @Input() allProposalList: any = new Array();
  @Input() personalData: any;
  @ViewChild('otpPopup') otpPopup!: any;
   isSendOnMail: boolean;

  activeProposalList: any = new Array();
  activeProposalStatuses = [
    "UNDERWRITING",
    "UNDERWRITTEN",
    "PREPROPOSITION",
    "PRE-PROPOSITION",
    "PROPOSITION",
    "PENDING REQUIREMENTS",
  ];
  isActiveProposalsAvailable: boolean = true;
  otpSentMsg: any = "";
  otpGeneratedFor: any;

  @ViewChild(DisplayPopUpComponent) displayPopupUp: DisplayPopUpComponent;
  policyNumber: any;
  // @ViewChild(OtpPopUpComponent) otpPopupUp: OtpPopUpComponent;

  constructor(
    private dateMethods: DateMethodsService,
    private otpVerificationService: OtpVerificationService,
    private documentsService: DocumentListService,
    private stringConstants: StringConstantService,
  ) {
    super();
  }

  override ngOnInit(): void {
    this.getActiveProposals();
     this.isActiveProposalsAvailable = true;
  }

  

  getActiveProposals() {
    this.activeProposalList = this.allProposalList.filter((proposal: any) => {
      const isActive = this.isActiveProposal(proposal.PROPSTATUS);
      const isIssuedWithinMonth = this.isIssuedWithinMonth(
        proposal.PROPSTATUS,
        proposal.POLICYISSUEDATE,
      );
      if (isActive || isIssuedWithinMonth) {
        proposal.isActive = isActive;
        proposal.isIssuedWithinMonth = isIssuedWithinMonth;
        return proposal;
      }
    });
    if (this.activeProposalList.length == 0)
      console.log(this.activeProposalList.length,this.activeProposalList)
      this.isActiveProposalsAvailable = false;
  }

  isActiveProposal(proposalStatus: any) {
    var status = proposalStatus.toUpperCase();
    if (this.activeProposalStatuses.includes(status)) return true;
    return false;
  }

  isIssuedWithinMonth(proposalStatus: any, issueDate: any) {
    var diff = this.dateMethods.getDiffInDays(new Date(issueDate), new Date());
    if (
      (proposalStatus.toUpperCase() == "INFORCE" ||
        proposalStatus.toUpperCase() == "IN FORCE") &&
      diff <= 90
    ) {
      return true;
    }
    return false;
  }

  onClickPolicyDocDownload = (proposalDetails: any) => {
console.log(this.allProposalList);
console.log(proposalDetails);

    this.otpPopup.openModal({
      logintype:  this.personalData.loginType ?  this.personalData.loginType : this.loginType,
      otptype: 'global',
      policynumber: proposalDetails.POLICYNUMBER,
      dob: this.personalData.dob,
    })

    console.log(this.personalData.dob)
    this.policyNumber=proposalDetails.POLICYNUMBER;



    // this.otpVerificationService
    //   .generateOTPGlobal(
    //     this.personalData.customerMobile,
    //     this.personalData.customerEmail,
    //   )
    //   .then((response) => {
    //     if (response == 1) {
    //       this.otpSentMsg = this.stringConstants.getOTPSentMsg(
    //         String(this.personalData.customerMobile),
    //         this.personalData.customerEmail,
    //       );
    //       setTimeout(() => {
    //         // this.otpPopupUp.showPopUp(this.otpSentMsg, "", proposalDetails);
    //       }, 1000);
        
    //     } else if (response == 2) {
    //       this.displayPopupUp.showPopUp(
    //         this.stringConstants.mobileNotRegistered,
    //       );
    //     } else {
    //       this.displayPopupUp.showPopUp(this.stringConstants.serviceFailureMsg);
    //     }
    //   });
  };

  onOTPSucess = (event: any) => {
    this.otpSentMsg = "";
    
    this.otpGeneratedFor = "";
  };

  generateOtp(inputs: any) {
   
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      
      this.otpGeneratedFor = "policydocument";
      switch (this.otpGeneratedFor) {
        case "policydocument":
          const inputData = {
            // proposalNumber: this.otpPopupUp.data.PL_PROP_NUM,
            dob: this.personalData.dob,
            policyNumber: this.policyNumber,
          };
          console.log(inputData,"inputData")
          this.documentsService
            .getPolicyDocDownload(inputData, this.personalData.loginType, this.isSendOnMail)
            .then((response: any) => {
             
            })
            .catch((err: any) => {
              this.displayPopupUp.showPopUp(err);
            });
          break;
  
        default:
          break;
      }
    
    } else {
      console.log('OTP validation failed');
    }
  }

}
