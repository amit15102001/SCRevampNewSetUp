import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-transaction-status',
  standalone: false,
  templateUrl: './post-transaction-status.component.html',
  styleUrl: './post-transaction-status.component.scss',
})
export class PostTransactionStatusComponent implements OnInit {
  constructor(private router: Router) {}
  ngOnInit(): void {
    const route = sessionStorage.getItem('sessionID')
      ? '/post/transaction-status'
      : '/transaction-status';
    this.router.navigate([route], { replaceUrl: true });
  }
}
