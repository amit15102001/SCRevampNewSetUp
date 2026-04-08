import { Component, OnInit, ViewChild } from '@angular/core';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { PolicyDetailsService } from '../../shared/services/policy-details/policy-details.service';
import { UserDetailsService } from '../../shared/services/user-detail/user-details.service';
import { DateMethodsService } from '../../shared/services/date-methods/date-methods.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-abr-rider-addition',
  standalone: false,
  templateUrl: './abr-rider-addition.component.html',
  styleUrl: './abr-rider-addition.component.scss',
})
export class AbrRiderAdditionComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  selectedPolicy: any;
  policyNumber: any;
  loginType = 'post';
  policyData: any;
  policyType: any = 'PolicyData';
  dob: any;
  apiData: any;
policynum : any = '';

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService,
    private dateService: DateMethodsService,
    private sessionStorageService: SessionStorageService,
  ) {
  }
  ngOnInit(): void {
    console.log(this.router.url)
    this.policyNumber = sessionStorage.getItem('loginBy');
     const policyNumberhistory = history.state.policyData;
    let data = this.userDetailsService.getPersonalDetailsData('post');
    this.dob = moment(data.HOLDERPERSONDOB).format('YYYY-MM-DD');
     this.policynum = policyNumberhistory.policyNumber;
  }

  // getData() {
  //   if (this.policyNumber) {
  //     this.apiservice
  //       .getUserEmail(this.policyType, this.policyNumber, 'post', this.dob)
  //       .then(async (response: any) => {
  //         if (
  //           response?.mobile != undefined &&
  //           response?.mobile != null &&
  //           response?.mobile?.trim() != ''
  //         ) {
  //           const uin$ = this.policydetailsevice
  //             .getPolicyUIN(this.policyNumber, this.dob, '')!
  //             .pipe(
  //               catchError((error) => {
  //                 console.error('Error fetching UIN:', error);
  //                 return of(null);
  //               }),
  //             );

  //           const results = await firstValueFrom(
  //             concat(uin$).pipe(
  //               toArray(),
  //               catchError((error) => {
  //                 console.error('Error in one of the Observables:', error);
  //                 return of([null, null]);
  //               }),
  //             ),
  //           );
  //           // this.uinno = results[0]?.CustDls?.Table?.UIN;
  //           this.policyData = {
  //             custMobile: response.mobile,
  //             customerEmail: response.data,
  //             customerId: response.otherData.HOLDERID,
  //             customerName: '',
  //             policyNumber: response.otherData.POLICYNUMBER,
  //             dob: response.otherData.HOLDERPERSONDOB,
  //             loginType: this.loginType,
  //             isPolicyEligible: true,
  //             status: response.otherData.STATUS,
  //             policyType: response.otherData.POLICYTYPE,
  //             policySubType: response.otherData.POLICYTYPESUB,
  //             // policyuin: this.uinno,
  //             productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
  //           };

  //           // apiData

  //           console.log(this.policyData);
  //           // console.log(this.personalDatails, 'personalDatails');
  //         }
  //       });
  //   }
  // }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    console.log(policy);
    this.apiData = {
      policyNumber: policy.policyNumber,
      policyData: policy,
      dob: this.dateService.convertDate(
        this.sessionStorageService.getCustomerDOB(),
      ),
      loginType: this.loginType,
    };
    // this.getData();
  }
}
