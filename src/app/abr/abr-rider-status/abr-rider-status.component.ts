import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { DateMethodsService } from '../../shared/services/date-methods/date-methods.service';
import { PolicyDetailsService } from '../../shared/services/policy-details/policy-details.service';
import { UserDetailsService } from '../../shared/services/user-detail/user-details.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-abr-rider-status',
  standalone: false,
  templateUrl: './abr-rider-status.component.html',
  styleUrl: './abr-rider-status.component.scss',
})
export class AbrRiderStatusComponent {
@ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  selectedPolicy: any;
  policyNumber: any;
  loginType = 'post';
  policyData: any;
  policyType: any = 'PolicyData';
  dob: any;
  apiData: any;
  policyDetails:any;
  isAbrDataShow:boolean=false;
 constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService,
    private dateService: DateMethodsService,
    private sessionStorageService: SessionStorageService,
  ) {
    console.log('hello');
  }
  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData('post');
    this.dob = moment(data.HOLDERPERSONDOB).format('YYYY-MM-DD');
  }
  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    console.log(policy);
    this.policyDetails=policy.policyProposalNumber;
    this.isAbrDataShow=true;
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
