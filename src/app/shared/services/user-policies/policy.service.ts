import { Injectable, signal } from '@angular/core';
import { ApiServiceService } from '../api-service/api-service.service';
import { SessionStorageService } from '../web-storage/session-storage.service';
import { DateMethodsService } from '../date-methods/date-methods.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { PolicyEligibilityService } from '../policy-eligibility/policy-eligibility.service';
import { DisplayNotificationService } from '../display-notification/display-notification.service';

@Injectable({
  providedIn: 'root',
})
export class PolicyService {
   constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private dateService: DateMethodsService,
    private serviceListService: ServiceListService,
    private policyEligibilityService: PolicyEligibilityService,
    private displayNotificationservice: DisplayNotificationService,
    // private fingerPrintService:FingerPrintService
  ) {}

  statusNotAllowedForRevival = "lapse surrendered";
  policyNumber = signal("");

  getAllPolicies(
    pageName: any,
    loginType: string,
    displayNotificationFunction?: any,
  ) {
    return new Promise((resolve, reject) => {
      let userPolicies: any = this.sessionStorageService.getUserPolicies();

      if (userPolicies.length !== 0) {
        resolve(this.getFilteredPolicies(userPolicies, pageName));
      } else {
        this.getAllPoliciesFromServer(
          loginType,
          displayNotificationFunction,
        ).then((allPolicies: any) => {
          resolve(this.getFilteredPolicies(allPolicies, pageName));
        });
      }
    });
  }

  getAllPoliciesFromServer(loginType: any, displayNotificationFunction: any) {
    return new Promise((resolve, reject) => {
      var userLoginType = sessionStorage.getItem("loginType");
      userLoginType = userLoginType == "O" ? "TP" : userLoginType;

      var creds = this.apiService.getCreds();
      userLoginType == "TP"
        ? (creds = creds.substr(0, creds.indexOf("|")))
        : "";
      let custId = this.sessionStorageService.getCustomerId();
      var authkey = this.apiService.get104AuthKey();
      const serviceName = (
        this.serviceListService.apiNameList.getAllPolicies as any
      )?.[loginType];
      const resultTag = serviceName + "Result";

      try {
        this.apiService.callServiceHits(serviceName, custId + "_myPolicy", "");
        // .then((logService) => {
        let requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                                        <strCustId>${custId}</strCustId>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters("", loginType)}
                                    </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            var data = new Array();
            if (!Array.isArray(response?.[resultTag]?.CustDls?.Table)) {
              data.push(response?.[resultTag]?.CustDls?.Table);
              // console.log("DATAPUSH", data);
            } else {
              data = response?.[resultTag].CustDls.Table;
              // console.log("DATA", data);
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
              let policyuin = data[policy].UIN;
              policyuin == undefined ? "" : policyuin;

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
                policyuin,
              });

              let pl_sys = data[policy]?.PL_SYS?.toLowerCase();
              if (pl_sys == "online" && onlinePolicies.length == 0) {
                onlinePolicies.push(policyNumber);
              }
            }
            this.cacheSinglePolicyNo(holder_policy_no);
            this.checkNotifications(
              notificationData,
              displayNotificationFunction,
              onlinePolicies,
            );

            //Saving policy data in session for further use.
            this.sessionStorageService.saveUserPolicies(policyData);
            // console.log("sesspolidata", policyData);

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
        var policyStatus= policy.status.toString().toLowerCase();
        console.log('the status is',policyStatus);
        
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
        } 
         //insta-loan
        else if (pageName == "instaloan") {
          if (policyType != "ulip") {
            releventPolicies.push(policy);
          }
        }
            //insta-loan
        else if (pageName == "pwq") {
          if (policyType == "ulip" || productCode == "1M") {
            releventPolicies.push(policy);
          }
        } else if (pageName == "lapse") {
          console.log('policystatus', policyStatus)
          if (policyStatus.includes("lapse") && policyStatus !== "lapse surrendered") {
            releventPolicies.push(policy);
          }
        }
        else if (pageName == "inforce" || pageName == "nominee") {
          if (this.policyEligibilityService.isInforcePolicy(policyStatus)) {
            releventPolicies.push(policy);
          }
        }
         else {
          releventPolicies.push(policy);
        }
      }
    }

    return releventPolicies;
  }

  // getFilteredPoliciesNew(allPolicies: any, pageName: any) {

  //     var releventPolicies = new Array();
  //     function custom_sort(a: any, b: any) {
  //         return new Date(b.policyIssueDate).getTime() - new Date(a.policyIssueDate).getTime();
  //     }
  //     allPolicies = allPolicies.sort(custom_sort);
  //     for (let i = 0; i < allPolicies.length; i++) {
  //         var policy = allPolicies[i];
  //         let policyType = policy.policyType.toLowerCase();

  //         var productCode = policy.policyNumber?.substr(0, 2);
  //         policy.productCode = productCode;
  //         if (pageName == 'ltr' || pageName == 'FundValue') {
  //             const allowedProducts = ["1M", "27", "28", "38", "39", "54", "1H"]
  //             if (this.policyEligibilityService.isAllowedForUlipFeatures(policy) || allowedProducts.includes(productCode)) {
  //                 releventPolicies.push(policy);
  //             }
  //         } else if (pageName == 'pwq') {
  //             if (
  //                 policyType == 'ulip' ||
  //                 productCode == '1M'
  //             ) {
  //                 releventPolicies.push(policy);
  //             }
  //         } else {
  //             releventPolicies.push(policy);
  //         }
  //     }

  //     return releventPolicies;
  // }

  cacheSinglePolicyNo(holder_policy_no: any) {
    for (let index = 0; index < holder_policy_no.length; index++) {
      const policyNo = holder_policy_no[index];
      if (
        policyNo !== undefined &&
        policyNo !== null &&
        policyNo?.trim() !== ""
      ) {
        this.sessionStorageService.setSinglePolicyNo(policyNo);
        break;
      }
    }
  }

  async checkNotifications(
    notificationData: any,
    displayNotificationFunction: any,
    onlinePolicies: any,
  ) {
    // this.sessionStorageService.setNotificationsData(notificationData);

    var today = new Date();
    let customerMobile = this.sessionStorageService.getCustomerMobile();
    var notificationList = new Array();
    var isNotificationSeen: any = localStorage.getItem("isNotificationSeen");
    if (
      isNotificationSeen !== undefined &&
      isNotificationSeen !== null &&
      isNotificationSeen !== "null" &&
      isNotificationSeen?.trim() !== ""
    ) {
      isNotificationSeen = JSON.parse(isNotificationSeen);
    } else {
      isNotificationSeen = {};
    }

    if (isNotificationSeen[customerMobile] !== "yes") {
      // notificationList.push({
      //     type: 'linkPanAdhar',
      //     data: {}
      // })
    }
    var isPolicySetForFingerPrint;
    for (let index = 0; index < notificationData.length; index++) {
      const policy = notificationData[index];

      var unpaidPremiumDate = new Date(policy.unpaidPremium);

      var gracePeriod = policy.frequency.toLowerCase() == "monthly" ? 15 : 30;
      let date = new Date(policy.unpaidPremium);
      date.setDate(date.getDate() + gracePeriod);

      var gracePeriodDueDate = date;

      var renewalDiff = this.dateService.getDiffInDays(
        unpaidPremiumDate,
        today,
      );
      var policyStatus = policy.status.toLowerCase();

      if (
        renewalDiff >= -7 &&
        renewalDiff <= 7 &&
        (policyStatus == "inforce" ||
          policyStatus == "in force" ||
          policyStatus.includes("lapse"))
      ) {
        notificationList.push({
          type: "renewal",
          data: policy,
        });
      }

      var lapsedDiff = this.dateService.getDiffInDays(
        today,
        gracePeriodDueDate,
      );
      if (lapsedDiff >= 0 && lapsedDiff <= 7) {
        notificationList.push({
          type: "lapsed",
          data: policy,
        });
      }

      var maturityDiff = Math.abs(
        this.dateService.getDiffInDays(new Date(policy.maturityDate), today),
      );
      if (maturityDiff >= 0 && maturityDiff <= 30) {
        notificationList.push({
          type: "maturity",
          data: policy,
        });
      }

      var issuanceDiff = Math.abs(
        this.dateService.getDiffInDays(new Date(policy.policyIssueDate), today),
      );
      if (issuanceDiff <= 30) {
        notificationList.push({
          type: "issuance",
          data: policy,
        });
      }
    }
    notificationList.push({
      type: "LinkMobileNotification",
    });
    notificationList.push({
      type: "LinkEmailNotification",
    });
    notificationList.push({
      type: "LinkBankAccountDetailNotification",
    });
    this.sessionStorageService.setNotificationsData(notificationList);
    await this.displayNotificationservice.displayNotificationsOnHome(
      onlinePolicies,
    );
    if (notificationList.length > 0) {
      var notifications = document.getElementById(
        "notoficationCount",
      ) as HTMLElement;
      notifications.innerHTML = notificationList.length.toString();
    }
    displayNotificationFunction();
  }
  getAllPoliciespre(loginType: any,dob:any,custId:any) {
    return new Promise((resolve, reject) => {
      // var userLoginType = sessionStorage.getItem("loginType");
      // userLoginType = userLoginType == "O" ? "TP" : userLoginType;

      var creds = this.apiService.getCreds();
      // userLoginType == "TP"
      //   ? (creds = creds.substr(0, creds.indexOf("|")))
      //   : "";
      // let custId = this.sessionStorageService.getCustomerId();
      var authkey = this.apiService.get104AuthKey();
      const serviceName = (
        this.serviceListService.apiNameList.getAllPolicies as any
      )?.[loginType];
      const resultTag = serviceName + "Result";

      try {
        // this.apiService.callServiceHits(serviceName, custId + "_myPolicy", "");
        // .then((logService) => {
        let requestBody = ` <${serviceName} xmlns="http://tempuri.org/">
                                        <strCustID>${custId}</strCustID>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters(dob, loginType)}
                                    </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            var data = new Array();
            if (!Array.isArray(response?.[resultTag]?.CustDls?.Table)) {
              data.push(response?.[resultTag]?.CustDls?.Table);
              // console.log("DATAPUSH", data);
            } else {
              data = response?.[resultTag].CustDls.Table;
              // console.log("DATA", data);
            }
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
              let policyuin = data[policy].UIN;
              policyuin == undefined ? "" : policyuin;

             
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
                policyuin,
              });

              let pl_sys = data[policy]?.PL_SYS?.toLowerCase();
              if (pl_sys == "online" && onlinePolicies.length == 0) {
                onlinePolicies.push(policyNumber);
              }
            }

            resolve(policyData);
          });
        // });
      } catch (e) {
        this.apiService.notAuthorizeUserLog(serviceName, {});
        reject(e);
      }
    });
  }
  
  
}
