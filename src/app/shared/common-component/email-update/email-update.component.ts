import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-email-update',
  standalone: false,
  templateUrl: './email-update.component.html',
  styleUrl: './email-update.component.scss',
})
export class EmailUpdateComponent {
  @Input() personalData: any = {
    custMobile: "",
    custEmail: "",
    customerId: "",
    customerName: "",
    loginType: "",
    policyNumber: "",
    otp: "",
  };
  @Output() showNewEmailPage = new EventEmitter<boolean>();
  constructor(private router: Router) { }
  ngOnInit(): void {
    console.log('the personal data is', this.personalData)
  }

  onClick() {
    this.showNewEmailPage.emit(true);
  }
}

