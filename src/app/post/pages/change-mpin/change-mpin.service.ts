import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { EncryptionService } from "../../../shared/services/encryption/encryption.service";
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
import { ServiceListService } from "../../../shared/app-string/service-list.service";
// import { ApiService } from "src/app/services/api/api.service";
// import { EncryptionService } from "src/app/services/encryption/encryption.service";
// import { SessionStorageService } from "src/app/services/web-storage/session-storage.service";
// import { ServiceListService } from "src/app/app-string/service-list.service";

@Injectable({
  providedIn: 'root',
})
export class ChangeMpinService {
  constructor(
    private Apiserv: ApiServiceService,
    private encrypt: EncryptionService,
    private sessionServ: SessionStorageService,
    private servList: ServiceListService
  ) { }

  resetPinServiceCall(oldPIN: any, newPIN: any) {
    return new Promise((resolve, reject) => {
      // encrypt 4 digit mpin
      var encryptedOldPIN =
        oldPIN.length == 4
          ? this.encrypt.encrypt4PinPassword(oldPIN)
          : this.encrypt.encrypt6PinPassword(oldPIN);

      // encrypt 6 digit mpin
      var encryptedNewPIN =
        newPIN.length == 4
          ? this.encrypt.encrypt4PinPassword(newPIN)
          : this.encrypt.encrypt6PinPassword(newPIN);

      var authkey = this.Apiserv.get104AuthKey();
      let serviceName = this.servList.apiNameList.resetPIN;
      var resultTag = this.servList.apiNameList.resetPIN + "Result";

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPIN>${encryptedNewPIN}</strPIN>
                                    <MOBILE_NO>${this.sessionServ.getCustomerMobile()}</MOBILE_NO>
                                    <strEPIN>${encryptedOldPIN}</strEPIN>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;
      // showLoader();
      this.Apiserv.makePostRequestPOS(
        this.servList.apiNameList.resetPIN,
        requestBody
      ).subscribe((response: any) => {
        resolve(response?.[resultTag]);
      });
    });
  }
}
