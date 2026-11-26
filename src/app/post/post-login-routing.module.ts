import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostLoginComponent } from './post-login.component';
import { PostLoginHomeComponent } from './pages/post-login-home/post-login-home.component';
import { SetAutoDebitComponent } from './pages/set-auto-debit/set-auto-debit.component';
import { PaymentFrequencyComponent } from './pages/payment-frequency/payment-frequency.component';
import { PremiumReceiptDownloadComponent } from './pages/premium-receipt-download/premium-receipt-download.component';
import { PayPremiumComponent } from './pages/pay-renewal/pay-premium/pay-premium.component';
import { AutoPayDetailsComponent } from './pages/pay-renewal/auto-pay-details/auto-pay-details.component';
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
import { BonusDetailsComponent } from './pages/bonus-details/bonus-details.component';
import { FundValueComponent } from './pages/fund-value/fund-value.component';
import { PartialWithdrawalComponent } from './pages/partial-withdrawal/partial-withdrawal.component';
import { CoePostComponent } from './pages/coe-post/coe-post.component';
import { UpdatePreferredDebitDateComponent } from './pages/update-preferred-debit-date/update-preferred-debit-date.component';
import { SuccessDebitDateComponent } from './pages/update-preferred-debit-date/success-debit-date/success-debit-date.component';
import { AutoDebitDeactivateComponent } from './pages/auto-debit-deactivate/auto-debit-deactivate.component';
import { FundSwitchPostComponent } from './pages/fund-switch-post/fund-switch-post.component';
import { PaymentHistoryComponent } from './pages/payment-history/payment-history.component';
import { LoanQuoteComponent } from './pages/loan-quote/loan-quote.component';
import { ClaimTrackerComponent } from './pages/claim-tracker/claim-tracker.component';
import { AddressListComponent } from './pages/address-list/address-list.component';
import { TdsCertificateComponent } from './pages/tds-certificate/tds-certificate.component';
import { UnclaimedDetailsComponent } from './pages/unclaimed-details/unclaimed-details.component';
import { UnitStatementComponent } from './pages/unit-statement/unit-statement.component';
import { FundRedirectionComponent } from './pages/fund-redirection/fund-redirection.component';
import { PremiumCertificateComponent } from './pages/premium-certificate/premium-certificate.component';
import { AcknowledgementComponent } from './pages/acknowledgement/acknowledgement.component';
import { ChangeMpinComponent } from './pages/change-mpin/change-mpin.component';
import { QueriesAndComplaintsComponent } from './pages/queries-and-complaints/queries-and-complaints.component';
import { PersonalDetailsComponent } from './pages/personal-details/personal-details.component';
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
import { LtrUploadDocumentComponent } from '../shared/common-component/lapsed-terminated-request/ltr-upload-document/ltr-upload-document.component';
import { PostRenewalPremiumComponent } from './pages/post-renewal-premium/post-renewal-premium.component';
import { AuthGuard } from '../shared/auth/auth.guard';
import { PaisaGenieComponent } from './pages/paisa-genie/paisa-genie.component';
import { PolicyHolderGuideComponent } from './pages/policy-holder-guide/policy-holder-guide.component';
import { NotificationComponent } from './pages/notification/notification.component';
import { LoanRepaymentPostComponent } from './pages/loan-repayment-post/loan-repayment-post.component';
import { EsignLinkRedirectComponent } from '../shared/common-component/esign-link-redirect/esign-link-redirect.component';
import { PostTransactionStatusComponent } from './pages/post-transaction-status/post-transaction-status.component';
import { TransactPageComponent } from './pages/transact-page/transact-page.component';
import { NomineeDetailsComponent } from './pages/nominee-details/nominee-details.component';
import { UpdateNomineeComponent } from './pages/nominee-details/update-nominee/update-nominee.component';
import { LoanLedgerComponent } from './pages/loan-ledger/loan-ledger.component';
import { TransactionsComponent } from '../shared/common-component/loan-ledger/transactions/transactions.component';
import { LoanAdditionComponent } from './pages/loan-addition/loan-addition.component';
import { ToolCalculatorPostComponent } from './pages/tool-calculator-post/tool-calculator-post.component';

