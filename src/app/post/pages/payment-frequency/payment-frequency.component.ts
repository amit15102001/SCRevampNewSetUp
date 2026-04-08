import { ChangeDetectorRef, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import moment from 'moment';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-payment-frequency',
  standalone: false,
  templateUrl: './payment-frequency.component.html',
  styleUrl: './payment-frequency.component.scss'
})
export class PaymentFrequencyComponent {

  @Output() showSuccessPage = new EventEmitter<boolean>();
  personalDatails: any = {};
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  uinno: any;
  isShow: boolean = false;
  showSuccess: boolean = false;

  tabs = [
    {
      id: '1',
      name: 'Smart Platina Plus',
      number: 'IGS089002',
      policyNumber: '1223458922',
      status: 'Active',
      type: 'SAVINGS PLAN',
      active: true,
      frequency: "Yearly",
      sumassured: "₹12,000,000",
      FUP: '10 Apr 2026',
      PremiumAmount: '₹19,612'
    },

    {
      id: '2',
      name: 'Smart Fortune Plus',
      number: 'IGS089002',
      policyNumber: '4567890111',
      status: 'Inactive',
      type: 'INVESTMENT PLAN',
      active: false,
      frequency: "Yearly",
      sumassured: "₹15,000,000",
      FUP: '10 Jun 2028',
      PremiumAmount: '₹19,000',
    }
  ];
  isgenerateOTP: boolean = false;

  constructor(

    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService,
    private sessionStorageService: SessionStorageService
  ) { }

  ngOnInit() {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    // this.getData()
  }

  // onShowSuccess(event: boolean) {
  //   this.isShow = false;
  //   this.showSuccess = true;
  // }
  
  onShowSuccess(value: boolean) {
    this.showSuccess = value;
  }

  getData(policy:any) {
    if (this.policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          this.policyNumber,
          "post",
          this.dob,
        )
        .then(async (response: any) => {
          console.log("response",response);
          
          if(response.status == 0){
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
 this.personalDatails = {
              custMobile: this.sessionStorageService.getCustomerMobile(),
              customerEmail:this.sessionStorageService.getCustomerEmail(),
              customerId: this.sessionStorageService.getCustomerId(),
              customerName: "",
              policyNumber: policy.policyNumber,
              dob: policy?.dob,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: policy.status,
              policyType: policy.policyType,
              policySubType: policy.policySubType,
              policyuin: this.uinno,
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME
            }
          console.log(this.personalDatails, 'personalDatailswithoutdob')
          }else{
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
            this.personalDatails = {
              custMobile: response.mobile,
              customerEmail: response.data,
              customerId: response.otherData.HOLDERID,
              customerName: "",
              policyNumber: response.otherData.POLICYNUMBER,
              dob: response.otherData.HOLDERPERSONDOB,
              loginType: this.loginType,
              isPolicyEligible: true,
              status: response.otherData.STATUS,
              policyType: response.otherData.POLICYTYPE,
              policySubType: response.otherData.POLICYTYPESUB,
              policyuin: this.uinno,
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME
            }
            console.log(this.personalDatails, 'personalDatails')
          }
          }

         
        });
    }
  }

  onClick() {
    this.router.navigate(['/post/success-payment-frequency']);
  }

  onActiveTabChanged(tab: any) {
    console.log('Parent got active tab:', tab);
  }
  onPolicySelect(policy: any) {
    console.log("policy",policy);
    
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData(policy)
  }
}
