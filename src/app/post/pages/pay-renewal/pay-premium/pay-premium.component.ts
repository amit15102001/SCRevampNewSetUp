import { Component, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../../../shared/app-string/string-constant.service';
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
  sumAssured: any;
  policynum : any = '';

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;

  constructor(
    private router: Router,
    private errMsgserviceList: StringConstantService,
  ) {
    super();
  }

  override ngOnInit(): void {
    const policyNumberhistory = history.state.policyData;
    if(policyNumberhistory){
      this.policynum = policyNumberhistory.policy;
    }
  }

  onPolicySelect(policy: any) { 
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
