import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';

@Injectable({
  providedIn: 'root',
})
export class AddressListService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private encryptionService: EncryptionService,
  ) {}

  getNRIUser(dob: any, loginType: any, custId?: any) {
    return new Promise((resolve, reject) => {
      custId =
        loginType == "post"
          ? this.sessionStorageService.getCustomerId()
          : custId;
      var serviceName = "getnr_scr";
      var csrfTokenValue = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
     
      <BLN>${custId}</BLN>
      <ARK>${csrfTokenValue}</ARK>
      ${this.apiService.getSecurityParameters(dob, loginType, true)}
      </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let responseDate = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(responseDate);
        });
    });
  }
}
