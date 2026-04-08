import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class PolicyVerificationService {
  //? Service created by Harshal 2.0
  constructor(
    private apiServ: ApiServiceService,
    private servList: ServiceListService,
  ) {}

  validatePolicy(policyNumber: any, dob: any) {
    return new Promise((resolve, reject) => {
      var tag = this.servList.apiNameList.verifyPolicy;
      var authkey = this.apiServ.get104AuthKey();
      let requestBody = `<${tag}  xmlns="http://tempuri.org/">
                                <strPolicyNo>${policyNumber}</strPolicyNo>
                                <strDOB>${dob}</strDOB>
                                <strAuthKey>${authkey}</strAuthKey>
                            </${tag}>`;

      this.apiServ.makePostRequestPOS(tag, requestBody).subscribe((response) => {
        resolve(response.verifyPolicy_scrResult == 1 ? true : false);
      });
    });
  }
}
