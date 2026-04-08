import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-loan-upgrade',
  standalone: false,
  templateUrl: './loan-upgrade.component.html',
  styleUrl: './loan-upgrade.component.scss',
})
export class LoanUpgradeComponent {

  @Output() detailsClicked = new EventEmitter<void>();

  onGetDetails() {
    this.detailsClicked.emit();
  }

}
