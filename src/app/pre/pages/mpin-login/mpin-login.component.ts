import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mpin-login',
  standalone: false,
  templateUrl: './mpin-login.component.html',
  styleUrl: './mpin-login.component.scss'
})
export class MpinLoginComponent {

  constructor(private router: Router) { }

  gotohome() {
    this.router.navigate(['post/home']);
  }
}
