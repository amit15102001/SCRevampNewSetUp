import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { PdfService } from "../../services/pdf/pdf.service";
import { SendMailService } from "../../../shared/services/send-mail/send-mail.service";
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
import { ProductDataService } from "../../../shared/app-string/product-data.service";

export function safeEval(root: any, path: string) {
  return path
    .split('.')
    .reduce((obj, key) => (obj ? obj[key] : undefined), root);
}
@Component({
  selector: "app-premium-success",
  templateUrl: "./premium-success.component.html",
  styleUrls: ["./premium-success.component.css"],
  standalone: false,
})
export class PremiumSuccessComponent implements OnInit {
  onlineProductsObj:any;
  onlineProductDetails: any;
  pCode: any;
  pTitle: any;
  pUin: any;
  disclaimer: any;
  link: any;
  response: any;
  maturity4per: any;
  maturity8per: any;
  parseInt = parseInt;
  parseFloat = parseFloat;
  Math = Math
  showEmailForm = true;
  responseMsg = "";
  baseImagePath = "assets/images";
  @Input() productCode: string;
  @Input() productDetails: any;
  @Input() successJson: any;
  @Input() formInputsByUser: any;
  @Output() onSendMail = new EventEmitter<any>();
  @Output() openDesclaimer = new EventEmitter<any>();

  initializeData() {
    this.successJson = this.successJson;
    console.log(this.successJson.SurvivalTotalMaturity4per);
    this.productDetails = this.productDetails;
    this.formInputsByUser = this.formInputsByUser;
    this.onlineProductDetails = (
      this.onlineProductsObj.products as any[]
    ).filter((product) => product.productCode == this.productCode)[0];

    this.pCode = this.productCode;
    this.pTitle = this.productDetails.productName;
    this.pUin = this.productDetails.uinNumber;
    this.disclaimer = this.productDetails.disclaimer;

    this.showCalPremResp(this.pCode);
    console.log(
      this.successJson
    );
  }

  constructor(
    public pdfService: PdfService,
    private emailServ: SendMailService,
    private sessionService: SessionStorageService,
    private productData: ProductDataService
  ) {
    // this.initializeData();
  }

