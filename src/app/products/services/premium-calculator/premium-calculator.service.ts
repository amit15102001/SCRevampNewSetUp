import { formatCurrency } from "@angular/common";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { StringConstantService } from "../../../shared/app-string/string-constant.service";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
@Injectable({
  providedIn: "root",
})
export class PremiumCalculatorService {
  stringifyJson: any;

  constructor(
    private router: Router,
    public apiServiceService: ApiServiceService,
    private stringServ: StringConstantService,
    private sessionStorageService: SessionStorageService,
  ) {}
  calculatePremiumAPICall(inputObj: any, serviceName: any) {
    ;
    return new Promise((resolve) => {
      let words = this.router.url.split("/");
      let endRoute = words[words.length - 1];
      endRoute = endRoute.replaceAll("-", "_");

      let resultTag = serviceName + "Result";
      this.apiServiceService.callServiceHits(serviceName, "", "");
      this.apiServiceService
        .makePostRequestPOS(serviceName, inputObj.requestBody)
        .subscribe({
          next: (data) => {
            //
            console.log(data, "data");
            data = data?.[resultTag];
            data = Object?.values(data)[0];
            var JSONData = this.getData(serviceName, data, inputObj);

            resolve(JSONData);
          },
          error: (error) => {
            resolve("Please Try Again. !!!");
          },
        });
    });
  }

