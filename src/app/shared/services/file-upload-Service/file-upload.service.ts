import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { StringConstantService } from "../../app-string/string-constant.service";


@Injectable({
  providedIn: "root",
})
export class FileUploadService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private stringConstantService: StringConstantService
  ) { }

  uploadFilePayoutService(
    byteArray: any,
    fileName: any,
    policyNumber: any,
    custId?: any,
    mobileNo?: string,
    fileExt?: any,
    loginType = 'pre',
    DOB?: string,
  ) {
    console.log(byteArray,
      fileName,
      policyNumber,
      custId,
      mobileNo,
      fileExt,
      loginType,
      DOB)
    return new Promise((resolve, reject) => {
      debugger

      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = (
        this.serviceListService.apiNameList.uploadFilePayout as any
      )?.[loginType];
      loginType = loginType == 'post' ? loginType : 'pre';
      var resultTag = serviceName + 'Result';

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                                    <f>${byteArray.replace('data:application/pdf;base64,', '')}</f>
                                    <fileName>${fileName}</fileName>
                                    <policyno>${policyNumber}</policyno>
                                    ${loginType == 'post'
          ? ''
          : `<cust_id>${custId}</cust_id>
                                    <strMobile>${mobileNo}</strMobile>`
        }
                                    <filetype>${fileExt}</filetype>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                     ${this.apiService.getSecurityParameters111(
          DOB,
          loginType,
        )}
                                    
                                </${serviceName}>`;
      console.log(requestBody);

      if (
        policyNumber != undefined &&
        policyNumber != '' &&
        policyNumber != null
      ) {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      } else resolve('0');

      // });
    });
  }

  uploadFilePayoutServiceNominee(
    byteArray: any,
    fileName: any,
    policyNumber: any,
    fileExt: any,
    loginType: any = "open"
  ) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = (
        this.serviceListService.apiNameList.uploadFilePayout as any
      )?.[loginType];

      var resultTag = serviceName + "Result";

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
      <f>${byteArray.includes("data:application/pdf;base64")
          ? byteArray.replace("data:application/pdf;base64,", "")
          : byteArray
        }</f>
                <fileName>${fileName}</fileName>
                                    <policyno>${policyNumber}</policyno>
                                    <filetype>${fileExt}</filetype>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters(
          "",
          loginType
        )}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
          // resolve(1)
        });
      // });
    });
  }

  // uploadFilePayoutService(
  //   byteArray: any,
  //   fileName: any,
  //   policyNumber: any,
  //   fileExt: any,
  //   loginType = "pre"
  // ) {
  //   return new Promise((resolve, reject) => {
  //     var csrfTokenValue = this.apiService.get104AuthKey();
  //     var serviceName = (
  //       this.serviceListService.apiNameList.uploadFilePayout as any
  //     )?.[loginType];

  //     var resultTag = serviceName + "Result";

  //     var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
  //                                   <f>${byteArray.replace("data:application/pdf;base64,", "")}</f>
  //                                   <fileName>${fileName}</fileName>
  //                                   <policyno>${policyNumber}</policyno>
  //                                   <filetype>${fileExt}</filetype>
  //                                   <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                                    ${this.apiService.getSecurityParameters111(
  //       "",
  //       loginType
  //     )}

  //                               </${serviceName}>`;

  //     if (policyNumber != undefined && policyNumber != '' && policyNumber != null) {
  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response) => {
  //           resolve(response?.[resultTag]);
  //         });
  //     }
  //     else resolve('0')

  //     // });
  //   });
  // }
  // uploadFilePayoutService(
  //   byteArray: any,
  //   fileName: any,
  //   policyNumber: any,
  //   fileExt: any,
  //   loginType: any = "open"
  // ) {
  //   return new Promise((resolve, reject) => {
  //     var csrfTokenValue = this.apiService.get104AuthKey();
  //     var serviceName = (
  //       this.serviceListService.apiNameList.uploadFilePayout as any
  //     )?.[loginType];

  //     var resultTag = serviceName + "Result";

  //     var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
  //     <f>${byteArray.includes("data:application/pdf;base64")
  //         ? byteArray.replace("data:application/pdf;base64,", "")
  //         : byteArray
  //       }</f>
  //               <fileName>${fileName}</fileName>
  //                                   <policyno>${policyNumber}</policyno>
  //                                   <filetype>${fileExt}</filetype>
  //                                   <strAuthKey>${csrfTokenValue}</strAuthKey>
  //                                   ${this.apiService.getSecurityParameters(
  //         "",
  //         loginType
  //       )}
  //                               </${serviceName}>`;
  //     // this.apiService
  //     //   .makePostRequestPOS(serviceName, requestBody)
  //     //   .subscribe((response) => {
  //     //     resolve(response?.[resultTag]);
  //     //   });
  //     // });
  //     resolve(1)
  //   });
  // }

  uploadFileSMRT(
    base64pdf: any,
    fileName: any,
    docTypeSelected: any,
    agentCode: any
  ) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = this.serviceListService.apiNameList.uploadfile_SMRT;
      var resultTag = serviceName + "Result";
      fileName = "abc.pdf"
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                   <f>${base64pdf.includes("data:application/pdf;base64")
          ? base64pdf.replace("data:application/pdf;base64,", "")
          : base64pdf
        }</f>
                                    <fileName>${fileName}</fileName>
                                    <qNo>${docTypeSelected}</qNo>
                                    <agentCode>${agentCode}</agentCode>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      try {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      } catch (error) {
        resolve(0);
      }
    });
  }

  uploadFileSCGroups(
    base64pdf: any,
    fileName: any,
    policyNo: any,
    empCode: any
  ) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = "UploadFile_sc_grp";
      var resultTag = serviceName + "Result";
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <f>${base64pdf}</f>
                                    <fileName>${fileName}</fileName>
                                    <policyno>${policyNo}</policyno>
                                    <empcode>${empCode}</empcode>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      try {
        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            resolve(response?.[resultTag]);
          });
      } catch (error) {
        resolve(0);
      }
    });
  }

  uploadFileDigipayService(
    byteArray: any,
    fileName: any,
    policyNumber: any,
    fileExt: any,
    loginType?: any
  ) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      var serviceName = 'UploadFileDigiLoan_sc'

      var resultTag = serviceName + "Result";

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                                    <f>${byteArray.replace("data:application/pdf;base64,", "")}</f>
                                    <fileName>${fileName}</fileName>
                                    <policyno>${policyNumber}</policyno>
                                    <filetype>${fileExt}</filetype>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
      // });
    });
  }
}
