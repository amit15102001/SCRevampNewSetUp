import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class SetAutoDebitService {
  constructor(
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private policyDetailsService: PolicyDetailsService,
    private encrptionService: EncryptionService
  ) { }

  getIsAlreadyEmandatePresent(
    policyNumber: string,
    loginType: any,
    dob: any = "",
    otp: any = "",
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = (
        this.serviceList.apiNameList.geteMandateProposalStatus as any
      )[loginType];
      const resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
      let requestBody;
      if (loginType == "pre") {
        requestBody = `
                <BLN>${policyNumber}</BLN>
                <AYT>${dob}</AYT>
                <TPO>${otp}</TPO>
                <AKY>${authkey}</AKY>`;
      } else {
        requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                <PolicyNo>${policyNumber}</PolicyNo>
                <strAuthKey>${authkey}</strAuthKey>
            </${serviceName}>`;
      }

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response != undefined && response != null && response != "") {
            if (loginType == "pre")
              response = this.encrptionService.decryptUsingAES256(
                response?.[resultTag],
              );
            else response = response?.[resultTag];
            if (response == 2) {
              reject(response);
            }
            resolve(response == 0 ? false : true);
          } else resolve(true);
        });
    });
  }  // 2Z3933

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


