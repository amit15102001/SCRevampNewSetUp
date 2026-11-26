import { EventEmitter, Injectable, Output } from "@angular/core";
import { ApiServiceService } from "../../../shared/services/api-service/api-service.service";
import { SessionStorageService } from "../../../shared/services/web-storage/session-storage.service";
import { ServiceListService } from "../../../shared/app-string/service-list.service";


@Injectable({
  providedIn: "root",
})
export class ServiceRequestService {
  @Output() SREmitter = new EventEmitter<any>();

  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private sessionStorageService: SessionStorageService,
  ) { }

  SRNumber: string;

  getSRStatus(srNo: string, loginType: string) {
    return new Promise((resolve, reject) => {
      var serviceName = (this.serviceListService.apiNameList.srStatus as any)?.[
        loginType
      ];
      var resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                                    <strSRno>${srNo}</strSRno> 
                                    <strAuthKey>${authkey}</strAuthKey>
                                    <strMobileNum>${this.sessionStorageService.getCustomerMobile()}</strMobileNum>
                                    ${this.apiService.getSecurityParameters111("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
}
