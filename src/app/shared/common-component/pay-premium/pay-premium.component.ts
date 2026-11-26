import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, Renderer2, SimpleChanges, ViewChild } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { RevivalService } from '../../services/revival/revival.service';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { PayPremiumServiceService } from './pay-premium-service.service';
import moment from 'moment';
import { catchError, concat, firstValueFrom, from, of, toArray } from 'rxjs';
import { WhatsappCheckBoxComponent } from '../../global-component/whatsapp-check-box/whatsapp-check-box.component';
import { formatDate } from '@angular/common';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { Router } from '@angular/router';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { DeviceVerificationService } from '../../services/device-verification/device-verification.service';
import { DocumentListService } from '../documents-list/document-list.service';
import { SetAutoDebitService } from '../set-auto-debit-details/set-auto-debit.service';
import { Capacitor } from '@capacitor/core';
import { UserDetailsService } from '../../services/user-detail/user-details.service';

@Component({
  selector: 'app-pay-premium-shared',
  standalone: false,
  templateUrl: './pay-premium.component.html',
  styleUrl: './pay-premium.component.scss'
})
export class PayPremiumComponent implements OnInit, OnChanges {
  @Input() formInputs: any;
  @Input() mobileNumber: string = "";
  @Input() isFromCampaign: boolean = false;
  @Input() sumAssured: any;
  @ViewChild(WhatsappCheckBoxComponent)
  whatsAppCheckComponent!: WhatsappCheckBoxComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent : DisplayPopUpComponent;
  @Output() errorMsgg = new EventEmitter();
  errorDisplay(value: any) {
    this.errorMsgg.emit(value);
  }
  days: any;
  feedbackDivId: boolean = false;
  TXN_STATUS: string = "";
  timer: any;
  policyList: string[] = [];
  policyObj: PayRenewalModel = new PayRenewalModel();
  policyDataForPDF: any;
  premiumPayable!: number;
  paypemtOption = false;
  declarationCheckBox = false;
  paymentMode = "";
  lastRPReceipt = true;
  showViewReceipt = false;
  showPolicyDetails = false;
  loginType: any;
  policypaypremium = "";
  isDGH = "";
  policyBasicDetails: any;
  declarationTxt1: string = 'I hereby declare that all payments routed through this application';
  declarationTxt2: string = `I hereby declare that all payments routed through this application are sourced from my bank 
  account/credit card/debit card and the details furnished are true and correct. 
  I shall not hold SBI Life responsible for technical errors in the payment process or non-credit/non-payment of payout or refund, 
  if any, due to any reason including but not limited to incorrect/incomplete information.`;
  isShowDeclaration: boolean = false;

  constructor(
    private apiService: ApiServiceService,
    private errMsgListService: StringConstantService,
    public sessionStorageService: SessionStorageService,
    private revivalService: RevivalService,
    private deviceVerificationService: DeviceVerificationService,
    private payRenewalService: PayPremiumServiceService,
    private documentService: DocumentListService,
    private policyDetailsService: PolicyDetailsService,
    private emandateservice: SetAutoDebitService,
    private encryptionService: EncryptionService,
    private userDetailsService : UserDetailsService,
    private router : Router,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges) { 
    console.log('the polOBJ is',this.policyObj)
      const policyNumber = this.formInputs?.policyNumber;

  if (!policyNumber) return;

  //  Check if revival amount exists
  const revivalAmtEncrypted = sessionStorage.getItem(
    "revivalPremPaymentAmt_" + policyNumber
  );

  if (revivalAmtEncrypted) {
    const revivalAmt = this.encryptionService.decryptData(
      revivalAmtEncrypted,
      policyNumber
    );

    this.premiumPayable = Number(revivalAmt);
    this.policyObj = new PayRenewalModel(
    "",
    "",
    this.formInputs?.DOB || "",
    moment().format("DD/MM/YYYY"),
    "0",
    "Yearly",
    revivalAmt.toString(),
    "",
    "",
    policyNumber,
    "Active",
    revivalAmt.toString(),
    "DGH Revival Policy",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
  );
    // If policyObj already populated, show card
    this.showPolicyDetails = true;

    console.log("DGH Flow Detected. Revival Amount:", this.premiumPayable);
    return
  }
    if (
      changes?.["formInputs"]?.currentValue?.policyNumber !==
      changes?.["formInputs"]?.previousValue?.policyNumber ||
      changes?.["formInputs"]?.currentValue?.DOB !==
      changes?.["formInputs"]?.previousValue?.DOB
    ) {
      // this.policyObj = new PayRenewalModel();
      let data = this.userDetailsService.getPersonalDetailsData(
        "post",
      ); 

      this.getPremiumDue(
        this.formInputs.policyNumber,
        // this.formInputs.DOB,
        this.formInputs.loginType != "post"
          ? this.formInputs.DOB
          : data.HOLDERPERSONDOB,
        // // this.formInputs.mobileNumber,
        this.formInputs.loginType,
        this.formInputs.isFormOR,
        this.formInputs.loginType == "pre" ? this.formInputs.otp : "",
      );
    }
    this.showViewReceipt = false;
  }

