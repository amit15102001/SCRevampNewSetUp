import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OnlineLoanDetailsService {

  constructor(
    private apiService: ApiServiceService,
    private serviceListName: ServiceListService,
    private encryptionService: EncryptionService,
    public validationService: ValidationService,
  ) { }
  getLoanDetails(inputData: any): Observable<any> {
    const serviceName = this.serviceListName.apiNameList.onlineLoanRepayment;

    const authKey = this.apiService.get104AuthKey();

    var resultTag = serviceName + "Result";
    // let customerDetails = this.sessionStorageService.getCustomerDetails();

    const requestBody = `
          <${serviceName} xmlns="http://tempuri.org/">
            <BLN>${inputData.proposalNo}</BLN>
            <AKY>${authKey}</AKY>
          </${serviceName}>
        `;
    return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
      map((Res: any) => {
        //this is used for decrypt the response
        let responseData = this.encryptionService.decryptUsingAES256(Res?.[resultTag]);
        //this is removed for the white space in the response
        responseData = responseData.replace(` xmlns:NS2="http://www.api.com/InquiryLoanValues" xmlns:base="http://schema/webservices.elink.solcorp.com"`, "");
        if (responseData == "0") {
          return responseData;
        } else {
          //this is conversion of xmlto json format
          return this.apiService.xmlToJson(responseData, "NS2:InquiryLoanValuesResponse");
        }
      })
    );
  }
  replaceHyphensWithUnderscores(obj: any): any {
    // console.log("inreplcaefunction");
    if (Array.isArray(obj)) {
      return obj.map((item) => this.replaceHyphensWithUnderscores(item));
    } else if (obj !== null && typeof obj === "object") {
      const result: { [key: string]: any } = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          const newKey = key.replace(/-/g, "_");
          result[newKey] = this.replaceHyphensWithUnderscores(obj[key]);
        }
      }
      return result;
    }
    return obj;
  }
}
