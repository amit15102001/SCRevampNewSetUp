import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import moment from 'moment';
import { ServiceListService } from '../../../shared/app-string/service-list.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';

@Injectable({
  providedIn: 'root',
})
export class GroupCisService {
  constructor(
    private apiService: ApiServiceService,
    private encryptDecryptService: EncryptionService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private serviceList: ServiceListService,
    private dateService: DateMethodsService,
    private stringsService: StringConstantService,
  ) {}

  getContactDeails(type: any, policy: any, dob: any, employeeCode: any) {
    return new Promise((resolve, reject) => {
      const serviceName = 'getInfoPlcDetail_grp';
      const resultTag = serviceName + 'Result';
      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                <strDetIn>
                <BDS>${policy}</BDS>
                <BLN>${csrfTokenValue}</BLN>
                <ARK>${dob}</ARK>
                <EMP>${employeeCode}</EMP>
                <GCD></GCD>
                </strDetIn>
                </${serviceName}>`;
      console.log(requestBody);

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          try {
            response = this.encryptDecryptService.decryptUsingAES256(
              response?.[resultTag],
            );
            console.log(response);
            if (response !== undefined && response !== '') {
              response = this.apiService.xmlToJson(response, 'CustDls');
              if (response?.CustDls?.Table !== undefined) {
                var data = response?.CustDls?.Table;
                if (Array.isArray(data)) {
                  data = data[0];
                }
                var userEmail = data?.EMAILID;
                resolve({
                  status: 1,
                  data: userEmail,
                  mobile: data?.CONTACT_MOBILE,
                  otherData: data,
                });
              }
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
        (error) => {
          console.log('', error);
          resolve({ status: 0 });
        },
      );
    });
  }

  saveCIS(policyNumber: any, employeeCode: any, gCode: any) {
    return new Promise((resolve, reject) => {
      const serviceName = 'saveCIS_detail_sc_grp';
      const resultTag = serviceName + 'Result';
      let date = moment().format('MM/DD/YYYY');
      var authkey = this.apiService.get104AuthKey();
      var xmlTags = `<CIS>
                         <MASTER_POLICY_NO>${policyNumber}</MASTER_POLICY_NO>
                         <EMP_CODE>${employeeCode}</EMP_CODE>
                         <G_CODE>${gCode}</G_CODE>
                         <IS_DOC_DOWNLOAD>Y</IS_DOC_DOWNLOAD>
                         <DOC_DOWNLOAD_DATE>${date}</DOC_DOWNLOAD_DATE>
                         <CREATEDATE>${date}</CREATEDATE>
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

  saveCisConcern(policyNumber: any, employeeCode: any, gCode: any) {
    return new Promise((resolve, reject) => {
      const serviceName = 'saveCISconcern_detail_sc_grp';
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + 'Result';
      var requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                            <strPolicy>${policyNumber}</strPolicy>
                            <strEMPCode>${employeeCode}</strEMPCode>
                            <strGCode>${gCode}</strGCode>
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

  getPolicyDocDownload(
    inputData: any,
    loginType: string,
    isSendOnMail: boolean = false,
    isGroupCIS: boolean = false,
  ) {
    return new Promise((resolve, reject) => {
      if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
        let queryParams =
          'download-policy-document?policyobj=' +
          inputData.policyNumber.slice(0, 11);
        this.pdfService.openPDF('', '', queryParams);
      } else {
        var serviceName = 'getPOD_scr';
        const resultTag = 'getPOD_scr' + 'Result';
        var authkey = this.apiService.get104AuthKey();
        let dob = inputData.dob ? inputData.dob : '';
        if (dob !== '') {
          dob = this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(dob);
        }
        var policyNumber =
          loginType == 'open'
            ? isGroupCIS
              ? inputData.policypipe
              : `${inputData.policyNumber}_CIS`
            : inputData.policyNumber;
        let requestBody = `<getPOD_scr xmlns="http://tempuri.org/">   
       <strDetIn>
      <BLN>${policyNumber}</BLN>
      <ARK>${this.stringsService.source_1}</ARK>
      <AKY>${authkey}</AKY>  
      </strDetIn>
  </getPOD_scr>`;

        this.apiService.callServiceHits(
          serviceName,
          inputData.policyNumber,
          '',
        );
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            response = response?.[resultTag];
            try {
              if (
                response == 0 ||
                response == null ||
                response == undefined ||
                response?.trim() == ''
              ) {
                reject('CIS not available');
              } else {
                const fileName = inputData.policyNumber + '_Doc';
                if (!isSendOnMail)
                  this.pdfService.downloadPDF(response, fileName);
                resolve({ pdf64: response, filename: fileName });
              }
            } catch (error) {
              reject('CIS is not available');
            }
          });
      }
    });
  }
}
