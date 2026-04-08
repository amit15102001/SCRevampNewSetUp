import { formatDate } from "@angular/common";
import { Injectable } from "@angular/core";

import { ApiServiceService } from "../api-service/api-service.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
import { EncryptionService } from "../encryption/encryption.service";
import { StringConstantService } from "../../app-string/string-constant.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class CustomerDetailsService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private stringConstantService: StringConstantService,
    private encryptDecryptService: EncryptionService,
  ) {}

  getCustomerDetails(policyNumber: any, dob: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.getCustID;

      var formattedDOB = formatDate(dob, "MM/dd/yyyy", "en-IN");
      const resultTag = serviceName + "Result";
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
                        <BLN>${policyNumber}</BLN>
                        <ARK>${formattedDOB}</ARK>
                        <BDS></BDS>
                        <AYK>${this.apiService.get104AuthKey()}</AYK>
                        
                    </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response !== undefined || response !== null) {
            response = this.encryptDecryptService.decryptUsingAES256(
              response?.[resultTag],
            );
            response = this.apiService.xmlToJson(response, "PolicyDetails");
            if (response?.PolicyDetails !== undefined) {
              response = response?.PolicyDetails;
              if (
                (response.ScreenData !== undefined &&
                  response.ScreenData !== null) ||
                response.ErrCode == 1
              ) {
                if (
                  response.ScreenData.ErrDesc ==
                  "Your Policy Number is already registered."
                ) {
                  reject(
                    this.stringConstantService.alreadyRegisterDoForgetPINMsg,
                  );
                } else {
                  reject(response.ScreenData.ErrDesc);
                }
              } else {
                resolve(response);
              }
            } else {
              reject(this.stringConstantService.noRecordFound);
            }
          } else {
            reject(this.stringConstantService.serviceErrorOccured);
          }
        });
    });
  }
}
