import { Injectable } from '@angular/core';
import { ServiceListService } from '../../../app-string/service-list.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';

@Injectable({
  providedIn: 'root',
})
export class EKycService {
  response1 = '1';

  constructor(private serviceList: ServiceListService,
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService) { }

  AsyncDemographicAuthentication(declarationTxt: any, edtAadharNumber: any, mobileNumber: any, loginType: any='open') {
    return new Promise((resolve, reject) => {
      var serviceName, rawBody
      loginType = 'open'
      if (loginType == "post") {
        let custId = this.sessionStorageService.getCustomerId()
        serviceName = this.serviceList.apiNameList.ekycDemography.post;
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
          <bodyContent>${declarationTxt}</bodyContent>
          <aadhaarno>${edtAadharNumber}</aadhaarno>
          <mobileno>${mobileNumber}</mobileno>
          <strCustId>${custId}</strCustId>
          <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
          ${this.apiService.getSecurityParameters('', loginType)}
          </${serviceName}>`;
      }
      else {
        serviceName = this.serviceList.apiNameList.ekycDemography.open;
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
          <bodyContent>${declarationTxt}</bodyContent>
          <aadhaarno>${edtAadharNumber}</aadhaarno>
          <mobileno>${mobileNumber}</mobileno>
          <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
          </${serviceName}>`;
      }

      let resultTag = serviceName + 'Result';

      this.apiService
        .makePostRequestPOS(serviceName, rawBody)
        .subscribe((response:any) => {
          response = response[resultTag]
          resolve(response)
        });
    })
  }

  GenerateOTP(edtAadharNumber: any, declarationTxt: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName, rawBody
      loginType = 'open'
      if (loginType == 'post') {
        serviceName = this.serviceList.apiNameList.generateOTPeKYC.post;
        let custId = this.sessionStorageService.getCustomerId()
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
      <bodyContent>
      {
      "OTP":"",
      "proposer_AadharNumber":"${edtAadharNumber}",
      "SERVICE_NAME":"Generate_OTP",
      "residentConsent":"${declarationTxt}",
      "otp_txn":""
      }
      </bodyContent>
      <strCustId>${custId}</strCustId>
      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
      ${this.apiService.getSecurityParameters('', loginType)}
      </${serviceName}>`;
      }
      else {
        serviceName = this.serviceList.apiNameList.generateOTPeKYC.open
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
      <bodyContent>
      {
      "OTP":"",
      "proposer_AadharNumber":"${edtAadharNumber}",
      "SERVICE_NAME":"Generate_OTP",
      "residentConsent":"${declarationTxt}",
      "otp_txn":""
      }
      </bodyContent>
      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
      </${serviceName}>`;
      }
      // var response1 = '1';
      this.apiService
        .makePostRequestPOS(serviceName, rawBody)
        .subscribe((response: any) => {
          resolve(response)
        })
    })
  }


  onOTPSuccess(otp: any, edtAadharNumber: any, declarationTxt: any, str_otp_txn: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName, rawBody
      if (loginType == "post") {
        serviceName = this.serviceList.apiNameList.generateOTPeKYC.post;
        let custId = this.sessionStorageService.getCustomerId()
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
              <bodyContent>
              {
                "OTP":"${otp}",
                "proposer_AadharNumber":"${edtAadharNumber}",
                "SERVICE_NAME":"Validate_OTP",
                "residentConsent":"${declarationTxt}",
                "otp_txn":"${str_otp_txn}"
              }
              </bodyContent>
              <strCustId>${custId}</strCustId>
              <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
              ${this.apiService.getSecurityParameters('', loginType)}
              </${serviceName}>`;
      }
      else {
        serviceName = this.serviceList.apiNameList.generateOTPeKYC.open
        rawBody = `<${serviceName} xmlns="http://tempuri.org/">
              <bodyContent>
              {
                "OTP":"${otp}",
                "proposer_AadharNumber":"${edtAadharNumber}",
                "SERVICE_NAME":"Validate_OTP",
                "residentConsent":"${declarationTxt}",
                "otp_txn":"${str_otp_txn}"
              }
              </bodyContent>
              <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
              </${serviceName}>`;
      }

      this.apiService
        .makePostRequestWithXMLOutput(serviceName, rawBody)
        .subscribe((response: any) => {
          resolve(response)
        });
    })

  }


}
