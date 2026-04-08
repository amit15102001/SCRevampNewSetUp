import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class PreLoginService {

  constructor(
    private serviceListService: ServiceListService,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
  ) { }



  saveGTMCode() {
    return new Promise((resolve) => {
      var getCookie = (cookieName: any) => {
        let cookie: { [index: string]: any } = {};
        document.cookie.split(";").forEach((el) => {
          let [key, value] = el.split("=");
          cookie[key.trim()] = value;
        });
        return cookie[cookieName];
      };


      const serviceName = this.serviceListService.apiNameList.GTMCode;
      const resultTag = serviceName + "Result";
      let custId = this.sessionStorageService.getCustomerId();
      let gaid = getCookie("lsGAID_v3");
      let nvId = getCookie("_nv_uid");
      nvId = nvId?.split(".");
      nvId = nvId?.[2];
      gaid = gaid ? gaid : "";
      nvId = nvId ? nvId : "";
      if (nvId !== "") custId = custId + "|" + nvId;
      if (gaid == "" && nvId == "") resolve("1");
      else {
        var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strGTMCode>${gaid}</strGTMCode>
                                    <strCustID>${custId}</strCustID>
                                    <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            resolve(response?.[resultTag]);
          });
      }
    });
  }

}