  async getPremiumDue(
    policyNumber: any,
    DOB: any,
    loginType: any,
    isFromOR: boolean = false,
    otp: any = "",
  ): Promise<void> {
    const isPreLogin = loginType === "pre";
    let serviceHitIdentifier: string = "";

    if (isPreLogin) {
      if (isFromOR) serviceHitIdentifier = policyNumber + "_payPremOR";
      else if (this.formInputs?.isCampaign)
        serviceHitIdentifier = policyNumber + "_payPremCampaign";
      else serviceHitIdentifier = policyNumber + "_payPremPre";
    } else {
      const customerId = this.sessionStorageService.getCustomerId();
      serviceHitIdentifier = isFromOR
        ? `${customerId}_payPremOR`
        : `${policyNumber}_payPrem_${customerId}`;
    }

    this.apiService.callServiceHits(
      "PayPremiumPageLoad",
      serviceHitIdentifier,
      "",
    );

    try {
      const premiumDetails$ = this.payRenewalService
        .getPolicyPayPremiumDetails(
          policyNumber,
          DOB,
          this.isFromCampaign ? "campaign" : loginType,
          isFromOR,
          otp,
        )
        .pipe(
          catchError((error) => {
            console.error("Error fetching premium details:", error);
            return of(null); // Or a specific error object
          }),
        );
        // const productName$ = this.policyDetailsService
        // .getproductname(policyNumber,DOB,this.formInputs.loginType)!
        // .pipe(
        //   catchError((error) => {
        //     return of(null);
        //   }),
        // );

      const uin$ = this.policyDetailsService
      .getPolicyUIN(policyNumber, DOB, "")!
      .pipe(
        catchError((error) => {
          console.error("Error fetching UIN:", error);
          return of(null); // Or a specific error object
        }),
      );

      const results = await firstValueFrom(
        concat(premiumDetails$, uin$).pipe(
          toArray(),
          catchError((error) => {
            return of([null, null]);
          }),
        ),
      );

      let [premiumResponse, uinResult] = results;
      if (premiumResponse == 1) {
        this.errorDisplay(this.errMsgListService.technicalDifficulty);
        return;
      }

      premiumResponse = premiumResponse?.PolicyDetails?.ScreenData;
      if (premiumResponse.PolNo.includes("2D")) {
        let productName = premiumResponse.ProdCode.split(" - ");
        premiumResponse.ProdCode = productName[0] + " - " + productName[1];
      }
      if (premiumResponse?.PolNo != "" && premiumResponse?.PolNo != undefined) {
        let policies: any = this.sessionStorageService.getUserPolicies();
        policies = policies.filter(
          (policy: any) => policy.policyNumber == premiumResponse?.PolNo,
        );
        this.policyBasicDetails = policies?.[0];
        premiumResponse.PolicyUIN = this.policyBasicDetails?.policyuin;
        // this.productname = this.policyBasicDetails?.productName;
      }
      let uin;
      if (DOB != "")
        uin = uinResult != 0 ? uinResult?.CustDls?.Table?.UIN : "";
      try {
        
        if (uinResult != 0 && uinResult != undefined) { 
          if (Array.isArray(uinResult)) {
            premiumResponse.ProdCode = uinResult[0].CustDls?.Table?.PRODUCTNAME;
          } else {
            premiumResponse.ProdCode = uinResult?.CustDls?.Table?.PRODUCTNAME;
          }
          // } else {
          //   premiumResponse.ProdCode = "";
        }
      } catch (error) {
        // premiumResponse.ProdCode = "";
      }
      premiumResponse.policyType =this.formInputs.policytype;
      premiumResponse.policySubType =this.formInputs.policytypesub;
      premiumResponse.status =this.formInputs.status;

      if (premiumResponse?.ErrCode == 0) {
        this.policyObj = new PayRenewalModel(
          premiumResponse.ChanId,
          premiumResponse.ChanType,
          premiumResponse.DOB,
          premiumResponse.DueDate,
          premiumResponse.ErrCode,
          premiumResponse.Frequency,
          premiumResponse.GrossAmt,
          premiumResponse.IntAmt,
          premiumResponse.Pancard,
          premiumResponse.PolNo,
          premiumResponse.PolicyStatus,
          premiumResponse.PremAmt,
          premiumResponse.ProdCode,
          // this.policyDetailsService.modifyProductName(
          //   premiumResponse.PolNo,
          //   premiumResponse.ProdCode,
          // ),
          premiumResponse.SSB,
          premiumResponse.Sbi_First_Name,
          premiumResponse.Sbi_Last_Name,
          JSON.stringify(premiumResponse.Sbi_Middle_Name) == "{}"
            ? ""
            : premiumResponse.Sbi_Middle_Name,
          premiumResponse.Sbi_Title,
          premiumResponse.ServTax,
          premiumResponse.UIN ?? uin ?? "",
          premiumResponse.policyType,
          premiumResponse.policySubType,
          premiumResponse.status,
        );
        if (await this.isLapsedPolicy()) return;
        if (!this.isAdvancePremiumAllowed()) return;

        this.displayPolicyDetails(
          premiumResponse,
          this.formInputs.policyNumber,
        );
        this.lastRPReceipt = false;
      } else if (premiumResponse?.ErrCode == 1) {
        let popUpmsg: any;
        if (JSON.stringify(premiumResponse.ErrDesc) == "{}") {
          popUpmsg = this.errMsgListService.technicalDifficulty;
        } else if (
          premiumResponse.ErrDesc === "Policy is not eligible for EFT"
        ) {
          popUpmsg = this.errMsgListService.premiumNotDue;
        } else if (
          premiumResponse.ErrDesc ===
          "Policy requires a revival please raise a revival request"
        ) {
          if (this.formInputs.loginType === "post") {
            popUpmsg = this.errMsgListService.postLoginReviveMsg;
          } else if (this.formInputs.loginType === "pre") {
            popUpmsg = {
              msg: this.errMsgListService.preloginReviveMsg,
              policy: this.formInputs.policyNumber,
            };
          } else {
            popUpmsg = this.errMsgListService.preloginReviveMsg;
          }
        } else {
          popUpmsg = premiumResponse.ErrDesc;
        }
        this.errorDisplay(popUpmsg);
        this.showPolicyDetails = false;
      }
    } catch (error: any) {
      this.showPolicyDetails = false;
      this.errorDisplay("Try After Sometime!!");
    }
  }

