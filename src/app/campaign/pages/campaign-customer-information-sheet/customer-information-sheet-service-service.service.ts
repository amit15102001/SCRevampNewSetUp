import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';
import moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class CustomerInformationSheetServiceServiceService {
constructor(
    private apiService: ApiServiceService,
    private apiNameService: ServiceListService,
  ) {}

  saveCIS(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.apiNameService.apiNameList.saveCisDetail;
      const resultTag = serviceName + "Result";
      let date = moment().format("MM/DD/YYYY");
      var authkey = this.apiService.get104AuthKey();
      var xmlTags = `             
                         <CIS>
                         <POLICY_NO>${policyNumber}</POLICY_NO>
                         <IS_DOC_DOWNLOAD>Y</IS_DOC_DOWNLOAD>
                         <DOC_DOWNLOAD_DATE>${moment().format("MM/DD/YYYY")}</DOC_DOWNLOAD_DATE>
                         <CREATEDATE>${moment().format("MM/DD/YYYY")}</CREATEDATE>
                         </CIS>
                       `;
      xmlTags = this.apiService.escapeInputHTML(xmlTags);
      var requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                            <xmlStr>${xmlTags}</xmlStr>
                            <strAuthKey>${authkey}</strAuthKey>
                        </${serviceName}>`;
      this.apiService
        .makePostRequestLive(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }

  saveCisConcern(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.apiNameService.apiNameList.saveCisConcern;
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";
      var requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                            <strPolicy>${policyNumber}</strPolicy>
                            <strAuthKey>${authkey}</strAuthKey>
                        </${serviceName}>`;
      // showLoader();

      this.apiService
        .makePostRequestLive(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }
}