const routes: Routes = [
  {
    path: '',
    component: PostLoginComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: PostLoginHomeComponent },
      {
        path: 'set-auto-pay',
        component: SetAutoDebitComponent,
        data: { title: 'Set Auto Debit' },
      },
      {
        path: 'update-frequency',
        component: PaymentFrequencyComponent,
        data: { title: 'Frequency Change' },
      },
      { path: 'receipt-download', component: PremiumReceiptDownloadComponent },
      {
        path: 'update-debit-date',
        component: UpdatePreferredDebitDateComponent,
        data: { title: 'Update Debit Date' },
      },
      {
        path: 'pay-renewal',
        component: PayPremiumComponent,
        data: { title: 'Pay Premium' },
      },
      {
        path: 'set-auto-pay',
        component: AutoPayDetailsComponent,
        data: { title: 'Set-Auto-pay' },
      },
      { path: 'premium-confirmation', component: PremiumConfirmationComponent },
      {
        path: 'address-list',
        component: AddressListComponent,
        data: { title: 'Update Address' },
      },
      {
        path: 'update-address',
        component: UpdateAddressComponent,
        data: { title: 'Update Address' },
      },
      {
        path: 'ekyc-address',
        component: EKycComponent,
        data: { title: 'Update Address' },
      },
      {
        path: 'residence-address',
        component: ResidenceAddressComponent,
        data: { title: 'Update Address' },
      },
      { path: 'address-success', component: SuccessUpdatedAddressComponent },
      {
        path: 'update-email',
        component: UpdateEmailComponent,
        data: { title: 'Update Email ID' },
      },
      { path: 'success-email-update', component: SuccessEmailUpdatedComponent },
      {
        path: 'update-bank-account',
        component: BankAccountUpdateComponent,
        data: { title: 'Update Bank' },
      },
      {
        path: 'success-updated-bank',
        component: SuccessUpdatedBankAccComponent,
      },
      {
        path: 'update-pan',
        component: UpdatePanComponent,
        data: { title: 'Update PAN' },
      },
      { path: 'new-pan', component: NewUploadPanComponent },
      { path: 'pan-update', component: SuccessUpdatePanComponent },
      { path: 'success-debit-date', component: SuccessDebitDateComponent },
      {
        path: 'success-set-debit-date',
        component: SuccessSetAutoDebitComponent,
      },
      {
        path: 'success-payment-frequency',
        component: SuccessPaymentFrequencyComponent,
      },
      {
        path: 'my-policy', component: MyPolicyComponent,
        data: { title: 'My Policy' }
      },
      { path: 'milestone', component: MileStoneComponent },
      {
        path: 'bonus-details',
        component: BonusDetailsComponent,
        data: { title: 'View Bonus' },
      },
      {
        path: 'fund-value',
        component: FundValueComponent,
        data: { title: 'Fund Value' },
      },
      {
        path: 'partial-withdrawal-quote',
        component: PartialWithdrawalComponent,
        // data: { title: 'Partial Withdrawal Quote  (Only for ULIP policies)' },
      },
      {
        path: 'certificate-of-existence',
        component: CoePostComponent,
        data: { title: 'Life Certificate' },
      },
      {
        path: 'deactivate-auto-pay',
        component: AutoDebitDeactivateComponent,
        data: { title: 'Deactivate Mandate' },
      },
      {
        path: 'fund-switch',
        component: FundSwitchPostComponent,
        data: { title: 'Fund Switch' },
      },
      {
        path: 'payment-history',
        component: PaymentHistoryComponent,
        data: { title: 'Payment History' },
      },
      {
        path: 'loan-quote',
        component: LoanQuoteComponent,
        data: { title: 'Loan Quote' },
      },
      {
        path: 'claim-tracker',
        component: ClaimTrackerComponent,
        data: { title: 'Claims Tracker' },
      },
      {
        path: 'tds-certificate',
        component: TdsCertificateComponent,
        data: { title: 'TDS Certificate' },
      },
      {
        path: 'unclaimed-details',
        component: UnclaimedDetailsComponent,
        data: { title: 'Unclaimed Amount' },
      },
      {
        path: 'unit-statement',
        component: UnitStatementComponent,
        data: { title: 'Fund Statement' },
      },
      {
        path: 'fund-redirection',
        component: FundRedirectionComponent,
        data: { title: 'Fund Redirection' },
      },
      {
        path: 'premium-certificate',
        component: PremiumCertificateComponent,
        data: { title: 'Premium Certificate' },
      },
      {
        path: 'acknowledgement',
        component: AcknowledgementComponent,
        data: { title: 'Payment Confirmation' },
      },
      {
        path: 'change-mpin',
        component: ChangeMpinComponent,
        data: { title: 'Change Mpin' },
      },
      {
        path: 'queries-and-complaints',
        component: QueriesAndComplaintsComponent,
        data: { title: 'Queries and Feedback' },
      },
      {
        path: 'personal-details',
        component: PersonalDetailsComponent,
        data: { title: 'Personal Details' },
      },
      {
        path: 'refer-friend',
        component: ReferAFriendComponent,
        data: { title: 'Refer a Friend' },
      },
      {
        path: 'policy-document',
        component: PolicyDocumentComponent,
        data: { title: 'Policy Document' },
      },
      {
        path: 'renewal-premium-receipt',
        component: PostRenewalPremiumComponent,
        data: { title: 'Renewal Receipt' },
      },
      {
        path: 'connect-with-advisor',
        component: ContactUsPostComponent,
        data: { title: 'Contact Us' },
      },
      {
        path: 'online-revival-declaration',
        component: DghComponent,
        data: { title: 'Online Revival Declaration' },
      },
      {
        path: 'online-revival-quotation',
        component: OnlineRevivalComponent,
        data: { title: 'Online Revival' },
      },
      {
        path: 'proposal-list',
        component: ProposalTrackerComponent,
        data: { title: 'Proposal Tracker' },
      },
      {
        path: 'proposal-tracking',
        component: PostProposalTrackingComponent,
        data: { title: 'Proposal Details' },
      },

      {
        path: 'proposal-document-upload',
        component: PostProposalDocumentUploadComponent,
        data: { title: 'Proposal Document Upload' },
      },
      {
        path: 'track-your-service-request',
        component: ServiceTrackerComponent,
        data: { title: 'Service Tracker' },
      },
      {
        path: 'LTR-request',
        component: LtrRequestComponent,
        data: { title: 'Lapse Refund ' },
      },
      {
        path: 'LTR-document-upload',
        component: LtrUploadDocumentComponent,
        data: { title: 'Lapsed Terminated Refund Request' },
      },
      {
        path: 'paisa-genie',
        component: PaisaGenieComponent,
      },
      {
        path: 'policy-holder-guide',
        component: PolicyHolderGuideComponent,
      },
      {
        path: 'abr-rider',
        loadChildren: () =>
          import('../abr/abr.module').then((m) => m.AbrModule),
        data: { loginType: 'post' },
      },
      {
        path: "notifications",
        component: NotificationComponent,
        data: { title: 'Notifications' },
      },
      {
        path: 'loan-repayment',
        component: LoanRepaymentPostComponent,
        data: { title: 'Loan Repayment' },
      },
      {
        path: "policy-loan",
        canActivate: [AuthGuard],
        loadChildren: () =>
          import("../policy-loan/policy-loan.module"
          ).then((m) => m.PolicyLoanModule),
      },

      {
        path: "esign-link",
        component: EsignLinkRedirectComponent,
      },
      {
        path: 'transaction-status',
        component: PostTransactionStatusComponent,
        data: { title: 'Transaction-status' },
      },
      {
        path: 'transact-now',
        component: TransactPageComponent,
        data: { title: 'Online Services' },
      },
      {
        path: 'nominee-details',
        component: NomineeDetailsComponent,
        data: { title: 'Update Nominee' },
      },
      {
        path: "update-nominee",
        component: UpdateNomineeComponent,
        data: { title: 'Update Nominee' },
      },
      {
        path: "esign-link",
        component: EsignLinkRedirectComponent,
      },
      {
        path: "bi",
        loadChildren: () =>
          import("./../products/products.module").then((m) => m.ProductsModule),
      },
      {
        path: "loan-ledger",
        component: LoanLedgerComponent,
      },
      {
        path: "transactions",
        component: TransactionsComponent,
      },
      {
        path: "loan-addition",
        component: LoanAdditionComponent,
      },
      {
        path: 'tools-and-calculator',
        component: ToolCalculatorPostComponent,
        data: { title: 'Tools & Calculators' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PostLoginRoutingModule { }
