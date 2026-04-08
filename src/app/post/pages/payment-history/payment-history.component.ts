import { ChangeDetectorRef, Component } from '@angular/core';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import moment from 'moment';

@Component({
  selector: 'app-payment-history',
  standalone: false,
  templateUrl: './payment-history.component.html',
  styleUrl: './payment-history.component.scss',
})
export class PaymentHistoryComponent {
  policyData: any;
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;

  constructor(
    private sessionStorageService: SessionStorageService,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policyService: PolicyService,
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    this.dob = data.HOLDERPERSONDOB;
    this.getPoliciesNew();
  }

  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, "post")
      .then((policies: any) => {
        this.policies = policies;
        if (this.policies?.length > 0) {
          this.selectedPolicy = this.policies[0].policyNumber;
          this.onPolicySelect(this.selectedPolicy);
        }
      });
  }

  onPolicySelect(policy: any) {
    console.log("onPolicySelect", policy);

    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData(this.policyNumber);
  }


  getData(policyNumber: any) {
    if (policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          policyNumber,
          "post",
          this.dob,
        )
        .then((response: any) => {
          console.log(response, 'response')
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.policyData = {
              policyNumber: policyNumber,
              customerMobile: response.mobile,
              customerEmail: response.data,
              policyProposalNumber: response?.otherData?.POLICYPROPOSALNUMBER,
              customerId: response?.otherData?.HOLDERID,
              loginType: 'post'
            };
          }
        });
    }
  }
}