import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';

@Injectable({
  providedIn: 'root',
})
export class OnlineRevivalDeclarationService {
   constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private encryptionService: EncryptionService,
  ) {}

  getPolicyDetailsOLD(propNo: any, loginType: any) {
    return new Promise((resolve, reject) => {
      let serviceName = (
        this.serviceListService.apiNameList.getPolicyDetailsmrtsc as any
      )[loginType];
      let resultTag = serviceName + "Result";

      let csrfTokenValue = this.apiService.get104AuthKey();

      let requestBody = `
                        <${serviceName} xmlns="http://tempuri.org/">
                            <strCode></strCode>
                            <strPolicyNumber>${propNo}</strPolicyNumber>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            ${this.apiService.getSecurityParameters(
                              "",
                              loginType,
                            )}
                        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

    getPolicyDetails(propNo: any, loginType: any, dob?: any, mobile?: any) {
    return new Promise((resolve, reject) => {
      let serviceName = (
        this.serviceListService.apiNameList.getPolicyDetailsmrtsc as any
      )[loginType];
      let resultTag = serviceName + "Result";

      let csrfTokenValue = this.apiService.get104AuthKey();

        let requestBody = "";
      if (loginType == "pre") {
        requestBody = `
                        <${serviceName} xmlns="http://tempuri.org/">
                          <BLN>${propNo}</BLN>
                          <ARK>${csrfTokenValue}</ARK>
                          <DBO>${dob}</DBO>
                          <MBL>${mobile}</MBL>
                          <CDO></CDO>
                        </${serviceName}>`;
      } else {
        requestBody = `
                        <${serviceName} xmlns="http://tempuri.org/">
                            <strCode></strCode>
                            <strPolicyNumber>${propNo}</strPolicyNumber>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            ${this.apiService.getSecurityParameters(
                              "",
                              loginType,
                            )}
                        </${serviceName}>`;
      }

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          // resolve(response?.[resultTag]);
          if (loginType == "pre") {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            response = this.apiService.xmlToJson(response, "NewDataSet");
            resolve(response);
          } else resolve(response?.[resultTag]);
        });
    });
  }

  isAgentNumber = (mobileNumber: string) => {
    return new Promise((resolve, reject) => {
      let serviceName = this.serviceListService.apiNameList.isAgentNumber;
      let resultTag = serviceName + "Result";

      let csrfTokenValue = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <BLN>${mobileNumber}</BLN>
                            <AKY>${csrfTokenValue}</AKY>
                        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(response == 1);
        });
    });
  };

  SaveDGHDataAsyncTask(xmlString: any, requiredDGH: boolean) {
    return new Promise((resolve, reject) => {
      let serviceName = this.serviceListService.apiNameList.saveDGH_smart;

      let csrfTokenValue = this.apiService.get104AuthKey();
      let resultTag = serviceName + "Result";
      let requestBody = `
             <${serviceName} xmlns="http://tempuri.org/">
             <BLN>${xmlString}</BLN>
             <ARK>${csrfTokenValue}</ARK>
             </${serviceName}>`;
      if (!requiredDGH) {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      } else resolve("1");
    });
  }
}
