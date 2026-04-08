import { Component, Input, OnInit, ViewChild } from '@angular/core';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { BasePreComponent } from '../../base-pre/base-pre.component';

@Component({
  selector: 'app-pre-proposal-list-page',
  standalone: false,
  templateUrl: './pre-proposal-list-page.component.html',
  styleUrl: './pre-proposal-list-page.component.scss',
})
export class PreProposalListPageComponent
  extends BasePreComponent
  implements OnInit
{
  @ViewChild(DisplayPopUpComponent) displayPopupUp: DisplayPopUpComponent;

  proposalTrackerData: any = {};
  @Input() personalData: any;

  // @Input() personalData: any = {
  //   customerMobile: "",
  //   customerEmail: "",
  //   dob: "",
  //   loginType: "",
  // };
  proposalsData: any = {
    isProposalsAvailable: false,
    data: [],
  };

  constructor(
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
  ) {
    super();
  }

  override ngOnInit(): void {
    this.getProposalTrackerData();
    this.getCustomerEmail();
  }

  getProposalTrackerData() {
    this.proposalTrackerData =
      this.sessionStorageService.getProposalTrackerData();
    this.proposalsData = {
      isProposalsAvailable: true,
      data: this.proposalTrackerData.proposalList,
    };
  }

  getCustomerEmail() {
    this.apiService
      .getUserEmail(
        "MobileNo",
        this.proposalTrackerData.customerMobile,
        this.loginType,
        moment(this.proposalTrackerData.dob, "DD/MM/YYYY").format("YYYY-MM-DD"),
      )
      .then((response: any) => {
        this.personalData = {
          customerMobile: this.proposalTrackerData.customerMobile,
          customerEmail: response.data,
          dob: this.proposalTrackerData.dob,
          loginType: this.loginType,
        };
        this.proposalTrackerData.customerEmail = response.data;
        this.sessionStorageService.setProposalTrackerData(
          this.proposalTrackerData,
        );
      });
  }
}
