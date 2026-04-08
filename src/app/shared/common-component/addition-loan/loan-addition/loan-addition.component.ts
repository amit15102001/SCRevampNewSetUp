import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-loan-addition-shared',
  standalone: false,
  templateUrl: './loan-addition.component.html',
  styleUrl: './loan-addition.component.scss',
})
export class LoanAdditionComponent {

  @Output() continueClicked = new EventEmitter<void>();

  onContinue() {
    this.continueClicked.emit();
  }

}
