import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { EncryptionService } from "../encryption/encryption.service";
import moment from "moment";

@Injectable({
  providedIn: "root",
})
export class OtpVerificationService {
  blockResendOTPTime = 30; // block user 30sec from resending OTP once generated
  constructor(
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private encryptDecryptService: EncryptionService,
  ) {}

  ///sssprod
  generateOTPGlobalCOE(mobileNo: any, email: any, annuityNo: any) {
    return new Promise((resolve, reject) => {
      if (email !== undefined && email !== null && email !== "") {
        mobileNo = mobileNo + "|" + email;
      }

      const serviceName = this.serviceList.apiNameList.generateOTPAPIs.coe;
      const resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <MOBILE_NO>${mobileNo}</MOBILE_NO>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            <strAnnuityNo>${annuityNo}</strAnnuityNo>
                            </${serviceName}>`;
      // this.apiService
      //   .makePostRequestPOS(serviceName, requestBody)
      //   .subscribe((data: any) => {
      //     var response = data[resultTag];
      // resolve(response);
      resolve(1);
    });
    // });
  }

  // TODO:Undo bypass
  generateOTPGlobal(mobileNo: any, email: any, isSahara: boolean = false) {
    return new Promise((resolve, reject) => {
      if (email !== undefined && email !== null && email !== "") {
        mobileNo = mobileNo + "|" + email;
      }

      // const serviceName = this.serviceList.apiNameList.generateOTPAPIs.core;
      const serviceName = isSahara
        ? this.serviceList.apiNameList.generateOTPAPIs.sahara
        : this.serviceList.apiNameList.generateOTPAPIs.core;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <MOBILE_NO>${mobileNo}</MOBILE_NO>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            </${serviceName}>`;
      // this.apiService
      //   .makePostRequestPOS(serviceName, requestBody)
      //   .subscribe((data: any) => {
      //     var response = data[resultTag];
      //     resolve(response);
      //   });
      resolve("1");
    });
  }

  validateOTPGlobal(mobile: any, OTP: any) {
    return new Promise((resolve, reject) => {
      const serviceName =
        this.serviceList.apiNameList.validateOTPAPIs.validateOTP;
      const resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();
      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
           
                            <BLN>${OTP}</BLN>
                            <ARK>${mobile}</ARK>
                            <BDS>${csrfTokenValue}</BDS>
                            
                            </${serviceName}>`;
      // this.apiService
      //   .makePostRequestPOS(serviceName, requestBody)
      //   .subscribe((data: any) => {
      //     var response = this.encryptDecryptService.decryptUsingAES256(
      //       data[resultTag]
      //     );
      //     if (response === "1") {
      //     resolve("1");
      //     } else {
      //       resolve("0");
      //     }
      //   });
      resolve("1");
    });
  }

  generateOTPLogin(mobileNo: any, email: any, dob: any) {
    return new Promise((resolve, reject) => {
      if (email !== undefined && email !== null && email !== "") {
        mobileNo = mobileNo + "|" + email;
      }

      // const serviceName = this.serviceList.apiNameList.generateOTPAPIs.login;
      const serviceName = "getInfoDetail";
      const resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            
            <BLN>${csrfTokenValue}</BLN>
            <ARK>${moment(dob, "DD/MM/YYYY").format("MM/DD/YYYY")}</ARK>
            <BDS>${mobileNo}</BDS>
            
            </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          var response = data?.[resultTag];
          response = this.encryptDecryptService.decryptUsingAES256(response);
          resolve(response);
        });
    });
  }

  getContactDeails(type: any, policy: any, dob: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceList.apiNameList.getInfoPlcDetail;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();
      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            
            <BLN>${csrfTokenValue}</BLN>
            <ARK>${moment(dob, "DD/MM/YYYY").format("MM/DD/YYYY")}</ARK>
            <BDS>${policy + "|" + type}</BDS>
           
            </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          try {
            response = this.encryptDecryptService.decryptUsingAES256(
              response?.[resultTag],
            );
            if (response !== undefined && response !== "") {
              response = this.apiService.xmlToJson(response, "CustDls");
              if (response?.CustDls?.Table !== undefined) {
                var data = response?.CustDls?.Table;
                if (Array.isArray(data)) {
                  data = data[0];
                }
                var userEmail = data?.EMAILID;
                resolve({
                  status: 1,
                  data: userEmail,
                  mobile: data?.CONTACT_MOBILE,
                  otherData: data,
                });
              }
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
        (error) => {
          resolve({ status: 0 });
        },
      );
    });
  }

  generateOTPReg(mobileNo: any, email: any) {
    return new Promise((resolve, reject) => {
      if (email !== undefined && email !== null && email !== "") {
        mobileNo = mobileNo + "|" + email;
      }

      const serviceName = this.serviceList.apiNameList.generateOTPAPIs.core;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.apiService.get104AuthKey();

      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <MOBILE_NO>${mobileNo}</MOBILE_NO>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                            </${serviceName}>`;
      // this.apiService
      //   .makePostRequestPOS(serviceName, requestBody)
      //   .subscribe((data: any) => {
      //     var response = data[resultTag];
      //     resolve(response);
    // });
    resolve("1");
    });
  }

  disableOTPBtn = (
    element: any,
    resendComponent: any,
    elementType: any,
    action: any,
  ) => {
    // const resendOTPComponent = resendComponent.nativeElement;
    try {
      const generateOTPElement = element?.nativeElement;
      generateOTPElement?.classList?.add("disabled");
      this.timer(this.blockResendOTPTime, resendComponent?.timer.nativeElement);
      if (elementType == "button") {
        generateOTPElement.disabled = true;
      } else {
        try {
          generateOTPElement.onclick = function (event: any) {
            event.preventDefault();
          };
        } catch (error) {}
      }

      resendComponent.otpTimerComponent.nativeElement.style.display = "block";
      resendComponent.otpNotReceivedId.nativeElement.style.display = "contents";
      resendComponent.resendLink.nativeElement.style.display = "none";
      resendComponent.resendAction = action;
      this.enableOTPBtn(
        generateOTPElement,
        resendComponent,
        elementType,
        action,
      );
    } catch (error) {}
  };

  enableOTPBtn(
    element: any,
    resendComponent: any,
    elementType: any,
    action: any,
  ) {
    setTimeout(
      this.myFunction,
      30000,
      element,
      resendComponent,
      elementType,
      action,
    );
  }

  myFunction(
    generateOTPElement: any,
    resendComponent: any,
    elementType: any,
    action: any,
  ) {
    try {
      try {
        generateOTPElement.classList.remove("disabled");
      } catch (error) {}
      resendComponent.otpNotReceivedId.nativeElement.style.display = "none";
      resendComponent.resendLink.nativeElement.style.display = "contents";
      resendComponent.resendAction = action;

      if (elementType == "button") {
        generateOTPElement.disabled = false;
      } else {
        generateOTPElement.onclick = action;
      }
    } catch (error) {}
  }

  timer(x: number, timerElement: any) {
    if (x == 0) {
      return;
    }
    timerElement.innerHTML = `00:${x}`;
    return setTimeout(() => {
      this.timer(--x, timerElement);
    }, 1000);
  }
}
