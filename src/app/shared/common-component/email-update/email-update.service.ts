import { Injectable } from '@angular/core';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class EmailUpdateService {
constructor(
    private apiService: ApiServiceService,
    // private serviceListService: ServiceListService,
    private ecryptionService: EncryptionService,
  ) { }

  // send OTP on new email
  ///sssprod
  sendOTP_On_NewEmail(mobile: string, newEmail: string, dob: string) {
    return new Promise((resolve, reject) => {
      const serviceName = "GenerateOTP_EasyAccess_EMAIL_scr_u"
        // this.serviceListService.apiNameList.generateOTPOnNewEmailUPDT;
      const resultTag = serviceName + "Result";
      var pipeMobileDob = mobile + "|" + dob;
      65;
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            
                                    <BLN>${pipeMobileDob}</BLN>
                                    <ARK>${newEmail}</ARK>
                                    
                                </${serviceName}>`;
      // this.apiService
      //   .makePostRequestPOS(serviceName, requestBody)
      //   .subscribe((response: any) => {
      //     resolve(
      //       this.ecryptionService.decryptUsingAES256(response?.[resultTag]),
      //     );
      //   });
      resolve(1);
    });

  }

  checkNewEmail(custId: string, newEmail: string, loginType: string = "open") {
    return new Promise((resolve, reject) => {
      const serviceName = 'checkEL_scr'
      // this.serviceListService.apiNameList.checkEmail;
      const resultTag = serviceName + "Result";
      65;
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <CUI>${custId}</CUI>
                                    <BLN>${newEmail}</BLN>
                                    <ARK>${this.apiService.get104AuthKey()}</ARK>
                                    ${this.apiService.getSecurityParameters(
        "",
        loginType,
        true,
      )} 
                          </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(
            this.ecryptionService.decryptUsingAES256(response?.[resultTag]) ==
            "1",
          );
        });
    });
  }
    updatedEmailServices(custId: any, emailId: any, policyNumber: any, otp: any) {
    return new Promise((resolve, reject) => {
      // else if (logIdentifier == "PAN") strPrType = "pan";
      // email Email

      const logValue = policyNumber + "|Email|" + emailId;
      // const serviceName = "getemidupDetail";
      const serviceName = "getemidupDetail"
      // this.serviceListService.apiNameList.updateEmail;

      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      this.apiService.callServiceHits(serviceName, logValue, "");
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">

          <BLN>${custId}</BLN>
          <ARK>${emailId}</ARK>
          <AKT>${authkey}</AKT>
          <PLN>${policyNumber}</PLN>
          <TAP>${otp}</TAP>

                              </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log("checkReponse;", response);
          response = this.ecryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(response);
        });
    });
  }
}
