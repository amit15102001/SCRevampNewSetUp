import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CampaignComponent } from './campaign.component';
import { SetAutoDebitComponent } from '../pre/pages/set-auto-debit/set-auto-debit.component';
import { CampaignBonusStatementComponent } from './pages/campaign-bonus-statement/campaign-bonus-statement.component';
import { CampaignLoanQuoteComponent } from './pages/campaign-loan-quote/campaign-loan-quote.component';
import { ClaimTrackerComponent } from '../pre/pages/claim-tracker/claim-tracker.component';
import { PremiumCertificateComponent } from '../pre/pages/premium-certificate/premium-certificate.component';
import { CampaignSetAutoDeactivateComponent } from './pages/campaign-set-auto-deactivate/campaign-set-auto-deactivate.component';
import { CampaignFrequencyChangeComponent } from './pages/campaign-frequency-change/campaign-frequency-change.component';
import { CampaignUpdatePanComponent } from './pages/campaign-update-pan/campaign-update-pan.component';
import { CampaignUpdateEmailComponent } from './pages/campaign-update-email/campaign-update-email.component';
import { CampaignPaymentHistoryComponent } from './pages/campaign-payment-history/campaign-payment-history.component';
import { CampaignFundRedirectionComponent } from './pages/campaign-fund-redirection/campaign-fund-redirection.component';
import { CampaignOnlineRevivalComponent } from './pages/online-revival/campaign-online-revival/campaign-online-revival.component';
import { DghComponent } from './pages/online-revival/dgh/dgh.component';
import { PayPremiumComponent } from '../pre/pages/pay-premium/pay-premium.component';
import { PolicyDocumentComponent } from '../pre/pages/policy-document/policy-document.component';
import { UnitStatementComponent } from '../pre/pages/unit-statement/unit-statement.component';
import { CampaignFundSwitchComponent } from './pages/campaign-fund-switch/campaign-fund-switch.component';
import { CampaignAbrCisComponent } from './pages/campaign-abr-cis/campaign-abr-cis.component';
import { CampaignAbrRiderDocComponent } from './pages/campaign-abr-rider-doc/campaign-abr-rider-doc.component';
import { CampaignAbrCisRegionalComponent } from './pages/campaign-abr-cis-regional/campaign-abr-cis-regional.component';
import { CampaignCustomerInformationSheetComponent } from './pages/campaign-customer-information-sheet/campaign-customer-information-sheet.component';
import { CampaignGroupCisComponent } from './pages/campaign-group-cis/campaign-group-cis.component';
import { CampaignGroupCisSbComponent } from './pages/campaign-group-cis-sb/campaign-group-cis-sb.component';
import { CampaignBankAccountUpdateComponent } from './pages/campaign-bank-account-update/campaign-bank-account-update.component';
import { CampaignCkycCreationComponent } from './pages/campaign-ckyc-creation/campaign-ckyc-creation.component';
import { AcknowledgementComponent } from '../pre/pages/acknowledgement/acknowledgement.component';
import { CampaignPartialWithdrawalQuoteComponent } from './pages/campaign-partial-withdrawal-quote/campaign-partial-withdrawal-quote.component';
import { RinnrakshaRegionalCisComponent } from './pages/rinnraksha-regional-cis/rinnraksha-regional-cis.component';
import { RinnrakshaRegionalCisDownloadComponent } from './pages/rinnraksha-regional-cis-download/rinnraksha-regional-cis-download.component';
import { CampaignDematRematComponent } from './pages/campaign-demat-remat/campaign-demat-remat.component';
import { CampaignRinrakshaCustomerInformationSheetComponent } from './pages/campaign-rinraksha-customer-information-sheet/campaign-rinraksha-customer-information-sheet.component';
import { CampaignAddressUpdateComponent } from './pages/campaign-address-update/campaign-address-update.component';
import { LoanRepaymentPreComponent } from '../pre/pages/loan-repayment-pre/loan-repayment-pre.component';
import { loanAuthGuard } from '../shared/auth/loan-auth.guard';
import { CampaignAvailLoanComponent } from './pages/campaign-avail-loan/campaign-avail-loan.component';
import { EsignLinkRedirectComponent } from '../shared/common-component/esign-link-redirect/esign-link-redirect.component';
import { TdsCertificateComponent } from '../pre/pages/tds-certificate/tds-certificate.component';
import { WelcomeScsComponent } from './pages/partners/welcome-scs/welcome-scs.component';
import { NpsCornerComponent } from './pages/nps-corner/nps-corner.component';
import { DownloadBiPdfComponent } from './pages/download-bi-pdf/download-bi-pdf.component';
import { CampaignRegionalCisComponent } from './pages/campaign-regional-cis/campaign-regional-cis.component';
import { IntroductionScsComponent } from './pages/partners/introduction-scs/introduction-scs.component';
import { CampaignFundValueComponent } from './pages/campaign-fund-value/campaign-fund-value.component';
import { PreUpdatedDebitDateComponent } from '../pre/pages/pre-updated-debit-date/pre-updated-debit-date.component';
import { OnlineRevivalDghComponent } from './pages/online-revival/online-revival-dgh/online-revival-dgh.component';
import { RenewalPremiumComponent } from '../shared/common-component/download-and-statement/renewal-premium/renewal-premium.component';
import { PreRenewalPremiumComponent } from '../pre/pages/pre-renewal-premium/pre-renewal-premium.component';
import { CampaignPayRenewalComponent } from './pages/campaign-pay-renewal/campaign-pay-renewal.component';
import { CampaignSurrenderQuoteComponent } from './pages/campaign-surrender-quote/campaign-surrender-quote.component';
import { CampaignUpdateContactDetailsComponent } from './pages/campaign-update-contact-details/campaign-update-contact-details.component';

