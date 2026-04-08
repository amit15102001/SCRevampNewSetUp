import { Injectable } from "@angular/core";
import * as CryptoJS from "crypto-js";
import { EncryptionService } from "../encryption/encryption.service";
import { Router } from "@angular/router";
import { environment } from "../../../../environments/environment";
import { CryptoService } from "../cypto-service/crypto.service";

@Injectable({
  providedIn: "root",
})
export class SessionStorageService {
  constructor(private encryptService: EncryptionService,
    private router: Router, private cs: CryptoService
  ) { }

  getSessionID() {
    let sessionID = this.getItemFromSessionStorage("sessionID");
    sessionID = sessionID ? String(sessionID) : "";

    if (
      sessionID?.trim() == "" ||
      sessionID == "null" ||
      sessionID == "undefined"
    ) {
      sessionID = "";
    }
    return sessionID;
  }

  setSessionId(sessionID: string) {
    this.setItemInSessionStorage("sessionID", sessionID);
  }



  setAuthData = (loginType: string, key: any, value: any) => {
    this.setItemInSessionStorage("loginType", loginType);
    console.log("keyyyy", loginType, key, value);
    var creds: any = this.encryptService.encryptData(
      `${key}|${value}`,
      this.getSessionID(),
    );
    console.log("creds", creds);
    var creds111: any = this.encryptService.encryptData(
      `${key}|111111`,
      this.getSessionID(),
    );
    this.setItemInSessionStorage("creds", creds);
    this.setItemInSessionStorage("creds111", creds111);
  };

  ///sssprod
  //   setAuthData = (loginType: string, key: any, value: any) => {
  //   this.setItemInSessionStorage("loginType", loginType);
  //   console.log("keyyyy", loginType, key, value);
  //   var creds: any = this.encryptService.encryptData(
  //     `${key}|${value}`,
  //     this.getSessionID(),
  //   );
  //   console.log("creds", creds);
  //   var creds111: any = this.encryptService.encryptData(
  //     `${key}|${value}`,
  //     this.getSessionID(),
  //   );
  //   this.setItemInSessionStorage("creds", creds);
  //   this.setItemInSessionStorage("creds111", creds111);
  // };
    ///sssprod

  getCreds111() {
    return this.getItemFromSessionStorage("creds111");
  }

  setCustomerID(custID: string) {
    var encryptedCustID: any = this.encryptService.encryptData(
      String(custID),
      this.getSessionID(),
    );
    this.setItemInSessionStorage("custId", encryptedCustID);
  }

  getCustomerId() {

    let encryptedCustId = sessionStorage.getItem("custId");
    var sessionsId = this.getSessionID();

    // console.log("sssss", this.encryptService.decryptData(
    //   encryptedCustId ? encryptedCustId : "",
    //   sessionsId ? sessionsId : "",
    // ));

    return this.encryptService.decryptData(
      encryptedCustId ? encryptedCustId : "",
      sessionsId ? sessionsId : "",
    );
  }

  getCustomerPANStatus() {
    try {
      const encryptedPANstatus: any =
        this.getItemFromSessionStorage("panStatus");
      const encryptedAddharStatus: any =
        this.getItemFromSessionStorage("aadharStatus");

      var sessionId: any = this.getSessionID();
      var obj = {
        panstatus: this.encryptService.decryptData(
          encryptedPANstatus,
          sessionId,
        ),
        aadhaarstatus: this.encryptService.decryptData(
          encryptedAddharStatus,
          sessionId,
        ),
      };
      return obj;
    } catch (error) {
      return "";
    }
  }

  setCustomerPANStatus(aadharseedingstatus: string, panstatus: string) {
    const encryptedPAN = String(
      this.encryptService.encryptData(panstatus, this.getSessionID()),
    );
    const encryptedAddharStatus = String(
      this.encryptService.encryptData(aadharseedingstatus, this.getSessionID()),
    );

    this.setItemInSessionStorage("panStatus", encryptedPAN);
    this.setItemInSessionStorage("aadharStatus", encryptedAddharStatus);
  }

  getCreds() {
    return this.getItemFromSessionStorage("creds");
  }

  getLoginType() {
    return this.getItemFromSessionStorage("loginType");
  }

