import { Injectable } from '@angular/core';
import { ServiceListService } from '../../../shared/app-string/service-list.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class PersonalDetailsService {
  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
  ) {}

    // Get Family History
    getFamilyHistory(customerId: string, loginType: string) {
      return new Promise((resolve, reject) => {
        const serviceName = (
          this.serviceListService.apiNameList.getFamilyHistory as any
        )?.[loginType];
        const resultTag = serviceName + "Result";
  
        var csrfTokenValue = this.apiService.get104AuthKey();
        let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                             <custid>${customerId}</custid>
                             <strAuthKey>${csrfTokenValue}</strAuthKey>
                             ${this.apiService.getSecurityParameters("", loginType)}
                          </${serviceName}>`;
  
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((data) => {
            resolve(data?.[resultTag]);
          });
      });
    }
  
    // Save Family History
    saveFamilyHistory(familyXMLStr: any) {
      return new Promise((resolve, reject) => {
        const csrfTokenValue = this.apiService.get104AuthKey();
        const serviceName = this.serviceListService.apiNameList.saveFamilyHistory;
        const resultTag = serviceName + "Result";
  
        let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                      <xmlStr>${familyXMLStr}</xmlStr>
                                      <strAuthKey>${csrfTokenValue}</strAuthKey>
                                  </${serviceName}>`;
  
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((data) => {
            resolve(data?.[resultTag]);
          });
      });
    }
}
