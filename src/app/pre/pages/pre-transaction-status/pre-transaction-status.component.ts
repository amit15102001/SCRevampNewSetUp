import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pre-transaction-status',
  standalone: false,
  templateUrl:'./pre-transaction-status.component.html',
  styleUrl: './pre-transaction-status.component.scss',
})
export class PreTransactionStatusComponent implements OnInit {
  constructor(private router: Router) {}
  ngOnInit(): void {
    console.log("hi");
    const route = sessionStorage.getItem('sessionID')
      ? '/post/transaction-status'
      : '/transaction-status';
    this.router.navigate([route], { replaceUrl: true });
  }
}
