import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { EncryptionService } from "../encryption/encryption.service";
import { StringConstantService } from "../../app-string/string-constant.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class FeedbackService {
  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
    private stringConstantService: StringConstantService,
    private encryptionService: EncryptionService,
  ) {}

  getFeedbackData(
    customerMobile: any,
    appRate: any,
    serviceRate: any,
    commentsId: any,
    policyHolderName: any,
  ) {
    return {
      customerMobile,
      appRate,
      serviceRate,
      commentsId,
      policyHolderName,
    };
  }

  saveAppRatingDetails(feedbackData: any) {
    return new Promise((resolve, reject) => {
      var serviceName = this.serviceListService.apiNameList.appRating;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      let requestBody = `
      <${serviceName} xmlns="http://tempuri.org/">
        <CUST_MOBILENO>${feedbackData.customerMobile}</CUST_MOBILENO>
        <CUST_FULL_NAME>${feedbackData.policyHolderName}</CUST_FULL_NAME>
        <CUST_APPS_RATING>${feedbackData.appRate}</CUST_APPS_RATING>
        <CUST_SERVICE_RATING>${feedbackData.serviceRate}</CUST_SERVICE_RATING>
        <CUST_APPS_RATING_COMMENTS>${feedbackData.commentsId}</CUST_APPS_RATING_COMMENTS>
        <strSource>${this.stringConstantService.source}</strSource>
        <strAuthKey>${csrfTokenValue}</strAuthKey>
      </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = response?.[resultTag];
          resolve(response);
        });
    });
  }

  saveFeedbackCRM(feedbackData: any, loginType: string) {
    return new Promise((resolve, reject) => {
      let serviceName= this.serviceListService.apiNameList.saveFeedback.post;
      // let serviceName = (
      //   this.serviceListService.apiNameList.saveFeedback as any
      // )[loginType];
      const resultTag = serviceName + "Result";

      let requestBody = `
      <${serviceName} xmlns="http://tempuri.org/">
      <BLN>${feedbackData.policyNumber}</BLN>
          <TPY>${feedbackData.appRate}</TPY>
          <DCS>${feedbackData.commentsId}</DCS>
          <ARK>${this.apiService.get104AuthKey()}</ARK>
          ${this.apiService.getSecurityParameters111("", loginType, true)}
      </${serviceName}>
      `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (response == "Client Session has expired!! Please login again.") {
            resolve({
              status: 0,
              data: this.stringConstantService.technicalFailureMsg1,
            });
          } else {
            resolve({ status: 1, data: response });
          }
        });
    });
  }
}
