import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class BonusDetailsService {
  
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    
  ) {}

  getBonusStatement(policyNumber: any, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (this.serviceListService.apiNameList.getBonus as any)?.[
        loginType
      ];
      var resultTag = serviceName + "Result";

      this.apiService
        .callServiceHits(serviceName, policyNumber, "")
        .then((logService) => {
          var csrfTokenValue = this.apiService.get104AuthKey();
          let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters111("", loginType)}
                                </${serviceName}>`;
          // showLoader();
          this.apiService
            .makePostRequestPOS(serviceName, requestBody)
            .subscribe((response) => {
              // hideLoader();
              var data = response?.[resultTag];
              if (data == 0) {
                resolve(0);
              } else {
                data = data?.NewDataSet?.Table;
                var bonusList = new Array();
                if (!Array.isArray(data)) {
                  bonusList.push(data);
                } else {
                  bonusList = data;
                }
                resolve(bonusList);
              }
            });
        });
    });
  }
}
