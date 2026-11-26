import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampaignRoutingModule } from './campaign-routing.module';
import { CampaignComponent } from './campaign.component';
import { CampaignBonusStatementComponent } from './pages/campaign-bonus-statement/campaign-bonus-statement.component';
import { SharedModuleModule } from '../shared/shared-module.module';
import { CampaignLoanQuoteComponent } from './pages/campaign-loan-quote/campaign-loan-quote.component';
import { CampaignFrequencyChangeComponent } from './pages/campaign-frequency-change/campaign-frequency-change.component';
import { CampaignSetAutoDeactivateComponent } from './pages/campaign-set-auto-deactivate/campaign-set-auto-deactivate.component';
import { CampaignUpdatePanComponent } from './pages/campaign-update-pan/campaign-update-pan.component';
import { CampaignUpdateEmailComponent } from './pages/campaign-update-email/campaign-update-email.component';
import { CampaignPaymentHistoryComponent } from './pages/campaign-payment-history/campaign-payment-history.component';
import { CampaignFundRedirectionComponent } from './pages/campaign-fund-redirection/campaign-fund-redirection.component';
import { CampaignOnlineRevivalComponent } from './pages/online-revival/campaign-online-revival/campaign-online-revival.component';
import { DghComponent } from './pages/online-revival/dgh/dgh.component';
import { CampaignFundSwitchComponent } from './pages/campaign-fund-switch/campaign-fund-switch.component';
import { CampaignAbrCisComponent } from './pages/campaign-abr-cis/campaign-abr-cis.component';
import { CampaignAbrRiderDocComponent } from './pages/campaign-abr-rider-doc/campaign-abr-rider-doc.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CampaignAbrCisRegionalComponent } from './pages/campaign-abr-cis-regional/campaign-abr-cis-regional.component';
import { CampaignGroupCisComponent } from './pages/campaign-group-cis/campaign-group-cis.component';
import { CampaignBankAccountUpdateComponent } from './pages/campaign-bank-account-update/campaign-bank-account-update.component';
import { CampaignGroupCisSbComponent } from './pages/campaign-group-cis-sb/campaign-group-cis-sb.component';
import { CampaignCustomerInformationSheetComponent } from './pages/campaign-customer-information-sheet/campaign-customer-information-sheet.component';
import { CampaignCkycCreationComponent } from './pages/campaign-ckyc-creation/campaign-ckyc-creation.component';
import { CampaignPartialWithdrawalQuoteComponent } from './pages/campaign-partial-withdrawal-quote/campaign-partial-withdrawal-quote.component';
import { RinnrakshaRegionalCisDownloadComponent } from './pages/rinnraksha-regional-cis-download/rinnraksha-regional-cis-download.component';
import { RinnrakshaRegionalCisComponent } from './pages/rinnraksha-regional-cis/rinnraksha-regional-cis.component';
import { CampaignDematRematComponent } from './pages/campaign-demat-remat/campaign-demat-remat.component';
import { CampaignRinrakshaCustomerInformationSheetComponent } from './pages/campaign-rinraksha-customer-information-sheet/campaign-rinraksha-customer-information-sheet.component';
import { CampaignAddressUpdateComponent } from './pages/campaign-address-update/campaign-address-update.component';
import { CampaignAvailLoanComponent } from './pages/campaign-avail-loan/campaign-avail-loan.component';
import { BaseCampaignComponent } from './pages/base-campaign/base-campaign.component';
import { WelcomeScsComponent } from './pages/partners/welcome-scs/welcome-scs.component';
import { IntroductionScsComponent } from './pages/partners/introduction-scs/introduction-scs.component';
import { CampaignRegionalCisComponent } from './pages/campaign-regional-cis/campaign-regional-cis.component';
import { DownloadBiPdfComponent } from './pages/download-bi-pdf/download-bi-pdf.component';
import { NpsCornerComponent } from './pages/nps-corner/nps-corner.component';
import { CampaignFundValueComponent } from './pages/campaign-fund-value/campaign-fund-value.component';
import { OnlineRevivalDghComponent } from './pages/online-revival/online-revival-dgh/online-revival-dgh.component';
import { CampaignPayRenewalComponent } from './pages/campaign-pay-renewal/campaign-pay-renewal.component';
import { CampaignSurrenderQuoteComponent } from './pages/campaign-surrender-quote/campaign-surrender-quote.component';
import { CampaignUpdateContactDetailsComponent } from './pages/campaign-update-contact-details/campaign-update-contact-details.component';
@NgModule({
  declarations: [
    CampaignComponent,
    CampaignBonusStatementComponent,
    CampaignLoanQuoteComponent,
    CampaignFrequencyChangeComponent,
    CampaignSetAutoDeactivateComponent,
    CampaignUpdatePanComponent,
    CampaignUpdateEmailComponent,
    CampaignPaymentHistoryComponent,
    CampaignFundRedirectionComponent,
    CampaignOnlineRevivalComponent,
    DghComponent,
    CampaignFundSwitchComponent,
    CampaignAbrCisComponent,
    CampaignAbrRiderDocComponent,
    CampaignAbrCisRegionalComponent,
    CampaignCustomerInformationSheetComponent,
    CampaignGroupCisComponent,
    CampaignGroupCisSbComponent,
    CampaignBankAccountUpdateComponent,
    CampaignCkycCreationComponent,
    CampaignPartialWithdrawalQuoteComponent,
    RinnrakshaRegionalCisComponent,
    RinnrakshaRegionalCisDownloadComponent,
    CampaignDematRematComponent,
    CampaignRinrakshaCustomerInformationSheetComponent,
    CampaignAddressUpdateComponent,
    CampaignAvailLoanComponent,
    BaseCampaignComponent,
    WelcomeScsComponent,
    IntroductionScsComponent,
    CampaignRegionalCisComponent,
    DownloadBiPdfComponent,
    NpsCornerComponent,
    CampaignFundValueComponent,
    OnlineRevivalDghComponent,
    CampaignPayRenewalComponent,
    CampaignSurrenderQuoteComponent,
    CampaignUpdateContactDetailsComponent
  ],
  imports: [
    CommonModule,
    SharedModuleModule,
    // CampaignBonusStatementComponent,
    CampaignRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class CampaignModule { }
