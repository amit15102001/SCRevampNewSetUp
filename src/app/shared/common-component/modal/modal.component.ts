import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: false,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
 @Input() header: any = '';
  @Input() mainContent: any = '';
  @Output() onCloseModal = new EventEmitter<any>();
  
  submitBtnName: any = 'OK';

  constructor() { }

  ngOnInit(): void {
  }

  closeModal() {    
    this.onCloseModal.emit();
  }

}
