import { Injectable } from "@angular/core";
import { ServiceListService } from "../../app-string/service-list.service";
import { ApiServiceService } from "../api-service/api-service.service";



@Injectable({
  providedIn: "root",
})
export class DematRematService {
  constructor(
    private serviceListName: ServiceListService,
    private apiService: ApiServiceService,
  ) {}

  saveDematRematRequest(
    proposalNumber: string,
    isDemat: string,
    eInsuranceAccNo: string,
    loginType: string,
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = (
        this.serviceListName.apiNameList.dematRemat as any
      )?.[loginType];
      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strProposalno>${proposalNumber}</strProposalno>
                                    <dematflag>${isDemat}</dematflag>
                                    <strAccountId>${eInsuranceAccNo}</strAccountId>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response:any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
