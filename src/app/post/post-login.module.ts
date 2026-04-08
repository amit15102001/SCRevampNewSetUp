import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostLoginRoutingModule } from './post-login-routing.module';
import { PostLoginComponent } from './post-login.component';
import { PostLoginHomeComponent } from './pages/post-login-home/post-login-home.component';
import { SetAutoDebitComponent } from './pages/set-auto-debit/set-auto-debit.component';
import { PaymentFrequencyComponent } from './pages/payment-frequency/payment-frequency.component';
import { PremiumReceiptDownloadComponent } from './pages/premium-receipt-download/premium-receipt-download.component';
import { AutoPayDetailsComponent } from './pages/pay-renewal/auto-pay-details/auto-pay-details.component';
import { PayPremiumComponent } from './pages/pay-renewal/pay-premium/pay-premium.component';
import { PremiumConfirmationComponent } from './pages/pay-renewal/premium-confirmation/premium-confirmation.component';
import { UpdateAddressComponent } from './pages/update-address/update-address.component';
import { EKycComponent } from './pages/update-address/e-kyc/e-kyc.component';
import { ResidenceAddressComponent } from './pages/update-address/residence-address/residence-address.component';
import { SuccessUpdatedAddressComponent } from './pages/update-address/success-updated-address/success-updated-address.component';
import { UpdateEmailComponent } from './pages/update-email/update-email.component';
import { SuccessEmailUpdatedComponent } from './pages/update-email/success-email-updated/success-email-updated.component';
import { BankAccountUpdateComponent } from './pages/bank-account-update/bank-account-update.component';
import { SuccessUpdatedBankAccComponent } from './pages/bank-account-update/success-updated-bank-acc/success-updated-bank-acc.component';
import { UpdatePanComponent } from './pages/update-pan/update-pan.component';
import { NewUploadPanComponent } from './pages/update-pan/new-upload-pan/new-upload-pan.component';
import { SuccessUpdatePanComponent } from './pages/update-pan/success-update-pan/success-update-pan.component';
import { SuccessSetAutoDebitComponent } from './pages/set-auto-debit/success-set-auto-debit/success-set-auto-debit.component';
import { SuccessPaymentFrequencyComponent } from './pages/payment-frequency/success-payment-frequency/success-payment-frequency.component';
import { MyPolicyComponent } from './pages/my-policy/my-policy.component';
import { MileStoneComponent } from './pages/mile-stone/mile-stone.component';
import { UpdateSuccessComponent } from './pages/update-success/update-success.component';
import { SharedModuleModule } from '../shared/shared-module.module';
import { FundValueComponent } from './pages/fund-value/fund-value.component';
import { BonusDetailsComponent } from './pages/bonus-details/bonus-details.component';
import { PartialWithdrawalComponent } from './pages/partial-withdrawal/partial-withdrawal.component';
import { BasePostComponent } from './pages/base-post/base-post.component';
import { CoePostComponent } from './pages/coe-post/coe-post.component';
import { UpdatePreferredDebitDateComponent } from './pages/update-preferred-debit-date/update-preferred-debit-date.component';
import { AutoDebitDeactivateComponent } from './pages/auto-debit-deactivate/auto-debit-deactivate.component';
import { FundSwitchPostComponent } from './pages/fund-switch-post/fund-switch-post.component';
import { PaymentHistoryComponent } from './pages/payment-history/payment-history.component';
import { LoanQuoteComponent } from './pages/loan-quote/loan-quote.component';
import { ClaimTrackerComponent } from './pages/claim-tracker/claim-tracker.component';
import { TdsCertificateComponent } from './pages/tds-certificate/tds-certificate.component';
import { PremiumCertificateComponent } from './pages/premium-certificate/premium-certificate.component';
import { UnclaimedDetailsComponent } from './pages/unclaimed-details/unclaimed-details.component';
import { UnitStatementComponent } from './pages/unit-statement/unit-statement.component';
import { FundRedirectionComponent } from './pages/fund-redirection/fund-redirection.component';
import { AcknowledgementComponent } from './pages/acknowledgement/acknowledgement.component';
import { ChangeMpinComponent } from './pages/change-mpin/change-mpin.component';
import { QueriesAndComplaintsComponent } from './pages/queries-and-complaints/queries-and-complaints.component';
import { PersonalDetailsComponent } from './pages/personal-details/personal-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ReferAFriendComponent } from './pages/refer-a-friend/refer-a-friend.component';
import { PolicyDocumentComponent } from './pages/policy-document/policy-document.component';
import { DghComponent } from './pages/online-revival/dgh/dgh.component';
import { ContactUsPostComponent } from './pages/contact-us-post/contact-us-post.component';
import { OnlineRevivalComponent } from './pages/online-revival/revival-quotation/online-revival.component';
import { PostProposalDocumentUploadComponent } from './pages/proposal-tracker/post-proposal-document-upload/post-proposal-document-upload.component';
import { PostProposalTrackingComponent } from './pages/proposal-tracker/post-proposal-tracking/post-proposal-tracking.component';
import { ProposalTrackerComponent } from './pages/proposal-tracker/proposal-list/proposal-tracker.component';
import { ServiceTrackerComponent } from './pages/service-tracker/service-tracker.component';
import { LtrRequestComponent } from './pages/ltr-request/ltr-request.component';
import { PostRenewalPremiumComponent } from './pages/post-renewal-premium/post-renewal-premium.component';
import { PaisaGenieComponent } from './pages/paisa-genie/paisa-genie.component';
import { PolicyHolderGuideComponent } from './pages/policy-holder-guide/policy-holder-guide.component';
import { NotificationComponent } from './pages/notification/notification.component';
import { LoanRepaymentPostComponent } from './pages/loan-repayment-post/loan-repayment-post.component';
import { PostTransactionStatusComponent } from './pages/post-transaction-status/post-transaction-status.component';
import { AbrRiderDropdownComponent } from './pages/abr-rider-dropdown/abr-rider-dropdown.component';
import { TransactPageComponent } from './pages/transact-page/transact-page.component';
import { NomineeDetailsComponent } from './pages/nominee-details/nominee-details.component';
import { UpdateNomineeComponent } from './pages/nominee-details/update-nominee/update-nominee.component';
import { LoanLedgerComponent } from './pages/loan-ledger/loan-ledger.component';
import { LoanAdditionComponent } from './pages/loan-addition/loan-addition.component';
import { ToolCalculatorPostComponent } from './pages/tool-calculator-post/tool-calculator-post.component';

