import { Injectable, ViewChild } from '@angular/core';
import { ApiServiceService } from '../api-service/api-service.service';
import { EncryptionService } from '../encryption/encryption.service';
import { ServiceListService } from '../../app-string/service-list.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';

@Injectable({
  providedIn: 'root',
})
export class EiaServiceService {
  EIANUMBER: any;
  INSURANCEREPOSITORY: any;

  constructor(
    private apiService: ApiServiceService,
    private encryptionService: EncryptionService,
    private serviceList: ServiceListService
  ) { }

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  geteIA_CKYC_detail_sc(proposalNo: any, loginType: any) {
    let serviceName = (this.serviceList.apiNameList.geteIAdetail as any)?.[
      loginType
    ];
    let resultTag = serviceName + "Result";
    return new Promise((resolve) => {
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                            <BLN>${proposalNo}</BLN>
                            <ARK>${this.apiService.get104AuthKey()}</ARK>
                            ${this.apiService.getSecurityParameters("", loginType, true)}
                        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          response = response?.[resultTag];
          if (response !== undefined) {
            response = this.encryptionService.decryptUsingAES256(response);
            response = this.apiService.xmlToJson(response, "NewDataSet");
            resolve(response?.NewDataSet?.Table);
          }
        });
    });
  }
}
