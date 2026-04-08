import { formatDate } from '@angular/common';
import { EventEmitter, Injectable, Output } from '@angular/core';
import moment from 'moment';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { Capacitor } from '@capacitor/core';
import { PolicyDocumentSerService } from '../policy-document/policy-document-ser.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';

@Injectable({
  providedIn: 'root',
})
export class UnitstatementService {
  @Output() errorEvent = new EventEmitter();
  @Output() OTPEvent = new EventEmitter();
  @Output() getInputEvent = new EventEmitter();

  constructor(
    private apiService: ApiServiceService,
    private stringsService: StringConstantService,
    private servListService: ServiceListService,
    private dateService: DateMethodsService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private sendMailService: SendMailService,
    private encryptionService: EncryptionService,
    private policyDetailsService :PolicyDetailsService
  ) { }

  // downloadAPCPDF(
  //   policyNo: any,
  //   period: any,
  //   DOB: any,
  //   loginType: string,
  //   isSendOnMail: boolean = false,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     
  //     //? Updated assigned service to correspond with changes Harshal 2.0
  //     if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
  //       let policyObj = {
  //         policyno: policyNo.slice(0, 11),
  //         period: period,
  //       };
  //       let queryParams = "download-ppc?policyobj=" + JSON.stringify(policyObj);
  //       // alert("mypassword1");
  //       this.pdfService.openPDF("", "", queryParams);
  //     } else {
  //       // var serviceName = (this.servListService.apiNameList.PPC as any)?.[
  //       //   loginType
  //       // ];

  //       var serviceName = "getAPCPDF_sc_newscr";
  //       const resultTag = serviceName + "Result";
  //       var csrfTokenValue = this.apiService.get104AuthKey();
  //       var formattedDOB = "";
  //       if (loginType == "pre") {
  //         formattedDOB = formatDate(DOB, "dd-MMM-yyyy", "en-US");
  //       }

  //       var requestBody = "";
  //       // if (loginType == "pre") {
  //       //   requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //       //             <BLN>${policyNo}</BLN>
  //       //             <ARK>${period}</ARK>
  //       //             <AKY>${csrfTokenValue}</AKY>
  //       //           </${serviceName}>`;
  //       // } else {
  //       requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                           <strPolicyNumber>${policyNo}</strPolicyNumber>
  //                           <strFinYear>${period}</strFinYear>
  //                           <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                           ${this.apiService.getSecurityParameters(
  //         formattedDOB,
  //         loginType,
  //       )}
  //                       </${serviceName}>`;
  //       // }

