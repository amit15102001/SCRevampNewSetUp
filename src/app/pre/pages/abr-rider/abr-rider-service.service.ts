import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { DisplayNotificationService } from '../../../shared/services/display-notification/display-notification.service';
import { PolicyEligibilityService } from '../../../shared/services/policy-eligibility/policy-eligibility.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AbrRiderServiceService {
   constructor(
    public apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private policyEligibilityService: PolicyEligibilityService,
    private policyEligibleService: PolicyEligibilityService,
    private sessionStorageService:SessionStorageService
  ) {}

  getAllPolicies(
    pageName: any,
    loginType: string,
    displayNotificationFunction?: any,
    responseData?: any,
  ) {
    return new Promise((resolve, reject) => {
      // let userPolicies: any = this.sessionStorageService.getUserPolicies();
      console.log(responseData);

     
        this.getAllPoliciesFromServer(
          loginType,
          displayNotificationFunction,
          responseData,
        ).then((allPolicies: any) => {
          resolve(this.getFilteredPolicies(allPolicies, pageName));
        });
      })
  }

  getAllPoliciesFromServer(
    loginType: any,
    displayNotificationFunction: any,
    responseData?: any,
  ) {
    return new Promise((resolve, reject) => {
      console.log(responseData);
      var userLoginType = sessionStorage.getItem("loginType");
      console.log("userLoginType", userLoginType, "loginType", loginType);

      userLoginType = userLoginType == "O" ? "TP" : userLoginType;

      var creds = this.apiService.getCreds();
      userLoginType == "TP"
        ? (creds = creds.substr(0, creds.indexOf("|")))
        : "";
      // let custId = this.sessionStorageService.getCustomerId();
      var custId;
      console.log(responseData);
      console.log(responseData);
      if (loginType == "pre" || loginType == "open") {
        // custId = responseData.HOLDERID
        if (this.apiService.isCampaignPage) {
          custId = responseData; ////////sss
        } else {
          custId = responseData.HOLDERID;
        }
      } else {
        // custId = this.sessionStorageService.getCustomerId();
      }
      var authkey = this.apiService.get104AuthKey();
      const serviceName = (
        this.serviceListService.apiNameList.getAllPolicies as any
      )?.[loginType];
      const resultTag = serviceName + "Result";
console.log(serviceName);
      try {
        this.apiService.callServiceHits(serviceName, custId + "_myPolicy", "");
        // .then((logService) => {
        console.log(responseData.custIdPipeabr);
        let requestBody = "";
        if (loginType == "pre") {
          requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                                        <strCustID>${responseData?.custIdPipeabr}</strCustID>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters("", loginType)}
                                    </${serviceName}>`;
        } else {
          requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                                        <strCustId>${custId}</strCustId>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters("", loginType)}
                                    </${serviceName}>`;
        }

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            var data = new Array();
            if (!Array.isArray(response?.[resultTag]?.CustDls?.Table)) {
              data.push(response?.[resultTag]?.CustDls?.Table);
            } else {
              data = response?.[resultTag].CustDls.Table;
            }
            var notificationData = new Array();
            var holder_policy_no = new Array();
            var onlinePolicies = new Array();
            let policyData = new Array();

            for (let policy = 0; policy < data.length; policy++) {
              //Assign PolicyDetails to variables.
              let policyNumber = data[policy].POLICYNO;
              let productName = data[policy].PRODUCTNAME;
              let dateOfCommencement = data[policy].DATEOFCOMMENCEMENT;
              let frequency = data[policy].FREQUENCY;
              let premiumAmount = data[policy].PREMIUMAMOUNT;
              let policyProposalNumber = data[policy].POLICYPROPOSALNUMBER;
              let status = data[policy].STATUS;
              let premiumDate = data[policy].PREMIUMDUEDATE;
              premiumDate = premiumDate == undefined ? "" : premiumDate;
              let unpaidPremium = data[policy].UNPAIDPREMIUM;
              unpaidPremium = unpaidPremium == undefined ? "" : unpaidPremium;
              let maturityDate = data[policy].MATURITYDATE;
              let maturityFlag = data[policy].MATURITYFLAG;
              let policyType = data[policy].POLICYTYPE;
              let policyIssueDate = data[policy].POLICYISSUEDATE;
              policyIssueDate =
                policyIssueDate == undefined ? "" : policyIssueDate;

              let policySumAssured = data[policy].POLICYSUMASSURED;
              let policySubType = data[policy].POLICYTYPESUB;
              policySubType = policySubType == undefined ? "" : policySubType;
              let policycategory = data[policy].PROPOSALCATEGORY;
              policycategory == undefined ? "" : policycategory;
              let UIN = data[policy].UIN ?? "";

              notificationData.push({
                policyNumber,
                unpaidPremium,
                maturityDate,
                status,
                policyIssueDate,
                frequency,
              });

              policyData.push({
                policyNumber,
                productName,
                dateOfCommencement,
                frequency,
                premiumAmount,
                status,
                premiumDate,
                unpaidPremium,
                maturityDate,
                maturityFlag,
                policyType,
                policyIssueDate,
                policyProposalNumber,
                policySumAssured,
                policySubType,
                policycategory,
                UIN,
              });

              let pl_sys = data[policy]?.PL_SYS?.toLowerCase();
              if (pl_sys == "online" && onlinePolicies.length == 0) {
                onlinePolicies.push(policyNumber);
              }
            }
            // this.cacheSinglePolicyNo(holder_policy_no);
            // this.checkNotifications(
            //   notificationData,
            //   displayNotificationFunction,
            //   onlinePolicies,
            // );

            //Saving policy data in session for further use.
            this.sessionStorageService.saveUserPolicies(policyData);

            resolve(policyData);
          });
        // });
      } catch (e) {
        this.apiService.notAuthorizeUserLog(serviceName, {});
        reject(e);
      }
    });
  }

  getFilteredPolicies(allPolicies: any, pageName: any) {
    var releventPolicies = new Array();
    function custom_sort(a: any, b: any) {
      return (
        new Date(b.policyIssueDate).getTime() -
        new Date(a.policyIssueDate).getTime()
      );
    }

    allPolicies = allPolicies.sort(custom_sort);
    for (let i = 0; i < allPolicies.length; i++) {
      var policy = allPolicies[i];
      if (
        policy.policyNumber !== "" &&
        policy.policyNumber !== undefined &&
        policy.policyNumber !== null
      ) {
        let policyType = policy.policyType.toLowerCase();
        var productCode = policy.policyNumber?.substr(0, 2);
        var policyStatus = policy.status.toLowerCase();
        policy.productCode = productCode;
        if (pageName == "FundValue") {
          const allowedProducts = ["1M", "27", "28", "38", "39", "54", "1H"];
          if (
            this.policyEligibilityService.isAllowedForUlipFeatures(policy) ||
            allowedProducts.includes(productCode)
          ) {
            releventPolicies.push(policy);
          }
        } else if (pageName == "ltr") {
          const allowedProducts = ["1M", "27", "28", "38", "39", "54"];
          if (
            this.policyEligibilityService.isAllowedForUlipFeatures(policy) ||
            allowedProducts.includes(productCode)
          ) {
            releventPolicies.push(policy);
          }
        } else if (pageName == "pwq") {
          if (policyType == "ulip" || productCode == "1M") {
            releventPolicies.push(policy);
          }
        } else if (pageName == "inforce" || pageName == "nominee") {
          if (this.policyEligibleService.isInforcePolicy(policyStatus)) {
            releventPolicies.push(policy);
          }
        } else {
          releventPolicies.push(policy);
        }
      }
    }

    return releventPolicies;
  }
}
