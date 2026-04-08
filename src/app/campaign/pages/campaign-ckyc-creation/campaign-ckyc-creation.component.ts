import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../../shared/global-component/double-action-popup/double-action-popup.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ActivatedRoute } from '@angular/router';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';

@Component({
  selector: 'app-campaign-ckyc-creation',
  standalone: false,
  templateUrl: './campaign-ckyc-creation.component.html',
  styleUrl: './campaign-ckyc-creation.component.scss',
})
export class CampaignCkycCreationComponent {
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent) PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild(DoubleActionPopupComponent) doubleActionPopupComponent: DoubleActionPopupComponent;
  loginType: any = 'open'
  isShow: boolean = false;
  DOB!: string;
  policyData: any;
  policyNumber: string;
  docType: string;
  showUploads: boolean[] = [false, false];

  constructor(
    private routeParamsService: RouteParamsService,
    private route: ActivatedRoute,
    private stringConstantService: StringConstantService,
    private apiService: ApiServiceService,
  ) { }

  onClick = () => {
    console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
    if (this.PolicyInputWithDob.validateInputs()) {
      this.getPolicyData(this.PolicyInputWithDob.getData());
    }
  };

  getPolicyData(inputs : any) { 
    this.apiService.getUserEmail(
        "PolicyData",
        inputs.policyNumber,
        this.loginType,
        inputs.dob,
      )
      .then((response: any) => {
        if (response.status == 0) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.validateInputDetailsMsg,
          );
          return;
        } else {
          this.policyData = {
            policyNumber: inputs.policyNumber,
            policyProposalNumber: response?.otherData?.POLICYPROPOSALNUMBER,
          };
          this.isShow = true;
        }
    });
  }

  displayPopUp = (errorMsg: { text: string; action: any }) => {
    errorMsg.action ?? "";
    if (errorMsg.text.includes("CKYC Request ID is "))
      this.displayPopUpComponent.showPopUp(
        errorMsg,
        this.routeParamsService.redirectToHome,
      );
    else this.displayPopUpComponent.showPopUp(errorMsg.text, errorMsg.action);
  };

  displayPrompt = (message: string, docType: any) => {
    this.doubleActionPopupComponent.action1 = "Yes";
    this.doubleActionPopupComponent.action2 = "No";
    this.doubleActionPopupComponent.popUpMsgg = message;
    this.doubleActionPopupComponent.show = true;
    this.docType = docType;
  };

  toggleUploads = (toggle: boolean) => {
    this.docType == "id"
      ? (this.showUploads[0] = toggle)
      : (this.showUploads[1] = toggle);
  };
}
