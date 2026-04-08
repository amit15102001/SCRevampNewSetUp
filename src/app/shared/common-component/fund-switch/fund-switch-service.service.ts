import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { EncryptionService } from '../../services/encryption/encryption.service';

@Injectable({
  providedIn: 'root',
})
export class FundSwitchServiceService {
  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
    private encryptionService: EncryptionService,
  ) { }

  getPoliciesForFundSwitch(loginType: string, custId: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getPoliciesForFundSwitch as any
      )?.[loginType];
      var resultTag = serviceName + "Result";
      var customerID = custId;

      this.apiService.callServiceHits(serviceName, customerID, "");
      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strCustID>${customerID}</strCustID>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((fundSwitchData) => {
          resolve(fundSwitchData?.[resultTag]);
        });
    });
  }

  checkAssignee(policyNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.checkAssignPresent as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  getAssigneeName(policyno: any, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getAssigneName as any
      )?.[loginType];
      var resultTag = "Dataset";

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyno}</strPolicyNo>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  checkNominee(policyNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName =
        this.serviceListService.apiNameList.checkNominee;
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strpolicyNumber>${policyNumber}</strpolicyNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  getFundValues(policyno: any, loginType: string, dob?: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getFundValue as any
      )?.[loginType];
      var resultTag = serviceName + "Result";
      let requestBody = "";
      var csrfTokenValue = this.apiService.get104AuthKey();
      if (loginType == "post") {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                    <strPolicyNo>${policyno}</strPolicyNo>
                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                    ${this.apiService.getSecurityParameters("", loginType)}
                </${serviceName}>`;
      }
      else if (loginType == 'campaign' || loginType == 'chatbot') {
        requestBody = `
            <${serviceName} xmlns="http://tempuri.org/">
              <POL>${policyno}</POL>
              <DBL>${dob}</DBL>
              <ARK>${csrfTokenValue}</ARK>
            </${serviceName}>
          `;
      }
      else {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <BLN>${policyno}</BLN>
                                    <ARK>${csrfTokenValue}</ARK>
                      </${serviceName}>`;
      }

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (loginType != "post") {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            response = `<${resultTag}>${response}</${resultTag}>`;
            response = this.apiService.xmlToJson(response, resultTag);
          }
          resolve(response?.[resultTag]);
        });
    });
  }

  getFundDetails(policyNumber: any, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getFundDetails as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters111("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  switchValidation(
    policyNumber: any,
    fromList: string,
    toList: string,
    loginType: string,
  ) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.switchValidation as any
      )?.[loginType];
      var resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strswitchfrom>${fromList}</strswitchfrom>
                                    <strswitchto>${toList}</strswitchto>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters(
        "",
        loginType,
      )}
                                </${serviceName}>`;

      this.apiService.callServiceHits(serviceName, policyNumber, "");
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }

  switchFund(policyNumber: any, fromList: string, toList: string) {
    return new Promise((resolve, reject) => {
      var serviceName = this.serviceListService.apiNameList.switchFund;
      var resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strswitchfrom>${fromList}</strswitchfrom>
                                    <strswitchto>${toList}</strswitchto>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;

      this.apiService.callServiceHits(serviceName, policyNumber, "");
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }
}
