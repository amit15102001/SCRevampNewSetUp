import { Component, OnInit, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { RequestCallBackPopupComponent } from "../components/request-callback-popup/request-callback-popup.component";
import { DisplayPopUpComponent } from "../../shared/global-component/display-pop-up/display-pop-up.component";
import { StringConstantService } from "../../shared/app-string/string-constant.service";
import { DeviceVerificationService } from "../../shared/services/device-verification/device-verification.service";
import { ApiServiceService } from "../../shared/services/api-service/api-service.service";
import { ServiceListService } from "../../shared/app-string/service-list.service";
import { ProductDataService } from "../../shared/app-string/product-data.service";

@Component({
    selector: "app-products-lister",
    templateUrl: "./products-lister.component.html",
    styleUrls: ["./products-lister.component.css"],
    standalone: false
})
export class ProductsListerComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  @ViewChild(RequestCallBackPopupComponent)
  RequestCallBackPopupComponent: RequestCallBackPopupComponent;
  products: any = [];
  productCategory: any = [];
  productDet: any = [];
  premiumCalcPath: any = [];
  productList: any;
  product: any;
  category: any;
  productSelected = "";
  emailPattern = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$/;
  popupButtonId: any | undefined;
  prductsDataHtml = "";
  categoryIndex = 0;
  productImg = "";
  mobileID: any | undefined;
  emailID: any | undefined;
  isMobile = false;
  hidShow = true;
  ShowMsg1 = false;
  isShowDivIf = false;
  hidePopup = true;

  errorPopup = "";
  okPopupDisplay: any;
  plansClasses: any = {
    protection: true,
    wealthCreation: false,
    savings: false,
    child: false,
    retirement: false,
    moneyBack: false,
    group: false,
  };
  activeAccordions: any = {};

  constructor(
    public stringConstantService: StringConstantService,
    public deviceVerificationService: DeviceVerificationService,
    public router: Router,
    public apiServiceService: ApiServiceService,
    public serviceListService: ServiceListService,
    private productData: ProductDataService,
  ) {
    this.productData.allProductList.forEach((category: any, index: any) => {
      if (index == 0) {
        category.isAccordionActive = true;
      } else {
        category.isAccordionActive = false;
      }
      this.products = this.productData.allProductList;
    });
    sessionStorage.setItem("ThroughNeedAnalysis", "No");
  }

  toggleAccordion(index: any) {
    this.products[index].isAccordionActive =
      !this.products[index].isAccordionActive;
  }

  isActive(index: any): any {
    return this.products[index].isAccordionActive;
  }

  ngOnInit(): void {
    const deviceType = this.deviceVerificationService.getDeviceType();
    this.isMobile = deviceType == "mobile" ? true : false;
  }

  homeClick() {
    this.router.navigate([""]);
  }

  proposalTrackerClick() {
    this.router.navigate(["TrackProposal"]);
  }

  clickToCall = () => {
    window.location.href = "tel:18002679090";
  };

  showPopup(productName: any) {
    this.productSelected = productName;
    sessionStorage.setItem("productName", this.productSelected);
    this.RequestCallBackPopupComponent.showPopUp(productName);
  }
}