  getData(serviceName: any, data: any, inputObj: any) {
    data.productDetails = inputObj.productDetails;
    switch (serviceName) {
      case "getPremiumeShieldNext":
        if (data.errCode == "1") {
          if (data.minValPremiumError != undefined) {
            return data.minValPremiumError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          }
        }
        break;

      case "getPremiumSmartShieldNew":
        var error = data.errCode;
        if (error != undefined && error == 1) {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          }
        }
        var sumOfRiders =
          parseFloat(data.premADBWithoutDisc) +
          parseFloat(data.premATPDBWithoutDisc);
        var premBasic = parseFloat(data.basicPremWithoutDisc);
        var premCRITI_AfterModal_N_LSA_disc = parseFloat(
          data.premCC13WithoutDisc,
        );
        var error: any = "";

        if (premBasic * 0.3 < sumOfRiders) {
          error =
            "Total of Rider Premium should not be greater than 30% of the Base Premium";
        } else if (premBasic < premCRITI_AfterModal_N_LSA_disc) {
          error =
            "Premium for Criti Care 13 rider should not be more than the base premium.";
        }

        if (error != "") {
          data.errCode = "1";
          return error;
        }
        break;

      // add by amit
      case "getSmartShieldPlus":
        if (data.errCode == "1") {
          if (data.minValPremiumError != undefined) {
            return data.minValPremiumError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          }
        }
        break;

      case "getPremiumSaralPensionNext":
        var error = data.errCode;
        if (error == 1) {
          return data.minPremError;
        }

        var minAnnuity = inputObj.formInputsByUser.payoutMonth * 1000;
        if (parseInt(data.AnnuityAmount) < minAnnuity) {
          data.errCode = "1";
          return "Annuity amount should not be less than " + minAnnuity;
        }
        break;

      case "getPremiumSmartAnnuityPlus11":
        var c = new Date();
        var day, month, year;
        var annuityPayoutMode = inputObj.formInputsByUser.annuityPayoutMode;

        var planType = inputObj.formInputsByUser.annuityPlanType;
        var deferedInt = 0;
        if (planType == "Deferred Annuity") {
          deferedInt = parseInt(inputObj.formInputsByUser.deferredPeroid);

          inputObj.formInputsByUser.annuity_payable = data.Survival_Benefit13;
        } else {
          inputObj.formInputsByUser.annuity_payable = data.Survival_Benefit1;
        }

        if (annuityPayoutMode == "Yearly") {
          inputObj.formInputsByUser.strAnnuityAmtPayable = `${new Intl.NumberFormat(
            "en-IN",
          ).format(data.annuityAmtPayable)} every year`;
          c.setMonth(c.getMonth() + 12);
          c.setFullYear(c.getFullYear() + deferedInt);
          day = c.getDate();
          month = c.getMonth() + 1;
          year = c.getFullYear();
        } else if (annuityPayoutMode == "Half Yearly") {
          inputObj.formInputsByUser.strAnnuityAmtPayable = `${new Intl.NumberFormat(
            "en-IN",
          ).format(data.annuityAmtPayable)} every half year`;

          c.setMonth(c.getMonth() + 6);
          c.setFullYear(c.getFullYear() + deferedInt);
          day = c.getDate();
          month = c.getMonth() + 1;
          year = c.getFullYear();
        } else if (annuityPayoutMode == "Quarterly") {
          inputObj.formInputsByUser.strAnnuityAmtPayable = `${new Intl.NumberFormat(
            "en-IN",
          ).format(data.annuityAmtPayable)} every quarter`;

          c.setMonth(c.getMonth() + 3);
          c.setFullYear(c.getFullYear() + deferedInt);
          day = c.getDate();
          month = c.getMonth() + 1;
          year = c.getFullYear();
        } else if (annuityPayoutMode == "Monthly") {
          inputObj.formInputsByUser.strAnnuityAmtPayable = `${new Intl.NumberFormat(
            "en-IN",
          ).format(data.annuityAmtPayable)} every month`;
          c.setMonth(c.getMonth() + 1);
          c.setFullYear(c.getFullYear() + deferedInt);
          day = c.getDate();
          month = c.getMonth() + 1;
          year = c.getFullYear();
        }
        inputObj.formInputsByUser.annuityAmtDate =
          day + "/" + month + "/" + year;
        if (
          inputObj.formInputsByUser.annuityOption ===
            "Deferred Life and Last Survivor annuity with Refund of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life and Last Survivor - 100% Annuity with Return of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life Annuity with Return of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life Annuity with Return of Balance Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Deferred Life Annuity with Return of Purchase Price"
        ) {
          inputObj.formInputsByUser.SumAssured = data.purchasePrice;
          inputObj.formInputsByUser.SumAssuredonDeath = data.purchasePrice;
        } else {
          inputObj.formInputsByUser.SumAssured = "0";
          inputObj.formInputsByUser.SumAssuredonDeath = "0";
        }
        if (
          inputObj.formInputsByUser.annuityOption ===
            "Deferred Life and Last Survivor annuity with Refund of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life and Last Survivor - 100% Annuity with Return of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life Annuity with Return of Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Life Annuity with Return of Balance Purchase Price" ||
          inputObj.formInputsByUser.annuityOption ===
            "Deferred Life Annuity with Return of Purchase Price"
        ) {
          inputObj.formInputsByUser.SumAssured = data.purchasePrice;
          inputObj.formInputsByUser.SumAssuredonDeath = data.purchasePrice;
        } else {
          inputObj.formInputsByUser.SumAssured = "0";
          inputObj.formInputsByUser.SumAssuredonDeath = "0";
        }

        let strOptionNo = inputObj.formInputsByUser.annuityOptionNo;
        let AnnuityOption = inputObj.formInputsByUser.annuityOption;

        if (
          strOptionNo === "2.1" ||
          strOptionNo === "2.3" ||
          strOptionNo === "2.2"
        ) {
          inputObj.formInputsByUser.perAnnuitySecond = "100%";
        } else {
          inputObj.formInputsByUser.perAnnuitySecond = "Not Applicable";
        }
        if (strOptionNo === "1.2") {
          inputObj.formInputsByUser.benfitPayAbleDeath =
            data.PayableDeathBenefits;
        } else if (strOptionNo === "2.3" || strOptionNo === "1.10") {
          inputObj.formInputsByUser.benfitPayAbleDeath =
            "Refer Column (8) in the below illustration";
        } else if (
          strOptionNo === "2.2" &&
          AnnuityOption ===
            "Life and Last Survivor - 100% Annuity with Return of Purchase Price"
        ) {
          inputObj.formInputsByUser.benfitPayAbleDeath =
            data.PayableDeathBenefits + " (on death of last survivor)";
        } else {
          inputObj.formInputsByUser.benfitPayAbleDeath = "Not Applicable";
        }
        if (data.errCode == "1") {
          if (data.minAnnuityAmountError != undefined) {
            return data.minAnnuityAmountError;
          }
        }

        break;

      case "getPremiumSmartElite":
        data.productDetails = inputObj.productDetails;
        data.premiumFreq = inputObj.formInputsByUser.premiumFrequency;
        data.premAmount = inputObj.formInputsByUser.premiumAmount;
        (data.premFreqMode = inputObj.formInputsByUser.premiumfrequencymode),
          (data.ppt = inputObj.formInputsByUser.premiumPayingTerm);
        break;

      case "getPremiumRetireSmart":
        data.productDetails = inputObj.productDetails;
        data.premPayOption = inputObj.formInputsByUser.premiumPayingOption;
        data.premiumFreq = inputObj.formInputsByUser.frequencyMode;
        data.premiumAmount = inputObj.formInputsByUser.TotalPremAmt;
        data.ppt =
          inputObj.formInputsByUser.premiumPayingTerm == "Single"
            ? "1"
            : inputObj.formInputsByUser.premiumPayingTerm;
        data.policyTerms = inputObj.formInputsByUser.policyTerm;
        var annuityRates =
          data.annuityRates !== undefined && data.annuityRates !== null
            ? data.annuityRates
            : 0;

        if (
          inputObj.formInputsByUser.maturityAnnuityoption != undefined &&
          inputObj.formInputsByUser.maturityAnnuityoption.includes(
            "Life and Last  Survivor",
          )
        ) {
          inputObj.formInputsByUser.illustrationPurposeText =
            "The values shown above are for illustration purpose only. This illustration is based on an annuity rate of " +
            annuityRates +
            " per INR 1000 vesting amount. We do not guarantee the annuity rates.  The actual annuity amount depends on the prevailing annuity rates at the time of vesting. The amounts of annuity based on the assumed investment return of 8% p.a & 4% p.a. are not upper or lower limits of what you might get back. For details on risk factors, terms and conditions, please read sales brochure carefully." +
            "\n" +
            "For the calculation of annuity rate, we have considered the same age for primary Annuitants and secondary Annuitants.";
        } else {
          inputObj.formInputsByUser.illustrationPurposeText =
            "The values shown above are for illustration purpose only. This illustration is based on an annuity rate of " +
            annuityRates +
            " per INR 1000 vesting amount. We do not guarantee the annuity rates.  The actual annuity amount depends on the prevailing annuity rates at the time of vesting. The amounts of annuity based on the assumed investment return of 8% p.a & 4% p.a. are not upper or lower limits of what you might get back. For details on risk factors, terms and conditions, please read sales brochure carefully.";
        }
        if (inputObj.formInputsByUser.premiumPayingOption == "Single") {
          inputObj.formInputsByUser.PremPayingTermPDF =
            "One time at the inception of the policy";
          inputObj.formInputsByUser.modeOrFreqOfPremiumpayment =
            "One time at the inception of the policy";
        } else {
          inputObj.formInputsByUser.modeOrFreqOfPremiumpayment =
            inputObj.formInputsByUser.frequencyMode;
          if (inputObj.formInputsByUser.premiumPayingOption == "Regular") {
            inputObj.formInputsByUser.PremPayingTermPDF = "Same as Policy Term";
          } else {
            inputObj.formInputsByUser.PremPayingTermPDF =
              inputObj.formInputsByUser.premiumPayingTerm;
          }
        }
        break;

      case "getPremiumShubhNivesh":
        if (data.errCode == "1") {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          }
        }
        break;

