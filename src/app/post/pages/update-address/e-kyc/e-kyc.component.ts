import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-e-kyc',
  standalone: false,
  templateUrl: './e-kyc.component.html',
  styleUrl: './e-kyc.component.scss'
})
export class EKycComponent {
constructor( private router:Router){}

    onClick(){
this.router.navigate(['/post/residence-address']);

  }
}
