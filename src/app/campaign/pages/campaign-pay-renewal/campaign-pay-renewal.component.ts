import { Component, OnInit, ViewChild, ViewEncapsulation } from "@angular/core";
import { ActivatedRoute, Route, Router } from "@angular/router";
import moment from "moment";
import { CampaignPayRenewalService } from "./campaign-pay-renewal.service";
import { Subscription } from "rxjs";
import { BaseCampaignComponent } from "../base-campaign/base-campaign.component";
import { StringConstantService } from "../../../shared/app-string/string-constant.service";
import { OtpVerificationService } from "../../../shared/services/otp-verification/otp-verification.service";
import { SharedTdsDocumentService } from "../../../shared/services/tds-unit-document-service/shared-tds-document.service";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { PolicyInputWithDobComponent } from "../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component";
import { DisplayPopUpComponent } from "../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DoubleActionPopupComponent } from "../../../shared/global-component/double-action-popup/double-action-popup.component";

@Component({
  selector: 'app-campaign-pay-renewal',
  standalone: false,
  templateUrl: './campaign-pay-renewal.component.html',
  styleUrl: './campaign-pay-renewal.component.scss',
})
export class CampaignPayRenewalComponent
extends BaseCampaignComponent
  implements OnInit
{
  otp: any;
  constructor(
    private errMsgServiceList: StringConstantService,
    private activeRoute: ActivatedRoute,
    private route: Router,
    private CampaignPayRenewalService: CampaignPayRenewalService,
    private apiservice: ApiServiceService,
    private sharedservice: SharedTdsDocumentService,
    private stringsService: StringConstantService,
  ) {
    super();
    this.subscriptionSubmitAction =
      this.sharedservice.submitActionBehaviorSubjectObservable.subscribe(
        (sharedSubmitAction: any) => {
          if (sharedSubmitAction.action == "PayRenewal") {
            this.payRenewalOutput = sharedSubmitAction;
          }
        },
      );
  }
  @ViewChild(PolicyInputWithDobComponent)
  PolicyinputWithDOBcomponent: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionComponent: DoubleActionPopupComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  subscriptionSubmitAction!: Subscription;
  policyNo: any;
  dob: any;
  selectedPolicy: any = "";
  isPolicyDropdown: boolean = false;
  policyObj: any;
  emailId: any;
  mobileNo: any;
  OTPInput: any = {};
  payRenewalOutput: any = {};
  otpSentMsg: any = "";
  isOTPVerified = false;
  policyList: any[] = [];
  inputData:any;
  isShow : boolean = false;

  override ngOnInit(): void { 
    this.activeRoute.queryParams.subscribe((params) => {
      var requestId = params?.["reqid"];
      if (
        requestId != undefined &&
        requestId != null &&
        requestId?.trim() != ""
      ) {
        this.getDetailsById(requestId);
      }
    });
  }

  getDetailsById(reqId: any) {
    this.CampaignPayRenewalService.getDetailsById(reqId).then(
      (response: any) => {
        response = this.apiservice.xmlToJson(response, "NewDataSet");
        response = response?.NewDataSet?.Table;
        if (
          response !== undefined &&
          response !== null &&
          typeof response == "object"
        ) {
          if (Array.isArray(response)) {
            response = response[0];
          }
          this.PolicyinputWithDOBcomponent.showMobileField = false;
          this.PolicyinputWithDOBcomponent.dateForm.controls['dob'].setValue(
            moment(response.DOB, "YYYY/MM/DD")
              .format("DD/MM/YYYY")
              ?.split("T")[0] ?? "");
          this.PolicyinputWithDOBcomponent.policyNumber = response.POLICY_NO;
          this.onClickGenerateOTP();
        } else {
          this.showPopup(this.errMsgServiceList.serviceFailureMsg);
        }
      },
    );
  }

  onClickGenerateOTP = () => {
    console.log(this.PolicyinputWithDOBcomponent.getData(), 'this.PolicyinputWithDOBcomponent.getData()')
    this.inputData = this.PolicyinputWithDOBcomponent.getData()
    if (this.PolicyinputWithDOBcomponent.validateInputs()) {
      this.generateOtp(this.inputData);
    }
  };

  generateOtp(inputs: any) {
    console.log(inputs, 'inputs')
      this.otpPopup.openModal({
      logintype: "open",
      otptype: 'global',
      policynumber: inputs.policyNumber,
      dob: inputs.dob,
      inputs : inputs
    })
  }

  onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
      this.otp = event.otp;
      if(this.inputData.mobileNumber){
        this.isShow = true;
      }else if (this.inputData.policyNumber){
        console.log(event,'eventttt')
        this.policyObj = {
          policyNumber: this.inputData.policyNumber,
          DOB: this.inputData.dob,
          loginType: this.preLoginType,
          isCampaign: false,
          mobileNo: event.userdata.mobile,
          emailId: event.userdata.data,
          otp: event.otp,
          policytype: event.userdata.otherData.POLICYTYPE,
          policytypesub: event.userdata.otherData.POLICYTYPESUB,
          status: event.userdata.otherData.POLICYSTATUS,
        };
        this.isShow = true;
      }
    } else {
      console.log('OTP validation failed');
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    if(this.selectedPolicy != undefined){
      this.policyObj = {
        policyNumber: this.selectedPolicy,
        mobileNumber: this.inputData.inputmobileNumber,
        DOB: this.inputData.dob,
        loginType: this.preLoginType,
        isFormOR: false,
        otp: this.otp,
        policytype: policy?.policyType,
        policytypesub: policy?.policySubType,
        status: policy?.status,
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

  redirectToRevival = () => {
    var inputs = this.PolicyinputWithDOBcomponent.getData();
    this.route.navigate(["/campaign/online-revival"], {
      queryParams: {
        policy:
          inputs.policyNumber != "" ? inputs.policyNumber : this.selectedPolicy,
      },
    });
  };

  refreshPage() {
    this.route
      .navigateByUrl("/RefreshComponent", { skipLocationChange: true })
      .then(() => {
        this.route.navigate(["/campaign/pay-renewal"]);
      });
  }

  showPopup(msg: any) {
    msg = msg.msg ? msg.msg : msg;
    if (msg == "Policy is not eligible for EFT") {
      this.displayPopUpComponent.showPopUp(msg, this.refreshPage.bind(this));
    } else if (msg == this.errMsgServiceList.preloginReviveMsg) {
      this.displayPopUpComponent.showPopUp(
        this.errMsgServiceList.preloginReviveMsg,
        this.redirectToRevival,
      );
    } else if ("emandate" == msg) {
      this.doubleActionComponent.action1 = "No";
      this.doubleActionComponent.action2 = "Yes";
      this.doubleActionComponent.show = true;
      this.doubleActionComponent.popUpMsgg =
        "Your policy is already registered for <b>Auto Debit</b> of your Renewal Premium. Would you still like to proceed with <b>Premium Payment</b> now";
    } else {
      this.displayPopUpComponent.showPopUp(msg, this.refreshPage.bind(this));
    }
  }
}
