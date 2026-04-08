import { Component } from '@angular/core';

@Component({
  selector: 'app-otp-model',
  standalone: false,
  templateUrl: './otp-model.component.html',
  styleUrl: './otp-model.component.scss',
})
export class OtpModelComponent {
isModalVisible: boolean = false; // For nationality modal visibility
  isOtpModalVisible: boolean = false; // For OTP modal visibility

  constructor() { }

  ngOnInit(): void {
    console.log("OtpModalComponent");
    
   }

   opennationalitymodal(){
    this.isModalVisible = true;
   }

  // Open the OTP modal
  openOtpModal() {
    this.isOtpModalVisible = true;
        this.isModalVisible = false;
  }

  // Close all modals
  closeModal() {
    this.isModalVisible = false;
  }

  // Close OTP modal
  closeOtpModal() {
    this.isOtpModalVisible = false;
  }

  // Handle the continue button
  continue() {
    console.log('OTP verification completed.');
    this.closeOtpModal();  // Close OTP modal after continue
  }
}

