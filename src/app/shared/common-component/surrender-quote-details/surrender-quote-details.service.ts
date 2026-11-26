import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class SurrenderQuoteDetailsService {
  constructor(private apiService: ApiServiceService) {}
  SurrenderQuoteInquiry(policyNO: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'SurrenderQuoteInquiry';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                        <strpolicyNumber>${policyNO}</strpolicyNumber>
                        <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                      </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (res) => {
          let apiResponse = res?.[resultTag];
          if (apiResponse) {
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }
}
