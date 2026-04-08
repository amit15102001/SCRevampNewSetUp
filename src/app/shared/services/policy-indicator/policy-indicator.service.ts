import { Injectable } from "@angular/core";
import { ServiceListService } from "../../app-string/service-list.service";
import { ApiServiceService } from "../api-service/api-service.service";

@Injectable({
  providedIn: "root",
})
export class PolicyIndicatorService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
  ) {}

  isIndigoPolicy(policyNumber: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName: string = (
        this.serviceListService.apiNameList.policyLocator as any
      )[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      var requestObject = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNumber>${policyNumber}</strPolicyNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestObject)
        .subscribe((response) => {
          try {
            if (response?.[resultTag] !== undefined) {
              var locator = response?.[resultTag];
              if (locator == "INDIGO") resolve(true);
              else resolve(false);
            } else {
              resolve(0);
            }
          } catch (error) {
            resolve(0);
          }
        });
    });
  }
}
