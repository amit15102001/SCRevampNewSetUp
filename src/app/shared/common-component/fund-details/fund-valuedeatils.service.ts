import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class FundValuedetailsService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
  ) { }

  isIndigoPolicy(policyNumber: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName: string = (
        this.serviceListService.apiNameList.policyLocator as any
      )[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      var requestObject = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNumber>${policyNumber}</strPolicyNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestObject)
        .subscribe((response) => {
          try {
            if (response?.[resultTag] !== undefined) {
              var locator = response?.[resultTag];
              if (locator == "INDIGO") resolve(true);
              else resolve(false);
            } else {
              resolve(0);
            }
          } catch (error) {
            resolve(0);
          }
        });
    });
  }
  getMyPolicyDetailsIndigo(policyNumber: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName: string = (
        this.serviceListService.apiNameList.fundvalueINDIGO as any
      )[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      this.apiService
        .callServiceHits(serviceName, policyNumber, "")
        .then((logService) => {
          let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                            <PolicyNumber>${policyNumber}</PolicyNumber>
                                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                                            ${this.apiService.getSecurityParameters(
            "",
            loginType,
          )}
                                        </${serviceName}>`;
          this.apiService
            .makePostRequestPOS(serviceName, requestBody)
            .subscribe((Data) => {
              if (Data[resultTag] !== 0) {
                try {
                  Data = Data?.[resultTag];
                  const fundResponse = this.handleFundsAPIResponse(Data, true);
                  resolve(fundResponse);
                } catch (error) {
                  resolve(0);
                }
              } else {
                resolve(0);
              }
            });
        });
    });
  }

  AsyncFundSwitchDetails(policyNumber: any, loginType: any) {
    return new Promise((resolve, reject) => {
      var serviceName: string = (
        this.serviceListService.apiNameList.fundvalueINGENIUM as any
      )[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <PolicyNumber>${policyNumber}</PolicyNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters111("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((Data) => {
          if (Data[resultTag] != 0) {
            try {
              Data = Data?.[resultTag];
              const fundResponse = this.handleFundsAPIResponse(Data, false);
              resolve(fundResponse);
            } catch (error) {
              reject();
            }
          } else {
            resolve(0);
          }
        });
    });
  }
  // handleFundsAPIResponse(response: any, isIndigoPolicy: boolean) {
  //   var Data: any;
  //   if (isIndigoPolicy) {
  //     Data = response?.NewDataSet?.Table;
  //   } else {
  //     Data = response?.Dataset?.FundValueDT;
  //   }
  //   var jsonData = new Array();

  //   if (!Array.isArray(Data)) jsonData.push(Data);
  //   else jsonData = Data;

  //   var totalFundValue = 0;
  //   var fundData = new Array();

  //   for (var i = 0; i < jsonData.length; i++) {
  //     var FUNDNAME, VALUE, NAV, UNITS;

  //     FUNDNAME = jsonData[i].FUNDNAME;
  //     if (FUNDNAME == undefined) {
  //       FUNDNAME = "";
  //     }
  //     try {
  //       FUNDNAME = FUNDNAME.substring(8);
  //     } catch (error) { }

  //     VALUE = Math.round(jsonData[i].VALUE * 100) / 100;
  //     if (VALUE == undefined) {
  //       VALUE = 0;
  //     }
  //     totalFundValue = totalFundValue + VALUE;

  //     NAV = Math.round(jsonData[i].NAV * 100) / 100;
  //     if (NAV == undefined) {
  //       NAV = 0;
  //     }

  //     UNITS = Math.round(jsonData[i].UNITS * 100) / 100;
  //     if (UNITS == undefined) {
  //       UNITS = 0;
  //     }

  //     fundData.push({
  //       FUNDNAME: FUNDNAME,
  //       VALUE: VALUE,
  //       NAV: NAV,
  //       UNITS: UNITS,
  //       totalFundValue: totalFundValue,
  //     });
  //   }
  //   return {
  //     productName: response?.Dataset?.CustomerPolicyDetails?.PRODUCT,
  //     fundData,
  //     totalFundValue
  //   };
  // }
  handleFundsAPIResponse(response: any, isIndigoPolicy: boolean) {
    var Data: any;
    if (isIndigoPolicy) {
      Data = response?.NewDataSet?.Table;
    } else {
      Data = response?.Dataset?.FundValueDT;
    }
    // var jsonData = new Array();
  // let jsonData = Array.isArray(Data) ? Data : [Data];
  //   if (!Array.isArray(Data)) jsonData.push(Data);
  //   else jsonData = Data;
  let jsonData = Data
  ? (Array.isArray(Data) ? Data : [Data])
  : [];


    var totalFundValue = 0;
    var fundData = new Array();

    for (var i = 0; i < jsonData.length; i++) {
      var FUNDNAME, VALUE, NAV, UNITS;

      FUNDNAME = jsonData[i].FUNDNAME;
      if (FUNDNAME == undefined) {
        FUNDNAME = "";
      }
      try {
        FUNDNAME = FUNDNAME.substring(8);
      } catch (error) { }

      VALUE = Math.round(jsonData[i].VALUE * 100) / 100;
      if (VALUE == undefined) {
        VALUE = 0;
      }
      totalFundValue = totalFundValue + VALUE;

      NAV = Math.round(jsonData[i].NAV * 100) / 100;
      if (NAV == undefined) {
        NAV = 0;
      }

      UNITS = Math.round(jsonData[i].UNITS * 100) / 100;
      if (UNITS == undefined) {
        UNITS = 0;
      }

      fundData.push({
        FUNDNAME: FUNDNAME,
        VALUE: VALUE,
        NAV: NAV,
        UNITS: UNITS,
        totalFundValue: totalFundValue,
      });
    }
    return {
      productName: response?.Dataset?.CustomerPolicyDetails?.PRODUCT,
      fundData,
      totalFundValue,
      holderName: response?.Dataset?.CustomerPolicyDetails?.POLICYHOLDER,
      fup:response?.Dataset?.CustomerPolicyDetails?.FUP_DATE,
    };
  }
}
