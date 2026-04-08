import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root'
})
export class UpdatePanService {
  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
    private encryptDecryptService: EncryptionService,
  ) { }
  checkPanExistWithOtherPolicy(data: {
    panNo: string;
    custId: string;
    loginType: string;
  }) {
    var serviceName = "checkNP_scr";
    var csrfTokenValue = this.apiService.get104AuthKey();
    var resultTag = serviceName + "Result";

    var sr = `<${serviceName} xmlns="http://tempuri.org/"> 
                                    <CUI>${data.custId}</CUI>
                                    <BLN>${data.panNo}</BLN>
                                    <ARK>${csrfTokenValue}</ARK>
                                    ${this.apiService.getSecurityParameters(
      "",
      data.loginType,
      true,
    )} 
                                </${serviceName}>`;
    return new Promise((resolve, reject) => {
      this.apiService.makePostRequestPOS(serviceName, sr).subscribe((response) => {
        response = this.encryptDecryptService.decryptUsingAES256(
          response?.[resultTag],
        );
                resolve(response);

        // resolve(0);
      });
    });
  }
  // Validate new PAN No valid & exists
  uploadPanForAuthentication(ocrPanCardData: any) {
    return new Promise((resolve, reject) => {
      //call PAN service to get Name of PAN card holder
      const timeStamp = new Date()
        .toISOString()
        .replace(/[^0-9]/g, "")
        .slice(0, -3);
      var strPANInput = {
        NsdlPanVerify: {
          xml: {
            PANDETAILS: {
              MODULENAME: "SMART_CARE",
              USERID: "123",
              PANINPUT: {
                PANNO: ocrPanCardData?.panNumber?.value,
                LASTNAME: "",
                FIRSTNAME: ocrPanCardData?.name?.value,
                MIDDLENAME: "",
                TRANSACTIONID: "Verification" + timeStamp,
                PURPOSE: "PAN Verification of Customer",
                DOB: ocrPanCardData?.dob?.value,
              },
            },
          },
        },
      };

      var serviceName = this.serviceListService.apiNameList.checkPanNum;

      var csrfTokenValue = this.apiService.get104AuthKey();
      var resultTag = serviceName + "Result";

      var sr = `<${serviceName} xmlns="http://tempuri.org/"> 
                            
                            <BLN>${JSON.stringify(strPANInput)}</BLN>
                            <ARK>${csrfTokenValue}</ARK>
                           
                        </${serviceName}>`;
      this.apiService.makePostRequestPOS(serviceName, sr).subscribe((response) => {
        response = this.encryptDecryptService.decryptUsingAES256(
          response?.[resultTag],
        );
        resolve(response);
          // resolve(0)
      });
    });
  }

  // matches policy holder name with name on new PAN card & returns matching result in percentage
  nameMatching(
    policyHolderName: any,
    nameOnNewPAN: any,
    policyNumber: any = "",
  ) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.apiService.get104AuthKey();
      const serviceName = this.serviceListService.apiNameList.nameMatching;
      const resultTag = serviceName + "Result";
      // build SOAP request
      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            
            <strName1>${policyHolderName}</strName1>
            <strName2>${nameOnNewPAN}</strName2>
            <strAuthKey>${csrfTokenValue}</strAuthKey>
        
                                         </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response : any) => {
          //  response = this.encryptDecryptService.decryptUsingAES256(response?.[resultTag]);
          resolve(response?.[resultTag]);
        });
    });
  }
}