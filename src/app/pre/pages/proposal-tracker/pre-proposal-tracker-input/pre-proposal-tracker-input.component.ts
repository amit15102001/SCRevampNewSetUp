import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ProposalService } from '../../../../shared/common-component/proposal-tracker/proposal.service';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { DateMethodsService } from '../../../../shared/services/date-methods/date-methods.service';
import { DeviceVerificationService } from '../../../../shared/services/device-verification/device-verification.service';
import { ValidationService } from '../../../../shared/services/validation-Service/validation.service';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import moment from 'moment';
import { BasePreComponent } from '../../base-pre/base-pre.component';
import { PolicyInputWithDobComponent } from '../../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';

@Component({
  selector: 'app-pre-proposal-tracker-input',
  standalone: false,
  templateUrl: './pre-proposal-tracker-input.component.html',
  styleUrl: './pre-proposal-tracker-input.component.scss',
})
export class PreProposalTrackerInputComponent   extends BasePreComponent
implements OnInit {
 @ViewChild('otpPopup') otpPopup!: any;
  mobileNumber: any;
  dob: any;
  datePlaceHolder: any = "DD/MM/YYYY";
  personalData: any = {
    customerMobile: "",
    customerEmail: "",
    dob: "",
  };
  proposalsData: any = {
    isProposalsAvailable: false,
    data: [],
  };
  isMobile: any;
  moment = moment;
  dobErrMsg: any;
  dobcalender: any;
  startDate = new Date(1980, 0, 1);
  mobileError: string = "";

  @ViewChild(DisplayPopUpComponent) displayPopupUp: DisplayPopUpComponent;

  
    @ViewChild(PolicyInputWithDobComponent)
    PolicyInputWithDob!: PolicyInputWithDobComponent;
  policyType: string;
  inputData: any;
  inputs :{};


  constructor(
    private proposalService: ProposalService,
    private dateMethods: DateMethodsService,
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
    public validationService: ValidationService,
    public deviceVerificationService: DeviceVerificationService,
  ) {
    super();
  }

  override ngOnInit(): void {
    this.sessionStorageService.clearProposalTrackerSession();
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
  }

  
    getdata() {
      this.PolicyInputWithDob.getData();
      this.inputData = this.PolicyInputWithDob.getData();
      console.log(this.PolicyInputWithDob.getData(), "this.PolicyInputWithDob.getData()", this.inputData)
      const formattedDob = moment(this.inputData.dob, "DD/MM/YYYY").format(
        "YYYY-MM-DD",
      );
      console.log(formattedDob, "fofofik", this.inputData.dob)
    }

   generateOtp(inputs:any) {

   console.log(inputs,"inputss")
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      dob: this.dob,
      inputs:inputs
    })
  }

   onClickGenerateOTP = () => {
 
    // console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    this.policyType = "PolicyData";
  
   this.inputs = {
  mobileNumber: this.mobileNumber
};
    // this.inputData = this.PolicyInputWithDob.getData();
    // if (this.PolicyInputWithDob.validateInputs()) {
      this.generateOtp(this.inputs);
    // }
  };

  formatDates(input: any) {
    // Update with your desired date format and validation rules
    this.dobErrMsg = "";
    var dob = input?.target?.value;
    if (input.key == "Backspace") {
      dob = dob;
    } else {
      dob = dob.replaceAll(/[^0-9/]/g, "");
      if (dob?.length >= 2 && dob?.length < 5) {
        dob = dob.replaceAll("/", "");
        var date = dob.slice(0, 2);
        var month = dob.length > 2 ? dob.slice(2) : "";
        if (Number(date) <= 31 && Number(date) >= 1) dob = date + "/" + month;
        else dob = "";
      } else if (dob?.length >= 5 && dob?.length < 7) {
        var month = dob.split("/");
        // var year = ""
        if (month.length == 3) year = month[2];
        else year = dob.length > 5 ? month[1].slice(2) : "";
        month[1] = month[1].slice(0, 2);
        if (!(month[0] <= 31)) dob = "";
        else if (Number(month[1]) >= 1 && Number(month[1]) <= 12)
          dob = month[0] + "/" + month[1] + "/" + year;
        else dob = month[0] + "/";
      } else if (dob?.length <= 10 && dob?.length >= 7) {
        var year = dob.split("/");
        if (!(year[0] <= 31)) dob = "";
        else if (!(year[1] <= 12)) dob = year[0] + "/";
        else if (
          !(year[2] >= 1900 && year[2] <= moment().year()) &&
          dob.length == 10
        ) {
          dob = year[0] + "/" + year[1] + "/";
        } else if (/[a-zA-Z]/g.test(year[2])) {
          dob = year[0] + "/" + year[1] + "/";
        }
      } else if (/[a-zA-Z]/g.test(dob)) dob = "";
    }

    this.dob = dob;
  }

   async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {
     this.onClickSubmit();

    }

    else {
      console.log('OTP validation failed');
    }
  }

  onClickSubmit() {
 if (!this.validateMobileNumber()) {
    this.displayPopupUp.showPopUp(this.mobileError);
    return;
  }

      // if (
      //   this.mobileNumber == undefined ||
      //   this.mobileNumber.toString().length !== 10
      // ) {
      //   this.displayPopupUp.showPopUp("Mobile number should be 10 digits.");
      // }
       if (!this.validateDOB()) {
    this.displayPopupUp.showPopUp(this.dobErrMsg);
    return;
  }
        const data = {
          customerMobile: this.mobileNumber,
          dob: moment(this.dob, "DD/MM/YYYY").format("MM/DD/YYYY"),
          loginType: this.loginType,
        };
        this.proposalService.getAllProposal(data).then((response: any) => {
          if (response.status == 1) {
            if (response.data.length > 0) {
              this.proposalsData = {
                isProposalsAvailable: true,
                data: response.data,
              };
              var generateId = this.apiService.IDGenerator();
              // var sessionId = this.apiService.generate();
              // console.log("generateId",generateId,sessionId);
              
              // sessionStorage.setItem("proposal_sessionID", sessionId);

              const proposalTrackerData = {
                customerMobile: this.mobileNumber,
                dob: this.dob,
                customerId: this.proposalsData.data?.[0]?.HOLDERID,
                proposalList: this.proposalsData.data,
                isProposalsAvailable: true,
              };
              this.sessionStorageService.setProposalTrackerData(
                proposalTrackerData,
              );
              this.router.navigate(["/proposal-list"]);
            } else {
              this.proposalsData = {
                isProposalsAvailable: false,
                data: [],
              };
              this.displayPopupUp.showPopUp(
                "No Proposals found with this Mobile & DOB.",
              );
            }
          } else {
            this.proposalsData = {
              isProposalsAvailable: false,
              data: [],
            };
            this.displayPopupUp.showPopUp(response.data);
          }
        });
      
  
  }

