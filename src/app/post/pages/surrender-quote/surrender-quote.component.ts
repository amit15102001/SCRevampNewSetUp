import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { BasePostComponent } from '../base-post/base-post.component';

@Component({
  selector: 'app-surrender-quote',
  standalone: false,
  templateUrl: './surrender-quote.component.html',
  styleUrl: './surrender-quote.component.scss',
})
export class SurrenderQuoteComponent extends BasePostComponent {
  personalDatails: any = {};
  policyType: any = 'PolicyData';
  policyNumber: any;
  // loginType = 'post';
  dob: any;
  pageName: string = '';
  policies: any;
  selectedPolicy: any;
  uinno: any;
  isShow: boolean = false;
  showSuccess: boolean = false;
  personalData: any;
  policyData: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private stringsService: StringConstantService,
  ) {
    super();
  }

  override ngOnInit() {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData('post');
    // this.dob = moment(data.HOLDERPERSONDOB).format('YYYY-MM-DD');
    this.dob = data.HOLDERPERSONDOB;

    // this.getData()
  }
  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData();
  }

  getData() {
    this.policyData = undefined;
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyNumber,
          this.loginType,
          this.dob,
        )
        .then((response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ''
          ) {
            this.policyData = {
              policyNumber: this.policyNumber,
              customerMobile: response.mobile,
              customerEmail: response.data,
              policyProposalNumber: response?.otherData?.POLICYPROPOSALNUMBER,
              customerId: response?.otherData?.HOLDERID,
              loginType: this.loginType,
              policyType: response?.otherData?.POLICYTYPE,
              premiumFup: response?.otherData?.PREMIUMFUP || '',
            };
          }
        });
    }
  }
}
