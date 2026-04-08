import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";

@Injectable({
  providedIn: "root",
})
export class TransactionsService {
  constructor(private apiServiceService: ApiServiceService) {}

  getSrDetails(policyNo: any, fromDate: any, toDate: any) {
    return new Promise((resolve, reject) => {
      let serviceName = "getSRdetail_sc";

      const resultTag = serviceName + "Result";

      var authkey = this.apiServiceService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                   <strPolicyNo>${policyNo}</strPolicyNo>      
                   <strFromDate>${fromDate}</strFromDate>
                   <strToDate>${toDate}</strToDate>
                   <strAuthKey>${authkey}</strAuthKey>
                  </${serviceName}>`;

      this.apiServiceService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((res) => {
          resolve(res[resultTag]?.NewDataSet?.Table1);
        });
    });
  }
}
