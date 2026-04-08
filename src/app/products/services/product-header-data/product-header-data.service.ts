import { Injectable } from "@angular/core";
import { SmartPlatinaYoungAchieverComponent } from "../../products-list/child-plans/smart-platina-young-achiever/smart-platina-young-achiever.component";
import { ProductDataService } from "../../../shared/app-string/product-data.service";

@Injectable({
  providedIn: "root",
})
export class ProductHeaderDataService {
  constructor(private productListService: ProductDataService) { }
  productName = "";

  headerName: any = {
    bi: "SBI Life Products",
    buyOnline: "Buy Policy",
    premiumSuccess: this.getProductDetails(this.productName),
    moneybackGold: this.getProductDetails("moneybackGold"),
    incomeProtect: this.getProductDetails("incomeProtect"),
    smartChamp: this.getProductDetails("smartChamp"),
    saralPension: this.getProductDetails("saralPension"),
    wealthBuilder: this.getProductDetails("wealthBuilder"),
    eShieldNext: this.getProductDetails("eShieldNext"),
    smartShieldPlus: this.getProductDetails("smartShieldPlus"),
    smartInsureWealthPlus: this.getProductDetails("smartInsureWealthPlus"),
    smartPowerInsurance: this.getProductDetails("smartPowerInsurance"),
    saralInsureWealthPlus: this.getProductDetails("saralInsureWealthPlus"),
    smartPrivilege: this.getProductDetails("smartPrivilege"),
    smartLifetimeSaver: this.getProductDetails("smartLifetimeSaver"),
    smartBachat: this.getProductDetails("smartBachat"),
    smartScholar: this.getProductDetails("smartScholar"),
    newSmartSmariddhi: this.getProductDetails("newSmartSmariddhi"),
    smartPlatinaPlus: this.getProductDetails("smartPlatinaPlus"),
    saralSwadhanPlus: this.getProductDetails("saralSwadhanPlus"),
    retireSmartPlus: this.getProductDetails("retireSmartPlus"),
    // shubh_nivesh: this.getProductDetails('shubh_nivesh'),
    saralJeevanBima: this.getProductDetails("saralJeevanBima"),
    sampoornCancerSuraksha: this.getProductDetails("sampoornCancerSuraksha"),
    smartMoneyPlanner: this.getProductDetails("smartMoneyPlanner"),
    saralRetirementSaver: this.getProductDetails("saralRetirementSaver"),
    smartAnnuityPlus: this.getProductDetails("smartAnnuityPlus"),
    smartElite: this.getProductDetails("smartElite"),
    retireSmart: this.getProductDetails("retireSmart"),
    smartWealthAssure: this.getProductDetails("smartWealthAssure"),
    smartPlatinaAssure: this.getProductDetails("smartPlatinaAssure"),
    smartPlatinaAdvantage: this.getProductDetails("smartPlatinaAdvantage"),
    shubhNivesh: this.getProductDetails("shubhNivesh"),
    rinnRaksha: this.getProductDetails("rinnRaksha"),
    smartFutureChoices: this.getProductDetails("smartFutureChoices"),
    newSmartSamriddhi: this.getProductDetails("newSmartSamriddhi"),
    smartHumsafar: this.getProductDetails("smartHumsafar"),
 newrinnRaksha: this.getProductDetails("newrinnRaksha"),
    saralSwadhanSupreme: this.getProductDetails("saralSwadhanSupreme"),
    smartSwadhanSupreme: this.getProductDetails("smartSwadhanSupreme"),
    smartPrivilegePlus: this.getProductDetails("smartPrivilegePlus"),
    smartScholarPlus: this.getProductDetails("smartScholarPlus"),
    smartFortuneBuilder: this.getProductDetails("smartFortuneBuilder"),
    smartShieldPremier: this.getProductDetails("smartShieldPremier"),
    smartElitePlus: this.getProductDetails("smartElitePlus"),
    // smartShield: this.getProductDetails('moneybackGold'),
    smartSwadhanNeo: this.getProductDetails("smartSwadhanNeo"),
    smartShield: this.getProductDetails("smartShield"),
    smartAnnuityIncome: this.getProductDetails("smartAnnuityIncome"),
    smartBachatPlus: this.getProductDetails("smartBachatPlus"),
    smartPlatinaSupreme: this.getProductDetails("smartPlatinaSupreme"),
    smartPlatinaYoungAchiever: this.getProductDetails(
      "smartPlatinaYoungAchiever"
    ),
    smartFutureStar: this.getProductDetails("smartFutureStar"),
    smartDreamBuilder: this.getProductDetails("smartDreamBuilder"),
    smartMoneyBackPlus: this.getProductDetails("smartMoneyBackPlus"),
    smartMoneyBackSaver: this.getProductDetails("smartMoneyBackSaver"),

  };

  getProductDetails(endRoute: string) {
    let productDetails;
    this.productListService.allProductList.forEach((category: any) => {
      category.products.forEach((product: any) => {
        if (product.premiumCalcPath == endRoute) {
          productDetails = product;
        }
      });
    });
    return productDetails;
  }
}
