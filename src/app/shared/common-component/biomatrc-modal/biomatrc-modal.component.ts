import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-biomatrc-modal',
  standalone: false,
  templateUrl: './biomatrc-modal.component.html',
  styleUrl: './biomatrc-modal.component.scss',
})
export class BiomatrcModalComponent {
@Output() enable = new EventEmitter<void>();
  @Output() disable = new EventEmitter<void>();

  onYes() {
    this.enable.emit();
  }

  onNo() {
    this.disable.emit();
  }
}
