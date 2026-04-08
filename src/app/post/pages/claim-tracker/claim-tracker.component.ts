import { Component } from '@angular/core';

@Component({
  selector: 'app-claim-tracker',
  standalone: false,
  templateUrl: './claim-tracker.component.html',
  styleUrl: './claim-tracker.component.scss',
})
export class ClaimTrackerComponent {
   selectedPolicy: any;
  policyNumber: any;
 inputData: any;

    onPolicySelect(policy: any) {
      console.log(policy);
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.inputData = {
      proposalNumber:policy.policyProposalNumber,
      policyNumber: this.policyNumber,
      loginType: "post",
      // };
    }
  }

}