@NgModule({
  declarations: [
    PostLoginComponent,
    PostLoginHomeComponent,
    SetAutoDebitComponent,
    PaymentFrequencyComponent,
    PremiumReceiptDownloadComponent,
    AutoPayDetailsComponent,
    PayPremiumComponent,
    PremiumConfirmationComponent,
    UpdateAddressComponent,
    EKycComponent,
    ResidenceAddressComponent,
    SuccessUpdatedAddressComponent,
    UpdateEmailComponent,
    SuccessEmailUpdatedComponent,
    BankAccountUpdateComponent,
    SuccessUpdatedBankAccComponent,
    UpdatePanComponent,
    NewUploadPanComponent,
    SuccessUpdatePanComponent,
    SuccessSetAutoDebitComponent,
    SuccessPaymentFrequencyComponent,
    MyPolicyComponent,
    MileStoneComponent,
    UpdateSuccessComponent,
    FundValueComponent,
    BonusDetailsComponent,
    PartialWithdrawalComponent,
    BasePostComponent,
    CoePostComponent,
    UpdatePreferredDebitDateComponent,
    AutoDebitDeactivateComponent,
    FundSwitchPostComponent,
    PaymentHistoryComponent,
    LoanQuoteComponent,
    ClaimTrackerComponent,
    TdsCertificateComponent,
    PremiumCertificateComponent,
    UnclaimedDetailsComponent,
    UnitStatementComponent,
    FundRedirectionComponent,
    AcknowledgementComponent,
    ChangeMpinComponent,
    QueriesAndComplaintsComponent,
    PersonalDetailsComponent,
    ReferAFriendComponent,
    PolicyDocumentComponent,
    DghComponent,
    ContactUsPostComponent,
    OnlineRevivalComponent,
    PostProposalDocumentUploadComponent,
    PostProposalTrackingComponent,
    ProposalTrackerComponent,
    ServiceTrackerComponent,
    LtrRequestComponent,
    PostRenewalPremiumComponent,
    NomineeDetailsComponent,
    PolicyHolderGuideComponent,
    PaisaGenieComponent,
    NotificationComponent,
    LoanRepaymentPostComponent,
    PostTransactionStatusComponent,
    AbrRiderDropdownComponent,
    TransactPageComponent,
    UpdateNomineeComponent,
    LoanLedgerComponent,
    LoanAdditionComponent,
    ToolCalculatorPostComponent
  ],
  imports: [
    CommonModule,
    PostLoginRoutingModule,
    SharedModuleModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class PostLoginModule { }