      case "getPremiumSaralPension":
        if (data.errCode == "1") {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          }
        }
        break;

      case "getPremiumSmartPrivilege":
        var error = data.errCode;
        console.log(data);
        // if (error != undefined && error == 1){
        if (data.minPremError != undefined) {
          return data.minPremError;
        } else if (data.minRiderPremError != undefined) {
          data.minRiderPremError.replace(" | ", " and ");
          return data.minRiderPremError;
        } // }
        break;

      case "getPremiumSmartFortuneWealthBuilder":
        var error = data.errCode;
        console.log(data);
        // if (error != undefined && error == 1) {
        if (data.minPremError != undefined) {
          return data.minPremError;
        } else if (data.minRiderPremError != undefined) {
          data.minRiderPremError.replace(" | ", " and ");
          return data.minRiderPremError;
        }
        // }
        break;

      case "getPremiumSmartMoneyBackGold":
        var error = data.errCode;
        if (error == 1) {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          } else {
            return this.stringServ.productFailure;
          }
        }
        break;

      case "getPremiumSmartFuture":
        var error = data.errCode;
        if (error == 1) {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else {
            return this.stringServ.productFailure;
          }
        }
        break;

      case "getPremiumSmartPlatinaYoung":
        var error = data.errCode;
        if (error == 1) {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else {
            return this.stringServ.productFailure;
          }
        }
        break;

      default:
        var error = data.errCode;
        if (error == 1) {
          if (data.minPremError != undefined) {
            return data.minPremError;
          } else if (data.minRiderPremError != undefined) {
            return data.minRiderPremError;
          } else if (data.errorMessage != undefined) {
            return data.errorMessage;
          } else {
            return this.stringServ.productFailure;
          }
        }
        break;
    }
    return data;
  }

  emi_numDifferentiation(value: number) {
    var val = Math.abs(value);
    var finalVal;
    if (val >= 125000000) {
      finalVal = val / 10000000 + " Cr";
    } else if (val >= 10000000) {
      finalVal = val / 10000000 + " Cr";
    } else if (val >= 150000) {
      finalVal = val / 100000 + " L";
    } else if (val >= 100000) {
      finalVal = val / 100000 + " L";
    } else if (val >= 1000) finalVal = val / 1000 + " K";
    else if (val == 0) finalVal = 0;
    return finalVal;
  }

  valRiderPremium(
    sumOfRiders: any,
    premBasic: any,
    premCRITI_AfterModal_N_LSA_disc: any,
  ) {
    var error = "";
    if (premBasic * 0.3 < sumOfRiders) {
      error =
        "Total of Rider Premium should not be greater than 30% of the Base Premium";
    } else if (premBasic < premCRITI_AfterModal_N_LSA_disc) {
      error =
        "Premium for Criti Care 13 rider should not be more than the base premium.";
    }
    return error;
  }
}
