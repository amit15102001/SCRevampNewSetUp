import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import moment from 'moment';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';

@Component({
  selector: 'app-fund-switch-post',
  standalone: false,
  templateUrl: './fund-switch-post.component.html',
  styleUrl: './fund-switch-post.component.scss',
})
export class FundSwitchPostComponent {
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
  personalData:any
  policyData:any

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
  policyObj: any;
  openLoginType='post'

  constructor(
    private router: Router,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policydetailsevice: PolicyDetailsService,
  ) { }

  ngOnInit() {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    this.dob = data.HOLDERPERSONDOB
    // this.getData()
  }

  onShowSuccess(event: boolean) {
    this.isShow = false;
    this.showSuccess = true;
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

            console.log('personalDatails are',this.policyData,)
            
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
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData()
  }

}
