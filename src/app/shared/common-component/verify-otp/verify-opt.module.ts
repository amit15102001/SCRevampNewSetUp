import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VerifyOtpComponent } from './verify-otp.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { IonInputOtpValueAccessorDirective } from '../../utils/ion-input-otp.directive';
import { MaskContactPipe } from '../../utils/mask-mobile.pipe';



@NgModule({
  declarations: [VerifyOtpComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    IonInputOtpValueAccessorDirective,
    MaskContactPipe
  ],
  exports:[VerifyOtpComponent]
})
export class VerifyOptModule { }
