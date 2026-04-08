import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { BehaviorSubject, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AbrRiderStatusService {
  constructor(
    private apiService: ApiServiceService,
    private encryptionSevice: EncryptionService,
  ) {}

  private storageKey = 'parsedResponse';
  private parsedResponseSubject = new BehaviorSubject<any>(
    this.getStoredResponse(),
  );
  parsedCardResponse$ = this.parsedResponseSubject.asObservable();

  private getStoredResponse(): any {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : null;
  }

  setParsedResponse(data: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(data)); // persist
    this.parsedResponseSubject.next(data); // push to subject
  }

  clearParsedResponse() {
    localStorage.removeItem(this.storageKey);
    this.parsedResponseSubject.next(null);
  }

  getABRData(proposalNo: any) {
    let serviceName = 'getABR_sc';
    return new Observable((observer) => {
      let request = `<getABR_sc xmlns="http://tempuri.org/">
      <strProposalNo>${proposalNo}</strProposalNo>
      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
      </getABR_sc>`;
      console.log(request);
      this.apiService.makePostRequestPOS(serviceName, request).subscribe(
        (response: any) => {
          try {
            // let decrypted = this.encryptionSevice.decryptUsingAES256(response.getABR_scResult).trim();
            // console.log();
            // let jsonString = this.apiService.xmlToJson(response.getABR_scResult, "NewDataSet");
            // let parsedResponse = typeof jsonString === "string" ? JSON.parse(jsonString) : jsonString;
            console.log(response.getABR_scResult);
            observer.next(response.getABR_scResult);
            observer.complete();
          } catch (error) {
            observer.error('Error parsing response: ' + error);
          }
        },
        (error) => {
          console.error('API Call Error:', error);
          observer.error(error);
        },
      );
    }).pipe(map((response) => response));
  }

  getABRWFStatus(proposalNo: any, clientID: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'getABRWFStatus_sc';
      var resultTag = serviceName + 'Result';

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strProposalNo>${proposalNo}</strProposalNo>
                                    <strCustID>${clientID}</strCustID>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }
  //testcase
  getPremiumPay_CAG(policyNo: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'getPremiumPay_CAG';
      var resultTag = serviceName + 'Result';

      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNo}</strPolicyNo>
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