  async isLapsedPolicy(): Promise<boolean> {
    const fup = moment(this.policyObj?.DueDate, "DD/MM/YYYY");
    const policyStatus = this.policyObj.PolicyStatus.toLowerCase();
    if (policyStatus == this.errMsgListService.policyStatus) {
      this.errorDisplay(this.errMsgListService.lapseSurrenderedNotAllowed);
      return true;
    }
    if (
      this.revivalService.productsCompulsoryAllowedForRenewal.includes(
        this.formInputs.policyNumber.slice(0, 2)
      )
    ) {
      return false;
    }
    const today = moment();
    const dif = Math.abs(fup.diff(today, "days"));
    if (policyStatus.includes("lapse") && dif > 179) {
      const isDGHFilled = await this.revivalService.isDHGFilledOnSameDay(
        this.formInputs.policyNumber
      );
      if (isDGHFilled) {
        return false;
      }
      if (this.formInputs.loginType == "post")
        this.errorDisplay(this.errMsgListService.postLoginReviveMsg);
      else this.errorDisplay(this.errMsgListService.preloginReviveMsg);
      return true;
    }
    return false;
  }

  isAdvancePremiumAllowed() {
    var fup = moment(this.policyObj.DueDate, "DD/MM/YYYY");
    var frequency = this.policyObj.Frequency;
    var today = moment();
    var advancePremAllowedBeforeDays =
      frequency.toLowerCase() == "monthly" ? 15 : 30;
    if (fup.diff(today, "days") > advancePremAllowedBeforeDays) {
      var advancePremMsg = `Premium can be paid only ${advancePremAllowedBeforeDays} days in advance. Your next due date is ${moment(
        fup,
        "DD MM YYYY hh:mm:ss",
      ).format("DD-MM-YYYY")}`;
      this.errorDisplay(advancePremMsg);

      return false;
    }
    return true;
  }

  isPremiumAlreadyPaid(premiumPayable: any) {
    if (premiumPayable <= 0) {
      this.errorDisplay(this.errMsgListService.premiumAlreadyPaidMsg);
      return true;
    }
    return false;
  }

