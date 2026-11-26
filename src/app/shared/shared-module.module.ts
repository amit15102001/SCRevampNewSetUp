import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DateInputComponent } from './global-component/date-input/date-input.component';
import { PolicyInputComponent } from './global-component/policy-input/policy-input.component';
import { PolicyInputWithDobComponent } from './global-component/policy-input-with-dob/policy-input-with-dob.component';
import { SetAutoDebitDetailsComponent } from './common-component/set-auto-debit-details/set-auto-debit-details.component';
import { SetAutoDebitSuccessComponent } from './common-component/set-auto-debit-details/set-auto-debit-success/set-auto-debit-success.component';
import { AutoPayDetailsComponent } from './common-component/set-auto-debit-details/auto-pay-details/auto-pay-details.component';
import { EmailUpdateComponent } from './common-component/email-update/email-update.component';
import { EmailUpadateSuccessComponent } from './common-component/email-update/email-upadate-success/email-upadate-success.component';
import { PanUpdateComponent } from './common-component/pan-update/pan-update.component';
import { AddressUpdateComponent } from './common-component/address-update/address-update.component';
import { ResidenceAddressComponent } from './common-component/address-update/residence-address/residence-address.component';
import { AddressUpdateSuccessComponent } from './common-component/address-update/address-update-success/address-update-success.component';
import { EkycAddressComponent } from './common-component/address-update/ekyc-address/ekyc-address.component';
import { OtpModelComponent } from './global-component/otp-model/otp-model.component';
import { AutoDebitInstructionComponent } from './common-component/set-auto-debit-details/auto-debit-instruction/auto-debit-instruction.component';
import { NewEmailUpdateComponent } from './common-component/email-update/new-email-update/new-email-update.component';
import { VerifyOtpComponent } from './global-component/verify-otp/verify-otp.component';
import { PostLoginHeaderComponent } from './common-component/post-login-header/post-login-header.component';
import { DisplayPopUpComponent } from './global-component/display-pop-up/display-pop-up.component';
import { UpdateDebitDateComponent } from './common-component/update-debit-date/update-debit-date.component';
import { FrequencyChangeService } from './common-component/frequnecy-changes/frequency-change.service';
import { FrequnecyChangesSuccessComponent } from './common-component/frequnecy-changes/frequnecy-changes-success/frequnecy-changes-success.component';
import { FrequnecyChangesComponent } from './common-component/frequnecy-changes/frequnecy-changes.component';
import { PayPremiumComponent } from './common-component/pay-premium/pay-premium.component';
import { WhatsappCheckBoxComponent } from './global-component/whatsapp-check-box/whatsapp-check-box.component';
import { PaymentHistoryComponent } from './common-component/payment-history/payment-history.component';
import { DeactivateAutoDebitComponent } from './common-component/deactivate-auto-debit/deactivate-auto-debit.component';
import { FundSwitchComponent } from './common-component/fund-switch/fund-switch.component';
import { FundSwitchNextComponent } from './common-component/fund-switch/fund-switch-next/fund-switch-next.component';
import { FundSwitchSuccessComponent } from './common-component/fund-switch/fund-switch-success/fund-switch-success.component';
import { VerifyOptModule } from './common-component/verify-otp/verify-opt.module';
import { CaptchaModule } from './common-component/captcha/captcha.module';
import { CommonFieldFormComponent } from './common-component/common-field-form/common-field-form.component';
import { BonusDetailsSComponent } from './common-component/bonus-details-s/bonus-details-s.component';
import { FundDetailsComponent } from './common-component/fund-details/fund-details.component';
import { PartialWithdrawalDetailsComponent } from './common-component/partial-withdrawal-details/partial-withdrawal-details.component';
import { BankUpdateSharedComponent } from './common-component/bank-update-shared/bank-update-shared.component';
import { MpinComponent } from './global-component/mpin/mpin.component';
import { PolicyTabHeadersComponent } from './global-component/policy-tab-headers/policy-tab-headers.component';
import { LoanQuotationComponent } from './common-component/loan-quotation/loan-quotation.component';
import { ClaimStatusComponent } from './common-component/claim-status/claim-status.component';
import { NumberOnlyDirective } from './directives/number-only.directive';
import { DocumentsListComponent } from './common-component/documents-list/documents-list.component';
import { CkycComponent } from './common-component/address-update/ckyc/ckyc.component';
import { PremiumCertificateComponent } from './common-component/download-and-statement/premium-certificate/premium-certificate.component';
import { PremiumCertificateSuccessComponent } from './common-component/download-and-statement/premium-certificate/premium-certificate-success/premium-certificate-success.component';
import { RightNavComponent } from './global-component/right-nav/right-nav.component';
import { UnitStatementComponent } from './common-component/download-and-statement/unit-statement/unit-statement.component';
import { TdsCertificateDetailsComponent } from './common-component/download-and-statement/tds-certificate-details/tds-certificate-details.component';
import { FundRedirectionComponent } from './common-component/fund-redirection/fund-redirection.component';
import { UnclaimedSharedDetailsComponent } from './common-component/unclaimed-shared-details/unclaimed-shared-details.component';
import { SharedAcknowledgementComponent } from './common-component/download-and-statement/shared-acknowledgement/shared-acknowledgement.component';
import { AnnuityInputComponent } from './common-component/coe/annuity-input/annuity-input.component';
import { GenerateCoeComponent } from './common-component/coe/generate-coe/generate-coe.component';
import { CoePolicyValidationComponent } from './common-component/coe/coe-policy-validation/coe-policy-validation.component';
import { ReplaceText } from './pipe/replace-text/replace-text';
import { CoeNoteComponent } from './common-component/coe/coe-note/coe-note.component';
import { SharedVerifyOtpPopupComponent } from './common-component/shared-verify-otp-popup/shared-verify-otp-popup.component';
import { QueriesAndComplaintsSharedComponent } from './common-component/queries-and-complaints-shared/queries-and-complaints-shared.component';
import { PolicyDocumentComponent } from './common-component/download-and-statement/policy-document/policy-document.component';
import { OnlineRevivalDeclarationComponent } from './common-component/online-revival/online-revival-declaration/online-revival-declaration.component';
import { DghFormComponent } from './common-component/online-revival/online-revival-declaration/dgh-form/dgh-form.component';
import { ContactUsSharedComponent } from './common-component/contact-us-shared/contact-us-shared.component';
import { DoubleActionPopupComponent } from './global-component/double-action-popup/double-action-popup.component';
import { OnlineRevivalDetailsComponent } from './common-component/online-revival/online-revival-details/online-revival-details.component';
import { ProposalCardComponent } from './common-component/proposal-tracker/proposal-card/proposal-card.component';
import { ProposalDocumentUploadComponent } from './common-component/proposal-tracker/proposal-document-upload/proposal-document-upload.component';
import { ProposalListComponent } from './common-component/proposal-tracker/proposal-list/proposal-list.component';
import { ProposalTrackingComponent } from './common-component/proposal-tracker/proposal-tracking/proposal-tracking.component';
import { AadhaarConsentComponent } from './common-component/aadhaar-consent/aadhaar-consent.component';
import { ServiceRequestComponent } from './common-component/service-request/service-request.component';
import { LapsedTerminatedRequestComponent } from './common-component/lapsed-terminated-request/lapsed-terminated-request.component';
import { LtrUploadDocumentComponent } from './common-component/lapsed-terminated-request/ltr-upload-document/ltr-upload-document.component';
import { WebcamModule } from 'ngx-webcam';
import { RenewalPremiumComponent } from './common-component/download-and-statement/renewal-premium/renewal-premium.component';
import { CkycCreationRequestComponent } from './common-component/ckyc-creation-request/ckyc-creation-request.component';
import { FormNumInputComponent } from './global-component/form-num-input/form-num-input.component';
import { EInsuranceInputComponent } from './common-component/einsurance-input/einsurance-input.component';
import { AddressListComponent } from '../post/pages/address-list/address-list.component';
import { TermsAndConditionsComponent } from './global-component/terms-and-conditions/terms-and-conditions.component';
import { MainMenuComponent } from '../post/pages/main-menu/main-menu.component';
import { ModalComponent } from './common-component/modal/modal.component';
import { AbrRiderDetailsComponent } from './common-component/abr-rider-details/abr-rider-details.component';
import { MandateConfigurationComponent } from './common-component/mandate-configuration/mandate-configuration.component';
import { MandateTypesComponent } from './common-component/mandate-types/mandate-types.component';
import { AbrModalComponent } from './common-component/abr-rider-details/abr-modal/abr-modal.component';
import { SliderRangeComponent } from './common-component/slider-range/slider-range.component';
import { AbrRiderStatusDetailsComponent } from './common-component/abr-rider-status-details/abr-rider-status-details.component';
import { PolicyCategoryPipe } from './pipe/policy-category/policy-category.pipe';
import { OnlineLoanRepaymentComponent } from './common-component/online-loan-repayment/online-loan-repayment.component';
import { TrackLoanDetailsComponent } from './common-component/track-loan-details/track-loan-details.component';
import { EsignLinkRedirectComponent } from './common-component/esign-link-redirect/esign-link-redirect.component';
import { TransactionStatusComponent } from './common-component/transaction-status/transaction-status.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { NomineeFormComponent } from './common-component/nominee/nominee-form/nominee-form.component';
import { NomineeCardComponent } from './common-component/nominee/nominee-card/nominee-card.component';
import { provideMomentDateAdapter } from "@angular/material-moment-adapter";
import { BiomatrcModalComponent } from './common-component/biomatrc-modal/biomatrc-modal.component';
import { LoanLedgerComponent } from './common-component/loan-ledger/loan-ledger.component';
import { TransactionsComponent } from './common-component/loan-ledger/transactions/transactions.component';
import { LoanAdditionComponent } from './common-component/addition-loan/loan-addition/loan-addition.component';
import { LoanDetailsComponent } from './common-component/addition-loan/loan-details/loan-details.component';
import { LoanUpgradeComponent } from './common-component/addition-loan/loan-upgrade/loan-upgrade.component';
import { LoanOverviewComponent } from './common-component/addition-loan/loan-overview/loan-overview.component';
import { ToolCalculatorSharedComponent } from './common-component/tool-calculator-shared/tool-calculator-shared.component';
import { TitleCaseCustomPipe } from './pipe/title-case/title-case-custom.pipe';
import { SurrenderQuoteDetailsComponent } from './common-component/surrender-quote-details/surrender-quote-details.component';
import { UpdateContactDetailsComponent } from './common-component/update-contact-details/update-contact-details.component';
import { ManualUpdateComponent } from './common-component/update-contact-details/manual-update/manual-update.component';
import { EKycUCComponent } from './common-component/update-contact-details/e-kyc/e-kyc.component';
import { PremiumHolidayComponent } from './common-component/premium-holiday/premium-holiday.component';

