import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { formatDate } from "@angular/common";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class PersonalUpdateService {
  listParivartanDetailsCommon: any;

  constructor(
    private apiService: ApiServiceService,
    private dateMethodsService: DateMethodsService,
    private sessionStorageService: SessionStorageService,
    private serviceListName: ServiceListService,
  ) {}

  getCustomerDetailsParivartanCommon(
    policyNumber: any,
    dob: any,
    loginType: string,
  ) {
    var serviceName = this.apiService.getIsLogin()
      ? "getCustDetail_sc_newscr"
      : "getCustDetail_sc";

    return new Promise((resolve, reject) => {
      this.apiService.getCaptcha(policyNumber).then((capcha) => {
        var sr = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNo>${policyNumber}</strPolicyNo>
                                    <strAuthKey>${capcha}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, sr)
          .subscribe((response) => {
            try {
              response = Object.values(response)[0];
              var newDataSet = response.NewDataSet;
              this.listParivartanDetailsCommon = new Array();

              if (newDataSet != undefined || newDataSet != "") {
                var ADDRESS = newDataSet.Table.ADDRESS;
                ADDRESS = ADDRESS == undefined ? "" : ADDRESS;

                var MOBILE = newDataSet.Table.MOBILE;
                MOBILE = MOBILE == undefined ? "" : MOBILE;

                var FULL_NAME = newDataSet.Table.FULL_NAME;
                FULL_NAME = FULL_NAME == undefined ? "" : FULL_NAME;

                var BRCOD = newDataSet.Table.BRCOD;
                BRCOD = BRCOD == undefined ? "" : BRCOD;

                var EMAIL = newDataSet.Table.EMAIL;
                EMAIL = EMAIL == undefined ? "" : EMAIL;

                this.listParivartanDetailsCommon.push(
                  this.getParivartanDetailsObjectCommon(
                    ADDRESS,
                    MOBILE,
                    FULL_NAME,
                    BRCOD,
                    EMAIL,
                  ),
                );
              }
              resolve(this.listParivartanDetailsCommon);
            } catch (error) {
              resolve("0");
            }
          });
      });
    });
  }

  getParivartanDetailsObjectCommon(
    ADDRESS: any,
    MOBILE: any,
    FULL_NAME: any,
    BRCOD: any,
    EMAIL: any,
  ) {
    return {
      ADDRESS: ADDRESS,
      MOBILE: MOBILE,
      FULL_NAME: FULL_NAME,
      BRCOD: BRCOD,
      EMAIL: EMAIL,
    };
  }

  generateBankServiceXML(
    cust_id: any,
    address1: any,
    address2: any,
    address3: any,
    pincode: any,
    noofduration: any,
    type: any,
    addresstype: any,
    IFSC_Code: any,
    bank_br_code: any,
    bank_account_no: any,
    bank_account_holder_name: any,
    bank_account_type: any,
    Service_type: any,
    ServiceBRCode: any,
    Service_Status: any,
    policyNumber: any,
    ocr_pan_name: any,
    ocr_pan_dob: any,
    pan_status: any,
    pan_name_matching: any,
    pan_dob_matching: any,
    pan_aadhar_seeding: any,
    Holder_name: any,
    Holder_pan: any,
    Holder_id: any,
    Kyc_type: any,
    Is_nri: any,
    Country: any,
    Country_code: any,
    Is_imps: any,
    Imps_name_match: any,
    REASON_FOR_K2?: any,
    ckyc_refrenceId?: any,
    HOLDER_NAME_AS_PER_IMPS?:any,
    IMPS_NAME_MATCH_SCORE?:any,
    BANK_PROOF_DOC_ID?:any
  ) {
    var bankDetailsXml = "";
    bankDetailsXml = bankDetailsXml.concat(
      "<?xml version='1.0' encoding='utf-8' ?><serviceRequestxml>",
    );

    bankDetailsXml = bankDetailsXml.concat(
      "<cust_id>" + cust_id + "</cust_id>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address1>" + address1 + "</address1>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address2>" + address2 + "</address2>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address3>" + address3 + "</address3>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pincode>" + pincode + "</pincode>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<noofduration>" + noofduration + "</noofduration>",
    );
    bankDetailsXml = bankDetailsXml.concat("<type>" + type + "</type>");
    bankDetailsXml = bankDetailsXml.concat(
      "<addresstype>" + addresstype + "</addresstype>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IFSC_Code>" + IFSC_Code + "</IFSC_Code>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_br_code>" + bank_br_code + "</bank_br_code>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_no>" + bank_account_no + "</bank_account_no>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_holder_name>" +
        bank_account_holder_name +
        "</bank_account_holder_name>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_type>" + bank_account_type + "</bank_account_type>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<Service_type>" + Service_type + "</Service_type>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ServiceBRCode>" + ServiceBRCode + "</ServiceBRCode>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<Service_Status>" + Service_Status + "</Service_Status>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<createddate>" +
        this.dateMethodsService.getTodayInMMDDYYYY() +
        "</createddate>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<policyNumber>" + policyNumber + "</policyNumber>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ocr_pan_name>" + ocr_pan_name + "</ocr_pan_name>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ocr_pan_dob>" + ocr_pan_dob + "</ocr_pan_dob>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_status>" + pan_status + "</pan_status>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_name_matching>" + pan_name_matching + "</pan_name_matching>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_dob_matching>" + pan_dob_matching + "</pan_dob_matching>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_aadhar_seeding>" + pan_aadhar_seeding + "</pan_aadhar_seeding>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_NAME>" + Holder_name + "</HOLDER_NAME>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_PAN>" + Holder_pan + "</HOLDER_PAN>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_ID>" + Holder_id + "</HOLDER_ID>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<KYC_TYPE>" + Kyc_type + "</KYC_TYPE>",
    );
    bankDetailsXml = bankDetailsXml.concat("<IS_NRI>" + Is_nri + "</IS_NRI>");
    bankDetailsXml = bankDetailsXml.concat(
      "<COUNTRY>" + Country + "</COUNTRY>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<COUNTRY_CODE>" + Country_code + "</COUNTRY_CODE>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IS_IMPS>" + Is_imps + "</IS_IMPS>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IMPS_NAME_MATCH>" + Imps_name_match + "</IMPS_NAME_MATCH>",
    );
    REASON_FOR_K2
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<REASON_FOR_K2>" + REASON_FOR_K2 + "</REASON_FOR_K2>",
        ))
      : "";

    bankDetailsXml
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<ckyc_refrenceId>" + ckyc_refrenceId + "</ckyc_refrenceId>",
        ))
      : "";
      
    HOLDER_NAME_AS_PER_IMPS 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<HOLDER_NAME_AS_PER_IMPS>" + HOLDER_NAME_AS_PER_IMPS + "</HOLDER_NAME_AS_PER_IMPS>",
        ))
      : "";
    IMPS_NAME_MATCH_SCORE 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<IMPS_NAME_MATCH_SCORE>" + IMPS_NAME_MATCH_SCORE + "</IMPS_NAME_MATCH_SCORE>",
        ))
      : "";
       BANK_PROOF_DOC_ID 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<BANK_PROOF_DOC_ID>" + BANK_PROOF_DOC_ID + "</BANK_PROOF_DOC_ID>",
        ))
      : "";
      
      bankDetailsXml = bankDetailsXml.concat("</serviceRequestxml>");

    return bankDetailsXml;
  }

  saveRequest_scCommon(xmlStr: any, serviceType: any, customerId: any) {
    return new Promise((resolve, reject) => {
      const serviceName =
        this.serviceListName.apiNameList.saveAddress_Bank_PAN_update;
      const resultTag = serviceName + "Result";
      this.apiService.callServiceHits(
        `${serviceName}_${serviceType}`,
        customerId,
        "",
      );
      // .then((resolved: any) => {
      var requestBody;
      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <xmlStr>${xmlStr}</xmlStr>
                                <strAuthKey>${csrfTokenValue}</strAuthKey>
                            </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          try {
            resolve(response?.[resultTag]);
          } catch (err: any) {
            resolve("");
          }
        });
      // });
    });
  }

  saveRequest_scCommon1(xmlStr: any, serviceType: any, customerId: any) {
    return new Promise((resolve, reject) => {
      const serviceName =
        this.serviceListName.apiNameList.saveAddress_Bank_PAN_update;
      const resultTag = serviceName + "Result";
      this.apiService.callServiceHits(
        `${serviceName}_${serviceType}`,
        customerId,
        "",
      );
      // .then((resolved: any) => {
      var requestBody;
      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <xmlStr>${xmlStr}</xmlStr>
                                <strAuthKey>${csrfTokenValue}</strAuthKey>
                            </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          try {
            resolve(response?.[resultTag]);
          } catch (err: any) {
            resolve("");
          }
        });
      // });
    });
  }

   generateBankServiceXML1(
    cust_id: any,
    address1: any,
    address2: any,
    address3: any,
    pincode: any,
    noofduration: any,
    type: any,
    addresstype: any,
    IFSC_Code: any,
    bank_br_code: any,
    bank_account_no: any,
    bank_account_holder_name: any,
    bank_account_type: any,
    Service_type: any,
    ServiceBRCode: any,
    Service_Status: any,
    policyNumber: any,
    ocr_pan_name: any,
    ocr_pan_dob: any,
    pan_status: any,
    pan_name_matching: any,
    pan_dob_matching: any,
    pan_aadhar_seeding: any,
    Holder_name: any,
    Holder_pan: any,
    Holder_id: any,
    Kyc_type: any,
    Is_nri: any,
    Country: any,
    Country_code: any,
    Is_imps: any,
    Imps_name_match: any,
    REASON_FOR_K2?: any,
    ckyc_refrenceId?: any,
    HOLDER_NAME_AS_PER_IMPS?:any,
    IMPS_NAME_MATCH_SCORE?:any,
    BANK_PROOF_DOC_ID?:any,
    EXISTINGMOBILENUMBER?:any,
    NEWMOBILENUMBER?:any,
    UPDATECONTACT_FILENAME?:any
  ) {
    var bankDetailsXml = "";
    bankDetailsXml = bankDetailsXml.concat(
      "<?xml version='1.0' encoding='utf-8' ?><serviceRequestxml>",
    );

    bankDetailsXml = bankDetailsXml.concat(
      "<cust_id>" + cust_id + "</cust_id>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address1>" + address1 + "</address1>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address2>" + address2 + "</address2>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<address3>" + address3 + "</address3>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pincode>" + pincode + "</pincode>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<noofduration>" + noofduration + "</noofduration>",
    );
    bankDetailsXml = bankDetailsXml.concat("<type>" + type + "</type>");
    bankDetailsXml = bankDetailsXml.concat(
      "<addresstype>" + addresstype + "</addresstype>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IFSC_Code>" + IFSC_Code + "</IFSC_Code>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_br_code>" + bank_br_code + "</bank_br_code>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_no>" + bank_account_no + "</bank_account_no>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_holder_name>" +
        bank_account_holder_name +
        "</bank_account_holder_name>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<bank_account_type>" + bank_account_type + "</bank_account_type>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<Service_type>" + Service_type + "</Service_type>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ServiceBRCode>" + ServiceBRCode + "</ServiceBRCode>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<Service_Status>" + Service_Status + "</Service_Status>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<createddate>" +
        this.dateMethodsService.getTodayInMMDDYYYY() +
        "</createddate>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<policyNumber>" + policyNumber + "</policyNumber>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ocr_pan_name>" + ocr_pan_name + "</ocr_pan_name>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<ocr_pan_dob>" + ocr_pan_dob + "</ocr_pan_dob>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_status>" + pan_status + "</pan_status>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_name_matching>" + pan_name_matching + "</pan_name_matching>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_dob_matching>" + pan_dob_matching + "</pan_dob_matching>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<pan_aadhar_seeding>" + pan_aadhar_seeding + "</pan_aadhar_seeding>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_NAME>" + Holder_pan + "</HOLDER_NAME>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_PAN>" + Holder_pan + "</HOLDER_PAN>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<HOLDER_ID>" + Holder_id + "</HOLDER_ID>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<KYC_TYPE>" + Kyc_type + "</KYC_TYPE>",
    );
    bankDetailsXml = bankDetailsXml.concat("<IS_NRI>" + Is_nri + "</IS_NRI>");
    bankDetailsXml = bankDetailsXml.concat(
      "<COUNTRY>" + Country + "</COUNTRY>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<COUNTRY_CODE>" + Country_code + "</COUNTRY_CODE>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IS_IMPS>" + Is_imps + "</IS_IMPS>",
    );
    bankDetailsXml = bankDetailsXml.concat(
      "<IMPS_NAME_MATCH>" + Imps_name_match + "</IMPS_NAME_MATCH>",
    );
    bankDetailsXml
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<REASON_FOR_K2>" + REASON_FOR_K2 + "</REASON_FOR_K2>",
        ))
      : "";

    bankDetailsXml
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<ckyc_refrenceId>" + ckyc_refrenceId + "</ckyc_refrenceId>",
        ))
      : "";
      
    bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<HOLDER_NAME_AS_PER_IMPS>" + HOLDER_NAME_AS_PER_IMPS + "</HOLDER_NAME_AS_PER_IMPS>",
        ))
      : "";
    bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<IMPS_NAME_MATCH_SCORE>" + IMPS_NAME_MATCH_SCORE + "</IMPS_NAME_MATCH_SCORE>",
        ))
      : "";
       bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<BANK_PROOF_DOC_ID>" + BANK_PROOF_DOC_ID + "</BANK_PROOF_DOC_ID>",
        ))
      : "";
       bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<EXISTINGMOBILENUMBER>" + EXISTINGMOBILENUMBER + "</EXISTINGMOBILENUMBER>",
        ))
      : "";
       bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<NEWMOBILENUMBER>" + NEWMOBILENUMBER + "</NEWMOBILENUMBER>",
        ))
      : "";
       bankDetailsXml 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<POLICYHOLDERNAME>" + Holder_pan + "</POLICYHOLDERNAME>",
        ))
      : "";
       UPDATECONTACT_FILENAME 
      ? (bankDetailsXml = bankDetailsXml.concat(
          "<UPDATECONTACT_FILENAME>" + UPDATECONTACT_FILENAME + "</UPDATECONTACT_FILENAME>",
        ))
      : "";
      
      bankDetailsXml = bankDetailsXml.concat("</serviceRequestxml>");

    return bankDetailsXml;
  }
}
