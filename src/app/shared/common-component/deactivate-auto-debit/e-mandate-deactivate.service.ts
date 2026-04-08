import { Injectable, ViewChild } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class EMandateDeactivateService {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  constructor(
    private serviceListService: ServiceListService,
    private apiService: ApiServiceService,
    private policyDetailsService: PolicyDetailsService,
    private stringConstantService: StringConstantService,
    private encryptionService: EncryptionService,
  ) { }

  eactivateMandate(
    policy: any,
    loginType: string,
    reason: string,
    dob: string,
  ) {
    return new Promise((resolve, reject) => {
      if (!window.navigator.onLine) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.checkInternetConn,
        );
        return;
      }
      this.policyDetailsService
        .getMyPolicyDetails(policy, dob, loginType)
        .then((policyData: any) => {
          const proposalNo =
            policyData?.CustDls?.CustomerPolicyDetails?.PROPOSAL_NO;
          try {
            const serviceName = (
              this.serviceListService.apiNameList.eMandateDeactive as any
            )?.['open'];
            const resultTag = serviceName + 'Result';
            var logInput = proposalNo + '|' + reason;
            this.apiService.callServiceHits(serviceName, logInput, '');

            var csrfTokenValue = this.apiService.get104AuthKey();

            let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <BLN>${proposalNo}</BLN>
                                    <ARK>${csrfTokenValue}</ARK>
                                </${serviceName}>`;
            this.apiService
              .makePostRequestPOS(serviceName, requestBody)
              .subscribe((response) => {
                try {
                  var result = response?.[resultTag];
                  resolve(this.encryptionService.decryptUsingAES256(result));
                } catch (error) {
                  this.displayPopUpComponent.showPopUp(
                    this.stringConstantService.serviceFailureMsg,
                  );
                  return false;
                }
                return true;
              });
          } catch (error) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.serviceFailureMsg,
            );
            return false;
          }
          return true;
        });
    });
  }

  getIsAlreadyEmandatePresent(
    policyNumber: string,
    loginType: any,
    dob: any = "",
    otp: any = "",
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = (
        this.serviceListService.apiNameList.geteMandateProposalStatus as any
      )[loginType];
      const resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
      let requestBody;
      if (loginType == "pre") {
        requestBody = `
                <BLN>${policyNumber}</BLN>
                <AYT>${dob}</AYT>
                <TPO>${otp}</TPO>
                <AKY>${authkey}</AKY>`;
      } else {
        requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
                <PolicyNo>${policyNumber}</PolicyNo>
                <strAuthKey>${authkey}</strAuthKey>
            </${serviceName}>`;
      }
      console.log("requestBody", requestBody);


      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          console.log("ressssss", response);

          if (response != undefined && response != null && response != "") {
            if (loginType == "pre")
              response = this.encryptionService.decryptUsingAES256(
                response?.[resultTag],
              );
            else response = response?.[resultTag];
            if (response == 2) {
              reject(response);
            }
            resolve(response == 0 ? false : true);
          } else resolve(true);
        });
    });
  }
}
