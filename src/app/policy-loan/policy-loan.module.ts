import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PolicyLoanRoutingModule } from './policy-loan-routing.module';
import { PolicyLoanComponent } from './policy-loan.component';
import { HeaderTagComponent } from './header-tag/header-tag.component';
import { LoanRequestComponent } from './loan-request/loan-request.component';
import { PolicyLoanDocumentComponent } from './policy-loan-document/policy-loan-document.component';
import { TrackLoanStatusComponent } from './track-loan-status/track-loan-status.component';
import { UpdateBankAccountComponent } from './update-bank-account/update-bank-account.component';
import { WitnessDetailsComponent } from './witness-details/witness-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModuleModule } from '../shared/shared-module.module';



@NgModule({
  declarations: [
    PolicyLoanComponent,
    WitnessDetailsComponent,
    LoanRequestComponent,
    PolicyLoanDocumentComponent,
    UpdateBankAccountComponent,
    HeaderTagComponent,
    TrackLoanStatusComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PolicyLoanRoutingModule,
    SharedModuleModule
  ]
})
export class PolicyLoanModule { }