validateMobileNumber() {

  this.mobileError = "";

  if (!this.mobileNumber) {
    this.mobileError = "Mobile number is required.";
    return false;
  }

  if (this.mobileNumber.toString().length !== 10) {
    this.mobileError = "Mobile number must be 10 digits.";
    return false;
  }

  if (!this.validationService.validateMobile(this.mobileNumber)) {
    this.mobileError = "Invalid mobile number.";
    return false;
  }

  if (this.validationService.checkSameDigits(this.mobileNumber)) {
    this.mobileError = "Invalid mobile number (same digits not allowed).";
    return false;
  }

  // Optional: Restrict invalid starting digits
   if (!this.validationService.validateIndianMobile(this.mobileNumber)) {
    this.mobileError = "Enter a valid Indian mobile number.";
    return false;
  }

  return true;
}

validateDOB() {
  this.dobErrMsg = "";

  if (!this.dob) {
    this.dobErrMsg = "DOB is required.";
    return false;
  }

  // Format check DD/MM/YYYY
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(this.dob)) {
    this.dobErrMsg = "Enter DOB in DD/MM/YYYY format.";
    return false;
  }

  const dobMoment = moment(this.dob, "DD/MM/YYYY", true);

  // Invalid date check
  if (!dobMoment.isValid()) {
    this.dobErrMsg = "Invalid DOB date.";
    return false;
  }

  // Future date check
  if (dobMoment.isAfter(moment())) {
    this.dobErrMsg = "DOB cannot be a future date.";
    return false;
  }

  return true;
}



}
