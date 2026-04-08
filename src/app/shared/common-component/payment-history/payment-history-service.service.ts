import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';

@Injectable({
  providedIn: 'root',
})
export class PaymentHistoryServiceService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private encryptionService: EncryptionService
  ) {}

  getClaimsReceived(policyNumber: any, loginType: any, dob?: any, mobile?: any) {
    return new Promise((resolve, reject) => {
      var authkey = this.apiService.get104AuthKey();
      var serviceName = (
        this.serviceListService.apiNameList.payoutDetails as any
      )[loginType];
      var resultTag = serviceName + "Result";
        let requestBody = '';
            if (loginType == 'open') {
                requestBody = `
              <${serviceName} xmlns="http://tempuri.org/">
                    <BLN>${policyNumber}</BLN>
                                <ARK>${authkey}</ARK>
                                <DBO>${dob}</DBO>
                                <MBL>${mobile}</MBL>
              </${serviceName}>`
            }
            else {
                requestBody = `
              <${serviceName} xmlns="http://tempuri.org/">
                  <strPolicyNo>${policyNumber}</strPolicyNo>
                  <strAuthKey>${authkey}</strAuthKey>
                  ${this.apiService.getSecurityParameters('', loginType)}
              </${serviceName}>`
            }
      // let requestBody = `
      //         <${serviceName} xmlns="http://tempuri.org/">
      //             <strPolicyNo>${policyNumber}</strPolicyNo>
      //             <strAuthKey>${authkey}</strAuthKey>
      //             ${this.apiService.getSecurityParameters("", loginType)}
      //         </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody, false)
        .subscribe((response) => {
          let PolicyData = response?.[resultTag];
            if (loginType == 'open') {
                        PolicyData = this.encryptionService.decryptUsingAES256(PolicyData)
                        PolicyData = this.apiService.xmlToJson(PolicyData, 'NewDataSet')
                    }
          resolve(PolicyData);
        });
    });
  }

  getPaymentHistory(policyNumber: any, loginType: any, dob?: any, mobile?: any) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.paymentHistory as any
      )[loginType];
      var resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
       let requestBody = '';
            if (loginType == 'open') {
                requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                                <BLN>${policyNumber}</BLN>
                                <ARK>${authkey}</ARK>
                                <DBO>${dob}</DBO>
                                <MBL>${mobile}</MBL>
                            </${serviceName}>
                        `;
            }
            else {
                requestBody = `
                            <${serviceName} xmlns="http://tempuri.org/">
                                <strpolicyNumber>${policyNumber}</strpolicyNumber>
                                <strAuthKey>${authkey}</strAuthKey>
                            ${this.apiService.getSecurityParameters('', loginType)}
                            </${serviceName}>
                        `;
            }
      // let requestBody = `
      //                       <${serviceName} xmlns="http://tempuri.org/">
      //                           <strpolicyNumber>${policyNumber}</strpolicyNumber>
      //                           <strAuthKey>${authkey}</strAuthKey>
      //                       ${this.apiService.getSecurityParameters("", loginType)}
      //                       </${serviceName}>
      //                   `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          var PolicyData = response?.[resultTag];
           if (loginType == 'open') {
                        PolicyData = this.encryptionService.decryptUsingAES256(PolicyData)
                        PolicyData = this.apiService.xmlToJson(PolicyData, 'NewDataSet')
                    }
          resolve(PolicyData);
        });
    });
  }
}
