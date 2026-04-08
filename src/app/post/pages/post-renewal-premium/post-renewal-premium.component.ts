import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { PolicyEligibilityService } from '../../../shared/services/policy-eligibility/policy-eligibility.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import moment from 'moment';
import { catchError, concat, firstValueFrom, map, of, toArray } from 'rxjs';

@Component({
  selector: 'app-post-renewal-premium',
  standalone: false,
  templateUrl: './post-renewal-premium.component.html',
  styleUrl: './post-renewal-premium.component.scss',
})
export class PostRenewalPremiumComponent {
  policyData: any;
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  personalData: any
  uinno: any;
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  isUlipPolicy: boolean = false;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  policynum: any = '';

  constructor(
    private sessionStorageService: SessionStorageService,
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policyService: PolicyService,
    private cdr: ChangeDetectorRef,
    private policydetailsevice: PolicyDetailsService,
    private policyEligibilityService: PolicyEligibilityService,
    private stringsService: StringConstantService
  ) { }

  ngOnInit(): void { 
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    this.dob = data.HOLDERPERSONDOB;
    console.log(history.state.policyData)

  const policyNumberhistory = history.state.policyData;
  if(policyNumberhistory){
   console.log('ssssssetautodebitpolicyNumber', policyNumberhistory);
  this.policynum = policyNumberhistory.policy;
}
  }

  onPolicySelect(policy: any) {
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData();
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
            // const product$ = this.policydetailsevice
            //   .getproductname(this.policyNumber, this.dob, "")
            //   .pipe(
            //     map((res: any) => {
            //       const data = res?.NewDataSet?.[0]?.Table;
            //       if (!data) return null;
            //       const tableArray = Array.isArray(data) ? data : [data];
            //       return tableArray[0]?.PRODUCT_NAME?.[0] || null;
            //     }),
            //     catchError((error) => {
            //       console.error('Error fetching product name:', error);
            //       return of(null);
            //     })
            //   );

            // const productName = await firstValueFrom(product$);

            // console.log('Product Name:', productName);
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
            // console.log('resultsssssss', results)
            // const PRODUCTNAME = Array.isArray(results) ? results[0]?.PRODUCT_NAME : results;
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
              productName: results[0]?.CustDls?.Table?.PRODUCTNAME,
              otp: "",
            }
            this.policyData.POLICYTYPE = this.policyData.policyType;


            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };
            console.log('personalDatails are', this.policyData,)

          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.stringsService.PleaseTryAgain,
            );
          }
        })
    }
  }
}
