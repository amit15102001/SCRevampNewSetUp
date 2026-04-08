import { Injectable } from "@angular/core";
import { ServiceListService } from "../../app-string/service-list.service";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { EncryptionService } from "../../services/encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class UpdateDebitDateService {
  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
    private encryptionService: EncryptionService
  ) { }

  isPolicyEligibleForUpdateDebitDate(status: string) {
    const lowerCaseStatus = status?.toLowerCase();
    if (
      lowerCaseStatus?.includes("cancelled") ||
      lowerCaseStatus?.includes("cancellation")
    ) {
      return false;
    } else return true;
  }

  getFUP(policyNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getPolicyHitDayFup as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      var requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                                    <strpolicyNumber>${policyNumber}</strpolicyNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  getCurrentDebitDate(proposalNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceListService.apiNameList.getCurrentDebitDate as any
      )?.[loginType];
      var resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strproposalNumber>${proposalNumber}</strproposalNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters(
        "",
        loginType,
      )}
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  updateDebitDate(
    proposalNo: string,
    newDebitDate: string,
    mobile?: any,
    dob?: any,
  ) {
    return new Promise((resolve, reject) => {
      var serviceName: any =
        this.serviceListService.apiNameList.getUpdatedHitPolicy;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                              <BLN>${proposalNo}</BLN>
                              <DYA>${newDebitDate}</DYA>
                              <ARK>${csrfTokenValue}</ARK>
                              <MBL>${mobile}</MBL>
                              <DBO>${dob}</DBO>
                          </${serviceName}>`;

      this.apiService.callServiceHits(serviceName, proposalNo, "");
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(
            this.encryptionService.decryptUsingAES256(response?.[resultTag]),
          );
        });
    });
  }

  getIsAlreadyEmandatePresent(
    policyNumber: string,
    loginType: any,
    dob: any = "",
    otp: any = "",
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = (
        this.serviceListService.apiNameList.geteMandateProposalStatus as any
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
      console.log("requestBody", requestBody);


      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log("ressssss", response);

          if (response != undefined && response != null && response != "") {
            if (loginType == "pre")
              response = this.encryptionService.decryptUsingAES256(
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
  }
}
