import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-ledger-shared',
  standalone: false,
  templateUrl: './loan-ledger.component.html',
  styleUrl: './loan-ledger.component.scss',
})
export class LoanLedgerComponent {

  constructor(
    private route: Router,
  ) { }

  onClickTransactions() {
    this.route.navigate(['post/transactions']);
  }

  onClickAdditionalLoan() {
    this.route.navigate(['post/loan-addition']);
  }

}
