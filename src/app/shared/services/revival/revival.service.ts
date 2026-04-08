import { Injectable } from "@angular/core";
import moment from "moment";
import { ApiServiceService } from "../api-service/api-service.service";
import { EncryptionService } from "../encryption/encryption.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { StringConstantService } from "../../app-string/string-constant.service";

@Injectable({
  providedIn: "root",
})
export class RevivalService {
  productsCompulsoryAllowedForRenewal = [
    "1E",
    "1H",
    "07",
    "27",
    "28",
    "36",
    "38",
    "39",
  ];

  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private errorMsgListService: StringConstantService,
    private encryptionService: EncryptionService,
  ) {}

  getRevivalQuatation(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getRevivalQuote as any
      )[loginType];
      var resultTag = serviceName + "Result";
      this.getRevivalQuatationGlobal(policyNumber, dob, "pre")
        .then((response: any) => {
          let revivalPremium = "";
          if (
            response !== undefined &&
            response !== null &&
            response[resultTag] !== ""
          ) {
            if (response[resultTag].NewDataSet !== undefined) {
              response = response[resultTag].NewDataSet;
              if (response !== "") {
                if (
                  response.ErrorCode !== undefined &&
                  response.ErrorCode !== null &&
                  response.ErrorDescription !== null
                ) {
                  // alerttextParaId.innerHTML = response.ErrorDescription;
                  // showPopup();
                } else {
                  const revivalQuatationDetails = response;
                  revivalPremium =
                    revivalQuatationDetails?.QuotationSchedule[0]?.net_amount;
                }
              } else {
                // alerttextParaId.innerHTML = serviceFailureMsg;
                // showPopup();
              }
            } else {
              // alerttextParaId.innerHTML = serviceFailureMsg;
              // showPopup();
            }
          } else {
            // alerttextParaId.innerHTML = serviceFailureMsg;
            // showPopup();
          }
          resolve(revivalPremium);
        })
        .catch((error) => {
          // alerttextParaId.innerHTML = technicalFailureMsg;
          // showPopup();
          // self.hideLoader();
          resolve("");
        });
    });
  }

  getRevivalQuatationGlobal(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getRevivalQuote as any
      )[loginType];
      var resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();
      dob = dob == "" ? dob : moment(dob).format("MM/DD/yyyy");

      let requestBody = `
                          <${serviceName} xmlns="http://tempuri.org/">
                              <strPolicyNo>${policyNumber}</strPolicyNo>
                              <strAuthKey>${authkey}</strAuthKey>
                              ${this.apiService.getSecurityParameters(
                                dob,
                                loginType,
                              )}
                           </${serviceName}>`;

      try {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      } catch (error: any) {
        resolve("");
      }
    });
  }

  getPolicyMobilePaytmGlobal(policyNumber: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "";
      if (this.apiService.isCampaignPage) {
        serviceName = this.serviceListService.apiNameList.getMobileOpen;
      } else if (this.apiService.getIsLogin()) {
        serviceName = this.serviceListService.apiNameList.getMobilePost;
      } else {
        serviceName = this.serviceListService.apiNameList.getMobilePre;
      }
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      var requestBody = `
          <${serviceName} xmlns="http://tempuri.org/">
              <strPolicyNo>${policyNumber}</strPolicyNo>
              <strAuthKey>${csrfTokenValue}</strAuthKey>
              ${this.apiService.getSecurityParameters("")}
          </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response.getMobile_sc_newscrResult);
        });
    });
  }

  checkRPPaymentStatusGlobal1(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.checkpaymentStatus as any
      )[loginType];

      var resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      var requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
            <strPolicyNum>${policyNumber}</strPolicyNum>
            <strAuthKey>${csrfTokenValue}</strAuthKey>
            ${this.apiService.getSecurityParameters(dob, loginType)}
        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log(
            response?.[
              resultTag
            ].PolicyData?.Table?.TXN_STATUS.toLowerCase().trim(),
          );
          const transactionStatus =
            response?.[
              resultTag
            ].PolicyData?.Table?.TXN_STATUS.toLowerCase().trim();
          resolve(transactionStatus == "success" ? 1 : 0);
        });
    });
  }

  getRPPaymentStatusGlobal(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var requestBody;

      var serviceName = (
        this.serviceListService.apiNameList.checkpaymentStatus as any
      )[loginType];

      var resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      requestBody = `
          <${serviceName} xmlns="http://tempuri.org/">
              <strPolicyNum>${policyNumber}</strPolicyNum>
              <strAuthKey>${csrfTokenValue}</strAuthKey>
              ${this.apiService.getSecurityParameters(dob, loginType)}
          </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data) => {
          resolve(data?.[resultTag]);
        });
    });
  }

  getRevivalQuatationCampaing(policyNumber: any, dob: any) {
    return new Promise((resolve, reject) => {
      var serviceName = this.serviceListService.apiNameList.GetRevivalQuotation;

      var resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      let requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                                <strPolicyNo>${policyNumber}</strPolicyNo>
                                <strDOB>${moment(dob).format(
                                  "MM/DD/yyyy",
                                )}</strDOB>
                                <strAuthKey>${authkey}</strAuthKey>
                            </${serviceName}>`;

      try {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            resolve(response[resultTag]);
          });
      } catch (error: any) {
        resolve("");
      }
    });
  }

  isDHGFilledOnSameDay(selectedPolicyNo: any) {
    return new Promise((resolve, reject) => {
      var authkey = this.apiService.get104AuthKey();
      var serviceName = this.serviceListService.apiNameList.getdhghDetails;
      var resultTag = serviceName + "Result";
      let body = `<${serviceName} xmlns="http://tempuri.org/">
                            <policyno>${selectedPolicyNo}</policyno>
                            <strAuthKey>${authkey}</strAuthKey>
                        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, body)
        .subscribe((response) => {
          if (
            response !== undefined &&
            response !== null &&
            response?.[resultTag] !== ""
          ) {
            if (response?.[resultTag] == "1") {
              resolve(false);
            } else {
              resolve(false);
            }
          } else {
            reject(this.errorMsgListService.serviceFailureMsg);
          }
        });
    });
  }

  //Darsh
  isOnlineRevivalStatus(selectedPolicyNo: any) {
    return new Promise((resolve, reject) => {
      var authkey = this.apiService.get104AuthKey();
      var serviceName = this.serviceListService.apiNameList.getRvlstScr;
      var resultTag = serviceName + "Result";
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strDetIn>
                            <BLN>${selectedPolicyNo}</BLN>
                             <ARK>${authkey}</ARK>
                              ${this.apiService.getSecurityParameters(
                                "",
                                "post",
                                true,
                              )}
                              </strDetIn>
                        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          // console.log("jjj", response);

          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          // console.log("ressofservuce", response);

          response = `<${resultTag}>${response}</${resultTag}>`;
          response = this.apiService.xmlToJson(response, resultTag);

          // console.log("ressofservucexml", response);

          resolve(response?.[resultTag]);
        });
    });
  }
}
