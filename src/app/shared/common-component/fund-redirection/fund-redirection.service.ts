import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FundRedirectionService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorage: SessionStorageService,
    private stringConstantService: StringConstantService,
    private serviceList: ServiceListService,
    private encryptionService: EncryptionService,
  ) { }

  // check policy data is eligible for redirection
  isPolicyEligibleForFundRedirection(policyData: any) {
    const policyStatus = policyData.STATUS.toLowerCase();
    const policyType = policyData.POLICYTYPE.toLowerCase();

    if (!policyType.includes("ulip")) {
      return {
        isValid: false,
        err: this.stringConstantService.ulipAllowedForFR,
      };
    } else if (["cancelled", "cancellation"].includes(policyStatus)) {
      return {
        isValid: false,
        err: this.stringConstantService.canceledNotAllowedForFR,
      };
    }
    return { isValid: true };
  }

  getFundRedirectDetails(

    proposalNumber: string,
    policyNumber: string,
    loginType: string,
    dob: string,
  ): Observable<any> {
    const serviceName = (
      this.serviceList.apiNameList.getFundsForFundRedirection as any
    )?.[loginType];
    ;
    if (!serviceName) {
      return throwError(
        () => new Error(`Service name not found for login type: ${loginType}`),
      );
    }

    const resultTag = `${serviceName}Result`;
    this.apiService.callServiceHits(serviceName, policyNumber, "");
    const csrfTokenValue = this.apiService.get104AuthKey();
    let requestBody: string;

    if (loginType == "post" || loginType == "campaign") {
      requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
          <strPolicyno>${proposalNumber}</strPolicyno>
          <strAuthKey>${csrfTokenValue}</strAuthKey>
          ${this.apiService.getSecurityParameters("", loginType)}
        </${serviceName}>
      `;
    } else if (loginType == "chatbot") {
      requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
          <POL>${proposalNumber}</POL>
          <DBL>${dob}</DBL>
         <ARK>${csrfTokenValue}</ARK>
        </${serviceName}>
      `;
    }
    else {
      requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
          <BLN>${proposalNumber}</BLN>
          <ARK>${csrfTokenValue}</ARK>
        </${serviceName}>
      `;
    }

    return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
      map((response: any) => {
        console.log("responsegetFundRedirectDetails",response);
        
        let processedResponse = response;
        if (!["post","campaign"].includes(loginType)) {
          const encryptedData = response?.[resultTag];
          if (encryptedData) {
            try {
              const decryptedData =
                this.encryptionService.decryptUsingAES256(encryptedData);
              processedResponse = this.apiService.xmlToJson(
                `<${resultTag}>${decryptedData}</${resultTag}>`,
                resultTag,
              );

              console.log("decryptedData",decryptedData);
              
            } catch (error) {
              console.error("Error decrypting or parsing response:", error);
              throw new Error("Failed to process the response.");
            }
          } else {
            console.warn(`Result tag "${resultTag}" not found in response.`);
            throw new Error("Invalid response format.");
          }
        }
        const finalResponse = processedResponse?.[resultTag];
        if (
          typeof finalResponse === "string" &&
          finalResponse.includes("NO MORE DEFERRED ACTIVITES ALLOWED TODAY")
        ) {
          throw { errorCode: 1, message: finalResponse };
        }
        return finalResponse;
      }),
      catchError((error) => {
        console.error("API request failed:", error);
        return throwError(() => error);
      }),
    );
  }

  // send all fund details to the server
  sendAllocationToServer(
    currentAllocation: string,
    requiredAllocation: string,
    proposalNumber: string,
    policyNumber: string,
  ) {
    return new Promise((resolve, reject) => {
      var serviceName = this.serviceList.apiNameList.updateFundRedirection;
      var resultTag = serviceName + "Result";
      this.apiService.callServiceHits(serviceName, policyNumber, policyNumber);
      var csrfTokenValue = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <UserId>${this.sessionStorage.getCustomerId()}</UserId>
                                    <strPolicyno>${policyNumber}</strPolicyno>
                                    <strProposalno>${proposalNumber
        }</strProposalno>
                                    <fundID>${currentAllocation}</fundID>
                                    <fundAlllocation>${requiredAllocation
        }</fundAlllocation>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                              </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = response?.[resultTag];
          resolve(response);
        });
    });
  }
}
