import { Component, OnInit } from '@angular/core';
import { BasePostComponent } from '../base-post/base-post.component';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-bank-account-update',
  standalone: false,
  templateUrl: './bank-account-update.component.html',
  styleUrl: './bank-account-update.component.scss',
})
export class BankAccountUpdateComponent extends BasePostComponent implements OnInit {

  contactObj: any;

  constructor(private sessionStorageService: SessionStorageService) {
    super();
  }

  override ngOnInit(): void {
    this.contactObj = {
      email: this.sessionStorageService.getCustomerEmail(),
      mobile: this.sessionStorageService.getCustomerMobile(),
      policyNumber: this.sessionStorageService.getSinglePolicyNo(),
      custID: this.sessionStorageService.getCustomerId(),
      dob: "",
      // email:"Karempore@gmail.com",
      // mobile:"9619346832",
      // policyNumber:"1Q353935804"
    };
  }
}