  displayPolicyDetails(response: any, policyNumber: any) {
    var fup = moment(this.policyObj?.DueDate, "DD/MM/YYYY");
    this.policyDataForPDF = response;
    this.premiumPayable = parseInt(response.GrossAmt);
    const policyStatus = this.policyObj.PolicyStatus;
    var today = moment();
    var dif = Math.abs(fup.diff(today, "days"));
    if (policyStatus.includes("lapse") && dif > 180) {
      this.revivalService
        .getRevivalQuatation(
          policyNumber,
          this.policyObj.DOB,
          this.formInputs.loginType,
        )
        .then((quotationResponse: any) => {
          if (
            quotationResponse != undefined &&
            quotationResponse !== null &&
            quotationResponse !== ""
          ) {
            this.premiumPayable = Math.round(quotationResponse);
          } else {
            this.errorDisplay(this.errMsgListService.serviceFailureMsg);
          }
        });
    }
    if (!this.isPremiumAlreadyPaid(this.premiumPayable)) {
      this.showPolicyDetails = true;
      this.emandateservice
        .getIsAlreadyEmandatePresent(this.formInputs.policyNumber,this.formInputs.loginType)
        .then((response: any) => {
          if (response && fup.diff(today, "days") >= 1) {
            this.errorDisplay("emandate");
          }
        });
    }
  }

  //------------------------------ Pay button function  -------------------//

  onclickProceed() {
    var proceeed = true;
    // if (this.apiService.getIsLogin())
    //   this.whatsAppCheckComponent.onChangeWhatsappOpt();
    if (
      ((this.premiumPayable == undefined || this.premiumPayable == null) &&
        this.formInputs.policyNumber == undefined) ||
      this.formInputs.policyNumber == ""
    ) {
      this.errorDisplay("Something Went Wrong");
      proceeed = false;
    }
    if (this.declarationCheckBox == false) {
      this.displayPopUpComponent.showPopUp("Please accept the declaration");

      proceeed = false;
    } else if (proceeed) {
      this.onPayClicked();
    }
  }

  onPayClicked() {
    this.revivalService
      .getRPPaymentStatusGlobal(
        this.formInputs.policyNumber,
        moment(this.policyObj.DOB, "DD/MM/YYYY").format("DD-MMM-yyyy"),
        this.formInputs.loginType,
      )
      .then((response: any) => {
        var transactionStatus =
          response?.PolicyData?.Table?.TXN_STATUS.toLowerCase().trim();
        transactionStatus = transactionStatus == "success" ? 1 : 0;
        if (transactionStatus == "0") {
          // removed Check pan exeist code
          this.apiService
            .callServiceHits(
              "PayPremium",
              this.policypaypremium,
              this.formInputs.policyNumber,
            )
            .then(async () => {
              let data = {
                policyNumber: this.formInputs.policyNumber,
                premiumAmountPayale: this.premiumPayable,
                loginType: this.formInputs.loginType,
                DOB: moment(this.policyObj.DOB, "DD-MM-YYYY").format("DD-MMM-yyyy"),
                otp: this.formInputs?.otp
              };

              sessionStorage.setItem(
                'payPremiumDetails',
                this.encryptionService.encryptUsingAES256(JSON.stringify(data)),
              );
              let formattedCurrentDate = formatDate(
                new Date(),
                "dd-MM-yyyy",
                "en-IN",
              );
              let startDate =
                this.policyObj.executionStartDate != "Invalid date"
                  ? this.policyObj.executionStartDate
                  : "";
              let endDate =
                this.policyObj.executionEndDate != "Invalid date"
                  ? this.policyObj.executionEndDate
                  : "";
              let url =
                this.policyObj.executionStartDate != "Invalid date"
                  ? `&startDate=${startDate}&EndDate=${endDate}`
                  : "";
              let finalUrl = `https://sbiluatposservices.sbilife.co.in/RPPay/payment.aspx?policyNo=${this.formInputs.policyNumber}&PremiumAmount=${this.premiumPayable}&Date=${formattedCurrentDate}${url}&strcug=CUG`;
              if (Capacitor.isNativePlatform()) window.open(finalUrl, "_self");
              else if (this.deviceVerificationService.isIOS()) {
                window.location.href = finalUrl;
              } else {
                window.open(finalUrl, "_blank");
              }
              this.paypemtOption = false;
              this.showViewReceipt = true;
            });
        } else {
          this.errorDisplay(this.errMsgListService.noPremiumPending);
        }
      });
  }

  //--------------------View recipt-------------------------//

