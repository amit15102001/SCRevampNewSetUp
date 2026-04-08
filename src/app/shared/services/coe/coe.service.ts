import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { DateMethodsService } from '../date-methods/date-methods.service';
import { EncryptionService } from '../encryption/encryption.service';
import { ApiServiceService } from '../api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class CoeService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListName: ServiceListService,
    private dateService: DateMethodsService,
    private encryptdecryptService: EncryptionService,
  ) { }

  getCOEDetails(inputData: any) {
    return new Promise((resolve, reject) => {
      const serviceName = (
        this.serviceListName.apiNameList.getCOEDetails as any
      )[inputData.loginType];

      var resultTag = serviceName + "Result";

      const dob = inputData.dob ? inputData.dob : "";
      this.apiService.callServiceHits(
        serviceName,
        inputData.policyNumber + `_${inputData.loginType}`,
        "",
      );
      // .then((resolved: any) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var requestBody = "";
      if (
        inputData.loginType == "campaign" ||
        inputData.loginType == "chatbot"
      ) {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <POL>${inputData.policyNumber}</POL>
                                        <BAC>${inputData.annutiyNumber}</BAC>
                                        <DBL>${this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(dob)}</DBL>
                                        <ARK>${csrfTokenValue}</ARK>
                                    </${serviceName}>`;
      } else {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <PolicyNo>${inputData.policyNumber}</PolicyNo>
                                        <AnnuityNo>${inputData.annutiyNumber}</AnnuityNo>
                                        <strAuthKey>${csrfTokenValue}</strAuthKey>
                                        ${this.apiService.getSecurityParameters(
          this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(
            dob,
          ),
          inputData.loginType,
        )}
                                        ${inputData.loginType != "post"
            ? `<strMobile>${inputData?.mobile ?? ""}</strMobile>
                                              <strType>${inputData?.annuitytype
            }</strType>`
            : ""
          }
                                          
                                    </${serviceName}>`;
      }

      this.apiService
        .makePostRequestLive(serviceName, requestBody)
        .subscribe((response: any) => {
          if (
            inputData.loginType == "campaign" ||
            inputData.loginType == "chatbot"
          ) {
            response = this.encryptdecryptService.decryptUsingAES256(
              response[resultTag],
            );
            response = this.apiService.xmlToJson(response, "NewDataSet");
          } else response = response[resultTag];
          resolve(response);
        });
      // });
    });
  }
}
