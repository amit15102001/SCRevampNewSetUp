import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-residence-address',
  standalone: false,
  templateUrl: './residence-address.component.html',
  styleUrl: './residence-address.component.scss'
})
export class ResidenceAddressComponent {
  constructor(private router: Router) { }

  onClick() {
    this.router.navigate(['/post/address-success']);
  }
}
