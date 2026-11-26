import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-premium-holiday',
  standalone: false,
  templateUrl: './premium-holiday.component.html',
  styleUrl: './premium-holiday.component.scss',
})
export class PremiumHolidayComponent {

  inputData: any;
  policyNumber: any;
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  loginType = "post";
  policynum: any = '';

  constructor(
    private userDetailsService: UserDetailsService,
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(this.loginType);
    this.dob = data.HOLDERPERSONDOB;

    const policyNumberhistory = history.state.policyData;
    if (policyNumberhistory) {
      this.policynum = policyNumberhistory.policy;
    }
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.inputData = {
      policyNumber: this.policyNumber,
      dob: this.dob,
      loginType: this.loginType,
      policyProposalNumber: policy.policyProposalNumber,
      otherData: policy,
    }
  }

}
