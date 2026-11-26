import { Injectable } from "@angular/core";
// import { ApiServiceService } from "src/app/services/api-service/api-service.service";
// import { SessionStorageService } from "src/app/services/web-storage/session-storage.service";
// import { ServiceListService } from "src/app/app-string/service-list.service";
import moment from "moment";
// import { DateMethodsService } from "src/app/services/date-methods/date-methods.service";
import { EncryptionService } from "../encryption/encryption.service";
import { ApiServiceService } from "../api-service/api-service.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
@Injectable({
  providedIn: "root",
})
export class NomineeUpdateService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private serviceListService: ServiceListService,
    private DateMethodsService: DateMethodsService,
    private encryptDecryptService: EncryptionService,
  ) { }

  getNomineeAppointeeDetails(loginType: string, customerId?: string) {
    return new Promise<void>((resolve, reject) => {
      const custId =
        customerId != undefined
          ? customerId
          : this.sessionStorageService.getCustomerId();
      const serviceName =
        (this.serviceListService.apiNameList.getNomineeAppointeeDetails as any)?.[loginType];
      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      this.apiService.getCaptcha(custId).then((capcha) => {
        let requestBody = "";
        if (loginType == 'post') {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
          <strCustId>${custId}</strCustId>
          <strAuthKey>${capcha}</strAuthKey>
          ${this.apiService.getSecurityParameters(
            "",
            loginType,
          )}
      </${serviceName}>`;
        }
        else {
          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <BLN>${custId}</BLN>
        <AKY>${authkey}</AKY>
    </${serviceName}>`;
        }

        this.apiService
          .makePostRequestPOS(serviceName, requestBody)
          .subscribe((response) => {
            if (loginType == 'post') {
              resolve(response?.[resultTag]);
            }
            else {
              response = this.encryptDecryptService.decryptUsingAES256(
                response?.[resultTag],)
              response = `<${resultTag}>${response}</${resultTag}>`
              response = this.apiService.xmlToJson(response, resultTag);
              resolve(response?.[resultTag])
            }
          });
      });
    });
  }

  // getNomineeAppointeeDetails(loginType: string, customerId?: string) {
  //   return new Promise<void>((resolve, reject) => {
  //     const custId =
  //       customerId != undefined
  //         ? customerId
  //         : this.sessionStorageService.getCustomerId();
  //     const serviceName =
  //       this.serviceListService.apiNameList.getNomineeAppointeeDetails
  //     const resultTag = serviceName + "Result";

  //     this.apiService.getCaptcha(custId).then((capcha) => {
  //       var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //         <strCustId>${custId}</strCustId>
  //         <strAuthKey>${capcha}</strAuthKey>
  //         ${this.apiService.getSecurityParameters(
  //         "",
  //         loginType,
  //       )}
  //     </${serviceName}>`;

  //       this.apiService
  //         .makePostRequestPOS(serviceName, requestBody)
  //         .subscribe((response) => {
  //           resolve(response?.[resultTag]);
  //         });
  //     });
  //   });
  // }

  updateNomineeDetails(nomineeData: any, proposalNumber: string) {
    console.log(nomineeData.updateNomineeForm, 'nomineeData.updateNomineeForm')
    console.log(nomineeData.updateNomineeForm.nomineeDOB, 'nomineeData.updateNomineeForm.nomineeDOB')
    return new Promise((resolve, reject) => {
      const custId = this.sessionStorageService.getCustomerId();
      var serviceName: any = this.serviceListService.apiNameList.updateNominee;
      var authkey = this.apiService.get104AuthKey();
      console.log(nomineeData);
      const birthDate = moment(
        nomineeData.updateNomineeForm.nomineeDOB,
        "DD/MM/YYYY",
      );
      const today = moment();
      let age = today.diff(birthDate, "years");
      let isMinor = age < 18 ? "Y" : "N";
      let apointeeFullName =
        nomineeData.apointeeForm.firstName != ""
          ? `${nomineeData.apointeeForm.firstName} ${nomineeData.apointeeForm.middleName} ${nomineeData.apointeeForm.lastName}`
          : "";
      const resultTag = serviceName + "Result";

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                      <MIR_ENTR_GIV_NM_T>${nomineeData.updateNomineeForm.firstName
        }</MIR_ENTR_GIV_NM_T>
                      <MIR_ENTR_MID_NM_T>${nomineeData.updateNomineeForm.middleName
        }</MIR_ENTR_MID_NM_T>
                      <MIR_ENTR_SUR_NM_T>${nomineeData.updateNomineeForm.lastName
        }</MIR_ENTR_SUR_NM_T>
                      <MIR_CLI_BTH_DT>${nomineeData.updateNomineeForm.nomineeDOB
        }</MIR_CLI_BTH_DT>
                      <MIR_PRPS_NUM>${proposalNumber}</MIR_PRPS_NUM>
                      <MIR_BNFY_MINR_IND>${isMinor}</MIR_BNFY_MINR_IND>
                     
                      <MIRNFYRELINSRDCD>${nomineeData.updateNomineeForm.relationship
        }</MIRNFYRELINSRDCD>
                      <MIRBNFYAPPTERELCD>${isMinor == "Y"
          ? nomineeData.apointeeForm.relationWithNominee
          : ""
        }</MIRBNFYAPPTERELCD>
                      <MIRBNFYAPPTINSRELCD>${isMinor == "Y"
          ? nomineeData.apointeeForm.relationWithLifeAssured
          : ""
        }</MIRBNFYAPPTINSRELCD>
                      <strAuthKey>${authkey}</strAuthKey>
                      <MIR_BNFY_APPTE_BTH_DT>${isMinor == "Y"
          ? this.DateMethodsService.convert_DDMMMYYYY_YYYYMMDD(
            this.DateMethodsService.getDDMMFromMMDDFormat(
              nomineeData.apointeeForm.dob,
            ),
          )
          : ""
        }</MIR_BNFY_APPTE_BTH_DT>
              
              <MIR_ENTR_GIV_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.firstName : ""}</MIR_ENTR_GIV_NM_T_APPTE>
              <MIR_ENTR_MID_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.middleName : ""}</MIR_ENTR_MID_NM_T_APPTE>
              <MIR_ENTR_SUR_NM_T_APPTE>${isMinor == "Y" ? nomineeData.apointeeForm.lastName : ""}</MIR_ENTR_SUR_NM_T_APPTE>
              
                    </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response) {
            resolve(response?.[resultTag]);
          }
        });
    });
  }

  saveNomineeDetails(nomineeData: any, proposalNumber: string) {
    console.log(nomineeData, 'nomineeData')
    var loginType = this.sessionStorageService.getLoginType();
    return new Promise((resolve, reject) => {

      const relationCodeMap: any = {
        Son: '02',
        Daughter: '03',
        Father: '04',
        Husband: '07',
        Mother: '08',
        Wife: '10'
      };

      const relation = nomineeData.updateNomineeForm.relationship;
      const relationCode = relationCodeMap[relation] || '';

      const serviceName: any = this.serviceListService.apiNameList.saveNominee;
      const authkey = this.apiService.get104AuthKey();

      const dob = moment(nomineeData.updateNomineeForm.nomineeDOB, ["YYYY-MM-DD", "DD/MM/YYYY"]).format("DD/MM/YYYY");

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
      <strPolicyNumber>${nomineeData.updateNomineeForm.policyNumber}</strPolicyNumber>
      <Nominee_First_Name>${nomineeData.updateNomineeForm.firstName}</Nominee_First_Name>
      <Nominee_Middle_Name>${nomineeData.updateNomineeForm.middleName}</Nominee_Middle_Name>
      <Nominee_Last_Name>${nomineeData.updateNomineeForm.lastName}</Nominee_Last_Name>

      <DOB>${dob
        }</DOB>

      <strAuthKey>${authkey}</strAuthKey>
   ${this.apiService.getSecurityParameters(
          "",
          loginType,
        )}

      <Allocation>100</Allocation>

      <Relationship_with_nominee></Relationship_with_nominee>
      <Gender>${nomineeData.updateNomineeForm.nomineeGender}</Gender>
      <Mobile_no>${nomineeData.updateNomineeForm.nomineePhone}</Mobile_no>
      <EmailId>${nomineeData.updateNomineeForm.nomineeEmail}</EmailId>

      <Relationship_with_LA>${nomineeData.updateNomineeForm.relationship}</Relationship_with_LA>
      <nomineeType>Nominee</nomineeType>
      <Relationship_with_nominee_Code>${relationCode}</Relationship_with_nominee_Code>

    </${serviceName}>`;

      const resultTag = serviceName + "Result";

      this.apiService.makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response) {
            resolve(response?.[resultTag]);
          } else {
            reject('No response');
          }
        }, (error) => reject(error));
    });
  }

  saveAppointeeDetails(nomineeData: any, proposalNumber: string) {
    const relationCodeMap: any = {
      'Brother': '01',
      'Son': '02',
      'Daughter': '03',
      'Father': '04',
      'Grand Father': '05',
      'Grand Mother': '06',
      'Husband': '07',
      'Mother': '08',
      'Sister': '09',
      'Wife': '10',
      'Others': '11',
      'Adopted heirs': '12',
      'Aunt': '13',
      'Brother-in-law': '14',
      'Brother in law': '14',
      'Cousin': '15',
      'Daughter-in-law': '16',
      'Daughter in law': '16',
      'Father-in-law': '17',
      'Father in law': '17',
      'Grand Daughter': '18',
      'Grand Son': '19',
      'Legal Guardian': '20',
      'Mother-in-law': '21',
      'Mother in law': '21',
      'Nephew': '22',
      'Niece': '23',
      'Sister-in-law': '24',
      'Sister in law': '24',
      'Son-in-law': '25',
      'Son in law': '25',
      'Spouse': '26',
      'Uncle': '27',
      'Trustee': '28',
      'Friend': '29',
      'Unrelated': '30'
    };

    const relationName = nomineeData.apointeeForm.relationWithLifeAssured || '';
    const relationCode = relationCodeMap[relationName] || '';
    var loginType = this.sessionStorageService.getLoginType();
    return new Promise((resolve, reject) => {

      const serviceName: any = this.serviceListService.apiNameList.saveNominee;
      const authkey = this.apiService.get104AuthKey();

      const dob = moment(nomineeData.apointeeForm.dob, ["YYYY-MM-DD", "DD/MM/YYYY"]).format("DD/MM/YYYY");

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
      <strPolicyNumber>${nomineeData.apointeeForm.policyNumber}</strPolicyNumber>
      <Nominee_First_Name>${nomineeData.apointeeForm.firstName}</Nominee_First_Name>
      <Nominee_Middle_Name>${nomineeData.apointeeForm.middleName}</Nominee_Middle_Name>
      <Nominee_Last_Name>${nomineeData.apointeeForm.lastName}</Nominee_Last_Name>

      <DOB>${dob
        }</DOB>

      <strAuthKey>${authkey}</strAuthKey>
   ${this.apiService.getSecurityParameters(
          "",
          loginType,
        )}

      <Allocation>100</Allocation>

      <Relationship_with_nominee>${nomineeData.apointeeForm.relationWithNominee}</Relationship_with_nominee>
      <Gender>${nomineeData.apointeeForm.gender}</Gender>
      <Mobile_no>${nomineeData.apointeeForm.phone}</Mobile_no>
      <EmailId>${nomineeData.apointeeForm.email}</EmailId>

      <Relationship_with_LA>${relationName}</Relationship_with_LA>
      <nomineeType>Appointee</nomineeType>
      <Relationship_with_LA_Code>${relationCode}</Relationship_with_LA_Code>

    </${serviceName}>`;

      const resultTag = serviceName + "Result";

      this.apiService.makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response) {
            resolve(response?.[resultTag]);
          } else {
            reject('No response');
          }
        }, (error) => reject(error));
    });
  }

  nomineeUpdate(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName: any = this.serviceListService.apiNameList.nomineeUpdate;
      const authkey = this.apiService.get104AuthKey();

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
      <strpolicyNumber>${policyNumber}</strpolicyNumber>
      <strAuthKey>${authkey}</strAuthKey>
    </${serviceName}>`;

      const resultTag = serviceName + "Result";

      this.apiService.makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          if (response) {
            // resolve(response?.[resultTag]);
            response = this.encryptDecryptService.decryptUsingAES256(
              response?.[resultTag],)
            response = `<${resultTag}>${response}</${resultTag}>`
            response = this.apiService.xmlToJson(response, resultTag);
            resolve(response?.[resultTag])
          } else {
            reject('No response');
          }
        }, (error) => reject(error));
    });
  }
}