  onClickViewReceipt() {
    this.policyDataForPDF.premiumAmount = Math.round(
      this.policyDataForPDF.GrossAmt,
    );
    this.revivalService
      .getRPPaymentStatusGlobal(
        this.formInputs.policyNumber,
        moment(this.policyObj.DOB, "DD-MM-YYYY").format("DD-MMM-yyyy"),
        this.formInputs.loginType,
      )
      .then((data: any) => {
        try {
          this.TXN_STATUS =
            data.PolicyData?.Table !== undefined
              ? data.PolicyData.Table.TXN_STATUS
              : "";

          if (this.TXN_STATUS == "Success" || this.TXN_STATUS.includes("Success")) {
            if(this.formInputs.loginType == 'post'){
              this.documentService
              .getRPR(
                this.formInputs.policyNumber,
                this.formInputs.loginType,
              )
              .then((data: any) => {
                window.open(data, "_blank");
                // this.initializeFeedback();
              })
              .catch((error: any) => {
                this.errorDisplay(error);
              });
            }else if(this.formInputs.loginType == 'pre'){
              this.documentService
              .getRP_Receipt(
                this.formInputs.policyNumber,
                this.formInputs.DOB,
                this.formInputs.loginType,
                this.formInputs?.otp
              )
              .then((data: any) => {
                window.open(data, "_blank");
                // this.initializeFeedback();
              })
              .catch((error: any) => {
                this.errorDisplay(error);
              });
            }
          } else {
            this.errorDisplay("Your Payment is Unsuccessful.");
          }
        } catch (e) {
          this.errorDisplay("Your Payment is Unsuccessful.");
        }
      });
  }
}

export class PayRenewalModel {
  ChanId: string;
  ChanType: string;
  DOB: string;
  DueDate: string;
  ErrCode: string;
  Frequency: string;
  GrossAmt: string;
  IntAmt: string;
  Pancard: string;
  PolNo: string;
  PolicyStatus: string;
  PremAmt: string;
  ProdCode: string;
  SSB: string;
  policyHolderName: string;
  Sbi_Title: string;
  ServTax: string;
  UIN: string;
  policyType: string
  policySubType: string
  status: string
  executionStartDate: string;
  executionEndDate: string;

  constructor(
    ChanId: string = "",
    ChanType: string = "",
    DOB: string = "",
    DueDate: string = "",
    ErrCode: string = "",
    Frequency: string = "",
    GrossAmt: string = "",
    IntAmt: string = "",
    Pancard: string = "",
    PolNo: string = "",
    PolicyStatus: string = "",
    PremAmt: string = "",
    ProdCode: string = "",
    SSB: string = "",
    Sbi_First_Name: string = "",
    Sbi_Last_Name: string = "",
    Sbi_Middle_Name: string = "",
    Sbi_Title: string = "",
    ServTax: string = "",
    UIN: string = "",
    policyType: string = "",
    policySubType: string = "",
    status: string = "",
    executionStartDate: string = "",
    executionEndDate: string = "",
  ) {
    this.ChanId = ChanId ? ChanId : "";
    this.ChanType = ChanType ? ChanType : "";
    this.DOB = DOB ? DOB : "";
    this.DueDate = DueDate ? DueDate : "";
    this.ErrCode = ErrCode ? ErrCode : "";
    this.Frequency = Frequency ? Frequency : "";
    this.GrossAmt = GrossAmt ? Math.round(Number(GrossAmt)).toString() : "";
    this.IntAmt = IntAmt ? IntAmt : "";
    this.Pancard = Pancard ? Pancard : "";
    this.PolNo = PolNo ? PolNo : "";
    this.PolicyStatus = PolicyStatus ? PolicyStatus : "";
    this.PremAmt = PremAmt ? PremAmt : "";
    this.ProdCode = ProdCode ? ProdCode : "";
    this.SSB = SSB ? SSB : "";
    this.policyHolderName =
      (Sbi_First_Name ? Sbi_First_Name : "") +
      " " +
      (Sbi_Middle_Name ? Sbi_Middle_Name : "") +
      " " +
      (Sbi_Last_Name ? Sbi_Last_Name : "");
    this.Sbi_Title = Sbi_Title ? Sbi_Title : "";
    this.ServTax = ServTax ? ServTax : "";
    this.UIN = UIN ? UIN : "";
    this.policyType = policyType ? policyType : ""
    this.policySubType = policySubType ? policySubType : ""
    this.status = status ? status : ""
    this.executionStartDate = executionStartDate ? executionStartDate : "";
    this.executionEndDate = executionEndDate ? executionEndDate : "";
  }
}