import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { EncryptionService } from "../encryption/encryption.service";

@Injectable({
  providedIn: "root"
})
export class UpdateMarqueeService {
  constructor(
    private apiService: ApiServiceService,
    private encryptionService: EncryptionService
  ) { }

  getMsgString(serviceName: any) {
    return new Promise((resolve, reject) => {

      var key = serviceName;
      var source = "Smart Care";
      var service = "getMSG_scr";
      const resultTag = service + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();
      var requestBody = `<${service} xmlns="http://tempuri.org/">
          <BLN>${source}</BLN>
          <ARK>${key}</ARK>
          <AKY>${csrfTokenValue}</AKY>
          </${service}>`;
      resolve("");

      this.apiService.makePostRequestPOS(service, requestBody).subscribe(
        (response) => {
          response = this.encryptionService.decryptUsingAES256(response?.[resultTag]);
          response = this.apiService.xmlToJson(response, 'PolicyData')
          if (response?.PolicyData?.Table !== undefined) {
            var data = response?.PolicyData?.Table;
            if (Array.isArray(data)) {
              data = data[0];
            }
            resolve(data);
          }
          else resolve('');
        }
      );
    });
  }
}
