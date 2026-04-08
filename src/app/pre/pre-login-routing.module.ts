import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PreLoginComponent } from './pre-login.component';
import { VerifyMpinComponent } from './pages/verify-mpin/verify-mpin.component';
import { SetupMpinComponent } from './pages/setup-mpin/setup-mpin.component';
import { MpinLoginComponent } from './pages/mpin-login/mpin-login.component';
import { PremiumReceiptComponent } from './pages/premium-receipt/premium-receipt.component';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { PreloginLoginComponent } from './pages/prelogin-login/prelogin-login.component';
import { SetMpinComponent } from './pages/set-mpin/set-mpin.component';
import { SetAutoDebitComponent } from './pages/set-auto-debit/set-auto-debit.component';
import { PrePanUpdateComponent } from './pages/pre-pan-update/pre-pan-update.component';
import { PreEmailUpdateComponent } from './pages/pre-email-update/pre-email-update.component';
import { PreAddressUpdateComponent } from './pages/pre-address-update/pre-address-update.component';
import { FrequnecyChangesComponent } from './pages/frequnecy-changes/frequnecy-changes.component';
import { PreUpdatedDebitDateComponent } from './pages/pre-updated-debit-date/pre-updated-debit-date.component';
import { PayPremiumComponent } from './pages/pay-premium/pay-premium.component';
import { PaymentHistoryComponent } from './pages/payment-history/payment-history.component';
import { PreDeactivateAutoDebitComponent } from './pages/pre-deactivate-auto-debit/pre-deactivate-auto-debit.component';
import { PreFundSwitchComponent } from './pages/pre-fund-switch/pre-fund-switch.component';
import { TdsCertificateComponent } from './pages/tds-certificate/tds-certificate.component';
import { PremiumCertificateComponent } from './pages/premium-certificate/premium-certificate.component';
import { UnitStatementComponent } from './pages/unit-statement/unit-statement.component';
import { ClaimTrackerComponent } from './pages/claim-tracker/claim-tracker.component';
import { AcknowledgementComponent } from './pages/acknowledgement/acknowledgement.component';
import { CoePreComponent } from './pages/coe-pre/coe-pre.component';
import { PolicyDocumentComponent } from './pages/policy-document/policy-document.component';
import { PreProposalTrackerComponent } from './pages/proposal-tracker/pre-proposal-tracker/pre-proposal-tracker.component';
import { ContactUsPreComponent } from './pages/contact-us-pre/contact-us-pre.component';
import { PreProposalDocumentUploadComponent } from './pages/proposal-tracker/pre-proposal-document-upload/pre-proposal-document-upload.component';
import { PreProposalListPageComponent } from './pages/proposal-tracker/pre-proposal-list-page/pre-proposal-list-page.component';
import { PreProposalTrackerInputComponent } from './pages/proposal-tracker/pre-proposal-tracker-input/pre-proposal-tracker-input.component';
import { PreProposalTrackingComponent } from './pages/proposal-tracker/pre-proposal-tracking/pre-proposal-tracking.component';
import { PreRenewalPremiumComponent } from './pages/pre-renewal-premium/pre-renewal-premium.component';
import { AbrRiderComponent } from './pages/abr-rider/abr-rider.component';
import { AbrStatusComponent } from './pages/abr-status/abr-status.component';
import { LoanRepaymentPreComponent } from './pages/loan-repayment-pre/loan-repayment-pre.component';
import { EsignLinkRedirectComponent } from '../shared/common-component/esign-link-redirect/esign-link-redirect.component';
import { PreTrackLoanComponent } from './pages/pre-track-loan/pre-track-loan.component';
import { PreTransactionStatusComponent } from './pages/pre-transaction-status/pre-transaction-status.component';
import { EnterMpinComponent } from './pages/enter-mpin/enter-mpin.component';
import { mobileOnlyGuard } from '../shared/auth/mobile-only.guard';
import { ToolsCalculatorComponent } from './pages/tools-calculator/tools-calculator.component';
const routes: Routes = [
  {
    path: '',
    component: PreLoginComponent,
    children: [
      {
        path: '',
        component: HomepageComponent,
      },
      {
        path: 'loginpre',
        component: PreloginLoginComponent,
        data: { title: 'Login' },
      },

      {
        path: 'verify-mpin',
        component: VerifyMpinComponent,
      },
      {
        path: 'setup-mpin',
        component: SetupMpinComponent,
        data: { title: 'Login' },
        canActivate: [mobileOnlyGuard],
      },
      {
        path: 'mpin-login',
        component: MpinLoginComponent,
      },
      {
        path: 'Premium-Receipt',
        component: PremiumReceiptComponent,
        data: { title: 'Premium receipt' },
      },
      {
        path: 'set-mpin',
        component: SetMpinComponent,
        data: { title: 'Login' },
        canActivate: [mobileOnlyGuard],
      },

      {
        path: 'set-auto-debit',
        component: SetAutoDebitComponent,
        data: { title: 'Set Auto Debit' },
      },

      {
        path: 'update-pan',
        component: PrePanUpdateComponent,
        data: { title: 'Update PAN' },
      },
      {
        path: 'update-email',
        component: PreEmailUpdateComponent,
        data: { title: 'Update email' },
      },

      {
        path: 'update-address',
        component: PreAddressUpdateComponent,
        data: { title: 'Update Address' },
      },

      {
        path: 'payment-frequency',
        component: FrequnecyChangesComponent,
        data: { title: 'Payment Frequency Change' },
      },

      {
        path: 'update-debit-date',
        component: PreUpdatedDebitDateComponent,
        data: { title: 'Update Preferred Hit Date' },
      },
      {
        path: 'pay-renewal',
        component: PayPremiumComponent,
        data: { title: 'Pay Premium' },
      },
      {
        path: 'payment-history',
        component: PaymentHistoryComponent,
        data: { title: 'Payment History' },
      },
      {
        path: 'deactivate-auto-pay',
        component: PreDeactivateAutoDebitComponent,
        data: { title: 'Deactivate Auto Pay' },
      },
      {
        path: 'fund-switch',
        component: PreFundSwitchComponent,
        data: { title: 'Fund Switch' },
      },
      {
        path: 'tds-certificate',
        component: TdsCertificateComponent,
        data: { title: 'TDS Certificate' },
      },
      {
        path: 'premium-certificate',
        component: PremiumCertificateComponent,
        data: { title: 'Premium Certificate' },
      },
      {
        path: 'unit-statement',
        component: UnitStatementComponent,
        data: { title: 'Fund Statement' },
      },
      {
        path: 'claim-tracker',
        component: ClaimTrackerComponent,
        data: { title: 'Claims Tracker' },
      },
      {
        path: 'acknowledgement',
        component: AcknowledgementComponent,
        data: { title: 'Payment Confirmation' },
      },
      {
        path: 'certificate-of-existence',
        component: CoePreComponent,
        data: { title: 'Life Certificate' },
      },
      {
        path: 'policy-document',
        component: PolicyDocumentComponent,
        data: { title: 'Policy Document' },
      },
      {
        path: 'renewal-premium-receipt',
        component: PreRenewalPremiumComponent,
        data: { title: 'Renewal Receipt' },
      },
      {
        path: 'contact-us',
        component: ContactUsPreComponent,
        data: { title: 'Contact Us' },
      },
      {
        path: 'proposal-list',
        component: PreProposalListPageComponent,
          data: { title: 'Proposal Summary' },
      },
      {
        path: 'proposal-tracker',
        component: PreProposalTrackerInputComponent,
        data: { title: 'Proposal Tracker' },
      },
      {
        path: 'proposal-tracking',
        component: PreProposalTrackingComponent,
          data: { title: 'Proposal Tracking Details' },
      },
      {
        path: 'proposal-document-upload',
        component: PreProposalDocumentUploadComponent,
        data: { title: 'Proposal Document Upload' },
      },
      {
        path: 'abr-Rider',
        component: AbrRiderComponent,
        data: { title: 'ABR-Rider' },
      },
      {
        path: 'track-abr',
        component: AbrStatusComponent,
        data: { title: 'Track Rider' },
      },
      {
        path: 'online-loan-repayment',
        component: LoanRepaymentPreComponent,
        data: { title: 'Loan Repayment' },
      },
      {
        path: 'bi',
        loadChildren: () =>
          import('./../products/products.module').then((m) => m.ProductsModule),
      },

      {
        path: 'esign-link',
        component: EsignLinkRedirectComponent,
      },
      {
        path: 'track-loan',
        component: PreTrackLoanComponent,
        data: { title: 'Loan Tracker' },
      },
      {
        path: 'transaction-status',
        component: PreTransactionStatusComponent,
        data: { title: 'transaction-status' },
      },
      {
        path: 'enter-mpin',
        component: EnterMpinComponent,
        canActivate: [mobileOnlyGuard],
         data: { title: 'Login' },
      },
      {
        path: 'tools-and-calculator',
        component: ToolsCalculatorComponent,
        data: { title: 'Tools & Calculators' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PreLoginRoutingModule {}