  //-------- send pdf through email -------------------------//
  public SendEmail = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
  });

  showEmail: boolean = false;
  onEmailIdClick() {
    this.onSendMail.emit(true);
  }

  onSubmitEmail() {
    if (this.SendEmail.status == "VALID") {
      this.sendReportAPICall();
    }
  }

  sendReportAPICall() {
    console.log("aaa", this.formInputsByUser,
      this.successJson,
      this.productDetails);

    this.pdfService
      .createPDFGeneralMethod(
        this.formInputsByUser,
        this.successJson,
        this.productDetails
      )
      .then((response: any) => {
        if (response.pdfFlag == "true") {
          this.sendReportServiceCall(response.data);
        } else {
        }
      })
      .catch((message: any) => {
        console.error(message);
      });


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
        ""
      )
      .then((data) => {
        this.showEmailForm = false;
        if (data == 1) {
          this.responseMsg = "BI PDF Send Successfully";
        } else {
          this.responseMsg = "Something Went Wrong. Please Try Again";
        }
      });
  }

  showLoader() { }

  hideLoader() { }

  //--------send pdf through email -----code ended--------------------------------//
  disclaimerShow: boolean = false;
  openDisclaimersModal() {
    this.openDesclaimer.emit(true);
  }

  onCloseHandled() {
    this.disclaimerShow = false;
  }

  closePopUp() {
    this.showEmail = false;
    this.showEmailForm = true;
  }

  ngOnInit(): void {
    this.onlineProductsObj = this.productData.allProductList.filter(
      (product) => product.productCategory == "Online Plans"
    )[0];
    this.initializeData();
  }

  showCalPremResp(productCode: any) {
    switch (productCode) {
      case "1N":
        switch (this.formInputsByUser.plan) {
          case "Option 1":
            this.maturity4per =
              Number(this.successJson.guaranMatBen3) +
              Number(this.successJson.guaranMatBen6) +
              Number(this.successJson.guaranMatBen9) +
              Number(this.successJson.guaranMatBen12) +
              Number(this.successJson.TotalMaturityBenefit4per15);
            this.maturity8per =
              Number(this.successJson.guaranMatBen3) +
              Number(this.successJson.guaranMatBen6) +
              Number(this.successJson.guaranMatBen9) +
              Number(this.successJson.guaranMatBen12) +
              Number(this.successJson.TotalMaturityBenefit8per15);
            break;
          case "Option 2":
            this.maturity4per =
              Number(this.successJson.guaranMatBen4) +
              Number(this.successJson.guaranMatBen8) +
              Number(this.successJson.guaranMatBen12) +
              Number(this.successJson.guaranMatBen16) +
              Number(this.successJson.TotalMaturityBenefit4per20);
            this.maturity8per =
              Number(this.successJson.guaranMatBen4) +
              Number(this.successJson.guaranMatBen8) +
              Number(this.successJson.guaranMatBen12) +
              Number(this.successJson.guaranMatBen16) +
              Number(this.successJson.TotalMaturityBenefit8per20);
            break;
          default:
            this.maturity4per =
              Number(this.successJson.guaranMatBen5) +
              Number(this.successJson.guaranMatBen10) +
              Number(this.successJson.guaranMatBen15) +
              Number(this.successJson.guaranMatBen20) +
              Number(this.successJson.TotalMaturityBenefit4per25);
            this.maturity8per =
              Number(this.successJson.guaranMatBen5) +
              Number(this.successJson.guaranMatBen10) +
              Number(this.successJson.guaranMatBen15) +
              Number(this.successJson.guaranMatBen20) +
              Number(this.successJson.TotalMaturityBenefit8per25);
            break;
        }
        break;

      case "1B":
        this.maturity4per =
          Number(safeEval(this,"this.successJson.GuaMatBen") * 15) +
          Number(
            safeEval(this,
              "this.successJson.TotalMaturity_4percent" +
              this.formInputsByUser.policyTerm +
              ""
            )
          );
        this.maturity8per =
          Number(safeEval(this,"this.successJson.GuaMatBen")) * 15 +
          Number(
            safeEval(this,
              "this.successJson.TotalMaturity_8percent" +
              this.formInputsByUser.policyTerm +
              ""
            )
          );

        break;

      case "1P":
        var total_survival_benefit_4per_val = 0;
        var total_survival_benefit_8per_val = 0;
        var totalMaturityBenefit4per = 0;
        var totalMaturityBenefit8per = 0;

        for (var i = 1; i <= this.formInputsByUser.policyTerm; i++) {
          var totlSurvivalBene4per = Math.trunc(
            this.successJson["SurvivalBenefits-TotalSurvivalBenefit4per" + i]
          );
          var totlSurvivalBene8per = Math.trunc(
            this.successJson["SurvivalBenefits-TotalSurvivalBenefit8per" + i]
          );
          if (totlSurvivalBene4per != null) {
            total_survival_benefit_4per_val += Math.round(totlSurvivalBene4per);
          }
          if (totlSurvivalBene8per != null) {
            total_survival_benefit_8per_val += Math.round(totlSurvivalBene8per);
          }

          if (i == this.formInputsByUser.policyTerm) {
            totalMaturityBenefit4per += Math.trunc(
              safeEval(this,"this.successJson.TotalMaturityBenefit4per" + i + "")
            );

            totalMaturityBenefit8per += Math.trunc(
              safeEval(this,"this.successJson.TotalMaturityBenefit8per" + i + "")
            );
          }
        }

        this.successJson.total_survival_benefit_4per_val = isNaN(
          total_survival_benefit_4per_val
        )
          ? ""
          : total_survival_benefit_4per_val;
        this.successJson.total_survival_benefit_8per_val = isNaN(
          total_survival_benefit_8per_val
        )
          ? ""
          : total_survival_benefit_8per_val;
        this.successJson.totalMaturityBenefit4per = isNaN(
          totalMaturityBenefit4per
        )
          ? ""
          : totalMaturityBenefit4per;
        this.successJson.totalMaturityBenefit8per = isNaN(
          totalMaturityBenefit8per
        )
          ? ""
          : totalMaturityBenefit8per;
        this.maturity4per = this.successJson.totalMaturityBenefit4per;
        this.maturity8per = this.successJson.totalMaturityBenefit8per;
        break;

      case "3F":
        let totalMaturityBenefit = 0;
        totalMaturityBenefit += Math.trunc(
          safeEval(this,
            "this.successJson.MaturityBenefit" +
            this.formInputsByUser.policyTerm +
            ""
          )
        );
        this.successJson.MaturityBenefit = totalMaturityBenefit;
        console.log(
          "ans:",
          totalMaturityBenefit,
          "succeessjson:",
          this.successJson.MaturityBenefit
        );
        break;

      case "1R":
        var survivalTotal = 0;
        for (let i = 1; i <= this.formInputsByUser.policyTerm; i++) {
          survivalTotal += Math.round(
            parseFloat(safeEval(this,"this.successJson.guaranSurvivalBenefit" + i))
          );
        }
        var totalMaturityBen4per = parseFloat(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit4percent" +
            this.formInputsByUser.policyTerm
          )
        );

        var totalMaturityBen8per = parseFloat(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit8Percent" +
            this.formInputsByUser.policyTerm
          )
        );

        var maturity4per = Math.round(totalMaturityBen4per + survivalTotal);
        var maturity8per = Math.round(totalMaturityBen8per + survivalTotal);

        var nonGauMatBen4 =
          this.successJson.nonGuarMatBenefit4 != undefined
            ? Math.round(parseFloat(this.successJson.nonGuarMatBenefit4))
            : 0;
        var nonGauMatBen8 =
          this.successJson.nonGuarMatBenefit8 != undefined
            ? Math.round(parseFloat(this.successJson.nonGuarMatBenefit8))
            : 0;
        var guarMatBen =
          this.successJson.guarMatBenefit != undefined
            ? Math.round(parseFloat(this.successJson.guarMatBenefit))
            : 0;

        // var matBen4 = nonGauMatBen4 + guarMatBen;
        // var matBen8 = nonGauMatBen8 + guarMatBen;

        this.successJson.matBen4 = maturity4per;
        this.successJson.matBen8 = maturity8per;
        break;

      case "53":
        this.maturity4per = safeEval(this,
          "this.successJson.FundValAtEnd4Pr" + this.successJson.policyTerm
        );
        this.maturity8per = safeEval(this,
          "this.successJson.FundValAtEnd8Pr" + this.successJson.policyTerm
        );
        //  alert(this.successJson.FundValAtEnd4Pr)
        break;

      case "3S":
        this.maturity4per = safeEval(this,
          "this.successJson.FundValAtEnd4Pr" + this.successJson.policyTerm
        );
        this.maturity8per = safeEval(this,
          "this.successJson.FundValAtEnd8Pr" + this.successJson.policyTerm
        );
        break;

      case "35":
        this.maturity4per = Math.round(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit4per" +
            this.formInputsByUser.policyTerm
          )
        );
        this.maturity8per = Math.round(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit8per" +
            this.formInputsByUser.policyTerm
          )
        );
        break;
      case "2M":
        this.successJson.Total_Matuarity_4 = Math.round(
          safeEval(this,
            "this.successJson.totalmaturity4per" +
            this.formInputsByUser.policyTerm
          )
        );
        this.successJson.Total_Matuarity_8 = Math.round(
          safeEval(this,
            "this.successJson.totalmaturity8per" +
            this.formInputsByUser.policyTerm
          )
        );
        break;
      case "1E":
        this.maturity4per = Math.round(
          safeEval(this,
            "this.successJson.totalMaturityBen4per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        this.maturity8per = Math.round(
          safeEval(this,
            "this.successJson.totalMaturityBen8per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        break;
      case "1L":
        this.maturity4per = Math.round(
          safeEval(this,
            "this.successJson.totalMaturityBen4per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        this.maturity8per = Math.round(
          safeEval(this,
            "this.successJson.totalMaturityBen8per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        break;

      case "1W":
        var totalMaturityBenefit4per = 0;
        var totalMaturityBenefit8per = 0;

        totalMaturityBenefit4per = Math.trunc(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit4percent" +
            this.formInputsByUser.policyTerm +
            ""
          )
        );
        totalMaturityBenefit8per = Math.trunc(
          safeEval(this,
            "this.successJson.TotalMaturityBenefit8percent" +
            this.formInputsByUser.policyTerm +
            ""
          )
        );

        this.successJson.totalMaturityBenefit4per = totalMaturityBenefit4per;
        this.successJson.totalMaturityBenefit8per = totalMaturityBenefit8per;
        break;

      case "3G":
        this.successJson.totalMaturityBenefit = 0;
        for (
          var i = 1;
          i <=
          parseInt(this.formInputsByUser.payoutPeriods) +
          parseInt(this.formInputsByUser.policyTerm);
          i++
        ) {
          // if (i == this.formInputsByUser.policyTerm) {
          this.successJson.totalMaturityBenefit += Math.trunc(
            safeEval(this,"this.successJson.gaur_maturity_ben" + i + "")
          );
          // }
        }
        break;
      case "3X":
        this.successJson.Total_Matuarity_4 = Math.round(
          safeEval(this,
            "this.successJson.TotMaturityBenefit4per" +
            this.formInputsByUser.PolicyTerm
          )
        );

        this.successJson.Total_Matuarity_8 = Math.round(
          safeEval(this,
            "this.successJson.TotMaturityBenefits8per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        break;
      case "3Z":
        this.successJson.Total_Matuarity_4 = Math.round(
          safeEval(this,
            "this.successJson.TotMaturityBenefit4per" +
            this.formInputsByUser.PolicyTerm
          )
        );

        this.successJson.Total_Matuarity_8 = Math.round(
          safeEval(this,
            "this.successJson.TotMaturityBenefits8per" +
            this.formInputsByUser.PolicyTerm
          )
        );
        break;
    }
  }
}
