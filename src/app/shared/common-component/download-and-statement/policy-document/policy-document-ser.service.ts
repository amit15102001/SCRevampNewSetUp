import { EventEmitter, Injectable, Output } from '@angular/core';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class PolicyDocumentSerService {
  @Output() errorEvent = new EventEmitter();
  @Output() OTPEvent = new EventEmitter();
  @Output() getInputEvent = new EventEmitter();

  constructor(
    private apiService: ApiServiceService,
    private stringsService: StringConstantService,
    private servListService: ServiceListService,
    private dateService: DateMethodsService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private sendMailService: SendMailService,
    private encryptionService: EncryptionService,
  ) { }



  getPolicyDocDownload(
    inputData: any,
    loginType: string,
    isSendOnMail: boolean = true,
    CISTag: string = "",
  ) {

    return new Promise((resolve, reject) => {
      if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
        let queryParams =
          "download-policy-document?policyobj=" +
          inputData.policyNumber.slice(0, 11);
        this.pdfService.openPDF("", "", queryParams);
      } else {
        var serviceName = (
          this.servListService.apiNameList.policyDocument as any
        )?.[loginType];

        const resultTag = serviceName + "Result";
        var authkey = this.apiService.get104AuthKey();
        let dob = inputData.dob ? inputData.dob : "";
        if (dob !== "") {
          dob = this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(dob);
        }
        var policyNumber = inputData.policypipe;
        let requestBody = "";
        if (loginType == "pre" || loginType == "open") {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <BLN>${policyNumber}</BLN>
                            <ARK>${this.stringsService.source_1}</ARK>
                            <AKY>${authkey}</AKY>
                        </${serviceName}>`;
        } else {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          <strPolicyNo>${policyNumber}</strPolicyNo>
          <strSource>${this.stringsService.source_1}</strSource>
          <strAuthKey>${authkey}</strAuthKey>
          ${this.apiService.getSecurityParameters111(dob, loginType)}
      </${serviceName}>`;
        }

        this.apiService.callServiceHits(
          // serviceName,
          serviceName + CISTag,

          inputData.policyNumber,
          "",
        );

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            response = response?.[resultTag];

            try {
              if (
                (loginType == "pre" || loginType == "open") &&
                response.length < 50
              ) {
                reject(this.stringsService.noPolicyDocGenerated);
              } else if (
                response == 0 ||
                response == null ||
                response == undefined ||
                response?.trim() == ""
              ) {
                reject(this.stringsService.noPolicyDocGenerated);
              } else {
                const fileName = inputData.policyNumber + "_Doc";
                if (!isSendOnMail)
                  this.pdfService.downloadPDF(response, fileName);
                resolve({ pdf64: response, filename: fileName });
              }
            } catch (error) {
              reject(this.stringsService.noPolicyDocGenerated);
            }
          });
      }
    });
  }


  openStatement(data: string) {
    window.open(data, this.deviceService.getAnchorTarget());
  }

  generateBody(link: any, documentName: any) {
    var body;
    if (link == "") {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find attached details of the ${documentName} generated for reference.
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    } else {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find link for ${documentName} generated for reference .\n ${link}
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    }
    return body;
  }


}

