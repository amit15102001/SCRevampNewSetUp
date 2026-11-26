import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { EncryptionService } from "../encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class TransactionsService {
  constructor(private apiServiceService: ApiServiceService,
      private encryptionService:EncryptionService
  ) {}

  // getSrDetails(policyNo: any, fromDate: any, toDate: any) {
  //   return new Promise((resolve, reject) => {
  //     let serviceName = "getSRdetail_sc";

  //     const resultTag = serviceName + "Result";

  //     var authkey = this.apiServiceService.get104AuthKey();
  //     var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                  <strPolicyNo>${policyNo}</strPolicyNo>      
  //                  <strFromDate>${fromDate}</strFromDate>
  //                  <strToDate>${toDate}</strToDate>
  //                  <strAuthKey>${authkey}</strAuthKey>
  //                 </${serviceName}>`;

  //     this.apiServiceService
  //       .makePostRequestPOS(serviceName, requestBody)
  //       .subscribe((res) => {
  //         resolve(res[resultTag]?.NewDataSet?.Table1);
  //       });
  //   });
  // }
  getSrDetails(policyNo: any, fromDate: any, toDate: any) {
    return new Promise((resolve, reject) => {
      let serviceName = "getSRdetail_scr";

      const resultTag = serviceName + "Result";

      var authkey = this.apiServiceService.get104AuthKey();
      // var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      //              <strPolicyNo>${policyNo}</strPolicyNo>      
      //              <strFromDate>${fromDate}</strFromDate>
      //              <strToDate>${toDate}</strToDate>
      //              <strAuthKey>${authkey}</strAuthKey>
      //             </${serviceName}>`;
       var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <BLN>${policyNo}</BLN>      
      <FDT>${fromDate}</FDT>
      <TDT>${toDate}</TDT>
      <ARK>${authkey}</ARK>
                  </${serviceName}>`;

      this.apiServiceService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((res) => {
           res = this.encryptionService.decryptUsingAES256(res?.[resultTag]);
          if (res != 0) {
            res = this.apiServiceService.xmlToJson(res, "NewDataSet");
          }
          resolve(res[resultTag]?.NewDataSet?.Table1);
        });
    });
  }
}
