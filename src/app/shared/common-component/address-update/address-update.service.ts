import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ServiceListService } from '../../app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class AddressUpdateService {
  constructor(
    private apiService: ApiServiceService,
    private servListService: ServiceListService
  ) { }
  //KYC API
  getStateCity = (pinCode: any) => {
    var serviceName = this.servListService.apiNameList.getCityState;
    var body = `<${serviceName} xmlns="http://tempuri.org/">
                    <strPincode>${pinCode}</strPincode>
                    <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                </${serviceName}>`;

    return this.apiService.makePostRequestPOS(serviceName, body);
  };

  //KYC API
  extractKYCResponseTagGlobal(escapeHTML: any, TagToRead: string) {
    let endTagToRead = `</${TagToRead}>`;
    let startTagToRead = `<${TagToRead}>`;

    let xmlTagData = escapeHTML.substr(
      escapeHTML.indexOf(startTagToRead),
      escapeHTML.length -
      escapeHTML.indexOf(startTagToRead) -
      (escapeHTML.length - escapeHTML.indexOf(endTagToRead)) +
      endTagToRead.length
    );

    let result =
      xmlTagData.replace(startTagToRead, "").replace(endTagToRead, "") === ">"
        ? ""
        : xmlTagData.replace(startTagToRead, "").replace(endTagToRead, "");

    if (result === "!") {
      result = "";
    }
    return result;
  }

  equalsIgnoreCase(str1: string, str2: string) {
    if (str1 && str2) {
      const result = str1.toLowerCase() === str2.toLowerCase();
      return result;
    } else {
      return false;
    }
  }

  verifyAuthKey(serverPK: string) {
    if (serverPK) {
      try {
        let serverPKs: string[] = JSON.parse(
          localStorage.getItem("serverPKs") || "[]"
        );

        if (serverPKs.includes(serverPK)) {
          return "2";
        }

        const key = `${serverPK[4]}${serverPK[9]}${serverPK[14]}${serverPK[19]}`;
        switch (key) {
          case "3142":
            serverPKs.push(serverPK);
            localStorage.setItem("serverPKs", JSON.stringify(serverPKs));
            return "1";
          case "7586":
            return "0";
          case "6475":
            return "2";
          case "5364":
            return "3";
          default:
            return "";
        }
      } catch (error) {
        return "0";
      }
    } else {
      return "";
    }
  }

  updateAddress(updateAdd: any) {
    return new Promise((resolve, reject) => {
      let serviceName =
        this.servListService.apiNameList.addressUpdateInINGINIUM;
      let resultTag = serviceName + "Result";
      var requestBody =
        `<${serviceName} xmlns="http://tempuri.org/"> 
        <cust_id>${updateAdd.custId}</cust_id>` +
        `<address1>${updateAdd.addressOne}</address1>` +
        `<address2>${updateAdd.addressTwo ? updateAdd.addressTwo : ""}</address2>` +
        `<address3>${updateAdd.addressThree ? updateAdd.addressThree : ""}</address3>` +
        `<pincode>${updateAdd.PIN}</pincode>` +
        `<noofduration>${updateAdd.NoOfDur}</noofduration>` +
        `<type>${updateAdd.type}</type>` +
        `<addresstype>${updateAdd.addressType}</addresstype>` +
        `<strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
        </${serviceName}>`;

      this.apiService.callServiceHits(serviceName, "", updateAdd.policyNo);
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let responseDate = response?.[resultTag];

          if (responseDate == undefined || responseDate == "0") {
            if (updateAdd.type == "C") {
              alert(
                "Address Updation Failed(Kindly check the Pin Code,City Or State.)"
              );
              resolve("0");
            } else {
              alert("No Address Found.");
              resolve("01");
            }
          } else {
            var Content = "";
            if (updateAdd.type == "C") {
              var obj = JSON.parse(responseDate, function (key, value) {
                if (key == "Content") {
                  if (Content == "") {
                    Content = value;
                  }
                  return value.toUpperCase();
                } else {
                  return value;
                }
              });
              if (Content != "") {
                resolve(Content);
              } else {
                alert("Address Updation Failed:" + Content);
              }
            }
          }
        });
    });
  }

  UpdateRequest_scCommon(CUST_ID: any, type: string) {
    return new Promise((resolve, resject) => {
      let serviceName =
        this.servListService.apiNameList.updateRequestInINGINIUM;
      let resultTag = serviceName + "Result";
      let requestBody =
        `<${serviceName} xmlns="http://tempuri.org/"> 
        <custid>${CUST_ID}</custid>` +
        `<type>${type}</type>
        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let responseDate = response?.[resultTag];
          if (responseDate == 1) {
            resolve(1);
          } else resolve(0);
        });
    });
  }

  //KYC API
  getlast4Digit(str_aadhar_no: String) {
    let last4;

    if (!str_aadhar_no || str_aadhar_no.length < 4) {
      last4 = str_aadhar_no;
    } else {
      last4 = str_aadhar_no.substring(str_aadhar_no.length - 4);
    }

    return last4;
  }

  //KYC API
  SendeKYCSuccessonSMS(
    edNumber: any,
    responseCode: any,
    mobileNo: any,
    loginType: any
  ) {
    return new Promise((resolve, reject) => {
      let serviceName = (this.servListService.apiNameList.sendSMS as any)?.[
        loginType
      ];
      let resultTag = serviceName + "Result";
      let aadharNo = "XXXXXXXX" + this.getlast4Digit(edNumber);

      let rawBody = `<${serviceName} xmlns="http://tempuri.org/"> 
    <MOBILE_NO>${mobileNo}</MOBILE_NO>
    <AadhaarNo>${aadharNo}</AadhaarNo>
    <resCode>${responseCode}</resCode>
    </${serviceName}>
 `;

      this.apiService
        .makePostRequestWithXMLOutput(serviceName, rawBody)
        .subscribe((response: any) => {
          if (response) {
            let data = this.extractKYCResponseTagGlobal(response, resultTag);

            let strSendeKYCSuccessonSMS = this.verifyAuthKey(data);

            if (strSendeKYCSuccessonSMS === "1") {
              resolve("SMS has been sent on Customer Mobile Number");
              // } else if (this.showError(data)) {
              //   return
            } else {
              resolve(`Failure Code-" + ${strSendeKYCSuccessonSMS}`);
            }
          } else {
            resolve("Server not responding");
          }
        });
    });
  }
}
