import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PreLoginRoutingModule } from './pre-login-routing.module';
import { PreLoginComponent } from './pre-login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VerifyMpinComponent } from './pages/verify-mpin/verify-mpin.component';
import { SetupMpinComponent } from './pages/setup-mpin/setup-mpin.component';
import { MpinLoginComponent } from './pages/mpin-login/mpin-login.component';
import { PremiumReceiptComponent } from './pages/premium-receipt/premium-receipt.component';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { PreloginLoginComponent } from './pages/prelogin-login/prelogin-login.component';
import { SharedModuleModule } from '../shared/shared-module.module';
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
import { VerifyOptModule } from '../shared/common-component/verify-otp/verify-opt.module';
import { TdsCertificateComponent } from './pages/tds-certificate/tds-certificate.component';
import { PremiumCertificateComponent } from './pages/premium-certificate/premium-certificate.component';
import { UnitStatementComponent } from './pages/unit-statement/unit-statement.component';
import { ClaimTrackerComponent } from './pages/claim-tracker/claim-tracker.component';
import { AcknowledgementComponent } from './pages/acknowledgement/acknowledgement.component';
import { CoePreComponent } from './pages/coe-pre/coe-pre.component';
import { PolicyDocumentComponent } from './pages/policy-document/policy-document.component';
import { ContactUsPreComponent } from './pages/contact-us-pre/contact-us-pre.component';
import { PreProposalDocumentUploadComponent } from './pages/proposal-tracker/pre-proposal-document-upload/pre-proposal-document-upload.component';
import { PreProposalListPageComponent } from './pages/proposal-tracker/pre-proposal-list-page/pre-proposal-list-page.component';
import { PreProposalTrackerInputComponent } from './pages/proposal-tracker/pre-proposal-tracker-input/pre-proposal-tracker-input.component';
import { PreProposalTrackingComponent } from './pages/proposal-tracker/pre-proposal-tracking/pre-proposal-tracking.component';
import { BasePreComponent } from './pages/base-pre/base-pre.component';
import { PreRenewalPremiumComponent } from './pages/pre-renewal-premium/pre-renewal-premium.component';
import { ProductsModule } from '../products/products.module';
import { AbrRiderComponent } from './pages/abr-rider/abr-rider.component';
import { AbrStatusComponent } from './pages/abr-status/abr-status.component';
import { LoanRepaymentPreComponent } from './pages/loan-repayment-pre/loan-repayment-pre.component';
import { PreTrackLoanComponent } from './pages/pre-track-loan/pre-track-loan.component';
import { PreTransactionStatusComponent } from './pages/pre-transaction-status/pre-transaction-status.component';
import { FeedbackFormComponent } from './pages/feedback-form/feedback-form.component';
import { EnterMpinComponent } from './pages/enter-mpin/enter-mpin.component';
import { ToolsCalculatorComponent } from './pages/tools-calculator/tools-calculator.component';

@NgModule({
  declarations: [
    PreLoginComponent,
    VerifyMpinComponent,
    SetupMpinComponent,
    MpinLoginComponent,
    PremiumReceiptComponent,
    HomepageComponent,
    PreloginLoginComponent,
    SetMpinComponent,
    SetAutoDebitComponent,
    PrePanUpdateComponent,
    PreEmailUpdateComponent,
    PreAddressUpdateComponent,
    FrequnecyChangesComponent,
    PreUpdatedDebitDateComponent,
    PayPremiumComponent,
    PaymentHistoryComponent,
    PreDeactivateAutoDebitComponent,
    PreFundSwitchComponent,
    TdsCertificateComponent,
    PremiumCertificateComponent,
    UnitStatementComponent,
    ClaimTrackerComponent,
    AcknowledgementComponent,
    CoePreComponent,
    PolicyDocumentComponent,
    PreProposalDocumentUploadComponent,
    PreProposalListPageComponent,
    PreProposalTrackerInputComponent,
    PreProposalTrackingComponent,
    BasePreComponent,
    ContactUsPreComponent,
    PreRenewalPremiumComponent,
    AbrStatusComponent,
    AbrRiderComponent,
    LoanRepaymentPreComponent,
    PreTrackLoanComponent,
    PreTransactionStatusComponent,
    FeedbackFormComponent,
    EnterMpinComponent,
    ToolsCalculatorComponent
  ],
  imports: [
    CommonModule,
    PreLoginRoutingModule,
    ReactiveFormsModule,
    SharedModuleModule,
    VerifyOptModule,
    FormsModule,
    ProductsModule
  ]
})
export class PreLoginModule { }
