import { ChangeDetectorRef, Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';
import { FundValuedetailsService } from '../fund-details/fund-valuedeatils.service';
import { PolicyService } from '../../services/user-policies/policy.service';
import { BonusDetailsService } from './bouns-details.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../app-string/string-constant.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bonus-details-s',
  standalone: false,
  templateUrl: './bonus-details-s.component.html',
  styleUrl: './bonus-details-s.component.scss',
})
export class BonusDetailsSComponent {
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

  @Input() loginType: any
  @Input() inputData: any;

  POLICYNUMBER: any;
  pageName: string = "";
  bonusData: any = {
    isBonusAvailable: false,
    data: [],
  };
  policies: any;
  selectedPolicy: any;
  totalAccumulatedBonus: any;

  constructor(
    private policyIndicatorService: PolicyIndicatorService,
    private bonusDetailsService: BonusDetailsService,
    private policyService: PolicyService,
    private stringConstantService: StringConstantService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) { }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputData']?.currentValue) {
      console.log(this.inputData, 'inputData')
      // this.POLICYNUMBER = sessionStorage.getItem('loginBy')
      // if (this.loginType == 'pre') {
      this.POLICYNUMBER = this.inputData.policyNumber;
      // }
      // this.getPoliciesNew()
      this.fetchBonusDetails()
    }
  }

  ngOnInit(): void {

    // this.getPoliciesNew()
    // this.fetchBonusDetails()
  }

  // getPoliciesNewOLD() {
  //   this.policyService
  //     .getAllPolicies(this.pageName, this.loginType)
  //     .then((policies: any) => {
  //       this.policies = policies;
  //       console.log('the data of policies are', this.policies)

  //     })

  //     .catch((err) => { });
  // }


  // onPolicySelect(policy: any) {
  //   this.selectedPolicy = policy.policyNumber;
  //   this.POLICYNUMBER = policy.policyNumber;
  //   this.fetchBonusDetails();
  // }

  // getPoliciesNew() {
  //   this.policyService.getAllPolicies(this.pageName, this.loginType)
  //     .then((policies: any) => {
  //       this.policies = policies;

  //       if (this.policies?.length > 0) {
  //         this.selectedPolicy = this.policies[0].policyNumber; //  make first active
  //         this.fetchBonusDetails(); // fetch first policy’s data
  //       }
  //     });
  // }


  // fetchBonusDetailsOLD() {
  //   this.bonusDetailsService
  //     .getBonusStatement(this.POLICYNUMBER, this.loginType)
  //     .then((response: any) => {
  //       if (response == 0) {
  //         // failure
  //         // this.BonusDetailResponse.emit(response);
  //         this.bonusData = {
  //           // reset state
  //           isBonusAvailable: false,
  //           data: [],
  //         };


  //       } else if (response?.length > 0) {
  //         // success- bonus found
  //         this.bonusData = {
  //           // assign new state
  //           isBonusAvailable: true,
  //           data: response,
  //         };
  //       } else {
  //         this.bonusData = {
  //           // failure- reset state
  //           isBonusAvailable: false,
  //           data: [],
  //         };

  //       }
  //     });
  // }

  fetchBonusDetails() {
    console.log(this.POLICYNUMBER, this.loginType, 'this.POLICYNUMBER, this.loginType')
    this.bonusDetailsService
      .getBonusStatement(this.POLICYNUMBER, this.loginType)
      .then((response: any) => {

        if (response === 0) {
          this.bonusData = { isBonusAvailable: false, data: [] };
          this.totalAccumulatedBonus = 0;

          if (this.pageName !== "policyDetails") {
            this.displayPopUpComponent?.showPopUp(
              this.stringConstantService.noBonusAvailable,
              // () => this.router.navigate(['postLogin/home'])
            );
          }

        }
        // else if (response?.length > 0) {

        //   this.bonusData = {
        //     isBonusAvailable: true,
        //     data: response,
        //   };

        //   this.totalAccumulatedBonus = response.reduce(
        //     (sum: number, item: any) => sum + Number(item.BONUS),
        //     0
        //   );

        // }

        else if (response?.length > 0) {

          // 🔹 Sort by FINANCIALYEAR (latest first)
          const sortedResponse = response.sort((a: any, b: any) => {
            const startYearA = Number(a.FINANCIALYEAR.split('-')[0]);
            const startYearB = Number(b.FINANCIALYEAR.split('-')[0]);
            return startYearB - startYearA;
          });

          this.bonusData = {
            isBonusAvailable: true,
            data: sortedResponse,
          };

          this.totalAccumulatedBonus = sortedResponse.reduce(
            (sum: number, item: any) => sum + Number(item.BONUS),
            0
          );
        }

        else {
          this.bonusData = { isBonusAvailable: false, data: [] };
          this.totalAccumulatedBonus = 0;

          if (this.pageName !== "policyDetails") {
            this.displayPopUpComponent?.showPopUp(
              this.stringConstantService.technicalFailureMsg,
              () => this.router.navigate(['post/home'])
            );
            this.cdr.detectChanges();
          }
        }
      });
  }


}