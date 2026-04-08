import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-premium-receipt',
  standalone: false,
  templateUrl: './premium-receipt.component.html',
  styleUrl: './premium-receipt.component.scss'
})
export class PremiumReceiptComponent {
  constructor( private router:Router){}
 navigateToPremiumReceiptDownload() {
    this.router.navigate(['post/receipt-download']);
  }
}
