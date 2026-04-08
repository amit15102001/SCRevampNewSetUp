import { Component, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { PremiumSuccessComponent } from "../premium-success/premium-success.component";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { PdfService } from "../../services/pdf/pdf.service";
import { DisplayPopUpComponent } from "../../../shared/global-component/display-pop-up/display-pop-up.component";
import { DeviceVerificationService } from "../../../shared/services/device-verification/device-verification.service";
import { SendMailService } from "../../../shared/services/send-mail/send-mail.service";
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
import { PdfServiceService } from "../../../shared/services/pdf-service/pdf-service.service";
import { ProductDataService } from "../../../shared/app-string/product-data.service";

@Component({
    selector: "app-product-form",
    templateUrl: "./product-form.component.html",
    styleUrls: ["./product-form.component.css"],
    standalone: false
})
export class ProductFormComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private deviceVerificationService: DeviceVerificationService,
    public pdfService: PdfService,
    private emailServ: SendMailService,
    private sessionStorageService: SessionStorageService,
    private pdfService1: PdfServiceService,
    private productListService: ProductDataService,
  ) {}

  @ViewChild(PremiumSuccessComponent)
  premiumSuccessComponent!: PremiumSuccessComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  productName: any;
  isMobile: any;
  showScrollToTop: any;
  showEmailForm: boolean = true;
  responseMsg: any;
  disclaimerShow: any;
  disclaimer: any;
  productList: any;
  isAdvisor: boolean = false;

  ngOnInit() {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "laptop or desktop"
        ? false
        : true;
    this.route.queryParams.subscribe((params: any) => {
      this.productName = params?.product ? params?.product : "";
    });
    this.productListService.allProductList.forEach((category: any) => {
      category.products.forEach((product: any) => {
        if (product.premiumCalcPath == this.productName) {
          this.productList = product;
        }
      });
    });
    this.isAdvisor =
      this.sessionStorageService.getItemFromSessionStorage("isAdvisor") ==
      "true";
  }

  beforeshowSuccess: any = {
    "margin-left": "220px",
  };

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  displaypopup(msg: any) {
    this.displayPopUpComponent.showPopUp(msg);
  }

  showSuccess: any;
  formInputsByUser: any;
  successJson: any;
  productDetails: any;
  productCode: any;
  displayPremiumQuote(obj: any) {
    this.showSuccess = obj.showSuccess;
    this.formInputsByUser = obj.formInputsByUser;
    this.productDetails = obj.productDetails;
    this.productCode = obj.productCode;
    this.successJson = obj.successJson;
    this.showScrollToTop = obj.showSuccess;
    this.disclaimer = this.productDetails.disclaimer;

    console.log('successJsonnnn',this.successJson)
    console.log('productDetailsssssss',this.productDetails)
    console.log('objjjjj',this.formInputsByUser)
    setTimeout(() => {
      this.scrollTodown();
    }, 300);
  }

  scrollTodown() {
    const targetElement = document.getElementById("premiumSuccess");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  }

  public SendEmail = new FormGroup({
    fullName: new FormControl(""),
    email: new FormControl("", [Validators.required, Validators.email]),
  });

  showEmail: boolean = false;
  onEmailIdClick(event: any) {
    this.showEmail = event;
  }

  onSubmitEmail() { 
    if (this.SendEmail.status == "VALID") {
      this.sendReportAPICall();
    }
  }



  // sendReportAPICall() {
  //   this.formInputsByUser.name = this.isAdvisor
  //     ? this.SendEmail.value.fullName
  //     : "-";
  //   this.formInputsByUser.isAdvisor = this.isAdvisor;

  //   this.pdfService
  //     .createPDFGeneralMethod(
  //       this.formInputsByUser,
  //       this.successJson,
  //       this.productDetails,
  //     )
  //     .then((response: any) => {
  //       if (response.pdfFlag == "true") {
  //         this.sendReportServiceCall(response.data);
  //       } else {
  //       }
  //     })
  //     .catch((message: any) => {});
  // }

  sendReportAPICall() { 
    this.formInputsByUser.name = this.isAdvisor
      ? this.SendEmail.value.fullName
      : "-";
    this.formInputsByUser.isAdvisor = this.isAdvisor;

    this.pdfService
      .createPDFGeneralMethod(
        this.formInputsByUser,
        this.successJson,
        this.productDetails,
      )
      .then((response: any) => {
        this.pdfService1.openPDFInIframe(response.data)
        if (response.pdfFlag == "true") {
          this.sendReportServiceCall(response.data);
        } else {
        }
      })
      .catch((message: any) => {});
  }

  sendReportServiceCall(base64data: any) {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, "0");
    var mm = String(today.getMonth() + 1).padStart(2, "0");
    let milliSeconds = today.getMilliseconds().toString();
    milliSeconds = milliSeconds.slice(0, 2);
    var date =
      dd +
      mm +
      today.getFullYear().toString() +
      today.getHours().toString() +
      today.getMinutes().toString() +
      milliSeconds;
    let quotationNumber = "SA" + this.productCode + date + ".pdf";

    var productName = this.productDetails.productName;
    const sendMailConfig = {
      requestACallback: "callback",
      medicalAppointment: "appointment",
      planners: "planner",
      biQuote: "bi",
    };
    this.emailServ
      .sendMailNew(
        base64data,
        quotationNumber,
        this.SendEmail.value.email,
        sendMailConfig.biQuote,
        productName,
        "",
        "",
        "",
        "",
        "",
        this.isAdvisor
      )
      .then((data: any) => {
        this.showEmailForm = false;
        if (data == 1) {
          this.responseMsg = "BI PDF Send Successfully";
        } else {
          this.responseMsg = "Something Went Wrong. Please Try Again";
        }
      });
  }

  openDisclaimersModal(event: any) {
    this.disclaimerShow = event;
  }

  onCloseHandled() {
    this.disclaimerShow = false;
  }

  closePopUp() {
    this.showEmail = false;
    this.showEmailForm = true;
  }
}
