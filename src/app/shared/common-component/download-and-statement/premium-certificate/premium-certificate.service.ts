import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { Capacitor } from "@capacitor/core";
import { formatDate } from '@angular/common';
import { ServiceListService } from '../../../app-string/service-list.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';

@Injectable({
  providedIn: 'root',
})
export class PremiumCertificateService {

  constructor(
    private apiService: ApiServiceService,
    private stringsService: StringConstantService,
    private servListService: ServiceListService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private policyDetailsService: PolicyDetailsService,
  ) { }

  downloadPPCPDF(
    policyNo: any,
    period: any,
    DOB: any,
    loginType: string,
    isSendOnMail: boolean = false,
    password?: any
  ) {
    return new Promise((resolve, reject) => {
      //? Updated assigned service to correspond with changes Harshal 2.0
      if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
        let policyObj = {
          policyno: policyNo.slice(0, 11),
          period: period,
        };
        let queryParams = "download-ppc?policyobj=" + JSON.stringify(policyObj);
        this.pdfService.openPDF("", "", queryParams);
      } else {
        var serviceName = (this.servListService.apiNameList.PPC as any)?.[
          loginType
        ];
        const resultTag = serviceName + "Result";
        var csrfTokenValue = this.apiService.get104AuthKey();
        var formattedDOB = "";
        if (loginType == "pre") {
          formattedDOB = formatDate(DOB, "dd-MMM-yyyy", "en-US");
        }

        var requestBody = "";
        if (loginType == "pre") {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                    <BLN>${policyNo}</BLN>
                    <ARK>${period}</ARK>
                    <AKY>${csrfTokenValue}</AKY>
                  </${serviceName}>`;
        } else {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strPolicyNumber>${policyNo}</strPolicyNumber>
                            <strFinYear>${period}</strFinYear>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            ${this.apiService.getSecurityParameters111(
            formattedDOB,
            loginType,
          )}
                        </${serviceName}>`;
        }

        this.apiService.callServiceHits("PPC", policyNo, "");
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response: any) => {
            response = response?.[resultTag];
            if (response == "" || response == undefined || response == null) {
              reject(this.stringsService.noPPCFoundMsg);
            } else {
              if (!isSendOnMail) this.pdfService.openPDF(response, "", "", password);
              resolve(response);
            }
          });
      }
    });
  }

  getPolicyDetails(inputData: any) {
    return new Promise((resolve, reject) => {
      this.policyDetailsService
        .showPolDet_scService(
          inputData.policyNumber,
          inputData.dob,
          inputData.loginType,
        )
        .then((response: any) => {
          resolve(response);
        });
    });
  }

}
