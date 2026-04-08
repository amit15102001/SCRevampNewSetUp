import { Injectable } from '@angular/core';
import moment from 'moment';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';


@Injectable({
  providedIn: 'root',
})
export class TdsCertificateService {
  constructor(private apiService: ApiServiceService,
    private stringsService: StringConstantService,
    private servListService: ServiceListService,
    private pdfService: PdfServiceService,
    private sendMailService: SendMailService,
  ){

  }
  getTDSDOC(
    policyNumber: string,
    pan: any,
    assesmentYear: any,
    DOB: any,
    loginType: string,
    otp: any,
    isSendOnMail: boolean = false,
    email: string = "",
  ) {
    return new Promise((resolve, reject) => {
      var serviceName = (this.servListService.apiNameList.TDS as any)?.[
        loginType
      ];
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();
      var tdsFileName = `${pan.toUpperCase()}_${assesmentYear}`;
      tdsFileName =
        loginType == "post" ? tdsFileName : `${tdsFileName}|${DOB}|${otp}`;
      let requestBody = "";
      if (loginType == "pre") {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          
          <BLN>${tdsFileName}</BLN>
          <ARK>${csrfTokenValue}</ARK>
          
          </${serviceName}>`;
      } else {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          <strPAN>${tdsFileName}</strPAN>
          <strAuthKey>${csrfTokenValue}</strAuthKey>
          ${this.apiService.getSecurityParameters111(
            moment(DOB, "MM/DD/YYYY").format("DD-MMM-YYYY"),
            loginType,
          )}
    </${serviceName}>`;
      }

      this.apiService.callServiceHits("TDS", policyNumber, "");
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = response?.[resultTag];
          const tdsFileName = `${pan.toUpperCase()}_${assesmentYear}`;
          try {
            if (response == 0 || response == undefined || response == null) {
              reject(this.stringsService.tdsDocFailure);
            } else {
              if (isSendOnMail) {
                const subject = `TDS Certificate - ${policyNumber}`;
                const fileName = tdsFileName + ".pdf";
                this.sendMailService
                  .sendMail(
                    response,
                    fileName,
                    email,
                    "TS",
                    "",
                    policyNumber,
                    DOB,
                  )
                  .then((result) => {
                    if (result == "1")
                      resolve(
                        this.stringsService.sendStatementOnEmailSuccess(email),
                      );
                    else
                      resolve(
                        `Failed to send TDS Certificate on email. Kindly try again later.`,
                      );
                  });
              } else {
                this.pdfService.downloadPDF(response, tdsFileName);
                resolve({ pdf64: response, filename: tdsFileName });
              }
            }
          } catch (error) {
            reject(this.stringsService.tdsDocFailure);
          }
        });
    });
  }
}
