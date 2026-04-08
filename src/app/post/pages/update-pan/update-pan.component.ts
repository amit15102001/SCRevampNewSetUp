import { Component } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-update-pan',
  standalone: false,
  templateUrl: './update-pan.component.html',
  styleUrl: './update-pan.component.scss',
})
export class UpdatePanComponent {
  personalData: any;
  showPanSuccess: boolean = false;
  showPanSuccessMSG: any;

  constructor(private sessionStorageService: SessionStorageService) { }
  ngOnInit(): void { 
    // const customerDetails = this.sessionStorageService.getCustomerDetails();

    var panStatusObj: any = this.sessionStorageService.getCustomerPANStatus();
    console.log('this.sessionStorageService.getCustomerPAN()', this.sessionStorageService.getCustomerDOB())
    // pass required data to shared component of Email Update
    this.personalData = {
      custMobile: this.sessionStorageService.getCustomerMobile(),
      custEmail: this.sessionStorageService.getCustomerEmail(),
      customerId: this.sessionStorageService.getCustomerId(),
      customerName: this.sessionStorageService.getHolderName(),
      policyNumber: this.sessionStorageService.getSinglePolicyNo(),
      currentPAN: this.sessionStorageService.getCustomerPAN(),
      loginType: 'post',
      panstatus: panStatusObj.panstatus,
      aadharStatus: panStatusObj.aadhaarstatus,
      dob: this.sessionStorageService.getCustomerDOB(),
    };
  }

  onShowPanSuccess(event: boolean) {
    this.showPanSuccess = event; // show page4
  }

  onShowPanSuccessMSG(event: any) {
    this.showPanSuccessMSG = event; // show page4
    console.log('showPanSuccessMSG', this.showPanSuccessMSG)
  }
}
