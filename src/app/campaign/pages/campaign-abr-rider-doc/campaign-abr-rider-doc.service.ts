import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import moment from 'moment';
import { environment } from '../../../../environments/environment';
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
export class CampaignAbrRiderDocService {
   constructor(
    private apiNameService: ServiceListService,
    private apiService: ApiServiceService,
    private encryptDecryptService: EncryptionService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private serviceList: ServiceListService,
    private dateService: DateMethodsService,
    private stringsService: StringConstantService,
  ) {}
  private readonly pass = environment.eKey;
  decrypt(encryptedData: any): string {
    try {
      const encryptedDataBytes = CryptoJS.enc.Base64.parse(encryptedData);

      const salt = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(0, 4),
      );
      const iv = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(4, 8),
      );
      const ciphertext = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(8),
      );

      const key = CryptoJS.PBKDF2(this.pass, salt, {
        keySize: 256 / 32,
        iterations: 100,
      });

      const cipherParams = CryptoJS.lib.CipherParams.create({ ciphertext });

      const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
        iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      });

      return decrypted.toString(CryptoJS.enc.Utf8).replace(/^\?/, "");
    } catch (err) {
      console.error("Decryption failed:", err);
      return "";
    }
  }

  saveCIS0(policyNumber: any) {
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
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }

  saveCisConcern0(policyNumber: any) {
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
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }
  getPolicyDocDownload(
    inputData: any,
    isSendOnMail: boolean = false,
  ) {
    return new Promise((resolve, reject) => {
      if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
        let queryParams =
          "download-policy-document?policyobj=" +
          inputData.policyNumber.slice(0, 11);
        this.pdfService.openPDF("", "", queryParams);
      } else {
        var serviceName = "getPOD_scr";
        const resultTag = "getPOD_scr" + "Result";
        var authkey = this.apiService.get104AuthKey();
        let dob = inputData.dob ? inputData.dob : "";
        if (dob !== "") {
          dob = this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(dob);
        }
        var policyNumber = `${inputData.policyNumber}_RIDER`;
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
          "",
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
                response?.trim() == ""
              ) {
                reject("Rider document not available");
              } else {
                const fileName = inputData.policyNumber + "_Doc";
                if (!isSendOnMail)
                  this.pdfService.downloadPDF(response, fileName);
                resolve({ pdf64: response, filename: fileName });
              }
            } catch (error) {
              reject("Rider document not available");
            }
          });
      }
    });
  }
  saveCIS(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceList.apiNameList.saveCisDetailAbr;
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

  saveCisConcern(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceList.apiNameList.saveCisConcernAbr;
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";
      var requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                            <strPolicy>${policyNumber}</strPolicy>
                            <strAuthKey>${authkey}</strAuthKey>
                        </${serviceName}>`;
      // showLoader();

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          resolve(data?.[resultTag]);
        });
    });
  }
  
}
