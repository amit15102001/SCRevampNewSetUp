import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { SessionStorageService } from "../../services/web-storage/session-storage.service";
import { StringConstantService } from "../../app-string/string-constant.service";

@Injectable({
  providedIn: 'root',
})
export class ProposalService {
  sourceTracker = "SMARTCARE";

  constructor(
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private sessionStorageService: SessionStorageService,
    private stringConstants: StringConstantService,
  ) {}

  getAllProposal(data: any) {
    return new Promise<any>((resolve, reject) => {
      try {
        const serviceName = (
          this.serviceList.apiNameList.getAllProposals as any
        )?.[data.loginType];
        const resultTag = serviceName + "Result";

        var input = data.customerMobile;
        var authkey = this.apiService.get104AuthKey();
        var requestBody = {};

        if (data.loginType == "post") {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strMobileNo>${
                                          data.customerMobile
                                        }</strMobileNo>
                                        <strCustID>${data.customerId}</strCustID>
                                        <authkey>${authkey}</authkey>
                                        <source>${this.sourceTracker}</source>
                                        ${this.apiService.getSecurityParameters("", data.loginType)}
                                    </${serviceName}>`;
        } else {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strMobileNo>${data.customerMobile}</strMobileNo>
                                        <strDOB>${data.dob}</strDOB>
                                        <authkey>${authkey}</authkey>
                                        <source>${this.sourceTracker}</source>
                                    </${serviceName}>`;
        }

        this.apiService.callServiceHits(serviceName, input, "");
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            var data = response?.[resultTag];
            if (data == 0) {
              resolve({
                status: 0,
                data: this.stringConstants.noProposalMsg,
              });
            }
            if (data == 1) {
              resolve({
                status: 0,
                data: this.stringConstants.noProposalMsg,
              });
            } else {
              var json = data;
              var proposalList = new Array();
              try {
                var valError = json.ReqDtls.ScreenData;
                if (valError != undefined) {
                } else {
                  var jsonArr = json.ReqDtls.Table;

                  if (!Array.isArray(jsonArr)) {
                    var temp = jsonArr;
                    jsonArr = new Array();
                    jsonArr.push(temp);
                  }

                  for (var i = 0; i < jsonArr.length; i++) {
                    var PL_PROP_NUM,
                      PR_FULL_NM,
                      PR_LIFEASSURED_NM,
                      PROPSTATUS,
                      CONTACT_MOBILE,
                      POLICYPROPOSALNUMBER,
                      POLICYSUMASSURED,
                      PRODUCTNAME,
                      PREMIUMGROSSAMOUNT,
                      POLICYISSUEDATE,
                      UNDERWRITINGDECISIONSTATUS,
                      HOLDERID,
                      POLICYNUMBER,
                      REASON;
                    PL_PROP_NUM = jsonArr[i].PL_PROP_NUM;
                    if (
                      PL_PROP_NUM == undefined ||
                      JSON.stringify(PL_PROP_NUM) == "{}"
                    ) {
                      PL_PROP_NUM = "";
                    }
                    PR_FULL_NM = jsonArr[i].PR_FULL_NM;
                    if (
                      PR_FULL_NM == undefined ||
                      JSON.stringify(PR_FULL_NM) == "{}"
                    ) {
                      PR_FULL_NM = "";
                    }
                    PR_LIFEASSURED_NM = jsonArr[i].PR_LIFEASSURED_NM;
                    if (
                      PR_LIFEASSURED_NM == undefined ||
                      JSON.stringify(PR_LIFEASSURED_NM) == "{}"
                    ) {
                      PR_LIFEASSURED_NM = "";
                    }

                    PROPSTATUS = jsonArr[i].PROPSTATUS;
                    if (
                      PROPSTATUS == undefined ||
                      JSON.stringify(PROPSTATUS) == "{}"
                    ) {
                      PROPSTATUS = "";
                    }

                    CONTACT_MOBILE = jsonArr[i].CONTACT_MOBILE;
                    if (
                      CONTACT_MOBILE == undefined ||
                      JSON.stringify(CONTACT_MOBILE) == "{}"
                    ) {
                      CONTACT_MOBILE = "";
                    }

                    POLICYPROPOSALNUMBER = jsonArr[i].POLICYPROPOSALNUMBER;
                    if (
                      POLICYPROPOSALNUMBER == undefined ||
                      JSON.stringify(POLICYPROPOSALNUMBER) == "{}"
                    ) {
                      POLICYPROPOSALNUMBER = "";
                    }

                    POLICYSUMASSURED = jsonArr[i].POLICYSUMASSURED;
                    if (
                      POLICYSUMASSURED == undefined ||
                      JSON.stringify(POLICYSUMASSURED) == "{}"
                    ) {
                      POLICYSUMASSURED = "";
                    }

                    PRODUCTNAME = jsonArr[i].PRODUCTNAME;
                    if (
                      PRODUCTNAME == undefined ||
                      JSON.stringify(PRODUCTNAME) == "{}"
                    ) {
                      PRODUCTNAME = "";
                    }

                    PREMIUMGROSSAMOUNT = jsonArr[i].PREMIUMGROSSAMOUNT;
                    if (
                      PREMIUMGROSSAMOUNT == undefined ||
                      JSON.stringify(PREMIUMGROSSAMOUNT) == "{}"
                    ) {
                      PREMIUMGROSSAMOUNT = "";
                    }

                    POLICYISSUEDATE = jsonArr[i].POLICYISSUEDATE;
                    if (
                      POLICYISSUEDATE == undefined ||
                      JSON.stringify(POLICYISSUEDATE) == "{}"
                    ) {
                      POLICYISSUEDATE = "";
                    }

                    UNDERWRITINGDECISIONSTATUS =
                      jsonArr[i].UNDERWRITINGDECISIONSTATUS;
                    if (
                      UNDERWRITINGDECISIONSTATUS == undefined ||
                      JSON.stringify(UNDERWRITINGDECISIONSTATUS) == "{}"
                    ) {
                      UNDERWRITINGDECISIONSTATUS = "";
                    }

                    HOLDERID = jsonArr[i].HOLDERID;
                    if (
                      HOLDERID == undefined ||
                      JSON.stringify(HOLDERID) == "{}"
                    ) {
                      HOLDERID = "";
                    }

                    POLICYNUMBER = jsonArr[i].POLICYNUMBER;
                    if (
                      POLICYNUMBER == undefined ||
                      JSON.stringify(POLICYNUMBER) == "{}"
                    ) {
                      POLICYNUMBER = "";
                    }

                    REASON = jsonArr[i].REASON;
                    if (REASON == undefined || JSON.stringify(REASON) == "{}") {
                      REASON = "";
                    }

                    proposalList.push({
                      PL_PROP_NUM,
                      PR_FULL_NM,
                      PR_LIFEASSURED_NM,
                      PROPSTATUS,
                      CONTACT_MOBILE,
                      POLICYPROPOSALNUMBER,
                      POLICYSUMASSURED,
                      PRODUCTNAME,
                      PREMIUMGROSSAMOUNT,
                      POLICYISSUEDATE,
                      UNDERWRITINGDECISIONSTATUS,
                      HOLDERID,
                      POLICYNUMBER,
                      REASON,
                    });
                  }
                }

                resolve({
                  status: 1,
                  data: proposalList,
                });
              } catch (error) {
                resolve({
                  status: 0,
                  data: this.stringConstants.technicalFailureMsg,
                });
              }
            }
          });
      } catch (error) {}
    });
  }

  transformProductName(product_name: string) {
    if (product_name?.toLowerCase()?.includes("sbi life")) {
      return product_name;
    } else {
      return "SBI Life – <br> " + product_name;
    }
  }
  
}
