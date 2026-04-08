import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auto-pay-details',
  standalone: false,
  templateUrl: './auto-pay-details.component.html',
  styleUrl: './auto-pay-details.component.scss',
})
export class AutoPayDetailsComponent {
   @Output() showAutoDebitSuccess = new EventEmitter<boolean>();
  constructor(private router: Router) { }

  onClickConfirmAutoPay() {
    this.showAutoDebitSuccess.emit(true);
  }

}
