import { Injectable } from "@angular/core";
import { ServiceListService } from "../../app-string/service-list.service";
import { ApiServiceService } from "../api-service/api-service.service";

@Injectable({
  providedIn: "root",
})
export class PartialWithdrawalQuoteService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
  ) { }

  getPartialWithdrawalQuote(proposalNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getPWQuote as any
      )?.[loginType];
      var resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                <strProposalNo>${proposalNumber}</strProposalNo>
                                <strAuthKey>${authkey}</strAuthKey>
                                ${this.apiService.getSecurityParameters111("", loginType)}
                            </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
