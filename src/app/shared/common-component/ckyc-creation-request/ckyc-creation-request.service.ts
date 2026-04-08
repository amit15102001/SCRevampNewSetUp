import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';

@Injectable({
  providedIn: 'root',
})
export class CkycCreationRequestService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private serviceList: ServiceListService,
    private encryptionService: EncryptionService
  ) { }

  ckycCreateCrequest(
    policyNumber: string,
    proposalNumber: string,
    DocType: any,
    DocRef: any,
    loginType: string
  ) {
    let serviceName = (this.serviceList.apiNameList.ccr as any)?.[loginType];
    let resultTag = serviceName + "Result";
    this.apiService.callServiceHits(serviceName, policyNumber, policyNumber)
    return new Promise((resolve, reject) => {
      let AuthKey = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                              <BLN>${proposalNumber}</BLN>
                              <AOK>${policyNumber}</AOK>
                              <CBY>SMART_CARE</CBY>
                              <CTN>${this.sessionStorageService.getHolderName()}</CTN>
                              <DOT>${DocType}</DOT>
                              <DOR>${DocRef}</DOR>
                              <ARK>${AuthKey}</ARK>
                              ${this.apiService.getSecurityParameters("", loginType, true)}
                          </${serviceName}>`;

      try {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            if (response !== undefined) {
              response = this.encryptionService.decryptUsingAES256(
                response?.[resultTag]
              );

              resolve(response);
            } else {
              reject(0);
            }
          });
      } catch (error) {
        reject(0);
      }
    });
  }
}
