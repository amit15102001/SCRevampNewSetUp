import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { catchError, of, firstValueFrom, concat, toArray } from 'rxjs';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';

@Component({
  selector: 'app-tds-certificate',
  standalone: false,
  templateUrl: './tds-certificate.component.html',
  styleUrl: './tds-certificate.component.scss',
})
export class TdsCertificateComponent {
  @Output() showSuccessPage = new EventEmitter<boolean>();
  personalDatails: any = {};
  policyType: any = 'PolicyData';
  policyNumber: any;
  loginType = 'post';
  dob: any;
  pageName: string = '';
  policies: any;
  selectedPolicy: any;
  uinno: any;
  isShow: boolean = false;
  showSuccess: boolean = false;
  personalData: any;
  policyData: any;
  policynum: any = '';

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService
  ) {}

  ngOnInit() {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData('post');
    // this.dob = moment(data.HOLDERPERSONDOB).format('YYYY-MM-DD');
    this.dob = data.HOLDERPERSONDOB;

     console.log(history.state.policyData)

  const policyNumberhistory = history.state.policyData;
  if(policyNumberhistory){
   console.log('ssssssetautodebitpolicyNumber', policyNumberhistory);
  this.policynum = policyNumberhistory.policy;
}
    // this.getData()
  }

  getData() {
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(this.policyType, this.policyNumber, 'post', this.dob)
        .then(async (response: any) => {
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ''
          ) {
            const uin$ = this.policydetailsevice
              .getPolicyUIN(this.policyNumber, this.dob, '')!
              .pipe(
                catchError((error) => {
                  console.error('Error fetching UIN:', error);
                  return of(null);
                })
              );

            const results = await firstValueFrom(
              concat(uin$).pipe(
                toArray(),
                catchError((error) => {
                  console.error('Error in one of the Observables:', error);
                  return of([null, null]);
                })
              )
            );
            this.uinno = results[0]?.CustDls?.Table?.UIN;
            this.personalDatails = {
              custMobile: response.mobile,
              customerEmail: response.data,
              customerId: response.otherData.HOLDERID,
              customerName: '',
              policyNumber: response.otherData.POLICYNUMBER,
              dob: response.otherData.HOLDERPERSONDOB,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: response.otherData.STATUS,
              policyType: response.otherData.POLICYTYPE,
              policySubType: response.otherData.POLICYTYPESUB,
              policyuin: this.uinno,
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
            };
            console.log(this.personalDatails, 'personalDatails');
          }
        });
    }
  }
  onActiveTabChanged(tab: any) {
    console.log('Parent got active tab:', tab);
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData();
  }
}
