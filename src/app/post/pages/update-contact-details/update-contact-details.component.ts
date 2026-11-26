import { Component, OnInit } from '@angular/core';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import moment from 'moment';

@Component({
  selector: 'app-update-contact-details',
  standalone: false,
  templateUrl: './update-contact-details.component.html',
  styleUrl: './update-contact-details.component.scss',
})
export class UpdateContactDetailsComponent implements OnInit{
    personalData: any;


    constructor(private sessionStorageService: SessionStorageService){}

    ngOnInit(): void {
    
 this.personalData = {
      custMobile: this.sessionStorageService.getCustomerMobile(),
      custEmail: this.sessionStorageService.getCustomerEmail(),
      customerId: this.sessionStorageService.getCustomerId(),
      customerName: this.sessionStorageService.getHolderName(),
      currentPAN: "",
      PolicyNumber: this.sessionStorageService.getSinglePolicyNo(),
      dob: moment(
        this.sessionStorageService.getCustomerDOB(),
        "DD-MM-YYYY",
      ).format("MM/DD/YYYY"),
      loginType: "post",
    };

    }
}
