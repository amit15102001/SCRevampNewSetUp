import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-partial-withdrawal',
  standalone: false,
  templateUrl: './partial-withdrawal.component.html',
  styleUrl: './partial-withdrawal.component.scss',
})
export class PartialWithdrawalComponent {
  selectedPolicy: any;
  policyNumber: any;
  inputData: any;
  policyName: any;
  policyType: any;

  constructor(private router: Router) { }

  onPolicySelect(policy: any) {
    console.log('Selected policy:', policy);

    this.selectedPolicy = policy.policyNumber;

    this.inputData = {
      ...policy,
      proposalNumber: policy.policyProposalNumber,
      loginType: 'post'
    };
  }

  goBack() {
    this.router.navigateByUrl('post/home')
  }
}
