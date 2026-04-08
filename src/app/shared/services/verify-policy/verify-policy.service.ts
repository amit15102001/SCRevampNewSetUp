import { Injectable } from "@angular/core";
import { ServiceListService } from "src/app/app-string/service-list.service";
import { ApiServiceService } from "src/app/services/api-service/api-service.service";

@Injectable({
  providedIn: "root",
})
export class VerifyPolicyService {
  constructor(
    private apiServ: ApiServiceService,
    private servList: ServiceListService,
  ) {}

  validatePolicy(policyNumber: any, dob: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.servList.apiNameList.verifyPolicy;
      const resultTag = serviceName + "Result";

      const authkey = this.apiServ.get104AuthKey();
      let requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strDOB>${dob}</strDOB>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;
      this.apiServ.callServiceHits(serviceName, policyNumber, "");
      this.apiServ
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag] == "1" ? true : false);
        });
    });
  }
}
