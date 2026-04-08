import { Injectable } from '@angular/core';
import moment from 'moment';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class RinnCutInfoSheetService {
constructor(
    private apiService: ApiServiceService,
    private apiNameService: ServiceListService,
  ) {}

  // saveCIS_detail_sc_rinn( string xmlStr, string strAuthKey)

  saveCIS(policyNumber: any) {
    return new Promise((resolve, reject) => {
      var saverinn = "saveCIS_detail_sc_rinn";
      const serviceName = saverinn;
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
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }

  // saveCISconcern_detail_sc_rinn(string strPolicy, string strAuthKey)
  saveCisConcern(policyNumber: any) {
    return new Promise((resolve, reject) => {
      var saveConcernRinn = "saveCISconcern_detail_sc_rinn";
      const serviceName = saveConcernRinn;
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";
      var requestBody = `
                          <${serviceName} xmlns="http://tempuri.org/">
                          <strPolicy>${policyNumber}</strPolicy>
                          <strAuthKey>${authkey}</strAuthKey>
                      </${serviceName}>`;
      // showLoader();
      console.log(requestBody);

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }
}

// saveCIS_detail_sc_rinn( string xmlStr, string strAuthKey)
// saveCISconcern_detail_sc_rinn(string strPolicy, string strAuthKey)


