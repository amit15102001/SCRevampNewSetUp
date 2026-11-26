import { Component } from '@angular/core';

@Component({
  selector: 'app-loan-quote',
  standalone: false,
  templateUrl: './loan-quote.component.html',
  styleUrl: './loan-quote.component.scss',
})
export class LoanQuoteComponent {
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
      policyType:policy.policyType,
      policySubtype:policy.policySubType,
      status:policy.status
      // };
    }
  }



}
