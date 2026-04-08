import { Injectable } from "@angular/core";
import moment from "moment";
import { ServiceListService } from "../../../shared/app-string/service-list.service";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { EncryptionService } from "../../../shared/services/encryption/encryption.service";


@Injectable({
  providedIn: 'root',
})
export class UnclaimedDetailsService {
  constructor(
    private serviceList: ServiceListService,
    private apiService: ApiServiceService,
    private encryptDecryptService: EncryptionService,
  ) {}
  async getUnclaimedDetail(dob: any, policy: any) {
    return new Promise((resolve) => {
      try {
        const authkey = this.apiService.get104AuthKey();
        const serviceName = "getUnclaimedDetail";
        const resultTag = serviceName + "Result";

        const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          <strDetIn>
        
            <BLN> ${policy}</BLN>
            <DBL>${moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY")}</DBL>
            <ARK>${authkey}</ARK>
            ${this.apiService.getSecurityParameters("", "post", true)}
          </strDetIn>
        </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            response = this.encryptDecryptService.decryptUsingAES256(
              response?.[resultTag],
            );
            if (
              response != 0 &&
              response != undefined &&
              response != null &&
              response != ""
            ) {
              response = this.apiService.xmlToJson(response, "Data");
              resolve(response?.Data?.Table);
            } else {
              resolve(0);
            }
          });
        //   const response = await this.apiService.makePostRequestPOS(serviceName, requestBody).toPromise();
        //   const re = this.encryptDecryptService.decryptUsingAES256(response?.[resultTag]);

        // if (response) {
        //   const jsonResponse = this.apiService.xmlToJson(decryptedResponse, "Data");
        //   return jsonResponse?.Data?.Table;
        // } else {
        //   return 0;
        // }
      } catch (error) {
        console.error(error);
        // return 0;
        resolve(0);
      }
    });
  }
  
}
