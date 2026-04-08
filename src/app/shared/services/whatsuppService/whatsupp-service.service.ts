import { Injectable } from '@angular/core';
import { ApiServiceService } from '../api-service/api-service.service';
import { EncryptionService } from '../encryption/encryption.service';
import { ServiceListService } from '../../app-string/service-list.service';

@Injectable({
  providedIn: 'root'
})
export class WhatsuppServiceService {

  constructor(
    private serviceListService:ServiceListService,
    private apiService:ApiServiceService,
    private encryptionService: EncryptionService,
    
  ) { }


   getUserwhatsuppCheckStatus(policynomobileemail: any) {
      return new Promise((resolve, reject) => {
        const serviceName = this.serviceListService.apiNameList.whatsuppstatuscheck;
        const resultTag = serviceName + "Result";
        var csrfTokenValue = this.apiService.get104AuthKey();
        // build SOAP request
        var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <BLN>${policynomobileemail}</BLN>
        <ARK>${csrfTokenValue}</ARK>
        </${serviceName}>`;  
        this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
          (response) => {
            console.log("respsne",response);
            try {
              response = this.encryptionService.decryptUsingAES256(
                response?.[resultTag],
              );
              resolve(response);
            } catch (error) {
              resolve(0);
            }
          },
          (error) => {
            console.log("getUserwhatsuppCheckStatus", error);
            resolve(0);
          },
        );
      });
    }

}
