import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class QueryAndComplaintsSharedService {
  
  constructor(private apiService: ApiServiceService) { }

  onQueryStatus(queryData: any) {
    return new Promise((resolve, reject) => {
      // var serviceName = this.serviceListService.sendMaliQuery;
      var serviceName = ''
      var resultTag = serviceName + 'result'

      var requestBody = `<${serviceName}  xmlns="http://tempuri.org/">
          <strCategory>${queryData.category}</strCategory>
          <strSubCategory></strSubCategory>
          <strPolicyNo>${queryData.policyNo}</strPolicyNo>
          <strEmail>${queryData.EmailId}</strEmail>
          <strMobile>${queryData.mobileNo}</strMobile>
          <strDesc>${queryData.description}</strDesc>
          '</${serviceName} >`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((Data: any) => {
          Data = Data?.[resultTag][0].childNodes[0].nodeValue;
          //  resolve(Data)
          if (Data == 1) {
            resolve(Data)
          } else {
            alert("Something went wrong");
          }
        });
    })
  } 
}
