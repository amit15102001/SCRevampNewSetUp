import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PolicyLoanComponent } from './policy-loan.component';
import { TrackLoanStatusComponent } from './track-loan-status/track-loan-status.component';
import { PolicyLoanDocumentComponent } from './policy-loan-document/policy-loan-document.component';
import { WitnessDetailsComponent } from './witness-details/witness-details.component';
import { UpdateBankAccountComponent } from './update-bank-account/update-bank-account.component';
import { LoanRequestComponent } from './loan-request/loan-request.component';
import { loanAuthGuard } from '../shared/auth/loan-auth.guard';


const routes: Routes = [{ path: '',
  ////sanidhya campaign loan 20/11/25 commented for campaign insta loan
  // canActivate: [AuthGuard],
  component: PolicyLoanComponent,
   children :[
    {
      path: "",
      component: LoanRequestComponent,
      canActivate: [loanAuthGuard],
       data: { title: 'Avail Policy loan '}
    },
    {
      path: "update-bank-account",
      component: UpdateBankAccountComponent,
      canActivate: [loanAuthGuard],
    data: { title: 'Bank Account Details' },


    },
    {
      path: "witness-details",
      component: WitnessDetailsComponent,
      canActivate: [loanAuthGuard],
          data: { title: 'Witness Details' },

    },
    {
      path: "policy-loan-document",
      component: PolicyLoanDocumentComponent,
      canActivate: [loanAuthGuard],
          data: { title: 'Policy Loan Document' },

    },
    // {
    //   path: "E-sign-Protean",
    //   component: ProteanEsignComponent,
    //   // canActivate: [loanAuthGardGuard]
    // },
    {
      path: "track-policy-loan",
      component: TrackLoanStatusComponent,
          data: { title: 'Loan Tracker' },

    },
    {
      path: '**', redirectTo: ''
    }
   ]},
   
        
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PolicyLoanRoutingModule { }
