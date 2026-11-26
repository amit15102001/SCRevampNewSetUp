import { Injectable } from '@angular/core';

import moment from "moment";
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';
import { ServiceListService } from '../../../../shared/app-string/service-list.service';
import { EncryptionService } from '../../../../shared/services/encryption/encryption.service';
import { DateMethodsService } from '../../../../shared/services/date-methods/date-methods.service';
@Injectable({
  providedIn: 'root',
})
export class NomineeServiceService {
   constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private serviceListService: ServiceListService,
    private dateMethodsService: DateMethodsService,
    private encryptDecryptService: EncryptionService,
  ) {}
   getNomineeAppointeeDetails(loginType: string, customerId?: string) {
    return new Promise<void>((resolve, reject) => {
      const custId =
        customerId != undefined
          ? customerId
          : this.sessionStorageService.getCustomerId();
      const serviceName = (
        this.serviceListService.apiNameList.getNomineeAppointeeDetails as any
      )?.[loginType];
      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      this.apiService.getCaptcha(custId).then((capcha) => {
        let requestBody = "";
        if (loginType == "post") {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          <strCustId>${custId}</strCustId>
          <strAuthKey>${capcha}</strAuthKey>
          ${this.apiService.getSecurityParameters("", loginType)}
      </${serviceName}>`;
        } else {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <BLN>${custId}</BLN>
        <AKY>${authkey}</AKY>
    </${serviceName}>`;
        }

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            if (loginType == "post") {
              resolve(response?.[resultTag]);
            } else {
              response = this.encryptDecryptService.decryptUsingAES256(
                response?.[resultTag],
              );
              response = `<${resultTag}>${response}</${resultTag}>`;
              response = this.apiService.xmlToJson(response, resultTag);
              resolve(response?.[resultTag]);
            }
          });
      });
    });
  }

  // getNomineeAppointeeDetails(loginType: string, customerId?: string) {
  //   return new Promise<void>((resolve, reject) => {
  //     const custId =
  //       customerId != undefined
  //         ? customerId
  //         : this.sessionStorageService.getCustomerId();
  //     const serviceName =
  //       this.serviceListService.apiNameList.getNomineeAppointeeDetails
  //     const resultTag = serviceName + "Result";

  //     this.apiService.getCaptcha(custId).then((capcha) => {
  //       var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //         <strCustId>${custId}</strCustId>
  //         <strAuthKey>${capcha}</strAuthKey>
  //         ${this.apiService.getSecurityParameters(
  //         "",
  //         loginType,
  //       )}
  //     </${serviceName}>`;

  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response) => {
  //           resolve(response?.[resultTag]);
  //         });
  //     });
  //   });
  // }

  updateNomineeDetails(nomineeData: any, proposalNumber: string) {
    return new Promise((resolve, reject) => {
      const custId = this.sessionStorageService.getCustomerId();
      var serviceName: any = this.serviceListService.apiNameList.updateNominee;
      var authkey = this.apiService.get104AuthKey();
      console.log(nomineeData);
      const birthDate = moment(
        nomineeData.updateNomineeForm.nomineeDOB,
        "DD/MM/YYYY",
      );
      const today = moment();
      let age = today.diff(birthDate, "years");
      let isMinor = age < 18 ? "Y" : "N";
      let apointeeFullName =
        nomineeData.apointeeForm.firstName != ""
          ? `${nomineeData.apointeeForm.firstName} ${nomineeData.apointeeForm.middleName} ${nomineeData.apointeeForm.lastName}`
          : "";
      const resultTag = serviceName + "Result";

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                      <MIR_ENTR_GIV_NM_T>${
                        nomineeData.updateNomineeForm.firstName
                      }</MIR_ENTR_GIV_NM_T>
                      <MIR_ENTR_MID_NM_T>${
                        nomineeData.updateNomineeForm.middleName
                      }</MIR_ENTR_MID_NM_T>
                      <MIR_ENTR_SUR_NM_T>${
                        nomineeData.updateNomineeForm.lastName
                      }</MIR_ENTR_SUR_NM_T>
                      <MIR_CLI_BTH_DT>${this.dateMethodsService.convert_DDMMMYYYY_YYYYMMDD(
                        this.dateMethodsService.getDDMMFromMMDDFormat(
                          nomineeData.updateNomineeForm.nomineeDOB,
                        ),
                      )}</MIR_CLI_BTH_DT>
                      <MIR_PRPS_NUM>${proposalNumber}</MIR_PRPS_NUM>
                      <MIR_BNFY_MINR_IND>${isMinor}</MIR_BNFY_MINR_IND>
                     
                      <MIRNFYRELINSRDCD>${
                        nomineeData.updateNomineeForm.relationship
                      }</MIRNFYRELINSRDCD>
                      <MIRBNFYAPPTERELCD>${
                        isMinor == "Y"
                          ? nomineeData.apointeeForm.relationWithNominee
                          : ""
                      }</MIRBNFYAPPTERELCD>
                      <MIRBNFYAPPTINSRELCD>${
                        isMinor == "Y"
                          ? nomineeData.apointeeForm.relationWithLifeAssured
                          : ""
                      }</MIRBNFYAPPTINSRELCD>
                      <strAuthKey>${authkey}</strAuthKey>
                      <MIR_BNFY_APPTE_BTH_DT>${
                        isMinor == "Y"
                          ? this.dateMethodsService.convert_DDMMMYYYY_YYYYMMDD(
                              this.dateMethodsService.getDDMMFromMMDDFormat(
                                nomineeData.apointeeForm.dob,
                              ),
                            )
                          : ""
                      }</MIR_BNFY_APPTE_BTH_DT>
              
              <MIR_ENTR_GIV_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.firstName : ""}</MIR_ENTR_GIV_NM_T_APPTE>
              <MIR_ENTR_MID_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.middleName : ""}</MIR_ENTR_MID_NM_T_APPTE>
              <MIR_ENTR_SUR_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.lastName : ""}</MIR_ENTR_SUR_NM_T_APPTE>
              
                    </${serviceName}>`;
      console.log(requestBody);

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response) {
            resolve(response?.[resultTag]);
          }
        });
    });
  }
}
