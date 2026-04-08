import { Injectable, signal } from "@angular/core";
import moment from "moment";
import { ServiceListService } from "../../app-string/service-list.service";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
import { find, from, map, of } from "rxjs";
import { EncryptionService } from "../encryption/encryption.service";
import { StringConstantService } from "../../app-string/string-constant.service";

@Injectable({
  providedIn: "root",
})
export class PolicyDetailsService {
  constructor(
    private serviceList: ServiceListService,
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private stringsService: StringConstantService,
    private dateService: DateMethodsService,
    private encryptionService: EncryptionService,
  ) { }

  // changes done by soujanya for dob
  // while calling from post login page dob=''
  // from pre loging dob=date
  // from campaign dob=''

  getMyPolicyDetails(
    policyNumber: any,
    dob: any,
    loginType: string,
    customerId?: string,
  ) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceList.apiNameList.getPolicyDetails as any
      )?.[loginType];
      let custId =
        loginType == "post"
          ? this.sessionStorageService.getCustomerId()
          : customerId;
      this.apiService.callServiceHits(serviceName, policyNumber, "");
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";
      this.apiService.getCaptcha(policyNumber).then((capcha) => {
        let requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                        <strPolicyNumber>${policyNumber}</strPolicyNumber>
                                        <userId>${custId}</userId>
                                        <strAuthKey>${loginType != "post" ? authkey : capcha
          }</strAuthKey>
                                        ${this.apiService.getSecurityParameters(moment(dob).format("DD-MMM-YYYY"), loginType)}
                                        </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      });
    });
  }

  getMyPolicyDetailsOpen(
    policyNumber: any,
    dob: any = "",
    loginType: string = "open",
  ) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceList.apiNameList.getPolicyDetails as any
      )?.[loginType];
      let custId =
        loginType == "post" ? this.sessionStorageService.getCustomerId() : "";
      this.apiService.callServiceHits(serviceName, policyNumber, "");
      var authkey = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";
      this.apiService.getCaptcha(policyNumber).then((capcha) => {
        let requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                        <strPolicyNumber>${policyNumber}</strPolicyNumber>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters("", loginType)}
                                        </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      });
    });
  }

  //This function is used to policy details from service.
  getAlternatMode(policyNumber: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (
        this.serviceList.apiNameList.getAlternateMode as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <PolicyNo>${policyNumber}</PolicyNo>
                                    <strAuthKey>${authkey}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response[resultTag].NewDataSet != undefined) {
            var data = response?.[resultTag]?.NewDataSet?.Table;
            if (Array.isArray(data)) {
              data = data[0];
            }
            var alternateMode = data.POLICYPAYMENTMECHANISM
              ? data.POLICYPAYMENTMECHANISM
              : "-";
            alternateMode = alternateMode ? alternateMode : "-";
          }
          resolve(alternateMode);
        });
    });
  }

  //?Added by Harshal Patil
  showPolDet_scServicenew(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      this.apiService.getCaptcha(policyNumber).then((capcha: any) => {
        const serviceName = (
          this.serviceList.apiNameList.getPolicyDetails2 as any
        )[loginType];
        const resultTag = serviceName + "Result";

        if (dob !== "") dob = this.dateService.getDDMMFromYYYYMMDDFormat(dob);
        this.apiService.callServiceHits(serviceName, policyNumber, "");
        const requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                        <strPolicyNo>${policyNumber}</strPolicyNo>
                                        <strSource>${this.stringsService.source_1}</strSource>
                                        <strAuthKey>${capcha}</strAuthKey>
                                        ${this.apiService.getSecurityParameters(dob, loginType)}
                                    </${serviceName}>`;
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((myPolicyData) => {
            resolve(myPolicyData?.[resultTag]);
          });
      });
    });
  }
  
  ///new one
    showPolDet_scService(policyNumber: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      this.apiService.getCaptcha(policyNumber).then((capcha: any) => {
        const serviceName = (
          this.serviceList.apiNameList.getPolicyDetails2 as any
        )[loginType];
        const resultTag = serviceName + "Result";

        if (dob !== "") dob = this.dateService.getDDMMFromYYYYMMDDFormat(dob);
        this.apiService.callServiceHits(serviceName, policyNumber, "");
        const requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                                        <strPolicyNo>${policyNumber}</strPolicyNo>
                                        <strSource>${this.stringsService.source_1}</strSource>
                                        <strAuthKey>${capcha}</strAuthKey>
                                        ${this.apiService.getSecurityParameters(dob, loginType)}
                                    </${serviceName}>`;
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((myPolicyData) => {
            resolve(myPolicyData?.[resultTag]);
          });
      });
    });
  }
  getPolicyUIN(policyNumber: string, DOB: string, loginType: string) {
    ;
    if (loginType == "post") {
      const userPolicies = this.sessionStorageService.getUserPolicies();
      if (userPolicies && Array.isArray(userPolicies)) {
        const foundPolicy$ = from(userPolicies).pipe(
          find((val: any) => val.policyNumber === policyNumber),
          map((foundPolicy: any) => (foundPolicy ? foundPolicy.UIN : null)), // Emit UIN or null if not found
        );
        return foundPolicy$;
      } else {
        return of(null)
      }
    } else {
      // var dob = moment(DOB).format("MM/DD/yyyy");
      var formats = [
        "DD/MM/YYYY",
        "MM/DD/YYYY",
        "YYYY-MM-DD",
        "YYYY/MM/DD",
        "MMM DD, YYYY",
        "MM-DD-YYYY",
      ];
      var dob = moment(DOB, formats, false).isValid()
        ? moment(DOB, formats).format("MM/DD/YYYY")
        : "Invalid Date";
      console.log("dddddd", DOB, dob);
      var serviceName = this.serviceList.apiNameList.getUIN;
      var resultTag = serviceName + "Result";
      var requestBody = "";

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <BLN>${policyNumber}</BLN>
                          <AYT>${dob}</AYT>
                          <TPO></TPO>
                          <AKY>${this.apiService.get104AuthKey()}</AKY>
                          </${serviceName}>
                        `;
      return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
        map((response: any) => {
          const apiResponse = response?.[resultTag];
          let decryptedResponse: any =
            this.encryptionService.decryptUsingAES256(apiResponse);
          if (decryptedResponse && decryptedResponse !== "0") {
            decryptedResponse = this.apiService.xmlToJson(
              decryptedResponse,
              "CustDls",
            );
          }

          return decryptedResponse;
        }),
      );
    }
  }

  getproductname(policyNumber: string, DOB: string, loginType: string) {
    var formats = [
      "DD/MM/YYYY",
      "MM/DD/YYYY",
      "YYYY-MM-DD",
      "YYYY/MM/DD",
      "MMM DD, YYYY",
      "MM-DD-YYYY",
    ];
    var dob = moment(DOB, formats, true).isValid()
      ? moment(DOB, formats).format("MM/DD/YYYY")
      : "Invalid Date";
    console.log("dddddd", DOB, dob);
    var serviceName = this.serviceList.apiNameList.getUINnew;
    var resultTag = serviceName + "Result";
    //  requestBody = "";
    const productCode = policyNumber.slice(0, 2);
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <strProductCode>${productCode}</strProductCode>
      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey></${serviceName}>
                        `;
    return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
      map((response: any) => {
        console.log("response", response);
        return (response = response[resultTag].NewDataSet?.Table[0]);
      }),
    );
  }

  // getPolicyUIN(policyNumber: string, DOB: string, loginType: string) {
  //   if (loginType == "post") {
  //     const userPolicies = this.sessionStorageService.getUserPolicies();
  //     if (userPolicies && Array.isArray(userPolicies)) {
  //       const foundPolicy$ = from(userPolicies).pipe(
  //         find((val: any) => val.policyNumber === policyNumber),
  //         map((foundPolicy: any) => (foundPolicy ? foundPolicy.UIN : null)), // Emit UIN or null if not found
  //       );
  //       return foundPolicy$;
  //     }
  //   } else {
  //     var formats = [
  //       "DD/MM/YYYY",
  //       "MM/DD/YYYY",
  //       "YYYY-MM-DD",
  //       "YYYY/MM/DD",
  //       "MMM DD, YYYY",
  //       "MM-DD-YYYY",
  //     ];
  //     var dob = moment(DOB, formats, true).isValid()
  //       ? moment(DOB, formats).format("MM/DD/YYYY")
  //       : "Invalid Date";
  //     console.log("dddddd", DOB, dob);
  //     var serviceName = this.serviceList.apiNameList.getUIN;
  //     var resultTag = serviceName + "Result";
  //     //  requestBody = "";
  //     const productCode = policyNumber.slice(0, 2);
  //     let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //     <strProductCode>${productCode}</strProductCode>
  //     <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey></${serviceName}>
  //                       `;
  //     return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
  //       map((response: any) => {
  //         console.log("response", response);
  //         return response = response[resultTag].NewDataSet?.Table[0];
  //       }),

  //     );

  //   }
  // }

  modifyProductName = (policyNumber: string, productName: string) => {
    let productCode = policyNumber.slice(0, 2);
    let productsToModify = [
      { productCode: "1H", productName: "SBI Life - Retire Smart" },
      { productCode: "2Y", productName: "SBI Life - Retire Smart Plus" },
      { productCode: "1K", productName: "SBI Life - Smart Wealth Builder" },
      { productCode: "1Z", productName: "SBI Life - Smart Swadhan Plus" },
      { productCode: "2B", productName: "SBI Life - Smart Privilege" },
      { productCode: "2D", productName: "SBI Life - Smart Bachat" },
      { productCode: "2K", productName: "SBI Life - Smart Platina Assure" },
      { productCode: "51", productName: "SBI Life - Smart Scholar" },
      { productCode: "53", productName: "SBI Life - Smart Elite" },
      { productCode: "1G", productName: "SBI Life - eShield" },
      { productCode: "2N", productName: "SBI Life - eShield Next" },
    ];
    if (
      productsToModify.some((product) => product.productCode === productCode)
    ) {
      return productsToModify.find(
        (product) => product.productCode === productCode,
      )?.productName;
    }
    return productName;
  };
}
