import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { BasePostComponent } from '../../../post/pages/base-post/base-post.component';
import { StringConstantService } from '../../app-string/string-constant.service';
import { PolicyService } from '../../services/user-policies/policy.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';
import { Router } from '@angular/router';
import { PolicyEligibilityService } from '../../services/policy-eligibility/policy-eligibility.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';

@Component({
  selector: 'app-policy-tab-headers',
  standalone: false,
  templateUrl: './policy-tab-headers.component.html',
  styleUrl: './policy-tab-headers.component.scss',
})

export class PolicyTabHeadersComponent extends BasePostComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopupComponent: DisplayPopUpComponent;
  @Output() policyNumber = new EventEmitter<any>();
  @Output() noPolicyFound = new EventEmitter<boolean>();
  @Input() pageName!: string;
  @Input() preLogin: any;
  @Input() policyData: any;
  @Input() particularpolicy: any;
  selectedPolicy: string = "";
  policies: any[] = [];
  // pageName: string = "";
  isPolicyInvalid: boolean = false;
  showPolicyDropdown: boolean = false;
  policy_Name: any;

  constructor(
    private policyService: PolicyService,
    public stringConstants: StringConstantService,
    public apiservice: ApiServiceService,
    public policyDetails: PolicyDetailsService,
    private router: Router,
    private policyser: PolicyService,
    private policyEligibilityService: PolicyEligibilityService,
    private routeParamsService: RouteParamsService
  ) { super(); }

  override ngOnInit(): void {
    if (this.preLogin == 'pre' || this.preLogin == "open") {
      this.getdetailsmobile();
    } else {
      this.getPoliciesNew();
    }
  }

    getdetailsmobile() {
    this.apiservice.getUserDetailsMobileNew(this.policyData.dob, this.policyData.mobileNumber)
      .then(async (response: any) => {
        if (response?.status === 1) {
          console.log('response.otherData', response);
          let data = response?.otherData;
          // Response in data EMAILID,HOLDERPERSONDOB,POLICYRISKCOMMENCEMENTDATE,POLICYSTATUS,PREMIUMFUP
          // const policyNumbers = response.otherData.map(
          //   (item: any) => item.POLICYNUMBER
          // );
          this.policies = [];
          for (let policy = 0; policy < data.length; policy++) {
            //Assign PolicyDetails to variables.
            let policyNumber = data[policy].POLICYNUMBER;
            let unpaidPremium = data[policy].PREMIUMFUP;
            let productName = data[policy].PRODUCTNAME;
            let DOB = data[policy].HOLDERPERSONDOB;
            let customerID = data[policy].HOLDERID;
            let customerEmail = data[policy].EMAILID;
            let frequency = data[policy].FREQUENCY;
            let premiumAmount = data[policy].PREMIUMAMOUNT;
            let policyProposalNumber = data[policy].POLICYPROPOSALNUMBER;
            let status = data[policy].STATUS;
            let policyType = data[policy].POLICYTYPE;
            let policyIssueDate = data[policy].POLICYISSUEDATE;
            policyIssueDate =
              policyIssueDate == undefined ? "" : policyIssueDate;
            let policySumAssured = data[policy].POLICYSUMASSURED;
            let policySubType = data[policy].POLICYTYPESUB;
            policySubType = policySubType == undefined ? "" : policySubType;
            let policyuin = data[policy].UIN;
            policyuin == undefined ? "" : policyuin;

            this.policies.push({
              policyNumber,
              unpaidPremium,
              productName,
              DOB,
              customerID,
              customerEmail,
              frequency,
              premiumAmount,
              status,
              policyType,
              policyIssueDate,
              policyProposalNumber,
              policySumAssured,
              policySubType,
              policyuin,
            });
          }

          // for (const policyNo of policyNumbers) {
          //   try {
          //     let obj = {policyNumber: policyNo}
          //     this.policies.push(obj);
          //   } catch (error) {
          //     console.error(`Error loading policy ${policyNo}`, error);
          //   }
          // }

          this.showPolicyDropdown = true;
          console.log('policices', this.policies);
          //           if (this.policies?.length > 0) {
          //             
          //             // this.getFilteredPolicies(this.policies, this.pageName)
          // this.policies = this.getFilteredPolicies(this.policies, this.pageName);

          //             this.selectedPolicy = this.policies[0].policyNumber;
          //             this.policyNumber.emit(this.policies[0]);
          //           }
          // if (this.policies?.length > 0) {
          //   this.policies = this.policyser.getFilteredPolicies(this.policies, this.pageName);

          //   if (this.policies.length > 0) {
          //     this.selectedPolicy = this.policies[0].policyNumber;
          //     this.policyNumber.emit(this.policies[0]);
          //   }
          // }
          if (this.policies?.length > 0) {
            this.policies = this.policyser.getFilteredPolicies(this.policies, this.pageName);

            if (this.policies.length > 0) {
              this.selectedPolicy = this.policies[0].policyNumber;
              this.policyNumber.emit(this.policies[0]);
            } else {
              if (this.preLogin == 'pre') {
                this.displayPopupComponent.showPopUp(
                  "policy is not eligible.",
                  () => {
                    this.routeParamsService.redirectToHome()
                  }
                )
              } else {

              }
              // this.displayPopupComponent.showPopUp(
              //   "policy is not eligible.",

              //   this.routeParamsService.redirectToHome()

              // );
            }
          }

        }
      });
  }

  // getdetailsmobile() {
  //   this.apiservice.getUserDetailsMobileNew(this.policyData.dob, this.policyData.mobileNumber)
  //     .then(async (response: any) => {
  //       if (response?.status === 1) {
  //         console.log('response.otherData', response);
  //         let data = response?.otherData;
  //         // Response in data EMAILID,HOLDERPERSONDOB,POLICYRISKCOMMENCEMENTDATE,POLICYSTATUS,PREMIUMFUP
  //         // const policyNumbers = response.otherData.map(
  //         //   (item: any) => item.POLICYNUMBER
  //         // );
  //         this.policies = [];
  //         for (let policy = 0; policy < data.length; policy++) {
  //           //Assign PolicyDetails to variables.
  //           let policyNumber = data[policy].POLICYNUMBER;
  //           let unpaidPremium = data[policy].PREMIUMFUP;
  //           let productName = data[policy].PRODUCTNAME;
  //           let DOB = data[policy].HOLDERPERSONDOB;
  //           let customerID = data[policy].HOLDERID;
  //           let customerEmail = data[policy].EMAILID;
  //           let frequency = data[policy].FREQUENCY;
  //           let premiumAmount = data[policy].PREMIUMAMOUNT;
  //           let policyProposalNumber = data[policy].POLICYPROPOSALNUMBER;
  //           let status = data[policy].STATUS;
  //           let policyType = data[policy].POLICYTYPE;
  //           let policyIssueDate = data[policy].POLICYISSUEDATE;
  //           policyIssueDate =
  //             policyIssueDate == undefined ? "" : policyIssueDate;
  //           let policySumAssured = data[policy].POLICYSUMASSURED;
  //           let policySubType = data[policy].POLICYTYPESUB;
  //           policySubType = policySubType == undefined ? "" : policySubType;
  //           let policyuin = data[policy].UIN;
  //           policyuin == undefined ? "" : policyuin;

  //           this.policies.push({
  //             policyNumber,
  //             unpaidPremium,
  //             productName,
  //             DOB,
  //             customerID,
  //             customerEmail,
  //             frequency,
  //             premiumAmount,
  //             status,
  //             policyType,
  //             policyIssueDate,
  //             policyProposalNumber,
  //             policySumAssured,
  //             policySubType,
  //             policyuin,
  //           });
  //         }

  //         // for (const policyNo of policyNumbers) {
  //         //   try {
  //         //     let obj = {policyNumber: policyNo}
  //         //     this.policies.push(obj);
  //         //   } catch (error) {
  //         //     console.error(`Error loading policy ${policyNo}`, error);
  //         //   }
  //         // }

  //         this.showPolicyDropdown = true;
  //         console.log('policices', this.policies);
  //         //           if (this.policies?.length > 0) {
  //         //             
  //         //             // this.getFilteredPolicies(this.policies, this.pageName)
  //         // this.policies = this.getFilteredPolicies(this.policies, this.pageName);

  //         //             this.selectedPolicy = this.policies[0].policyNumber;
  //         //             this.policyNumber.emit(this.policies[0]);
  //         //           }
  //         if (this.policies?.length > 0) {
  //           this.policies = this.policyser.getFilteredPolicies(this.policies, this.pageName);

  //           if (this.policies.length > 0) {
  //             this.selectedPolicy = this.policies[0].policyNumber;
  //             this.policyNumber.emit(this.policies[0]);
  //           }
  //         }

  //       }
  //     });
  // }

  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, this.loginType)
      .then((policies: any) => {
        this.policies = policies;
        this.showPolicyDropdown = false;
        if (this.policies?.length > 0) {
          

          if(this.particularpolicy){
            let selectedPolicy=this.policies.filter(val=>val.policyNumber==this.particularpolicy);
            console.log('selectedPolicy',selectedPolicy);
            this.selectedPolicy = selectedPolicy[0].policyNumber;
             this.policyNumber.emit(selectedPolicy[0]);
          }else{
            this.selectedPolicy = this.policies[0].policyNumber;
                      this.policyNumber.emit(this.policies[0]);

          }
        } else {
          this.noPolicyFound.emit(false);
          this.displayPopupComponent.showPopUp("No Policies found.", () => this.router.navigate(['post/home']));
        }
        // if(!this.policyService.LapsePolicyfound){
        //   this.displayPopupComponent.showPopUp("No Lapsed Policies found.");
        // }
        console.log('policices', this.policies);
      });
  }

  selectPolicy(policy: any) {
    console.log("selectPolicy",policy);
    
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber.emit(policy);
    this.apiservice.showyesNoswitch = false
  }

  onPolicyChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.selectPolicy(this.policies[select.selectedIndex]);
  }
}