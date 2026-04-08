import { Injectable } from "@angular/core";
import { EncryptionService } from "../encryption/encryption.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { ProfilePhotoService } from "../profile-photo/profile-photo.service";
import { ApiServiceService } from "../api-service/api-service.service";

@Injectable({
  providedIn: "root",
})
export class UpdateEmailPANService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private encryptionService: EncryptionService,
    private sessionStorageService: SessionStorageService,
    private profilePotoService: ProfilePhotoService,
  ) { }

  // get current email, PAN, policy holder name, policy number to update Email/PAN
  getCustomerDetails_sc(
    customerId: string,
    loginType: string,
    personalData?: any,
  ) {
    return new Promise((resolve, reject) => {
      var authkey = this.apiService.get104AuthKey();
      var serviceName = (
        this.serviceListService.apiNameList.getCustDetails as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      let sr = "";
      if (loginType == "chatbot") {
        sr = `<${serviceName} xmlns="http://tempuri.org/">
                        <POL>${personalData?.policyNumber}</POL> 
                        <BAC>${personalData?.customerId}</BAC> 
                        <DBL>${personalData?.dob}</DBL> 
                        <ARK>${authkey}</ARK>
                    </${serviceName}>`;
      } else {
        sr = `<${serviceName} xmlns="http://tempuri.org/">
                        <strCustID>${customerId}</strCustID> 
                        <strAuthKey>${authkey}</strAuthKey>
                        ${this.apiService.getSecurityParameters("", loginType)}
                    </${serviceName}>`;
      }

      this.apiService.makePostRequestPOS(serviceName, sr).subscribe((json) => {
        try {
          if (loginType == "chatbot") {
            json = json?.[resultTag];
            let decryptedResponse: any =
              this.encryptionService.decryptUsingAES256(json);
            if (decryptedResponse && decryptedResponse !== "0") {
              decryptedResponse = this.apiService.xmlToJson(
                decryptedResponse,
                "PolicyDetails",
              );
            }
            json = decryptedResponse;
          } else {
            json = json?.[resultTag];
          }

          if (json != "0" && json != undefined && json != "") {
            var valError = json?.PolicyDetails?.ScreenData;
            if (valError != undefined) {
            } else {
              var jsonArrHolder = json?.PolicyDetails?.Table;

              if (!Array.isArray(jsonArrHolder)) {
                var temp = jsonArrHolder;
                jsonArrHolder = new Array();
                jsonArrHolder.push(temp);
              }
              for (var i = 0; i < jsonArrHolder.length; i++) {
                var PR_FULL_NM = jsonArrHolder[i].PR_FULL_NM;
                if (PR_FULL_NM == undefined) {
                  PR_FULL_NM = "";
                }

                var PR_MOBILE = jsonArrHolder[i].PR_MOBILE;
                if (PR_MOBILE == undefined) {
                  PR_MOBILE = "";
                }

                var PR_EMAIL = jsonArrHolder[i].PR_EMAIL;
                if (PR_EMAIL == undefined) {
                  PR_EMAIL = "";
                }
                // save email & policy no for further use
                this.sessionStorageService.setCustomerEmail(PR_EMAIL);

                var POLICYNUMBER = jsonArrHolder[i].POLICYNUMBER;
                if (POLICYNUMBER == undefined) {
                  POLICYNUMBER = "";
                }

                var HOLDERPANNUMBER = jsonArrHolder[i].HOLDERPANNUMBER;
                if (HOLDERPANNUMBER == undefined) {
                  HOLDERPANNUMBER = "";
                }

                var AADHARSEEDING = jsonArrHolder[i].AADHARSEEDING;
                if (AADHARSEEDING == undefined) {
                  AADHARSEEDING = "";
                }

                var PANSTATUS = jsonArrHolder[i].PANSTATUS;
                if (PANSTATUS == undefined) {
                  PANSTATUS = "";
                }

                var POLICYPROPOSALNUMBER =
                  jsonArrHolder[i].POLICYPROPOSALNUMBER;
                if (POLICYPROPOSALNUMBER == undefined) {
                  POLICYPROPOSALNUMBER = "";
                }

                var PR_GENDER = jsonArrHolder[i].PR_GENDER;
                if (PR_GENDER == undefined) {
                  PR_GENDER = "";
                }

                var HOLDERPERSONDOB = jsonArrHolder[i].HOLDERPERSONDOB;
                if (HOLDERPERSONDOB == undefined) {
                  HOLDERPERSONDOB = "";
                } else {
                  try {
                    var formatDOB = HOLDERPERSONDOB.split("-");
                    HOLDERPERSONDOB =
                      formatDOB[1] + "-" + formatDOB[0] + "-" + formatDOB[2];
                  } catch (e) { }
                }
                // save dob & policy holder name for further use
                this.sessionStorageService.setCustomerDOB(HOLDERPERSONDOB);
                this.sessionStorageService.setCustomerPAN(HOLDERPANNUMBER);

                this.sessionStorageService.setCustomerPANStatus(
                  AADHARSEEDING,
                  PANSTATUS,
                );

                this.sessionStorageService.setHolderName(PR_FULL_NM);
                this.profilePotoService.globalHolderName = PR_FULL_NM;
              }
              resolve({
                PR_FULL_NM,
                PR_EMAIL,
                POLICYNUMBER,
                HOLDERPANNUMBER,
                AADHARSEEDING,
                PANSTATUS,
              });
            }
          } else {
            resolve(0);
          }
        } catch (error) {
          resolve({});
        }
      });
    });
  }

  // place email update/ PAN update request
  saveUpdateRequest(policyNumber: any, logIdentifier: any, newValue: any) {
    return new Promise((resolve, reject) => {
      var strPrType = "";
      if (logIdentifier == "PAN") strPrType = "Pan";
      else if (logIdentifier == "email") strPrType = "Email";

      // PAN Pan
      // email Email
      const logValue = policyNumber + `|${logIdentifier}|` + newValue;
      const serviceName = this.serviceListService.apiNameList.saveCustProfile;
      const resultTag = serviceName + "Result";
      console.log(policyNumber.split("|")[0]);

      this.apiService.callServiceHits(
        serviceName,
        logValue,
        policyNumber.split("|")[0],
      );
      // .then((resolved: any) => {
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">           
                                    <BLN>${strPrType}</BLN>
                                    <ARK>${newValue}</ARK>
                                    <PLN>${policyNumber}</PLN>                                    
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(
            this.encryptionService.decryptUsingAES256(response?.[resultTag]),
          );
        });
    });
  }

  // goGreenService(
  //   custId: any,
  //   panNumber: any,
  //   PAN_Status: any,
  //   policyNumber: any,
  //   Aadhaar_SEED_Status: any,
  //   otp: any,
  //      logIdentifier: any,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     var strPrType = "";

  //     // PAN Pan

  //     const logValue = policyNumber + `|PAN|` + panNumber;
  //     // const serviceName = this.serviceListService.apiNameList.saveCustProfile;
  //     const serviceName = "getdpnupDetail";
  //     const resultTag = serviceName + "Result";
  //     var authkey = this.apiService.get104AuthKey();

  //     this.apiService.callServiceHits(serviceName, logValue, policyNumber);
  //     let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                           <BLN>${custId}</BLN>
  //                           <ARK>${panNumber}</ARK>
  //                           <BDS>${PAN_Status}</BDS>
  //                           <NPR>${Aadhaar_SEED_Status}</NPR>
  //                           <AKT>${authkey}</AKT>
  //                           <PLN>${policyNumber}</PLN>
  //                           <TAP>${otp}</TAP>
  //                         </${serviceName}>`;
  //     this.apiService
  //       .makePostRequestPOS(serviceName, requestBody)
  //       .subscribe((response) => {
  //         response = this.encryptionService.decryptUsingAES256(
  //           response?.[resultTag],
  //         );
  //         resolve(response);
  //       });
  //   });
  // }
  goGreenService(
    custId: any,
    panNumber: any,
    PAN_Status: any,
    policyNumber: any,
    Aadhaar_SEED_Status: any,
    otp: any,
  ) {
    return new Promise((resolve, reject) => {
      var strPrType = "";

      // PAN Pan

      const logValue = policyNumber + `|PAN|` + panNumber;
      // const serviceName = this.serviceListService.apiNameList.saveCustProfile;
      const serviceName = "getdpnupDetail";
      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      this.apiService.callServiceHits(serviceName, logValue, policyNumber);
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <BLN>${custId}</BLN>
                            <ARK>${panNumber}</ARK>
                            <BDS>${PAN_Status}</BDS>
                            <NPR>${Aadhaar_SEED_Status}</NPR>
                            <AKT>${authkey}</AKT>
                            <PLN>${policyNumber}</PLN>
                            <TAP>${otp}</TAP>
                          </${serviceName}>`;
      this.apiService
        .makePostRequest(serviceName, requestBody)
        .subscribe((response) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(response);
        });
    });
  }
  updatedEmailServices(custId: any, emailId: any, policyNumber: any, otp: any) {
    return new Promise((resolve, reject) => {
      // else if (logIdentifier == "PAN") strPrType = "pan";
      // email Email

      const logValue = policyNumber + "|Email|" + emailId;
      // const serviceName = "getemidupDetail";
      const serviceName = this.serviceListService.apiNameList.updateEmail;

      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      this.apiService.callServiceHits(serviceName, logValue, "");
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">

          <BLN>${custId}</BLN>
          <ARK>${emailId}</ARK>
          <AKT>${authkey}</AKT>
          <PLN>${policyNumber}</PLN>
          <TAP>${otp}</TAP>

                              </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log("checkReponse;", response);
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(response);
        });
    });
  }
}