  getCustomerMobile() {
    try {
      var customerMobile = this.getItemFromSessionStorage("customerMobile");
      var sessionID = this.getSessionID();
      if (
        customerMobile !== undefined &&
        customerMobile !== null &&
        customerMobile !== "" &&
        sessionID !== undefined &&
        sessionID !== null &&
        sessionID !== ""
      ) {
        return String(
          this.encryptService.decryptData(customerMobile, sessionID),
        );
      } else return "";
    } catch (error) {
      return "";
    }
  }

  setCustomerMobile(mobile: string) {
    const sessionID = this.getSessionID();

    const encryptedMobileNumber = this.encryptService.encryptData(
      mobile,
      sessionID,
    );

    this.setItemInSessionStorage("customerMobile", encryptedMobileNumber);
  }

  getCustomerEmail() {
    try {
      const encryptedEmail: any =
        this.getItemFromSessionStorage("customerEmail");
      var sessionId: any = this.getSessionID();
      return this.encryptService.decryptData(encryptedEmail, sessionId);
    } catch (error) {
      return "";
    }
  }

  setCustomerEmail(email: string) {
    const encryptedEmail = String(
      this.encryptService.encryptData(email, this.getSessionID()),
    );

    this.setItemInSessionStorage("customerEmail", encryptedEmail);
  }

  getCustomerPAN() {
    try {
      const encryptedPAN: any = this.getItemFromSessionStorage("customerPAN");
      var sessionId: any = this.getSessionID();
      return this.encryptService.decryptData(encryptedPAN, sessionId);
    } catch (error) {
      return "";
    }
  }

  setCustomerPAN(pan: string) {
    const encryptedPAN = String(
      this.encryptService.encryptData(pan, this.getSessionID()),
    );

    this.setItemInSessionStorage("customerPAN", encryptedPAN);
  }

  setCustFirstName(firstName: string) {
    var encFirstName = this.encryptService.encryptData(
      firstName,
      this.getSessionID(),
    );
    this.setItemInSessionStorage("firstName", String(encFirstName));
  }

  getHolderName() {
    var holderName = this.getItemFromSessionStorage("holderName");
    var sessionID = this.getSessionID();
    if (
      holderName !== undefined &&
      holderName !== null &&
      holderName !== "" &&
      sessionID !== undefined &&
      sessionID !== null &&
      sessionID !== ""
    ) {
      return this.encryptService.decryptData(holderName, sessionID);
    } else return "";
  }

  setHolderName(holderName: string) {
    const encryptedHolderName = this.encryptService.encryptData(
      holderName,
      this.getSessionID(),
    );
    this.setItemInSessionStorage("holderName", encryptedHolderName);
  }

  getCustomerDOB() {
    let encryptedDOB = this.getItemFromSessionStorage("holder_dob");
    encryptedDOB = encryptedDOB ? encryptedDOB : "";
    var sessionID = this.getSessionID();
    sessionID = sessionID ? sessionID : "";
    return this.encryptService.decryptData(encryptedDOB, sessionID);
  }

  setCustomerDOB(dob: string) {
    const encryptedDOB = this.encryptService.encryptData(
      dob,
      this.getSessionID(),
    );
    this.setItemInSessionStorage("holder_dob", encryptedDOB);
  }

  getSinglePolicyNo() {
    let encryptedPolicyNo = this.getItemFromSessionStorage("holder_policy_no");
    encryptedPolicyNo = encryptedPolicyNo ? encryptedPolicyNo : "";
    var sessionID = this.getSessionID();
    sessionID = sessionID ? sessionID : "";
    return this.encryptService.decryptData(encryptedPolicyNo, sessionID);
  }

  setSinglePolicyNo(policyNumber: string) {
    const encryptedPolicyNo = this.encryptService.encryptData(
      policyNumber,
      this.getSessionID(),
    );
    this.setItemInSessionStorage("holder_policy_no", encryptedPolicyNo);
  }

  getCustomerDetails() {
    let customerDetailsEncrypted =
      this.getItemFromSessionStorage("customerDetails");
    console.log('customerDetailsEncrypted', customerDetailsEncrypted);
    var sessionID = this.getSessionID();
    sessionID = sessionID ? sessionID : "";
    const decryptedCustomerDetails = this.encryptService.decryptData(
      String(customerDetailsEncrypted),
      sessionID,
    );
    return decryptedCustomerDetails ? JSON.parse(decryptedCustomerDetails) : {};
  }

