import { NgModule } from "@angular/core";
import { CommonModule, CurrencyPipe } from "@angular/common";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
// import { SliderRangeComponent } from "./components/slider-range/slider-range.component";
import { SmartPlatinaAssureComponent } from "./products-list/savings-plans/smart-platina-assure/smart-platina-assure.component";
import { SmartMoneyBackGoldComponent } from "./products-list/money-back-plans/smart-money-back-gold/smart-money-back-gold.component";
import { ProductsListerComponent } from "./products-lister/products-lister.component";
import { ProductsComponent } from "./products.component";
import { PremiumSuccessComponent } from "./products-list/premium-success/premium-success.component";
import { SmartIncomeProtectComponent } from "./products-list/money-back-plans/smart-income-protect/smart-income-protect.component";
import { SmartChampInsuranceComponent } from "./products-list/child-plans/smart-champ-insurance/smart-champ-insurance.component";
import { SaralPensionComponent } from "./products-list/retirement-plans/saral-pension/saral-pension.component";
import { SmartInsureWealthPlusComponent } from "./products-list/wealth-creation-plans/smart-insure-wealth-plus/smart-insure-wealth-plus.component";
import { SmartPowerInsuranceComponent } from "./products-list/wealth-creation-plans/smart-power-insurance/smart-power-insurance.component";
import { EshieldNextComponent } from "./products-list/protection-plans/eshield-next/eshield-next.component";
import { SaralInsureWealthPlusComponent } from "./products-list/wealth-creation-plans/saral-insure-wealth-plus/saral-insure-wealth-plus.component";
import { SmartLifetimeSaverComponent } from "./products-list/savings-plans/smart-lifetime-saver/smart-lifetime-saver.component";
import { ProductsRoutingModule } from "./products-routing.module";
import { ProductHeaderComponent } from "./components/product-header/product-header.component";
import { SmartBachatComponent } from "./products-list/savings-plans/smart-bachat/smart-bachat.component";
import { SmartSwadhanPlusComponent } from "./products-list/protection-plans/smart-swadhan-plus/smart-swadhan-plus.component";
import { NewSmartSamriddhiComponent } from "./products-list/savings-plans/new-smart-samriddhi/new-smart-samriddhi.component";
import { SmartPlatinaPlusComponent } from "./products-list/savings-plans/smart-platina-plus/smart-platina-plus.component";
import { RinnRakshaComponent } from "./products-list/group-loan-protection-plans/rinn-raksha/rinn-raksha.component";
import { SaralSwadhanPlusComponent } from "./products-list/savings-plans/saral-swadhan-plus/saral-swadhan-plus.component";
import { SaralJeevanBimaComponent } from "./products-list/protection-plans/saral-jeevan-bima/saral-jeevan-bima.component";
import { SmartWealthAssureComponent } from "./products-list/wealth-creation-plans/smart-wealth-assure/smart-wealth-assure.component";

