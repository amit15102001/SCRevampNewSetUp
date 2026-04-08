import { Component, OnInit, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePostComponent } from '../../base-post/base-post.component';
import { ProposalService } from './proposal.service';

@Component({
  selector: 'app-proposal-tracker',
  standalone: false,
  templateUrl: './proposal-tracker.component.html',
  styleUrl: './proposal-tracker.component.scss',
})
export class ProposalTrackerComponent   extends BasePostComponent
implements OnInit{
  personalData: any = {
    customerMobile: "",
    customerEmail: "",
    dob: "",
    loginType: "",
  };
  proposalsData: any = {
    isProposalsAvailable: false,
    data: [],
  };

  @ViewChild(DisplayPopUpComponent) displayPopupUp: DisplayPopUpComponent;

  constructor(
    private sessionStorageService: SessionStorageService,
    private proposalService: ProposalService,
  ) {
    super();
  }

  override ngOnInit(): void {
    this.personalData = {
      customerMobile: this.sessionStorageService.getCustomerMobile(),
      customerEmail: this.sessionStorageService.getCustomerEmail(),
      dob: this.sessionStorageService.getCustomerDOB(),
      loginType: this.loginType,
    };
    const data = {
      customerMobile: this.sessionStorageService.getCustomerMobile(),
      loginType: this.loginType,
      customerId: this.sessionStorageService.getCustomerId(),
    };
    this.proposalService.getAllProposal(data).then((response: any) => {
      if (response.status == 1) {
        this.proposalsData = {
          isProposalsAvailable: true,
          data: response.data,
        };
      } else {
        this.displayPopupUp.showPopUp(response.data);
      }
    });
  }

}
