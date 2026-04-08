import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-loan-overview',
  standalone: false,
  templateUrl: './loan-overview.component.html',
  styleUrl: './loan-overview.component.scss',
})
export class LoanOverviewComponent {

  @Output() applyClicked = new EventEmitter<void>();

  onApplyNow() {
    this.applyClicked.emit();
  }

}
