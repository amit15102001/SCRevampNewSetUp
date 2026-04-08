import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MpinSuccessComponent } from './shared/common-component/mpin-success/mpin-success.component';
import { VerifyOtpComponent } from './shared/global-component/verify-otp/verify-otp.component';
import { AuthGuard } from './shared/auth/auth.guard';

const routes: Routes = [
  { path: '', loadChildren: () => import('./pre/pre-login.module').then(m => m.PreLoginModule) },
  { path: 'verify-otp', component: VerifyOtpComponent },
  { path: 'mpin-success', component: MpinSuccessComponent , data: { title: "Login" } },
  { path: 'post', canActivate: [AuthGuard], loadChildren: () => import('./post/post-login.module').then(m => m.PostLoginModule) },
  { path: 'campaign', loadChildren: () => import('./campaign/campaign.module').then(m => m.CampaignModule) },
  { path: 'chatbot', loadChildren: () => import('./chatbot/chatbot.module').then(m => m.ChatbotModule) },
  { path: 'policy-loan', loadChildren: () => import('./policy-loan/policy-loan.module').then(m => m.PolicyLoanModule) },
  { path: 'tools-and-calculators', loadChildren: () => import('./tools-and-calculators/tools-and-calculators.module').then(m => m.ToolsAndCalculatorsModule) },
  { path: '**', loadChildren: () => import('./pre/pre-login.module').then(m => m.PreLoginModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
  }),
    // RouterModule.forRoot(routes, { useHash: true})
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
