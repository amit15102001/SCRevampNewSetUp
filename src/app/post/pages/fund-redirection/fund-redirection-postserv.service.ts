import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class FundRedirectionPostservService {
 constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private serviceList: ServiceListService,
  ) {}

  //get policies for fund redirection

  getPoliciesForFR(loginType: string) {
    ;
    return new Promise((resolve, reject) => {
      let custId = this.sessionStorageService.getCustomerId();
      var serviceName = (
        this.serviceList.apiNameList.getPoliciesForFundRedirection as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      this.apiService.callServiceHits(serviceName, custId, "");

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                      <strCustomerID>${custId}</strCustomerID>
                                      <strAuthKey>${csrfTokenValue}</strAuthKey>
                                      ${this.apiService.getSecurityParameters(
                                        "",
                                        loginType,
                                      )}
                                  </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          response = response?.[resultTag];
          resolve(response);
        });
    });
  }
}