import { RetireSmartPlusComponent } from "./products-list/retirement-plans/retire-smart-plus/retire-smart-plus.component";
import { SampoornCancerSurakshaComponent } from "./products-list/protection-plans/sampoorn-cancer-suraksha/sampoorn-cancer-suraksha.component";
import { SmartShieldComponent } from "./products-list/protection-plans/smart-shield/smart-shield.component";
import { SmartMoneyPlannerComponent } from "./products-list/money-back-plans/smart-money-planner/smart-money-planner.component";
import { SaralRetirementSaverComponent } from "./products-list/retirement-plans/saral-retirement-saver/saral-retirement-saver.component";
import { SmartAnnuityPlusComponent } from "./products-list/retirement-plans/smart-annuity-plus/smart-annuity-plus.component";
import { ShubhNiveshComponent } from "./products-list/savings-plans/shubh-nivesh/shubh-nivesh.component";
import { SmartEliteComponent } from "./products-list/wealth-creation-plans/smart-elite/smart-elite.component";
import { RetireSmartComponent } from "./products-list/retirement-plans/retire-smart/retire-smart.component";
import { RequestCallBackPopupComponent } from "./components/request-callback-popup/request-callback-popup.component";
import { BuyOnlineComponent } from "./buy-online/buy-online.component";
import { SmartFutureChoiceComponent } from "./products-list/savings-plans/smart-future-choice/smart-future-choice.component";
import { SmartHumsafarComponent } from "./products-list/savings-plans/smart-humsafar/smart-humsafar.component";
import { SmartSwadhanSupremeComponent } from "./products-list/protection-plans/smart-swadhan-supreme/smart-swadhan-supreme.component";
import { SaralSwadhanSupremeComponent } from "./products-list/savings-plans/saral-swadhan-supreme/saral-swadhan-supreme.component";
import { SmartPrivilegePlusComponent } from "./products-list/wealth-creation-plans/smart-privilege-plus/smart-privilege-plus.component";
import { SmartFortuneBuilderComponent } from "./products-list/wealth-creation-plans/smart-fortune-builder/smart-fortune-builder.component";
import { SmartScholarPlusComponent } from "./products-list/child-plans/smart-scholar-plus/smart-scholar-plus.component";
import { SmartShieldPremierComponent } from "./products-list/protection-plans/smart-shield-premier/smart-shield-premier.component";
import { SmartElitePlusComponent } from "./products-list/wealth-creation-plans/smart-elite-plus/smart-elite-plus.component";
import { smartAnnuityIncome } from "./products-list/retirement-plans/smart-annuity-income/smart-annuity-income.component";
import { ProductFormComponent } from "./products-list/product-form/product-form.component";
import { SmartPlatinaSupremeComponent } from "./products-list/savings-plans/smart-platina-supreme/smart-platina-supreme.component";
import { SmartBachatPlusComponent } from "./products-list/savings-plans/smart-bachat-plus/smart-bachat-plus.component";
import { SmartPlatinaYoungAchieverComponent } from "./products-list/child-plans/smart-platina-young-achiever/smart-platina-young-achiever.component";
import { SmartFutureStarComponent } from "./products-list/child-plans/smart-future-star/smart-future-star.component";
import { SmartDreamBuilderComponent } from './products-list/child-plans/smart-dream-builder/smart-dream-builder.component';
import { SmartMonyBackPlusComponent } from './products-list/retirement-plans/smart-mony-back-plus/smart-mony-back-plus.component';
import { SmartShieldPlusComponent } from './products-list/protection-plans/smart-shield-plus/smart-shield-plus.component';
import { NewRinRakshaComponent } from './products-list/group-loan-protection-plans/new-rin-raksha/new-rin-raksha.component';
import { SmartMoneyBackSaverComponent } from './products-list/savings-plans/smart-money-back-saver/smart-money-back-saver.component';
import { SmartPlatinaAdavantageComponent } from './products-list/savings-plans/smart-platina-adavantage/smart-platina-adavantage.component';
import { SharedModuleModule } from "../shared/shared-module.module";

@NgModule({
  declarations: [
    ProductsListerComponent,
    SmartPlatinaAssureComponent,
    SmartMoneyBackGoldComponent,
    ProductsComponent,
    PremiumSuccessComponent,
    SmartIncomeProtectComponent,
    SmartChampInsuranceComponent,
    SaralPensionComponent,
    SmartInsureWealthPlusComponent,
    SmartPowerInsuranceComponent,
    EshieldNextComponent,
    SaralInsureWealthPlusComponent,
    SmartLifetimeSaverComponent,
    // SliderRangeComponent,
    ProductHeaderComponent,
    SmartBachatComponent,
    SmartSwadhanPlusComponent,
    NewSmartSamriddhiComponent,
    SmartPlatinaPlusComponent,
    RinnRakshaComponent,
    SaralSwadhanPlusComponent,
    SaralJeevanBimaComponent,
    SmartWealthAssureComponent,
    RetireSmartPlusComponent,
    SampoornCancerSurakshaComponent,
    SmartShieldComponent,
    SmartMoneyPlannerComponent,
    SaralRetirementSaverComponent,
    SmartAnnuityPlusComponent,
    ShubhNiveshComponent,
    SmartEliteComponent,
    RetireSmartComponent,
    BuyOnlineComponent,
    RequestCallBackPopupComponent,
    SmartFutureChoiceComponent,
    SmartHumsafarComponent,
    SmartSwadhanSupremeComponent,
    SaralSwadhanSupremeComponent,
    SmartPrivilegePlusComponent,
    SmartFortuneBuilderComponent,
    SmartScholarPlusComponent,
    SmartShieldPremierComponent,
    SmartElitePlusComponent,
    smartAnnuityIncome,
    ProductFormComponent,
    SmartPlatinaSupremeComponent,
    SmartBachatPlusComponent,
    SmartPlatinaYoungAchieverComponent,
    SmartFutureStarComponent,
    SmartDreamBuilderComponent,
    SmartMonyBackPlusComponent,
    SmartShieldPlusComponent,
    NewRinRakshaComponent,
    SmartMoneyBackSaverComponent,
    SmartPlatinaAdavantageComponent,
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModuleModule,
  ],
  exports: [SmartPlatinaAssureComponent],
  providers: [CurrencyPipe],
})
export class ProductsModule {}
