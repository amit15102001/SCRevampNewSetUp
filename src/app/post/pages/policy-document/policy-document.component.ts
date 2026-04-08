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
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';

@Component({
  selector: 'app-policy-document',
  standalone: false,
  templateUrl: './policy-document.component.html',
  styleUrl: './policy-document.component.scss',
})
export class PolicyDocumentComponent {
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
  policynum: any ='';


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
    // this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD");
        this.dob = data.HOLDERPERSONDOB;
     console.log(history.state.policyData)

  const policyNumberhistory = history.state.policyData;
  if(policyNumberhistory){
   console.log('ssssssetautodebitpolicyNumber', policyNumberhistory);
  this.policynum = policyNumberhistory.policy;
}
    this.getPoliciesNew();
  }
  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, "post")
      .then((policies: any) => {
        this.policies = policies;
        if (this.policies?.length > 0) {
          this.selectedPolicy = this.policies[0].policyNumber;
          this.getData();
        }
      });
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
            this.policyData.POLICYTYPE = this.policyData.policyType;


            this.personalData = {
              customerMobile: response.mobile,
              customerEmail: response.data,
            };

            this.cdr.detectChanges();
            console.log('personalDatails are', this.policyData,)

          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.stringsService.validateInputDetailsMsg,
            );
          }
        })

    }
  }
}

