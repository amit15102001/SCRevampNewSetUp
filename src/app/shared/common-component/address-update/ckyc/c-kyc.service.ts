import { Injectable } from '@angular/core';
import { ServiceListService } from '../../../app-string/service-list.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';

@Injectable({
  providedIn: 'root',
})
export class CKycService {
  constructor(
    private serviceList: ServiceListService,
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService
  ) { }

  getcKYCSearchDetail(ID_NO: string, ID_TYPE: string, loginType: any) {
    return new Promise((resolve, reject) => {
      loginType = 'open'
      let serviceName = (this.serviceList.apiNameList.cKyc as any)?.[loginType];
      let custId =
        loginType == "post" ? this.sessionStorageService.getCustomerId() : "";
      let jsonData = {
        MODE: "SEARCH",
        ID_TYPE: ID_TYPE,
        ID_NO: ID_NO,
        Source: "SBIL",
        AuthKey: "$Sbilife@12345$",
      };
      let rawBody = "";
      if (loginType == "post") {
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
                        <BLN>${JSON.stringify(jsonData)}</BLN>
                        ${loginType == "post" ? `<AOK>${custId}</AOK>` : ""}
                    <ARK>${this.apiService.get104AuthKey()}</ARK>
                        ${this.apiService.getSecurityParameters("", loginType, true)}
                        </${serviceName}> 
                    `;
      } else {
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">   
                    <BLN>${JSON.stringify(jsonData)}</BLN>
                    <ARK>${this.apiService.get104AuthKey()}</ARK>
                    </${serviceName}> `;
      }

      this.apiService
        .makePostRequestWithXMLOutput(serviceName, rawBody)
        .subscribe((response) => {
          console.log(response);

          resolve(response);
        });
    });
  }

  getcKYCDownloadDetail(CKYC_NO: any, holderDob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      loginType = "open"
      let serviceName = (this.serviceList.apiNameList.cKyc as any)?.[loginType];
      let custId =
        loginType == "post" ? this.sessionStorageService.getCustomerId() : "";
      var jsonData = `{"MODE":"DOWNLOAD",
              "CKYC_NO":"${CKYC_NO}",
              "AUTH_FACTOR_TYPE":"1",
              "AUTH_FACTOR":"${holderDob}",
              "Source":"SBIL",
              "AuthKey":"$Sbilife@12345$"}`;
      var rawBody;
      rawBody = `<${serviceName} xmlns="http://tempuri.org/">
                     <BLN>${jsonData}</BLN>
                     ${loginType == "post" ? `<AOK>${custId}</AOK>` : ""}
                    <ARK>${this.apiService.get104AuthKey()}</ARK>
                        ${this.apiService.getSecurityParameters("", loginType, true)}
                    </${serviceName}>`;

      this.apiService
        .makePostRequestWithXMLOutput(serviceName, rawBody)
        .subscribe((response: any) => {
          resolve(response);
        });
    });
  }
}