  //       this.apiService.callServiceHits("APC", policyNo, "");
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response: any) => {
  //           response = response?.[resultTag];
  //           if (response == "" || response == undefined || response == null) {
  //             reject(this.stringsService.otpVerificationFailed);
  //           } else {
  //             if (!isSendOnMail)
  //               var shortPeriod = period.substring(2);
  //             // this.pdfService.openPDF(response, "", "", password);
  //             const fileName = `Annuity Paid Certificate_FY ${shortPeriod}`;
  //             this.pdfService.downloadPDF(response, fileName);


  //             resolve(response);
  //           }
  //         });
  //     }
  //   });
  // }

  // downloadPPCPDF(
  //   policyNo: any,
  //   period: any,
  //   DOB: any,
  //   loginType: string,
  //   isSendOnMail: boolean = false,
  //   password?: any,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     //? Updated assigned service to correspond with changes Harshal 2.0
  //     if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
  //       let policyObj = {
  //         policyno: policyNo.slice(0, 11),
  //         period: period,
  //       };
  //       let queryParams = "download-ppc?policyobj=" + JSON.stringify(policyObj);
  //       // alert("mypassword1");
  //       this.pdfService.openPDF("", "", queryParams);
  //     } else {
  //       var serviceName = (this.servListService.apiNameList.PPC as any)?.[
  //         loginType
  //       ];
  //       const resultTag = serviceName + "Result";
  //       var csrfTokenValue = this.apiService.get104AuthKey();
  //       var formattedDOB = "";
  //       if (loginType == "pre") {
  //         formattedDOB = formatDate(DOB, "dd-MMM-yyyy", "en-US");
  //       }

  //       var requestBody = "";
  //       if (loginType == "pre") {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                   <BLN>${policyNo}</BLN>
  //                   <ARK>${period}</ARK>
  //                   <AKY>${csrfTokenValue}</AKY>
  //                 </${serviceName}>`;
  //       } else {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                           <strPolicyNumber>${policyNo}</strPolicyNumber>
  //                           <strFinYear>${period}</strFinYear>
  //                           <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                           ${this.apiService.getSecurityParameters(
  //           formattedDOB,
  //           loginType,
  //         )}
  //                       </${serviceName}>`;
  //       }

  //       this.apiService.callServiceHits("PPC", policyNo, "");
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response: any) => {
  //           response = response?.[resultTag];
  //           if (response == "" || response == undefined || response == null) {
  //             reject(this.stringsService.otpVerificationFailed);
  //           } else {
  //             console.log("passwordd", password);
  //             // alert("passworddob");

  //             if (!isSendOnMail)
  //               this.pdfService.openPDF(response, "", "", password);
  //             resolve(response);
  //           }
  //         });
  //     }
  //   });
  // }

  // getTDSDOC(
  //   policyNumber: string,
  //   pan: any,
  //   assesmentYear: any,
  //   DOB: any,
  //   loginType: string,
  //   otp: any,
  //   isSendOnMail: boolean = false,
  //   email: string = "",
  // ) {
  //   return new Promise((resolve, reject) => {
  //     var serviceName = (this.servListService.apiNameList.TDS as any)?.[
  //       loginType
  //     ];
  //     const resultTag = serviceName + "Result";
  //     var csrfTokenValue = this.apiService.get104AuthKey();
  //     var tdsFileName = `${pan.toUpperCase()}_${assesmentYear}`;
  //     tdsFileName =
  //       loginType == "post" ? tdsFileName : `${tdsFileName}|${DOB}|${otp}`;
  //     let requestBody = "";
  //     if (loginType == "pre") {
  //       requestBody = `<${serviceName} xmlns="http://tempuri.org/">

  //         <BLN>${tdsFileName}</BLN>
  //         <ARK>${csrfTokenValue}</ARK>

  //         </${serviceName}>`;
  //     } else {
  //       requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //         <strPAN>${tdsFileName}</strPAN>
  //         <strAuthKey>${csrfTokenValue}</strAuthKey>
  //         ${this.apiService.getSecurityParameters(
  //         moment(DOB, "MM/DD/YYYY").format("DD-MMM-YYYY"),
  //         loginType,
  //       )}
  //   </${serviceName}>`;
  //     }

  //     this.apiService.callServiceHits("TDS", policyNumber, "");
  //     this.apiService
  //       .makePostRequestPOS(serviceName, requestBody)
  //       .subscribe((response: any) => {
  //         response = response?.[resultTag];
  //         const tdsFileName = `${pan.toUpperCase()}_${assesmentYear}`;
  //         try {
  //           if (response == 0 || response == undefined || response == null) {
  //             reject(this.stringsService.tdsDocFailure);
  //           } else {
  //             if (isSendOnMail) {
  //               const subject = `TDS Certificate - ${policyNumber}`;
  //               const fileName = tdsFileName + ".pdf";
  //               this.sendMailService
  //                 .sendMail(
  //                   response,
  //                   fileName,
  //                   email,
  //                   "TS",
  //                   "",
  //                   policyNumber,
  //                   DOB,
  //                 )
  //                 .then((result) => {
  //                   if (result == "1")
  //                     resolve(
  //                       this.stringsService.sendStatementOnEmailSuccess(email),
  //                     );
  //                   else
  //                     resolve(
  //                       `Failed to send TDS Certificate on email. Kindly try again later.`,
  //                     );
  //                 });
  //             } else {
  //               this.pdfService.downloadPDF(response, tdsFileName);
  //               resolve({ pdf64: response, filename: tdsFileName });
  //             }
  //           }
  //         } catch (error) {
  //           reject(this.stringsService.tdsDocFailure);
  //         }
  //       });
  //   });
  // }

  // getPolicyDocDownload(
  //   inputData: any,
  //   loginType: string,
  //   isSendOnMail: boolean = false,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     if (Capacitor.isNativePlatform() && this.deviceService.isIOS()) {
  //       let queryParams =
  //         "download-policy-document?policyobj=" +
  //         inputData.policyNumber.slice(0, 11);
  //       this.pdfService.openPDF("", "", queryParams);
  //     } else {
  //       var serviceName = (
  //         this.servListService.apiNameList.policyDocument as any
  //       )?.[loginType];

  //       const resultTag = serviceName + "Result";
  //       var authkey = this.apiService.get104AuthKey();
  //       let dob = inputData.dob ? inputData.dob : "";
  //       if (dob !== "") {
  //         dob = this.dateService.dateDDShortMonthYYYYFromYYYYMMDD(dob);
  //       }
  //       var policyNumber = inputData.policypipe;
  //       let requestBody = "";
  //       if (loginType == "pre" || loginType == "open") {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                           <BLN>${policyNumber}</BLN>
  //                           <ARK>${this.stringsService.source_1}</ARK>
  //                           <AKY>${authkey}</AKY>
  //                       </${serviceName}>`;
  //       } else {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //         <strPolicyNo>${policyNumber}</strPolicyNo>
  //         <strSource>${this.stringsService.source_1}</strSource>
  //         <strAuthKey>${authkey}</strAuthKey>
  //         ${this.apiService.getSecurityParameters(dob, loginType)}
  //     </${serviceName}>`;
  //       }

  //       this.apiService.callServiceHits(
  //         serviceName,
  //         inputData.policyNumber,
  //         "",
  //       );
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response: any) => {
  //           response = response?.[resultTag];
  //           try {
  //             if (
  //               (loginType == "pre" || loginType == "open") &&
  //               response.length < 50
  //             ) {
  //               reject(this.stringsService.noPolicyDocGenerated);
  //             } else if (
  //               response == 0 ||
  //               response == null ||
  //               response == undefined ||
  //               response?.trim() == ""
  //             ) {
  //               reject(this.stringsService.noPolicyDocGenerated);
  //             } else {
  //               const fileName = inputData.policyNumber + "_Doc";
  //               if (!isSendOnMail)
  //                 this.pdfService.downloadPDF(response, fileName);
  //               resolve({ pdf64: response, filename: fileName });
  //             }
  //           } catch (error) {
  //             reject(this.stringsService.noPolicyDocGenerated);
  //           }
  //         });
  //     }
  //   });
  // }

  // getRPR(policyNo: any, loginType: any) {
  //   return new Promise((resolve, reject) => {
  //     var serviceName = "getrpr_scr";
  //     var requestBody = `<BLN>${policyNo}</BLN>
  //     <ARK>${this.apiService.get104AuthKey()}</ARK>
  //     ${this.apiService.getSecurityParameters("", loginType, true)}`;

  //     this.apiService
  //       .makePostRequestPOS(serviceName, requestBody)
  //       .subscribe((res) => {
  //         if (res.status === 302) {
  //           console.log("URL", res.headers.get("location"));
  //         }
  //         resolve(res.headers.get("location"));
  //       });
  //   });
  // }

  // getRP_Receipt(
  //   policy: any,
  //   dob: any,
  //   loginType: string,
  //   isSendOnMail: boolean = false,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     var serviceName = (this.servListService.apiNameList.RPR as any)?.[
  //       loginType
  //     ];
  //     var resultTag = serviceName + "Result";
  //     var csrfTokenValue = this.apiService.get104AuthKey();
  //     var requestBody;
  //     this.apiService.getCaptcha(policy).then((capcha) => {
  //       if (loginType == "pre") {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">

  //           <BLN>${policy}</BLN>
  //           <ARK>${csrfTokenValue}</ARK>

  //           </${serviceName}>`;
  //       } else {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                                   <strPolicyNo>${policy}</strPolicyNo>
  //                                   <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                                   ${this.apiService.getSecurityParameters(
  //           dob,
  //           loginType,
  //         )}
  //                               </${serviceName}>`;
  //       }

  //       this.apiService.callServiceHits("PPA", policy, "");
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe(async (response) => {
  //           response =
  //             loginType == "post"
  //               ? response[resultTag]
  //               : await this.encryptionService.decryptUsingAES256(
  //                 response[resultTag],
  //               );
  //           if (response == 0) {
  //             reject("Failed to receive Premium Payment Acknowledgement");
  //           } else {
  //             if (!isSendOnMail) this.openStatement(response);
  //             resolve(response);
  //           }
  //         });
  //     });
  //   });
  // }
  // getLoanRPreceipt_newscrpre_updt(
  //   policy: any,
  //   dob: any,
  //   loanDate: any,
  //   loginType: string,
  //   isSendOnMail: boolean = false,
  // ) {
  //   return new Promise((resolve, reject) => {
  //     // var serviceName = (this.servListService.apiNameList.RPR as any)?.[
  //     //   loginType
  //     // ];
  //     var serviceName = "getLoanRPreceipt_newscrpre_updt";
  //     var resultTag = serviceName + "Result";
  //     var csrfTokenValue = this.apiService.get104AuthKey();
  //     var requestBody;
  //     var csrfTokenValue = this.apiService.get104AuthKey();

  //     console.log(
  //       policy,
  //       dob,
  //       loanDate,
  //       loginType,
  //       isSendOnMail,
  //       resultTag,
  //       csrfTokenValue,
  //     );

  //     this.apiService.getCaptcha(policy).then((capcha) => {
  //       if (loginType == "pre") {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">

  //             <BLN>${policy} | ${dob} | ${loanDate}</BLN>
  //             <ARK>${csrfTokenValue}</ARK>

  //           </${serviceName}>`;
  //       } else {
  //         requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                                   <strPolicyNo>${policy}</strPolicyNo>
  //                                   <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                                   ${this.apiService.getSecurityParameters(
  //           dob,
  //           loginType,
  //         )}
  //                               </${serviceName}>`;
  //       }

  //       this.apiService.callServiceHits("loanrepayment", policy, "");
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe(async (response) => {
  //           response =
  //             loginType == "post"
  //               ? response[resultTag]
  //               : await this.encryptionService.decryptUsingAES256(
  //                 response[resultTag],
  //               );
  //           if (response == 0) {
  //             reject("Failed to receive Premium Payment Acknowledgement");
  //           } else {
  //             if (!isSendOnMail) this.openStatement(response);
  //             resolve(response);
  //           }
  //         });
  //     });
  //   });
  // }
  openStatement(data: string) {
    window.open(data, this.deviceService.getAnchorTarget());
  }

  generateBody(link: any, documentName: any) {
    var body;
    if (link == "") {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find attached details of the ${documentName} generated for reference.
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    } else {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find link for ${documentName} generated for reference .\n ${link}
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    }
    return body;
  }

  generateUnitStatement(
    fromDate: any,
    toDate: any,
    policy: any,
    isSendOnMail: boolean = false,
    email: string = "",
    dob: any,
    mobile: any,
  ) {
    
    return new Promise((resolve, reject) => {
      let fromFormatDate = moment(fromDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
      let toFormatDate = moment(toDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
            let dobformate =moment(dob).format("MM-DD-yyyy");


      const policyPipe = this.encryptionService.encryptUsingAES256(
        `${policy}|${fromFormatDate}|${toFormatDate}|${dobformate}|${mobile}`,
      );
      let unitStatementUrl = `https://sbilposservices.sbilife.co.in/unitstatementscru.aspx?pol=${policyPipe}`;
      console.log("unitStatementUrl", unitStatementUrl)
      // var unitStatementUrl = `https://sbiluatposservices.sbilife.co.in/unitstatementscr.aspx?pol=${policyPipe}`;
      // this.openStatement(unitStatementUrl);
      if (isSendOnMail) {
                dob = moment(dob).format("MM/DD/YYYY")

        this.sendMailService
          .sendMail("", "", email, "US", unitStatementUrl, policy, dob)
          .then((response) => {
            if (response == "1")
              resolve(this.stringsService.sendStatementOnEmailSuccess(email));
            else
              resolve(
                "Failed to send Unit Statement on email. Kindly try again later.",
              );
          });
      } else this.openStatement(unitStatementUrl);
    });
  }
  generateUnitStatement2(fromDate: any,
    toDate: any,
    policyPipe: any, isSendOnMail?: boolean) {
    
    fromDate = moment(fromDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
    toDate = moment(toDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
    return new Promise((resolve, reject) => {

      const serviceName = (this.servListService.apiNameList.getUnit as any);
      const resultTag = serviceName + "Result";
      const requestBody = `<BLN>${policyPipe}</BLN>
      <ARK>${this.apiService.get104AuthKey()}</ARK>
      <SDT>${fromDate}</SDT>
      <EDT>${toDate}</EDT>`;
      console.log(requestBody);
      this.apiService
        .makePostRequestLive(serviceName, requestBody)
        .subscribe((data) => {
          data = this.encryptionService.decryptUsingAES256(data?.[resultTag]);
          if (data == "0") {
            reject("Failed to receive Unit statement");
          }
          else if (data == "2") {
            reject(this.stringsService.unitStatementExcErr);
          } else {
            if (!isSendOnMail) this.openStatement('https://viewreports.sbilife.co.in/fpr/CSSUnitStatement.aspx?pqr=npXgKcZjUaAmdr8OrskI3w==&ftd=+O7kMxiwSYZIcCEoeLU3cw==&tdt=wamaotlzNOvCQ6tSZt5J9A==');
            // resolve('https://viewreports.sbilife.co.in/fpr/CSSUnitStatement.aspx?pqr=npXgKcZjUaAmdr8OrskI3w==&ftd=+O7kMxiwSYZIcCEoeLU3cw==&tdt=wamaotlzNOvCQ6tSZt5J9A==');

            resolve(data);
          }
        });
    });
  }

    getPolicyDetails(inputData: any) {
      
    return new Promise((resolve, reject) => {
      this.deviceService;
      this.policyDetailsService
        .showPolDet_scService(
          inputData.policyNumber,
          inputData.dob,
          inputData.loginType,
        )
        .then((response: any) => {
          resolve(response);
        });
    });
  }
  
}
