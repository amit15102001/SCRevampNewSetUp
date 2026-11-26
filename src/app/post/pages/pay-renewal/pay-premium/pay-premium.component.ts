import { Component, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { StringConstantService } from '../../../../shared/app-string/string-constant.service';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { PolicyDetailsService } from '../../../../shared/services/policy-details/policy-details.service';
import moment from 'moment';
import { UserDetailsService } from '../../../../shared/services/user-detail/user-details.service';
import { PolicyService } from '../../../../shared/services/user-policies/policy.service';
import { DoubleActionPopupComponent } from '../../../../shared/global-component/double-action-popup/double-action-popup.component';
import { BasePostComponent } from '../../base-post/base-post.component';

@Component({
  selector: 'app-pay-premium',
  standalone: false,
  templateUrl: './pay-premium.component.html',
  styleUrl: './pay-premium.component.scss',
})
export class PayPremiumComponent
  extends BasePostComponent
  implements OnInit {
  policyData: any;
  policyNumber: any;
  dob: any;
  selectedPolicy: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;

  policyObj: any;
  policyNo = "Select Policy Number";
  mobileNumber: string = "";
  sumAssured: any;
  policynum : any = '';

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private errMsgserviceList: StringConstantService,
    private sessionStorageService: SessionStorageService,
    private userDetailsService: UserDetailsService,
    private route: ActivatedRoute,
  ) {
    super();
  }

  override ngOnInit(): void {
    console.log(history.state.policyData)
      const policyNumberhistory = history.state.policyData;
      if(policyNumberhistory){
      console.log('PayPremiumComponentpolicyNumber', policyNumberhistory);
      this.policynum = policyNumberhistory.policy;
    }
  }

  onPolicySelect(policy: any) { 
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    if (policy.policyNumber != undefined) {
      this.policyNumber = policy?.policyNumber;
      this.policyData = {
        policyNumber: policy?.policyNumber,
        DOB: "",
        loginType: this.loginType,
        isFormOR: false,
        policytype: policy?.policyType,
        policytypesub: policy?.policySubType,
        status: policy?.status,
      };
      this.sumAssured = policy?.policySumAssured ? policy?.policySumAssured : "";
    }
  }

  showPopup(msg: any) {
    if (this.errMsgserviceList.postLoginReviveMsg == msg) {
      this.doubleActionPopupComponent.action1 = "skip";
      this.doubleActionPopupComponent.action2 = "reviveNow";
      this.doubleActionPopupComponent.show = true;
      this.doubleActionPopupComponent.popUpMsgg = msg;
    }
    else if('emandate'== msg)
    {
      this.doubleActionPopupComponent.action1 = "No";
      this.doubleActionPopupComponent.action2 = "Yes";
      this.doubleActionPopupComponent.show = true;
      this.doubleActionPopupComponent.popUpMsgg = 'Your policy is already registered for <b>Auto Debit</b> of your Renewal Premium. Would you still like to proceed with <b>Premium Payment</b> now';
    }
    else {
      this.displayPopUpComponent.showPopUp(msg);
    }
  }

  secondAction() {
    if(this.doubleActionPopupComponent.action2 == "reviveNow") this.router.navigate(["/post/online-revival-quotation"]);
  }
}
