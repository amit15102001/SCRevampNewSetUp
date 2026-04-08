import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-track-loan-status',
  standalone: false,
  templateUrl: './track-loan-status.component.html',
  styleUrl: './track-loan-status.component.scss',
})
export class TrackLoanStatusComponent {
  

   selectedPolicy: any;
  policyNumber: any;
 inputData: any;
   policyDetails: any

    onPolicySelect(policy: any) {
      console.log(policy);
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.policyDetails =policy;
    this.inputData = {
      proposalNumber:policy.policyProposalNumber,
      policyNumber: this.policyNumber,
      loginType: "post",
      // };
    }
  }
}