const routes: Routes = [
  {
    path: '',
    component: CampaignComponent,
    children: [
      {
        path: 'set-auto-pay',
        component: SetAutoDebitComponent,
        data: { title: 'Set Auto Debit' },
      },
      {
        path: 'download-ppc',
        component: PremiumCertificateComponent,
        data: { title: 'Premium Certificate' },
      },
      {
        path: 'download-rpr',
        component: PreRenewalPremiumComponent,
        data: { title: 'Renewal Receipt' },
      },
      {
        path: 'pay-renewal',
        component: CampaignPayRenewalComponent,
        data: { title: 'Pay Premium' },
      },
      {
        path: 'download-policy-document',
        component: PolicyDocumentComponent,
        data: { title: 'Policy Document' },
      },
      {
        path: 'unit-statement',
        component: UnitStatementComponent,
        data: { title: 'Fund Statement' },
      },
      {
        path: 'bi',
        loadChildren: () =>
          import('./../products/products.module').then((m) => m.ProductsModule),
      },
      {
        path: 'download-ppa',
        component: AcknowledgementComponent,
        data: { title: 'Payment Confirmation' },
      },
      {
        path: 'tds-certificate',
        component: TdsCertificateComponent,
        data: { title: 'TDS Certificate' },
      },
      {
        path: 'bonus-details',
        component: CampaignBonusStatementComponent,
        data: { title: 'View Bonus' },
      },
      {
        path: 'loan-quote',
        component: CampaignLoanQuoteComponent,
        data: { title: 'Loan Quote' },
      },
      {
        path: 'claim-tracker',
        component: ClaimTrackerComponent,
        data: { title: 'Claims Tracker' },
      },
      {
        path: 'deactivate-auto-pay',
        component: CampaignSetAutoDeactivateComponent,
        data: { title: 'Deactivate Mandate' },
      },
      {
        path: 'update-frequency',
        component: CampaignFrequencyChangeComponent,
        data: { title: 'Frequency Change' },
      },
      {
        path: 'update-pan',
        component: CampaignUpdatePanComponent,
        data: { title: 'Update PAN' },
      },
      {
        path: 'update-email',
        component: CampaignUpdateEmailComponent,
        data: { title: 'Update Email ID' },
      },
      {
        path: 'payment-history',
        component: CampaignPaymentHistoryComponent,
        data: { title: 'Payment History' },
      },
      {
        path: 'fund-redirection',
        component: CampaignFundRedirectionComponent,
        data: { title: 'Fund Redirection' },
      },
      {
        path: 'online-revival',
        component: CampaignOnlineRevivalComponent,
        data: { title: 'Online Revival' },
      },
      {
        path: 'online-revival-declaration',
        component: DghComponent,
        data: { title: 'Online Revival' },
      },
      {
        path: 'online-DGH',
        component: OnlineRevivalDghComponent,
        data: { title: 'Online Declaration' },
      },
      {
        path: 'fund-switch',
        component: CampaignFundSwitchComponent,
        data: { title: 'Fund Switch' },
      },
      {
        path: 'abr-cis',
        component: CampaignAbrCisComponent,
        data: { title: 'ABR CIS' },
      },
      {
        path: 'abr-rider-doc',
        component: CampaignAbrRiderDocComponent,
        data: { title: 'ABR DOC CIS' },
      },
      {
        path: 'abr-cis-regional',
        component: CampaignAbrCisRegionalComponent,
        data: { title: 'ABR CIS Regional' },
      },
      {
        path: 'customer-information-sheet',
        component: CampaignCustomerInformationSheetComponent,
        data: { title: 'Customer Information Sheet' },
      },
      {
        path: 'group-cis',
        component: CampaignGroupCisComponent,
        data: { title: 'Group CIS' },
      },
      {
        path: 'group-cis-sb',
        component: CampaignGroupCisSbComponent,
        data: { title: 'Group CIS SB' },
      },
      {
        path: 'update-bank-account',
        component: CampaignBankAccountUpdateComponent,
        data: { title: 'Update Bank' },
      },
      {
        path: 'ckyc-creation',
        component: CampaignCkycCreationComponent,
        data: { title: 'CKYC Creation' },
      },
      {
        path: 'partial-withdrawal-quote',
        component: CampaignPartialWithdrawalQuoteComponent,
        data: { title: 'Partial Withdrawal' },
      },
      {
        path: 'rinnraksha-regional-cis',
        component: RinnrakshaRegionalCisComponent,
        data: { title: 'Rinn-Raksha Regional Customer Information Sheet' },
      },
      {
        path: 'rinnraksha-regional-cis-r',
        component: RinnrakshaRegionalCisDownloadComponent,
        data: {
          title: 'Rinn-Raksha Regional Download Customer Information Sheet',
        },
      },
      {
        path: 'demat-remat',
        component: CampaignDematRematComponent,
        data: { title: 'Demat Remat' },
      },
      {
        path: 'rinraksha-cis',
        component: CampaignRinrakshaCustomerInformationSheetComponent,
        data: { title: 'Rin Raksha CIS' },
      },
      {
        path: 'address-update',
        component: CampaignAddressUpdateComponent,
        data: { title: 'Update Address' },
      },
      {
        path: 'online-loan-repayment',
        component: LoanRepaymentPreComponent,
        data: { title: 'Loan Repayment' },
      },
      {
        path: 'esign-link',
        component: EsignLinkRedirectComponent,
      },
      {
        path: 'avail-loan',
        component: CampaignAvailLoanComponent,
        canActivate: [loanAuthGuard],
        data: { title: 'Avail Policy Loan' },
      },
      {
        path: 'introduction-scs',
        component: IntroductionScsComponent,
      },
      {
        path: 'regional-cis',
        component: CampaignRegionalCisComponent,
        data: { title: 'Regional Customer Information Sheet' },
      },
      {
        path: 'download-bi',
        component: DownloadBiPdfComponent,
        data: { title: 'Download BI' },
      },
      {
        path: 'nps-corner',
        component: NpsCornerComponent,
        data: { title: 'NPS Corner' },
      },
      {
        path: 'welcome-scs',
        component: WelcomeScsComponent,
        data: { title: 'Welcome,Partners' },
      },

      {
        path: 'policy-loan',
        canActivate: [loanAuthGuard],
        loadChildren: () =>
          import('../policy-loan/policy-loan.module').then(
            (m) => m.PolicyLoanModule,
          ),
      },
      {
        path: 'fund-value',
        component: CampaignFundValueComponent,
        data: { title: 'Fund Value' },
      },
      {
        path: 'update-debit-date',
        component: PreUpdatedDebitDateComponent,
        data: { title: 'Update Debit Date' },
      },
      {
        path: 'surrender-quote',
        component: CampaignSurrenderQuoteComponent,
        data: { title: 'Generate Surreender Quote' },
      },
       {
        path: "update-contact-details",
        component: CampaignUpdateContactDetailsComponent,
        data: { title: 'Update Contact details' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CampaignRoutingModule { }
