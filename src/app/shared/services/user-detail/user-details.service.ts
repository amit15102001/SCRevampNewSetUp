import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
import { HolderDetailsModel } from "./holder-details-model/holder-details-model";
import { EncryptionService } from "../encryption/encryption.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { ProfilePhotoService } from "../profile-photo/profile-photo.service";

@Injectable({
  providedIn: "root",
})
export class UserDetailsService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private dateMethodsService: DateMethodsService,
    private serviceNameList: ServiceListService,
    private profilePotoService: ProfilePhotoService,
    private encryptionService: EncryptionService,
  ) {}

  getPersonalDetailsData(loginType: string) {
    var data: any = this.sessionStorageService.getCustomerDetails();
    console.log(data, 'datadatadata')
    console.log(typeof data, '---data---')
    if (typeof data == "object") return data;
    else return this.getCustomerDetailsHome(loginType);
  }

  getCustomerDetailsHome(loginType: string, custId?: any) {
    return new Promise((resolve, reject) => {
      loginType == "post"
        ? (custId = this.sessionStorageService.getCustomerId())
        : custId;

      const serviceName = (
        this.serviceNameList.apiNameList.getHolderDetails as any
      )?.[loginType];
      const resultTag = serviceName + "Result";

      const csrfTokenValue = this.apiService.get104AuthKey();
      var dob = "";
      var requestObject;

      if (loginType == "post") {
        requestObject = `<${serviceName} xmlns="http://tempuri.org/">
                <strDetIn>
                <BDS>${custId}</BDS>
                <BLN>${csrfTokenValue}</BLN>
                ${this.apiService.getSecurityParameters111(
                  this.dateMethodsService.dateDDShortMonthYYYYFromYYYYMMDD(dob),
                  loginType,
                  true,
                )}</strDetIn>
            </${serviceName}>`;
      } else {
        requestObject = `<${serviceName} xmlns="http://tempuri.org/">
                <strCustID>${custId}</strCustID>
                <strAuthKey>${csrfTokenValue}</strAuthKey>
                ${this.apiService.getSecurityParameters(
                  this.dateMethodsService.dateDDShortMonthYYYYFromYYYYMMDD(dob),
                  loginType,
                )}
            </${serviceName}>`;
      }

      this.apiService
        .makePostRequestPOS(serviceName, requestObject)
        .subscribe((json):any => {
          try {
            if (loginType == "post") {
              json = this.apiService.xmlToJson(
                this.encryptionService.decryptUsingAES256(json?.[resultTag]),
                "CustDls",
              );
            } else {
              json = json?.[resultTag];
            }
            var valError = json?.CustDls.ScreenData;
            if (valError != undefined) {
            } else {
              var jsonArrHolder = json?.CustDls.HolderDetail;

              if (Array.isArray(jsonArrHolder))
                jsonArrHolder = jsonArrHolder[0];

              console.log('jsonArrHolder', jsonArrHolder)
              const holderData = new HolderDetailsModel(
                jsonArrHolder.HOLDER_FIRSTNAME,
                jsonArrHolder.HOLDER_MIDDLENAME,
                jsonArrHolder.HOLDER_LASTNAME,
                jsonArrHolder.HOLDERPERSONDOB,
                jsonArrHolder.HOLDERPERSONGENDER,
                jsonArrHolder.HOLDER_COMMUNICATION_ADDRESS1,
                jsonArrHolder.HOLDER_COMMUNICATION_ADDRESS2,
                jsonArrHolder.HOLDER_COMMUNICATION_ADDRESS3,
                jsonArrHolder.HOLDER_COMMUNICATION_CITY,
                jsonArrHolder.HOLDER_COMMUNICATION_STATE,
                jsonArrHolder.HOLDER_COMMUNICATION_PINCODE,
                jsonArrHolder.HOLDER_PERMANENT_ADDRESS1,
                jsonArrHolder.HOLDER_PERMANENT_ADDRESS2,
                jsonArrHolder.HOLDER_PERMANENT_ADDRESS3,
                jsonArrHolder.HOLDER_PERMANENT_CITY,
                jsonArrHolder.HOLDER_PERMANENT_STATE,
                jsonArrHolder.HOLDER_PERMANENT_PINCODE,
                jsonArrHolder.HOLDER_MOBILE,
                jsonArrHolder.HOLDER_EMAILID,
                jsonArrHolder.CUSTOMER_ID,
                jsonArrHolder.POLICYRISKCOMMENCEMENTDATE,
                jsonArrHolder.HOLDEROCCUPATION,
                jsonArrHolder.HOLDERQUALIFICATION,
                jsonArrHolder.HOLDERFATHERHUSBANDNAME,
                jsonArrHolder.NOMINEERELATION,
                jsonArrHolder.POLICYNUMBER,
                jsonArrHolder.HOLDERPANNUMBER,
                jsonArrHolder.POLICYPROPOSALNUMBER,
              );

              // save holder data for further use
              loginType == "post"
                ? this.sessionStorageService.setCustomerDetails(holderData)
                : resolve(holderData);

              // var formatDOB: any = holderData.HOLDERPERSONDOB.split('-');
              // formatDOB = formatDOB[1] + '-' + formatDOB[0] + '-' + formatDOB[2];

              // save dob & policy holder name for further use
              // this.sessionStorageService.setCustomerDOB(
              //     holderData.HOLDERPERSONDOB
              // );
              // save email & policy no for further use
              this.sessionStorageService.setCustomerEmail(
                holderData.HOLDER_EMAILID,
              );
              this.sessionStorageService.setSinglePolicyNo(
                holderData.POLICYNUMBER,
              );

              const holderName =
                holderData.HOLDER_FIRSTNAME + " " + holderData.HOLDER_LASTNAME;
              this.sessionStorageService.setHolderName(holderName);
              this.profilePotoService.globalHolderName = holderName;
              resolve(1);
            }
          } catch (error) {
            const holderData = json?.[resultTag]?.CustDls?.HolderDetail;
            if (
              holderData == undefined ||
              holderData == null ||
              holderData == ""
            ) {
              return this.apiService.notAuthorizeUserLog(serviceName, json);
            }
          }
        });
    });
  }
}
