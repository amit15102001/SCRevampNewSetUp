import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auto-pay-details',
  standalone: false,
  templateUrl: './auto-pay-details.component.html',
  styleUrl: './auto-pay-details.component.scss'
})
export class AutoPayDetailsComponent {

  constructor(private router: Router) { }

  onClickConfirmAutoPay() {
    this.router.navigate(['/post/premium-confirmation']);
  }

}
