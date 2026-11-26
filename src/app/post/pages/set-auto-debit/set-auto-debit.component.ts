import { Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-set-auto-debit',
  standalone: false,
  templateUrl: './set-auto-debit.component.html',
  styleUrl: './set-auto-debit.component.scss'
})
export class SetAutoDebitComponent {

  inputData: any;
  policyNumber: any;
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  loginType = "post";
  otherData: any;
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
    this.otherData = policy;
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getSetAutoPolicyDetails();
  }

  ngAfterViewChecked(): void {
  }

  getSetAutoPolicyDetails() {
    this.inputData = {
      policyNumber: this.policyNumber,
      dob: this.dob,
      loginType: this.loginType,
      otherData: this.otherData,
      policyProposalNumber: this.otherData.policyProposalNumber,
    }
  }

}