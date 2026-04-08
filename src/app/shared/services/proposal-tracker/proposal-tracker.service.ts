import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { DateMethodsService } from "../date-methods/date-methods.service";
import { SessionStorageService } from "../web-storage/session-storage.service";

@Injectable({
  providedIn: "root",
})
export class ProposalTrackerService {
  constructor(
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    public dateMethods: DateMethodsService,
  ) {}

  // getMobileForProposalTracker(){
  //   var sessionId = this.sessionStorageService.getSessionID();
  //   if (
  //     sessionId == undefined ||
  //     sessionId == null ||
  //     sessionId == '' ||
  //     sessionId == 'null'
  //   ) {
  //     return this.sessionStorageService.getProposalTrackerMobile();
  //   } else {
  //     return this.sessionStorageService.getCustomerMobile();
  //   }
  // }

  // getEmailForProposalTracker(mobileNo: any){
  //   // var email = this.sessionStorageService.getCustomerEmail();
  //   // if (email == undefined || email == null || email == '') {
  //     this.apiService
  //       .getUserEmail('MobileNo', mobileNo)
  //       .then((response: any) => {
  //         return response.data;
  //       });
  //   // } else return email;
  // }

  // getDOBForProposalTracker(){
  //   if (!this.apiService.getIsLogin()) {
  //     const dob = this.sessionStorageService.getProposalTrackerDOB();
  //     return this.dateMethods.dateDDShortMonthYYYYFromYYYYMMDD(dob);
  //   } return '';
  // }
}
