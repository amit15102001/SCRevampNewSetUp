import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class AadharMaskingService {
  constructor(
    private apiService: ApiServiceService,
    private servListService: ServiceListService,
  ) {}

  getMaskedAdhar = (base64Data: any, policyNumber: any) => {
    return new Promise((resolve, reject) => {
      const serviceName = this.servListService.apiNameList.aadhaarMasking;
      const resultTag = serviceName + "Result";
      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strInput>${base64Data}</strInput>
                            <strEmailId></strEmailId>
                            <strMobileNo></strMobileNo>
                            <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                            <strToken></strToken>
                            <strCode></strCode>
                                </${serviceName}>`;
      this.apiService.callServiceHits(serviceName, policyNumber, "");
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  };
}
