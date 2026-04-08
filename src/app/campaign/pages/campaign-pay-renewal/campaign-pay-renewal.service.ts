import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { ServiceListService } from "../../../shared/app-string/service-list.service";
import { EncryptionService } from "../../../shared/services/encryption/encryption.service";

@Injectable({
  providedIn: "root",
})

export class CampaignPayRenewalService {
  constructor(
    private apiService: ApiServiceService,
    private servicelistService: ServiceListService,
    private encryptionService : EncryptionService
  ) { }

  getDetailsById(reqId: any) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = this.servicelistService.apiNameList.getGuid_sc;
      var resultTag = serviceName + "Result";
      var requestBody = `
                              <${serviceName} xmlns="http://tempuri.org/">
                                  <BLN>${reqId}</BLN>
                                  <ARK>${csrfTokenValue}</ARK>
                              </${serviceName}>`;

      this.apiService
        .makePostRequest(serviceName, requestBody)
        .subscribe((response) => {
          let guidDetails = this.encryptionService.decryptUsingAES256(response.gtgidtResult);
            console.log(guidDetails);

          // resolve(response?.[resultTag]);
          resolve(guidDetails);
        });
    });
  }
}
