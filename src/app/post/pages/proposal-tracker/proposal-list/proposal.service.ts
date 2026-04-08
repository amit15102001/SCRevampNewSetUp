import { Injectable } from '@angular/core';
import { ServiceListService } from '../../../../shared/app-string/service-list.service';
import { StringConstantService } from '../../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../../shared/services/web-storage/session-storage.service';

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
        var requestBody = {};
        var serviceName = "";
        var resultTag = "";
        var input = "";
        var authkey = this.apiService.get104AuthKey();
        input = data.customerMobile;

        if (data.loginType == "post") {
          const customerId = this.sessionStorageService.getCustomerId();
          serviceName = this.serviceList.apiNameList.getAllProposals.post;
          resultTag = serviceName + "Result";

          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strMobileNo>${
                                      data.customerMobile
                                    }</strMobileNo>
                                    <strCustID>${customerId}</strCustID>
                                    <authkey>${authkey}</authkey>
                                    <source>${this.sourceTracker}</source>
                                    ${this.apiService.getSecurityParameters("", data.loginType)}
                                </${serviceName}>`;
        } else {
          serviceName = this.serviceList.apiNameList.getAllProposals.pre;
          resultTag = serviceName + "Result";
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strMobileNo>${data.customerMobile}</strMobileNo>
                                        <strDOB>${data.dob}</strDOB>
                                        <authkey>${authkey}</authkey>
                                        <source>${this.sourceTracker}</source>
                                    </${serviceName}>`;
        }

        this.apiService
          .callServiceHits(serviceName, input, "")
          .then((resolved: any) => {
            // showLoader();
            this.apiService
              .makePostRequestPOS(serviceName, requestBody)
              .subscribe((response) => {
                // hideLoader();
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

                      // visiblePolicyList = new Array();

                      // var activeProposalCount = 0;
                      // var output = '<div class="animate__animated animate__zoomIn ">';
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
                          POLICYNUMBER;
                        PL_PROP_NUM = jsonArr[i].PL_PROP_NUM;
                        if (PL_PROP_NUM == undefined) {
                          PL_PROP_NUM = "";
                        }
                        PR_FULL_NM = jsonArr[i].PR_FULL_NM;
                        if (PR_FULL_NM == undefined) {
                          PR_FULL_NM = "";
                        }
                        PR_LIFEASSURED_NM = jsonArr[i].PR_LIFEASSURED_NM;
                        if (PR_LIFEASSURED_NM == undefined) {
                          PR_LIFEASSURED_NM = "";
                        }

                        PROPSTATUS = jsonArr[i].PROPSTATUS;
                        if (PROPSTATUS == undefined) {
                          PROPSTATUS = "";
                        }

                        CONTACT_MOBILE = jsonArr[i].CONTACT_MOBILE;
                        if (CONTACT_MOBILE == undefined) {
                          CONTACT_MOBILE = "";
                        }

                        POLICYPROPOSALNUMBER = jsonArr[i].POLICYPROPOSALNUMBER;
                        if (POLICYPROPOSALNUMBER == undefined) {
                          POLICYPROPOSALNUMBER = "";
                        }

                        POLICYSUMASSURED = jsonArr[i].POLICYSUMASSURED;
                        if (POLICYSUMASSURED == undefined) {
                          POLICYSUMASSURED = "";
                        }

                        PRODUCTNAME = jsonArr[i].PRODUCTNAME;
                        if (PRODUCTNAME == undefined) {
                          PRODUCTNAME = "";
                        }

                        PREMIUMGROSSAMOUNT = jsonArr[i].PREMIUMGROSSAMOUNT;
                        if (PREMIUMGROSSAMOUNT == undefined) {
                          PREMIUMGROSSAMOUNT = "";
                        }

                        POLICYISSUEDATE = jsonArr[i].POLICYISSUEDATE;
                        if (POLICYISSUEDATE == undefined) {
                          POLICYISSUEDATE = "";
                        }

                        UNDERWRITINGDECISIONSTATUS =
                          jsonArr[i].UNDERWRITINGDECISIONSTATUS;
                        if (UNDERWRITINGDECISIONSTATUS == undefined) {
                          UNDERWRITINGDECISIONSTATUS = "";
                        }

                        HOLDERID = jsonArr[i].HOLDERID;
                        if (HOLDERID == undefined) {
                          HOLDERID = "";
                        }

                        POLICYNUMBER = jsonArr[i].POLICYNUMBER;
                        if (POLICYNUMBER == undefined) {
                          POLICYNUMBER = "";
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
                        });
                      }
                      // self.hideLoader();
                      // visiblePolicyList = proposalList;

                      // if (activeProposalCount == 0) {
                      //     ActiveProposal2.checked = true;
                      //     onclickActiveAll('allproposal');
                      // } else {
                      //     output += '</div>';
                      //     proposalListMasterDiv.innerHTML = output;
                      // }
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
                    //hideElementCommon(proposalDetailsDivId);

                    // self.hideLoader();
                  }
                }
              });
          });
      } catch (error) {}
    });
  }
  
}