export const MY_FORMATS = {
  parse: {
    dateInput: "DD/MM/YYYY", // Adjust the order and separators as needed
  },
  display: {
    dateInput: "DD/MM/YYYY",
    monthYearLabel: "MMMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY",
  },
};

@NgModule({
  declarations: [
    DateInputComponent,
    PolicyInputComponent,
    PolicyInputWithDobComponent,
    SetAutoDebitDetailsComponent,
    SetAutoDebitSuccessComponent,
    AutoPayDetailsComponent,
    EmailUpdateComponent,
    EmailUpadateSuccessComponent,
    PanUpdateComponent,

    AddressUpdateComponent,
    ResidenceAddressComponent,
    AddressUpdateSuccessComponent,
    EkycAddressComponent,
    PayPremiumComponent,
    OtpModelComponent,
    AutoDebitInstructionComponent,
    NewEmailUpdateComponent,
    VerifyOtpComponent,
    PostLoginHeaderComponent,
    DisplayPopUpComponent,
    UpdateDebitDateComponent,
    FrequnecyChangesSuccessComponent,
    FrequnecyChangesComponent,
    WhatsappCheckBoxComponent,
    PaymentHistoryComponent,
    CommonFieldFormComponent,
    DeactivateAutoDebitComponent,
    FundSwitchComponent,
    FundSwitchNextComponent,
    FundSwitchSuccessComponent,
    BonusDetailsSComponent,
    FundDetailsComponent,
    PartialWithdrawalDetailsComponent,
    LoanQuotationComponent,
    BankUpdateSharedComponent,
    MpinComponent,
    PolicyTabHeadersComponent,
    ClaimStatusComponent,
    NumberOnlyDirective,
    DocumentsListComponent,
    CkycComponent,
    DoubleActionPopupComponent,
    TdsCertificateDetailsComponent,
    PremiumCertificateComponent,
    PremiumCertificateSuccessComponent,
    RightNavComponent,
    UnitStatementComponent,
    FundRedirectionComponent,
    UnclaimedSharedDetailsComponent,
    SharedAcknowledgementComponent,
    AnnuityInputComponent,
    CoeNoteComponent,
    GenerateCoeComponent,
    CoePolicyValidationComponent,
    ReplaceText,
    SharedVerifyOtpPopupComponent,
    QueriesAndComplaintsSharedComponent,
    PolicyDocumentComponent,
    OnlineRevivalDeclarationComponent,
    DghFormComponent,
    ContactUsSharedComponent,
    OnlineRevivalDetailsComponent,
    ProposalCardComponent,
    ProposalDocumentUploadComponent,
    ProposalListComponent,
    ProposalTrackingComponent,
    AadhaarConsentComponent,
    ServiceRequestComponent,
    LapsedTerminatedRequestComponent,
    LtrUploadDocumentComponent,
    RenewalPremiumComponent,
    CkycCreationRequestComponent,
    FormNumInputComponent,
    EInsuranceInputComponent,
    AddressListComponent,
    TermsAndConditionsComponent,
    NomineeCardComponent,
    MainMenuComponent,
    ModalComponent,
    AbrRiderDetailsComponent,
    MandateConfigurationComponent,
    MandateTypesComponent,
    AbrModalComponent,
    SliderRangeComponent,
    AbrRiderStatusDetailsComponent,
    PolicyCategoryPipe,
    OnlineLoanRepaymentComponent,
    TrackLoanDetailsComponent,
    EsignLinkRedirectComponent,
    TransactionStatusComponent,
    NomineeFormComponent,
    BiomatrcModalComponent,
    LoanLedgerComponent,
    TransactionsComponent,
    LoanAdditionComponent,
    LoanOverviewComponent,
    LoanUpgradeComponent,
    LoanDetailsComponent,
    ToolCalculatorSharedComponent,
    TitleCaseCustomPipe,
    SurrenderQuoteDetailsComponent,
    UpdateContactDetailsComponent,
    ManualUpdateComponent,
    EKycUCComponent,
    PremiumHolidayComponent
  ],
  imports: [
    CommonModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatNativeDateModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    VerifyOptModule,
    CaptchaModule,
    WebcamModule,
    MatAutocompleteModule
  ],
  exports: [
    AnnuityInputComponent,
    CoeNoteComponent,
    GenerateCoeComponent,
    CoePolicyValidationComponent,
    ReplaceText,
    VerifyOtpComponent,
    DateInputComponent,
    PolicyInputComponent,
    PolicyInputWithDobComponent,
    SetAutoDebitDetailsComponent,
    SetAutoDebitSuccessComponent,
    AutoPayDetailsComponent,
    EmailUpdateComponent,
    EmailUpadateSuccessComponent,
    PanUpdateComponent,
    AddressUpdateComponent,
    ResidenceAddressComponent,
    AddressUpdateSuccessComponent,
    EkycAddressComponent,
    FrequnecyChangesSuccessComponent,
    OtpModelComponent,
    NewEmailUpdateComponent,
    VerifyOtpComponent,
    PostLoginHeaderComponent,
    DisplayPopUpComponent,
    UpdateDebitDateComponent,
    FrequnecyChangesSuccessComponent,
    FrequnecyChangesComponent,
    PayPremiumComponent,
    PaymentHistoryComponent,
    CommonFieldFormComponent,
    DeactivateAutoDebitComponent,
    FundSwitchComponent,
    FundSwitchNextComponent,
    FundSwitchSuccessComponent,
    BonusDetailsSComponent,
    FundDetailsComponent,
    PartialWithdrawalDetailsComponent,
    BankUpdateSharedComponent,
    MpinComponent,
    PolicyTabHeadersComponent,
    LoanQuotationComponent,
    ClaimStatusComponent,
    TdsCertificateDetailsComponent,
    PremiumCertificateComponent,
    PremiumCertificateSuccessComponent,
    RightNavComponent,
    UnitStatementComponent,
    FundRedirectionComponent,
    UnclaimedSharedDetailsComponent,
    SharedAcknowledgementComponent,
    DoubleActionPopupComponent,
    SharedVerifyOtpPopupComponent,
    QueriesAndComplaintsSharedComponent,
    PolicyDocumentComponent,
    OnlineRevivalDeclarationComponent,
    DghFormComponent,
    ContactUsSharedComponent,
    OnlineRevivalDetailsComponent,
    ProposalCardComponent,
    ProposalDocumentUploadComponent,
    ProposalListComponent,
    ProposalTrackingComponent,
    ServiceRequestComponent,
    LapsedTerminatedRequestComponent,
    RenewalPremiumComponent,
    CkycCreationRequestComponent,
    FormNumInputComponent,
    EInsuranceInputComponent,
    AddressListComponent,
    TermsAndConditionsComponent,
    NomineeCardComponent,
    NomineeFormComponent,
    MainMenuComponent,
    ModalComponent,
    AbrRiderDetailsComponent,
    MandateConfigurationComponent,
    MandateTypesComponent,
    AbrModalComponent,
    SliderRangeComponent,
    AbrRiderStatusDetailsComponent,
    PolicyCategoryPipe,
    OnlineLoanRepaymentComponent,
    TrackLoanDetailsComponent,
    TransactionStatusComponent,
    BiomatrcModalComponent,
    LoanLedgerComponent,
    TransactionsComponent,
    LoanAdditionComponent,
    LoanOverviewComponent,
    LoanUpgradeComponent,
    LoanDetailsComponent,
    ToolCalculatorSharedComponent,
    TitleCaseCustomPipe,
    SurrenderQuoteDetailsComponent,
    UpdateContactDetailsComponent,
    PremiumHolidayComponent,
  ],
  providers: [provideMomentDateAdapter(MY_FORMATS)],

})
export class SharedModuleModule { }
