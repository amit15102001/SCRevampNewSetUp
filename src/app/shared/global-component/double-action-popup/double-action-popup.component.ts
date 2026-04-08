import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-double-action-popup',
  standalone: false,
  templateUrl: './double-action-popup.component.html',
  styleUrl: './double-action-popup.component.scss',
})
export class DoubleActionPopupComponent {

  show = false;
  popUpMsgg: any
  action1 = ''
  action2 = ''
  nextAction: any;
  constructor() { }

  @Output() nextAction1 = new EventEmitter();
  @Output() nextAction2 = new EventEmitter();

  ngOnInit(): void {
  }

  firstAction() {
    if (this.action1 == 'Cancel') {
      // window.location.reload();
    }
    this.show = false;
    this.nextAction1.emit()
  }
  secondAction() {
    this.show = false;
    this.nextAction2.emit()
  }
}
