import { Component } from '@angular/core';

@Component({
  selector: 'app-pre-address-update',
  standalone: false,
  templateUrl: './pre-address-update.component.html',
  styleUrl: './pre-address-update.component.scss',
})
export class PreAddressUpdateComponent {
  isShow: boolean = false;
  showEKYCAddress: boolean = false;
  showResidenceAddress: boolean = false;
  showSuccessAddress: boolean = false;
  constructor() { }
  navigateToPremiumReceiptDownload() {
    this.isShow = true;
    this.showEKYCAddress = false;
    this.showResidenceAddress = false;
    this.showSuccessAddress = false;
  }

  onshowEKYCAddress(event: boolean) {
    this.isShow = false;              // hide page2
    this.showEKYCAddress = event;  // show page3 (true expected)
    this.showResidenceAddress = false;
    this.showSuccessAddress = false;
  }

  onshowResidenceAddress(event: boolean) {
    this.isShow = false;              // hide page2
    this.showEKYCAddress = false;  // show page3 (true expected)
    this.showResidenceAddress = event;
    this.showSuccessAddress = false;
  }

  onshowSuccessAddress(event: boolean) {
    this.isShow = false;              // hide page2
    this.showEKYCAddress = false;  // show page3 (true expected)
    this.showResidenceAddress = false;
    this.showSuccessAddress = event;
  }
}