  setCustomerDetails(customerDetails: any) {
    let customerDetailsEncrypted: any = this.encryptService.encryptData(
      JSON.stringify(customerDetails),
      this.getSessionID(),
    );

    this.setItemInSessionStorage("customerDetails", customerDetailsEncrypted);
  }

  // Address Update session
  setAddressToUpdate(addressToUpdate: any) {
    this.setItemInSessionStorage(
      "addressToUpdate",
      JSON.stringify(addressToUpdate),
    );
  }

  //get address update
  getAddressToUpdate() {
    return this.getItemFromSessionStorage("addressToUpdate");
  }

  // end of address update session
  //? Harshal 2.0
  setProductsInputs(apiResp: any, formInputsByUser: any, productdetails: any) {
    sessionStorage.setItem("premiumCalcResponse", apiResp);
    sessionStorage.setItem(
      "formInputsByUser",
      JSON.stringify(formInputsByUser),
    );
    sessionStorage.setItem("productDetails", JSON.stringify(productdetails));
    // this.route.navigate(['success']);
  }

  getItemThroughNeedAnalysis() {
    return this.getItemFromSessionStorage("ThroughNeedAnalysis");
  }

  setItemformInputsByUser(formInputsByUser: any) {
    return sessionStorage.setItem(
      "formInputsByUser",
      JSON.stringify(formInputsByUser),
    );
  }

  ///--------------------Soujanya Changes  session storage --------------------------//
  isAlreadyOptInForWhatsapp() {
    if (this.getItemFromSessionStorage("isOptInForWhatsapp") == "1") {
      return true;
    }
    return false;
  }

  getPreloginSessionID() {
    const proposal_sessionID =
      this.getItemFromSessionStorage("proposal_sessionID");

    return proposal_sessionID ? proposal_sessionID : "";
  }

  setProposalTrackerData(proposalTrackerData: any) {
    const encryptedProposalTrackerData: any = this.encryptService.encryptData(
      JSON.stringify(proposalTrackerData),
      this.getPreloginSessionID(),
    );
    sessionStorage.setItem(`proposalTrackerData`, encryptedProposalTrackerData);
  }

  getProposalTrackerData() {
    // const sessionId =
    //     pageName == 'postLoginProposalTracker'
    //         ? this.getSessionID()
    //         : this.getPreloginSessionID();
    const sessionId = this.getPreloginSessionID();
    const encryptedProposalTrackerData: any =
      this.getItemFromSessionStorage(`proposalTrackerData`);
    if (encryptedProposalTrackerData) {
      const decryptedProposalData: any = this.encryptService.decryptData(
        encryptedProposalTrackerData,
        sessionId,
      );
      return JSON.parse(decryptedProposalData);
    } else {
      return "";
    }
  }

  setProposalData(proposalData: any, loginType: string) {
    const sessionId =
      loginType == "post" ? this.getSessionID() : this.getPreloginSessionID();
    var encryptedProposalData: any = this.encryptService.encryptData(
      JSON.stringify(proposalData),
      sessionId,
    );
    this.setItemInSessionStorage("proposalData", encryptedProposalData);
  }

  getProposalData(loginType: string) {
    const sessionId =
      loginType == "post" ? this.getSessionID() : this.getPreloginSessionID();

    var encryptedProposalData: any = sessionStorage.getItem("proposalData");
    var decryptedProposalData: any = this.encryptService.decryptData(
      encryptedProposalData?.toString(),
      String(sessionId),
    );
    return JSON.parse(decryptedProposalData);
  }

  setProposalNoForPolicyDispatch(proposalNo: string) {
    this.setItemInSessionStorage("proposalNo_for_policy_dispatch", proposalNo);
  }

  getProposalNoForPolicyDispatch() {
    return this.getItemFromSessionStorage("proposalNo_for_policy_dispatch");
  }

  clearProposalTrackerSession() {
    this.removeItemInSessionStorage("proposalData");
    this.removeItemInSessionStorage("proposal_sessionID");
    this.removeItemInSessionStorage("proposalNo_for_policy_dispatch");
    this.removeItemInSessionStorage("proposalTrackerData");
  }

  getUserDetails() {
    var sessionId: any = this.getSessionID();
    var encryptedUserData: any =
      this.getItemFromSessionStorage("customerDetails");

    var decryptedUserData: any = this.encryptService.decryptData(
      encryptedUserData.toString(),
      sessionId.toString(),
    );
    return JSON.parse(decryptedUserData);
  }

