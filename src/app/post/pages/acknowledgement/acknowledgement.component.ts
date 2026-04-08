import { ChangeDetectorRef, Component } from '@angular/core';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import moment from 'moment';
@Component({
  selector: 'app-acknowledgement',
  standalone: false,
  templateUrl: './acknowledgement.component.html',
  styleUrl: './acknowledgement.component.scss',
})
export class AcknowledgementComponent {
  selectedPolicy: any;
  policyNumber: any;
  inputData: any;
  dob: any;
  loginType: any = 'post'
policyType: any = "PolicyData";
    personalData:any
    policyData:any
  uinno: any;
  policynum: any = '';
  constructor(
    private router: Router,
    // private policyService: PolicyService,
    private userDetailsService: UserDetailsService,
        private apiservice: ApiServiceService,
   private cdr: ChangeDetectorRef,
        private policydetailsevice: PolicyDetailsService,
  ) { }
  // ngOnInit(): void {
  //   this.policyNumber = sessionStorage.getItem('loginBy');
  //  const result = this.userDetailsService.getPersonalDetailsData('post');
  // // Case 1: Data already in session (object)
  // if (result && typeof result === 'object' && !('subscribe' in result)) {
  //   const data = result as { HOLDERPERSONDOB?: string };
  //   this.dob = data.HOLDERPERSONDOB;
  // }

  // // Case 2: API call (Observable)
  // else {
  //   (result as any).subscribe((data: { HOLDERPERSONDOB?: string }) => {
  //     this.dob = data.HOLDERPERSONDOB;
  //   });
  // }
  //   // }
  //   // this.getPoliciesNew()
    
  // }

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
  


  getSetAutoPolicyDetails() {
    
    // const policyData = this.policyDropdownComponent.getSelectedPolicyData();
    // if (policyData?.policyNumber !== undefined) {
    console.log(this.dob, 'this.dob')

    this.inputData = {
      policyNumber: this.policyNumber,
      dob: this.dob,
      loginType: "post",
      // };
    }
  }

  // onPolicySelect(policy: any) {
  //   
  //   this.selectedPolicy = policy.policyNumber;
  //   this.policyNumber = policy.policyNumber;
  //   this.getData()
  // }
  onPolicySelect(policy: any) {
    
  this.policyNumber = policy.policyNumber;

  if (!this.dob) {
    console.warn('DOB not loaded yet');
    return;
  }

  this.getData();
}


  onClick() {
    // this.router.navigate(['']);
  }

    getData() {
      if (this.policyNumber) {
        this.apiservice
          .getUserEmail(
            this.policyType,
            this.policyNumber,
            "post",
            this.dob,
          )
          .then(async (response: any) => {
            if (
              response?.mobile != undefined &&
              response?.mobile != null &&
              response?.mobile?.trim() != ""
            ) {
              const uin$ = this.policydetailsevice
                .getPolicyUIN(this.policyNumber, this.dob, "")!
                .pipe(
                  catchError((error) => {
                    console.error("Error fetching UIN:", error);
                    return of(null);
                  }),
                );
  
              const results = await firstValueFrom(
                concat(uin$).pipe(
                  toArray(),
                  catchError((error) => {
                    console.error("Error in one of the Observables:", error);
                    return of([null, null]);
                  }),
                ),
              );
              this.uinno = results[0]?.CustDls?.Table?.UIN;
              this.policyData = {
                custMobile: response.mobile,
                customerEmail: response.data,
                customerID: response.otherData.HOLDERID,
                customerName: "",
                policyNumber: response.otherData.POLICYNUMBER,
                dob: response.otherData.HOLDERPERSONDOB,
                loginType: this.loginType,
                isPolicyEligible: true,
                status: response.otherData.STATUS,
                policyType: response.otherData.POLICYTYPE,
                policySubType: response.otherData.POLICYTYPESUB,
                policyuin: this.uinno,
                productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
               
               
               
             
                otp: "",
             
              }
              this.personalData = {
                customerMobile: response.mobile,
                customerEmail: response.data,
              };
  
              this.cdr.detectChanges();
              console.log('personalDatails are',this.policyData,)
              
            }
          });
      }
        this.cdr.detectChanges();
    }
}
