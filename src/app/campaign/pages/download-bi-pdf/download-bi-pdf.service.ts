import { formatDate } from "@angular/common";
import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { ServiceListService } from "../../../shared/app-string/service-list.service";


@Injectable({
  providedIn: "root",
})
export class DownloadBiPdfService {
  constructor(
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
  ) {}

  getBIPDF(policyNum: any, dob: any) {
    var serviceName = this.serviceList.apiNameList.biPDF;
    var formattedDOB = formatDate(dob, "dd-MMM-yyyy", "en-US");

    let requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                          <strProposalNo>${policyNum}</strProposalNo>
                          <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                          <strDOB>${formattedDOB}</strDOB>
                        </${serviceName}>`;

    return this.apiService.makePostRequestPOS(serviceName, requestBody);
  }
}
