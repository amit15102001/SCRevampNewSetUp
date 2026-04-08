import { Component } from '@angular/core';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import moment from 'moment';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { catchError, concat, firstValueFrom, of, toArray } from 'rxjs';

@Component({
  selector: 'app-loan-repayment-post',
  standalone: false,
  templateUrl: './loan-repayment-post.component.html',
  styleUrl: './loan-repayment-post.component.scss',
})
export class LoanRepaymentPostComponent {
  inputData: IgetLoanData;
  policyType: any = "PolicyData";
  policyNumber: any;
  loginType = "post";
  dob: any;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  uinno: any;

  constructor(
    private apiservice: ApiServiceService,
    private userDetailsService: UserDetailsService,
    private policyService: PolicyService,
    private sessionStorageService: SessionStorageService,
    public validationService: ValidationService,
    private dateService: DateMethodsService,
    private policydetailsevice: PolicyDetailsService,
  ) { }

  ngOnInit(): void {
    this.policyNumber = sessionStorage.getItem('loginBy');
    let data = this.userDetailsService.getPersonalDetailsData(
      "post",
    );
    // this.dob = moment(data.HOLDERPERSONDOB).format("YYYY-MM-DD")
    this.dob = data.HOLDERPERSONDOB;
    this.getPoliciesNew();
  }

  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, "post")
      .then((policies: any) => {
        this.policies = policies;
        if (this.policies?.length > 0) {
          this.selectedPolicy = this.policies[0].policyNumber;
          this.onPolicySelect(this.selectedPolicy);
        }
      });
  }

  onPolicySelect(policy: any) {
    console.log("onPolicySelect", policy);
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    this.getData(this.policyNumber);
  }

  getData(policyNumber: any) {
    if (policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          policyNumber,
          "post",
          this.dob,
        )
        .then(async (response: any) => {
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

          console.log(response, 'response')
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.inputData = {
              policyNumber: policyNumber,
              customerMobile: response.mobile,
              customerEmail: response.data,
              dob: this.dateService.convertDate(
                this.sessionStorageService.getCustomerDOB(),
              ),
              loginType: 'post'
            };
          }
        });
    }
  }
}

export interface IgetLoanData {
  LoanDate?: string;
  Principal_Outstanding?: number;
  Interest_Outstanding?: number;
  Overall_Outstanding?: number;
  policyNumber?: string;
  dob?: string;
  loginType?: string;
  customerEmail?: string;
  customerMobile?: number;
}
