import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import moment from 'moment';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class PayPremiumServiceService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListName: ServiceListService,
    private dateService: DateMethodsService,
    private encryptionService: EncryptionService,
  ) { }

  getPolicyPayPremiumDetails(
    policyNumber: string,
    DOB: string,
    loginType: "post" | "pre" | "campaign" | "chatbot",
    isFromOR: boolean,
    otp: string = '',
  ): Observable<any> {
    const dobFormatted = moment(DOB).format("MM/DD/yyyy");
    const serviceName =
      this.serviceListName.apiNameList.getPremiumDetail[loginType];
    const resultTag = serviceName + "Result";
    let requestBody = "";

    console.log("loginTypexxxxxxx", loginType);

    if (loginType === "post" || loginType === "campaign") {
      requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
          <strPolicyNo>${policyNumber}</strPolicyNo>
          <baCode>0</baCode>
        ${loginType === "campaign" ? `<strDob>${dobFormatted}</strDob>` : this.apiService.getSecurityParameters(dobFormatted, loginType)}
        <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
        </${serviceName}>
      `;
      this.apiService.callServiceHits(
        serviceName,
        policyNumber + "_payPrem_",
        "",
      );
    } else if (loginType === "chatbot") {
      requestBody = `  <${serviceName} xmlns="http://tempuri.org/">
                          <POL>${policyNumber}</POL>
                          <BAC>0</BAC>
                          <SCT>EASYACCESS</SCT>
                        <DBL>${moment(DOB).format("DD-MMM-yyyy")}</DBL>
                        <ARK>${this.apiService.get104AuthKey()}</ARK>
                        </${serviceName}>
                      `;
    } else {
      if (environment.production == true) {


        requestBody = `  <${serviceName} xmlns="http://tempuri.org/">
                          <BLN>${policyNumber}</BLN>
                          <ARK>0</ARK>
                        <AYT>${dobFormatted}</AYT>
                        <TPO>${otp}</TPO>
                        <AKY>${this.apiService.get104AuthKey()}</AKY>
                        </${serviceName}>
                      `;

      } else {
        requestBody = `
                                <${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <baCode>0</baCode>
                                ${loginType == 'pre'
            ? `<strDob>${dobFormatted}</strDob>`
            : this.apiService.getSecurityParameters(
              dobFormatted,
              loginType,
            )
          }
                                <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                </${serviceName}>
                            `;
      }


    }

    if (isFromOR) {
      this.apiService.callServiceHits(
        serviceName,
        policyNumber + "_payPremOR",
        "",
      );
    }

    // if(loginType === "post"){
    //   return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
    //     map((response: any) => {
    //       const apiResponse = response?.[resultTag];
    //         return apiResponse;
    //     }),
    //   );
    // }else{
      return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
        map((response: any) => {
          const apiResponse = response?.[resultTag];
          if (loginType === "pre" || loginType === "chatbot") {
            let decryptedResponse =
              this.encryptionService.decryptUsingAES256(apiResponse);
            if (decryptedResponse && decryptedResponse !== "0") {
              decryptedResponse = this.apiService.xmlToJson(
                decryptedResponse,
                "PolicyDetails",
              );
            }
            return decryptedResponse;
          } else {
            return apiResponse;
          }
        }),
      );
    // }
  }

  getPolicyPayPremiumDetails1(
    policyNumber: any,
    DOB: any,
    loginType: any,
    isFromOR: any,
    otp: string,
  ): Observable<any> {
    DOB = DOB ? DOB.trim() : "";
    const dobFormatted = moment(DOB).format("MM/DD/yyyy");
    var serviceName = "GetPremiumDetailsHotPayment_sc";
    var resultTag = serviceName + "Result";
    var requestBody = "";
    console.log("vv", policyNumber, DOB, loginType, dobFormatted);

    requestBody = `
                      <${serviceName} xmlns="http://tempuri.org/">
                          <strPolicyNo>${policyNumber}</strPolicyNo>
                          <baCode>0</baCode>
                      ${loginType == "pre"
        ? `<strDob>${dobFormatted}</strDob>`
        : this.apiService.getSecurityParameters(
          dobFormatted,
          loginType,
        )
      }
                      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                      </${serviceName}>
                  `;
    if (loginType == "post")
      this.apiService.callServiceHits(
        serviceName,
        policyNumber + "_payPrem_",
        "MyPolicy",
      );
    if (isFromOR)
      this.apiService.callServiceHits(
        serviceName,
        policyNumber + "_payPremOR",
        "MyPolicy",
      );
    if (loginType == "post") {
      return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
        map((response: any) => {
          let apiResponse = response?.[resultTag];
          return apiResponse;
        }),
      );
    } else {
      return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
        map((response: any) => {
          let apiResponse = response?.[resultTag];
          return apiResponse;
        }),
      );
    }
  }

  // getPolicyPayPremiumDetails(
  //   policyNumber: any,
  //   DOB: any,
  //   loginType: any,
  //   isFromOR: any,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     // var dob = moment(DOB).format("MM/DD/yyyy");
  //     var formats = [
  //       "DD/MM/YYYY", // day/month/year with slashes
  //       "MM/DD/YYYY", // month/day/year with slashes
  //       "YYYY-MM-DD", // year-month-day with hyphens
  //       "YYYY/MM/DD", // year/month/day with slashes
  //       "MMM DD, YYYY", // month abbreviation day, year
  //       "MM-DD-YYYY", // month-day-year with hyphens
  //       "DD-MM-YYYY", // day-month-year with hyphens (added)
  //     ];

  //     DOB = DOB ? DOB.trim() : "";
  //     var dobn = moment(DOB, formats, true);

  //     // Check if the date is valid after parsing
  //     // var dob = dobn.isValid() ? dobn.format("MM/DD/yyyy") : "Invalid Date";
  //     const dobFormatted = moment(DOB).format("MM/DD/yyyy");
  //     var serviceName = (
  //       this.serviceListName.apiNameList.getPremiumDetail as any
  //     )[loginType];
  //     var resultTag = serviceName + "Result";
  //     var requestBody = "";
  //     console.log("vv", policyNumber, DOB, loginType, dobFormatted);

  //     requestBody = `
  //                     <${serviceName} xmlns="http://tempuri.org/">
  //                         <strPolicyNo>${policyNumber}</strPolicyNo>
  //                         <baCode>0</baCode>
  //                     ${loginType == "pre"
  //         ? `<strDob>${dobFormatted}</strDob>`
  //         : this.apiService.getSecurityParameters(
  //           dobFormatted,
  //           loginType,
  //         )
  //       }
  //                     <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
  //                     </${serviceName}>
  //                 `;

  //     console.log("request body", requestBody);

  //     if (loginType == "post")
  //       this.apiService.callServiceHits(
  //         serviceName,
  //         policyNumber + "_payPrem_",
  //         "MyPolicy",
  //       );
  //     if (isFromOR)
  //       this.apiService.callServiceHits(
  //         serviceName,
  //         policyNumber + "_payPremOR",
  //         "MyPolicy",
  //       );
  //     if (loginType == "post") {
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response) => {
  //           let apiResponse = response?.[resultTag];
  //           resolve(apiResponse);
  //         });
  //     } else {
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response) => {
  //           let apiResponse = response?.[resultTag];
  //           resolve(apiResponse);
  //         });
  //     }
  //   });
  // }

  saveTaxDetails = (
    policyNumber: string,
    premiumAmount: number,
    grossAmount: number,
    intAmount: number,
    serviceTax: number,
    SSB: number,
  ) => {
    return new Promise((resolve, reject) => {
      let serviceName = "saveRPTaxdetail_sc";
      let xmlTags = `   <TAX>
                    <POLICY_NUMBER>${policyNumber}</POLICY_NUMBER>
                    <PREMIUM_AMOUNT>${premiumAmount}</PREMIUM_AMOUNT>
                    <GROSS_AMOUNT>${grossAmount}</GROSS_AMOUNT>
                    <INT_AMOUNT>${intAmount}</INT_AMOUNT>
                    <SERVICE_TAX>${serviceTax}</SERVICE_TAX>
                    <SSB>${SSB}</SSB>
                    <CREATEDDATE>${this.dateService.getTodayInMMDDYYYY()}</CREATEDDATE>
                    </TAX>
                    `;
      let requestBody = `
                    <${serviceName} xmlns="http://tempuri.org/">
                        <xmlStr>${this.apiService.escapeInputHTML(xmlTags)}</xmlStr>
                        <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                    </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log(response);
        });
    });
  };
}
