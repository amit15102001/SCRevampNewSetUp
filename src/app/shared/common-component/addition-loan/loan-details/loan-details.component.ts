import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-details',
  standalone: false,
  templateUrl: './loan-details.component.html',
  styleUrl: './loan-details.component.scss',
})
export class LoanDetailsComponent {

  constructor(
    private router:Router
  ) { }

  click() {
    this.router.navigate(['/post/home']).then(() => {
      window.location.reload();
    });
  }

}
