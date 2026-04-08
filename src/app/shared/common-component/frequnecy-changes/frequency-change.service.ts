import { Injectable } from '@angular/core';
import moment from 'moment';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';
@Injectable({
  providedIn: 'root'
})
export class FrequencyChangeService {

  constructor(
    public apiServ: ApiServiceService,
    private servList: ServiceListService
  ) { }
  getQuotationdetail(
    policyNumber: string,
    loginType: string,
    isIndigo: boolean = false,
  ) {
    return new Promise((resolve, reject) => {
      let serviceName = (this.servList.apiNameList.getQuotationDetail as any)?.[
        loginType
      ];
      serviceName = isIndigo ? "GetQuotationdetail_newscr" : serviceName;
      const resultTag = serviceName + "Result";
      const authkey = this.apiServ.get104AuthKey();
      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strpolicyNumber>${policyNumber}</strpolicyNumber>
                                    <strAuthKey>${authkey}</strAuthKey>
                                    ${this.apiServ.getSecurityParameters(
        "",
        loginType,
      )}
                                </${serviceName}>`;

      this.apiServ
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  getAvailableFrequenciesAndPremium(proposalNumber: any, loginType: string) {
    return new Promise((resolve, reject) => {
      // 'InquiryModelPremium_SC'
      const serviceName = (this.servList.apiNameList.inquiryModelPrem as any)?.[
        loginType
      ];
      const resultTag = serviceName + "Result";
      const csrfTokenValue = this.apiServ.get104AuthKey();

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strproposalNumber>${proposalNumber}</strproposalNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiServ.getSecurityParameters(
        "",
        loginType,
      )}
                                </${serviceName}>`;
      this.apiServ
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
  saveModeChangeRequest(policyDetails: any, newMode: any) {
    return new Promise((resolve, reject) => {
      const fup = moment(policyDetails.unpaidPremium).format("MM-DD-YYYY");
      var serviceName = "saveSmartCareModeLog_sc";
      var resultTag = serviceName + "Result";
      var today: any = new Date();
      today = moment(today).format("MM-DD-YYYY");

      let inputXML = `<MODECHANGE>
                                <PROPOSALNO>${policyDetails.policyProposalNumber}</PROPOSALNO>
                                <POLICYNO>${policyDetails.policyNumber}</POLICYNO>
                                <EXISTINGMODE>${policyDetails.frequency}</EXISTINGMODE>
                                <POLICYTYPE>${policyDetails.policyType}</POLICYTYPE>
                                <POLICYSTATUS>${policyDetails.status}</POLICYSTATUS>
                                <FUP>${fup}</FUP>
                                <NEWMODE>${newMode}</NEWMODE>
                                <CREATEDDATE>${today}</CREATEDDATE>
                            </MODECHANGE>`;
      inputXML = this.apiServ.escapeInputHTML(inputXML);
      this.apiServ.callServiceHits(
        serviceName,
        policyDetails.POLICYPROPOSALNUMBER,
        "",
      );
      var authkey = this.apiServ.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <xmlStr>${inputXML}</xmlStr>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;
      this.apiServ
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
  saveFrequencyChangeRequest(
    proposalNumber: any,
    frequencyCode: any,
    fup: string,
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = 'UpdateFrequency'
      // this.servList.apiNameList.updateFrequency;
      const resultTag = serviceName + "Result";
      const authkey = this.apiServ.get104AuthKey();

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            <strProposalno>${proposalNumber}</strProposalno>
            <strMode>${frequencyCode}</strMode>
            <strdate>${fup}</strdate>
            <strAuthKey>${authkey}</strAuthKey>
            </${serviceName}>`;
      this.apiServ.callServiceHits(serviceName, proposalNumber, "");
      return this.apiServ
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
