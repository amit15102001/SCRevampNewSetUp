import { Component, OnInit } from "@angular/core";
import { ProductDataService } from "../../shared/app-string/product-data.service";
import { ApiServiceService } from "../../shared/services/api-service/api-service.service";
import { CookiesServiceService } from "../../shared/services/cookies/cookies-service.service";


@Component({
    selector: "app-buy-online",
    templateUrl: "./buy-online.component.html",
    styleUrls: ["./buy-online.component.css"],
    standalone: false
})
export class BuyOnlineComponent implements OnInit {
  products: any = [];
  productCategory: any = [];
  productDet: any = [];
  premiumCalcPath: any = [];
  productList: any;
  product: any;
  category: any;

  constructor(
    public productDataService: ProductDataService,
    private apiService: ApiServiceService,
    private cookiesService: CookiesServiceService,
  ) {
    productDataService.allProductList.forEach((category: any, index: any) => {
      if (index == 0) {
        category.isAccordionActive = true;
      } else {
        category.isAccordionActive = false;
      }
    });

    this.products = productDataService.allProductList;
  }

  toggleAccordion(index: any) {
    this.products[index].isAccordionActive =
      !this.products[index].isAccordionActive;
  }

  isActive(index: any): any {
    return this.products[index].isAccordionActive;
  }

  ngOnInit(): void {
    if (this.apiService.getIsLogin()) this.cookiesService.saveGTMCode();
  }
}