  // LTR session Data
  setLTRData(ltrData: any) {
    const sessionId: string = this.getSessionID();
    var encryptedLTRData: any = this.encryptService.encryptData(
      JSON.stringify(ltrData),
      sessionId,
    );
    this.setItemInSessionStorage("serviceRequestObjectFLC", encryptedLTRData);
  }

  getLTRData() {
    const sessionId: string = this.getSessionID();
    var encryptedLTRData: any = this.getItemFromSessionStorage(
      "serviceRequestObjectFLC",
    );
    var decryptedLTRData: any = this.encryptService.decryptData(
      encryptedLTRData,
      sessionId,
    );
    return JSON.parse(decryptedLTRData);
  }
  // End of LTR session data

  getItemFromSessionStorage(key: string) {
    return sessionStorage.getItem(key);
  }

  setItemInSessionStorage(key: string, value: any) {
    sessionStorage.setItem(key, value);
  }

  removeItemInSessionStorage(key: string) {
    sessionStorage.removeItem(key);
  }

  clearAllSessionStorage() {
    sessionStorage.clear();
  }

  //view policy details
  getpolicyNumber() {
    return sessionStorage.getItem("Policy Number");
  }

  getPolicyStatus() {
    return sessionStorage.getItem("policyStatus");
  }

  getPolicyType() {
    return sessionStorage.getItem("policyType");
  }

  //tool-calculator
  getPagename() {
    return sessionStorage.getItem("display_screen");
  }

  //------Added by Kiran for Session storage in Need Analysis----------//
  setNADATA(NADATA: any) {
    let NA_DATA = JSON.stringify(NADATA);
    this.setItemInSessionStorage("NADATA", NA_DATA);
  }
  getNADATA() {
    let NADATA = this.getItemFromSessionStorage("NADATA");
    NADATA = NADATA ? NADATA : "";

    if (NADATA?.trim() == "" || NADATA == "null" || NADATA == "undefined") {
      NADATA = null;
    }
    return NADATA;
  }
  setDisplayScreen(data: any) {
    let viewName = data;
    this.setItemInSessionStorage("display_screen", viewName);
  }
  getDisplayScreen(data: any) {
    let screen = this.getItemFromSessionStorage("display_screen");
    if (screen?.trim() == "" || screen == "null" || screen == "undefined") {
      screen = "";
    }
    return screen;
  }
  setNAPDFInput(data: any) {
    let pdfInput = data;
    this.setItemInSessionStorage("NA_pdf", pdfInput);
  }
  getNAPDFInput() {
    let pdfInput = this.getItemFromSessionStorage("NA_pdf");
    pdfInput = pdfInput ? pdfInput : "";

    if (
      pdfInput?.trim() == "" ||
      pdfInput == "null" ||
      pdfInput == "undefined"
    ) {
      pdfInput = "";
    }
    return pdfInput;
  }
  setNAInput(data: any) {
    let input = data;
    this.setItemInSessionStorage("NAInput", input);
  }

  // --------------- Forgot MPIN ------------------

  setForgetMPINData(forgetMPINData: any) {
    this.setItemInSessionStorage(
      "forgetMPINData",
      JSON.stringify(forgetMPINData),
    );
  }

  getForgetMPINData() {
    let encryptedData = this.getItemFromSessionStorage("forgetMPINData");
    return encryptedData ? JSON.parse(encryptedData) : {};
  }

  removeForgetMPINData() {
    this.removeItemInSessionStorage("forgetMPINData");
  }

  // ------------ Sign up/ SET MPIN ----------------

  setSignupNewUserData(newUserData: any) {
    this.setItemInSessionStorage("newUserDetails", JSON.stringify(newUserData));
  }

  getSignupNewUserData() {
    let encryptedData = this.getItemFromSessionStorage("newUserDetails");
    return encryptedData ? JSON.parse(encryptedData) : {};
  }

  removeSignupNewUserData() {
    this.removeItemInSessionStorage("newUserDetails");
  }

  setSignUpTP(otp: string, policyNumber: string) {
    this.setItemInSessionStorage(
      "signupTP",
      this.encryptService.encryptData(otp, policyNumber).toString(),
    );
  }

  getSignUpTP() {
    return this.getItemFromSessionStorage("signupTP");
  }

  removeSignupTP() {
    this.removeItemInSessionStorage("signupTP");
  }

  //------------------ End of Sign up/ SET MPIN ---------------

  // -------------- User Policies (Home page), Notifications page ----------------

