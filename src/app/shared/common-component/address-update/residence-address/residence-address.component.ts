import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-residence-address',
  standalone: false,
  templateUrl: './residence-address.component.html',
  styleUrl: './residence-address.component.scss',
})
export class ResidenceAddressComponent {
 @Output() showSuccessAddress = new EventEmitter<boolean>();
  constructor( private router:Router){}

    onClick(){
      this.showSuccessAddress.emit(true);
    }

}


