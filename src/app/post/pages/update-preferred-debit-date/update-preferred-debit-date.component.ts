import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import moment from 'moment';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-update-preferred-debit-date',
  standalone: false,
  templateUrl: './update-preferred-debit-date.component.html',
  styleUrl: './update-preferred-debit-date.component.scss',
})
export class UpdatePreferredDebitDateComponent {

  policyData: any;
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  personalData: any = {};

  constructor(
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policyService: PolicyService,
    private SessionStorageService: SessionStorageService
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(this.loginType);
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    this.dob = data.HOLDERPERSONDOB;
    this.personalData.customerMobile =
      this.SessionStorageService.getCustomerMobile();
    this.personalData.customerEmail =
      this.SessionStorageService.getCustomerEmail();
    this.personalData.dob = moment(this.SessionStorageService.getCustomerDOB(), "DD-MM-YYYY").format("MM/DD/YYYY")
    this.getPoliciesNew();
  }

  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, "post")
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
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyNumber,
          this.loginType,
          this.dob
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
            }
          }
        });
    }
  }

}
