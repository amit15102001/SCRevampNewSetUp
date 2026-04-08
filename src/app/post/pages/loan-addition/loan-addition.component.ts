import { Component } from '@angular/core';

@Component({
  selector: 'app-loan-addition',
  standalone: false,
  templateUrl: './loan-addition.component.html',
  styleUrl: './loan-addition.component.scss',
})
export class LoanAdditionComponent {

  step = 1;

  nextStep() {
    this.step++;
  }

}
