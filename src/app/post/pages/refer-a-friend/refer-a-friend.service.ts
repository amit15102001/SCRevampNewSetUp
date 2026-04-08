import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ServiceListService } from '../../../shared/app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class ReferAFriendService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
  ) {}

  referToFriend(inputData: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.referAFriend;
      const resultTag = serviceName + "Result";
      var authkey = this.apiService.get104AuthKey();

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
									<strName>${inputData.name}</strName>
									<strMobile>${inputData.mobile}</strMobile>
									<strAuthKey>${authkey}</strAuthKey>
								</${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }
  
}
