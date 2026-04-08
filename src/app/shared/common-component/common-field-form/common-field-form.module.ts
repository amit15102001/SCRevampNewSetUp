import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonFieldFormComponent } from './common-field-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CaptchaModule } from '../captcha/captcha.module';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    CaptchaModule
  ],
  exports: []
})
export class CommonFieldFormModule { }