  saveUserPolicies(policyList: any) {
    var encryptedpolicyData = this.encryptService.encryptData(
      JSON.stringify(policyList),
      this.getSessionID(),
    );

    this.setItemInSessionStorage("PolicyData", encryptedpolicyData.toString());
  }

  //pratiksha address update

  getnCKYCRefrenceSessionId() {
    this.getItemFromSessionStorage("CKYC_REFERENCE_ID");
  }

  setnCKYCRefrenceSessionId(CKYC_REFERENCE_ID: any) {
    this.setItemInSessionStorage("CKYC_REFERENCE_ID", CKYC_REFERENCE_ID);
  }

  // getUserPolicies() {
  //   var sessionID: any = this.getSessionID();
  //   var encryptedPolicyList: any = this.getItemFromSessionStorage("PolicyData");

  //   if (
  //     encryptedPolicyList !== undefined &&
  //     encryptedPolicyList !== null &&
  //     encryptedPolicyList !== "null" &&
  //     encryptedPolicyList !== ""
  //   ) {
  //     try {
  //       var policySeesionDataDecry: any = this.encryptService.decryptData(
  //         encryptedPolicyList,
  //         sessionID,
  //       );

  //       if (!policySeesionDataDecry) {
  //         this.removeItemFromSessionStorage("PolicyData");
  //         alert("Something went wrong. Please try logging in again.");
  //         this.router.navigate(['/']);
  //         return [];
  //       }

  //       return JSON.parse(policySeesionDataDecry);

  //     } catch (error) {
  //       console.error("Policy decrypt/parse error:", error);
  //       this.removeItemFromSessionStorage("PolicyData");
  //       alert("Something went wrong. Please try logging in again.");
  //       this.router.navigate(['/']);
  //       return [];
  //     }

  //   } else {
  //     return [];
  //   }
  // }

  // removeItemFromSessionStorage(key: string): void {
  //   try {
  //     sessionStorage.removeItem(key);
  //   } catch (error) {
  //     console.error('Error removing item from session storage:', error);
  //   }
  // }


  getUserPolicies() {
    var sessionID: any = this.getSessionID();
    var encryptedPolicyList: any = this.getItemFromSessionStorage("PolicyData");

    if (
      encryptedPolicyList !== undefined &&
      encryptedPolicyList !== null &&
      encryptedPolicyList !== "null" &&
      encryptedPolicyList !== ""
    ) {
      var policySeesionDataDecry: any = this.encryptService.decryptData(
        encryptedPolicyList,
        sessionID,
      );
      return JSON.parse(policySeesionDataDecry);
    } else {
      return new Array();
    }
  }

  setNotificationsData(notificationData: any) {
    this.setItemInSessionStorage(
      "notificationList",
      JSON.stringify(notificationData),
    );
  }

  getNotificationsData() {
    let notificationData = this.getItemFromSessionStorage("notificationList");
    return notificationData ? JSON.parse(notificationData) : [];
  }

  // ------------------

  //Darsh Product name and UIN NO. 

  getProductNameandUIN(policyNumber: string): { uinno: string; productname: string } | null {
    if (!policyNumber) return null;

    const policies = this.getUserPolicies() || [];
    const matchedPolicy = policies.find((policy: any) => policy.policyNumber === policyNumber);

    if (!matchedPolicy) return null;

    return {
      uinno: matchedPolicy.policyuin,
      productname: matchedPolicy.productName
    };
  }

  getLoginDetails() {
    var encryptedUserData: any =
      this.getItemFromSessionStorage("logDetails") || null;
    if (!encryptedUserData) {
      return null;
    }
    let result = this.cs.decryptKey(encryptedUserData, environment.key, environment.iv);
    return result;
  }

  setLoginDetails(obj: string) {
    const encryptedData = this.cs.encryptKey(obj, environment.key, environment.iv);
    this.setItemInSessionStorage("logDetails", encryptedData);
  }

  getUserData() {
    var encryptedUserData: any =
      this.getItemFromSessionStorage("userData") || null;
    if (!encryptedUserData) {
      return null;
    }
    let result = this.cs.decryptKey(encryptedUserData, environment.key, environment.iv);
    return result;
  }

  setUserData(obj: string) {
    const encryptedData = this.cs.encryptKey(obj, environment.key, environment.iv);
    this.setItemInSessionStorage("userData", encryptedData);
  }
}
