import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { Router } from "@angular/router";
import { ServiceListService } from "../../../shared/app-string/service-list.service";
import { StringConstantService } from "../../../shared/app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../../shared/global-component/display-pop-up/display-pop-up.component";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { DeviceVerificationService } from "../../../shared/services/device-verification/device-verification.service";
import { GlobalService } from "../../../shared/services/global.service";
import { SendMailService } from "../../../shared/services/send-mail/send-mail.service";
import { ValidationService } from "../../../shared/services/validation-Service/validation.service";

@Component({
    selector: "app-request-callback-popup",
    templateUrl: "./request-callback-popup.component.html",
    styleUrls: ["./request-callback-popup.component.css"],
    standalone: false
})
export class RequestCallBackPopupComponent implements OnInit {
  @Output() nextAction = new EventEmitter();
  isShowDivIf = true;
  buyerName: any | undefined;
  emailID: any | undefined;
  mobileID: any | undefined;
  buyerDescription: any | undefined;

  emailError = "";
  mobileNoError = "";

  isMobile = false;
  errorFlag = false;
  nextActions: any;
  popUpMsgg = "";
  show = false;

  okClicked = false;
  productName: any;

  @ViewChild(DisplayPopUpComponent)
  displayError: DisplayPopUpComponent;

  constructor(
    public globalService: GlobalService,
    public stringConstantService: StringConstantService,
    public deviceVerificationService: DeviceVerificationService,
    public router: Router,
    public apiServiceService: ApiServiceService,
    public serviceListService: ServiceListService,
    private sendMailService: SendMailService,
    private validationService: ValidationService,
  ) {}

  ngOnInit(): void {
    const deviceType = this.deviceVerificationService.getDeviceType();
    this.isMobile = deviceType == "mobile" ? true : false;
  }

  showPopUp(selectedProduct: any, nextAction?: any) {
    this.productName = selectedProduct;
    this.show = true;
    if (nextAction) {
      this.nextActions = nextAction;
    }

    return true;
  }

  closePopup() {
    if (this.nextActions) {
      this.nextAction.emit();
    }
    this.show = false;
  }
  okPopup() {
    this.validateRequestCallBackForm();
    this.okClicked = true;
  }

  sendLeadMail(
    buyerName: any,
    mobile: any,
    email: any,
    productSelected: any,
    getBuyerDescription: any,
  ) {
    let type = this.sendMailService.sendMailConfig.requestACallback;
    this.sendMailService
      .sendMailNew(
        "",
        "",
        this.stringConstantService.infoMailId,
        type,
        mobile,
        buyerName,
        mobile,
        email,
        productSelected,
        getBuyerDescription,
      )
      .then((data) => {
        if (data == 1) {
          this.show = !this.show;
          this.displayError.showPopUp(
            this.stringConstantService.sendEmailSuccessMsg,
          );
        } else {
          this.displayError.showPopUp(
            this.stringConstantService.serviceFailureMsg,
          );
        }
        (this.mobileID = ""),
          (this.emailID = ""),
          (this.buyerName = ""),
          (this.buyerDescription = "");
        this.mobileNoError = "";
      });
  }

  validateRequestCallBackForm() {
    var requestCallbackForm: any = document.getElementById(
      "requestCallbackForm",
    );
    if (this.validationService.validateMobile(this.mobileID)) {
      this.sendLeadMail(
        this.buyerName,
        this.mobileID,
        this.emailID,
        this.productName,
        this.buyerDescription,
      );
    } else {
      this.errorFlag = true;
      this.mobileNoError = this.stringConstantService.noValidMobile;
    }
  }
}
