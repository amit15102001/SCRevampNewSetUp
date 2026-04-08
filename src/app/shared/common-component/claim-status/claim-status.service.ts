import { Injectable } from "@angular/core";
import { formatDate } from "@angular/common";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";



@Injectable({
  providedIn: "root",
})
export class ClaimStatusService {
  constructor(
    private apiService: ApiServiceService,
    private servLst: ServiceListService,
  ) {}

  getClaimStatus(inputData: any) {
    return new Promise<void>((resolve, reject) => {
      const authkey = this.apiService.get104AuthKey();
      const serviceName: any = (this.servLst.apiNameList.claimTrackerprod as any)[
        inputData.loginType
      ];
      const resultTag = serviceName + "Result";

      const formattedDOB = inputData.dob
        ? formatDate(inputData.dob, "dd-MMM-yyyy", "en-US")
        : "";

      this.apiService.callServiceHits(serviceName, inputData.policyNumber, "");
      // const requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
      //                               <PolicyNo>${inputData.policyNumber}</PolicyNo>
      //                               <strAuthKey>${authkey}</strAuthKey>
      //                               ${this.apiService.getSecurityParameters(
      //                                 formattedDOB,
      //                                 inputData.loginType,
      //                               )}
      //                           </${serviceName}>`;

      let requestBody
            if (inputData.loginType == 'pre') {

                requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                <BLN>${inputData.policyNumber}</BLN>
                <AYT>${formattedDOB}</AYT>
                <TPO>${inputData.otp}</TPO>
                <AKY>${authkey}</AKY>
                 </${serviceName}>`;
            } else if (inputData.loginType == 'chatbot') {
                requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <POL>${inputData.policyNumber}</POL>
                                    <DBL>${inputData.dob}</DBL>
                                    <ARK>${authkey}</ARK>
                                  </${serviceName}>`;
            } else {
                requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <PolicyNo>${inputData.policyNumber}</PolicyNo>
                                    <strAuthKey>${authkey}</strAuthKey>
                                    ${this.apiService.getSecurityParameters(
                    formattedDOB, inputData.loginType
                )}
                                </${serviceName}>`;
            }

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
