import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import moment from 'moment';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-auto-debit-deactivate',
  standalone: false,
  templateUrl: './auto-debit-deactivate.component.html',
  styleUrl: './auto-debit-deactivate.component.scss',
})
export class AutoDebitDeactivateComponent {

  policyData: any;
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;

  constructor(
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policyService: PolicyService
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(this.loginType);
    this.dob = moment(data.HOLDERPERSONDOB, "MM-DD-YYYY").format("YYYY-MM-DD");
    // this.dob = data.HOLDERPERSONDOB
    this.getPoliciesNew();
  }

  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, this.loginType)
      .then((policies: any) => {
        this.policies = policies;
        if (this.policies?.length > 0) {
          this.selectedPolicy = this.policies[0].policyNumber;
          this.getData();
        }
      });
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
            response?.mobile?.trim() != ""
          ) {
            this.policyData = {
              policyNumber: this.policyNumber,
              customerMobile: response.mobile,
              customerEmail: response.data,
              policyProposalNumber: response?.otherData?.POLICYPROPOSALNUMBER,
              customerId: response?.otherData?.HOLDERID,
            }
          }
        });
    }
  }

}
