import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { Router } from '@angular/router';
import { FundSwitchServiceService } from '../../fund-switch/fund-switch-service.service';
import { LocalStorageService } from '../../../services/web-storage/local-storage.service';
import { PolicyIndicatorService } from '../../../services/policy-indicator/policy-indicator.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { PolicyService } from '../../../services/user-policies/policy.service';

@Component({
  selector: 'app-nominee-card',
  standalone: false,
  templateUrl: './nominee-card.component.html',
  styleUrl: './nominee-card.component.scss',
})
export class NomineeCardComponent {
  @Input() loginType: any;
  @Input() policySelected: any;
  @Input() otp: any;
  @Input() custId: any;
  @Input() policyWiseNomineeAppointees: any;
  @Input() policyDetailsCamp: any;
  @Output() showForm = new EventEmitter();
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  policyDetails: any;
  isPolicyLapsed: boolean;
  isIndigoPolicy: boolean;
  isExpanded: boolean=false;
  allPolicyDetails: any;
    constructor(
    private route: Router,
    private fundSwitchService: FundSwitchServiceService,
    private LocalStorageService: LocalStorageService,
    private policyIndicatorService: PolicyIndicatorService,
    private sessionStorageService: SessionStorageService,
    private policyService: PolicyService,
    private routerParamService: RouteParamsService,
  ) {}

  
  ngOnInit() {
    console.log(this.policyWiseNomineeAppointees,"here in child")
    console.log(this.policySelected)
    console.log(this.policyWiseNomineeAppointees[this.policySelected]?.nominees)
    if (this.loginType == "open") {
      this.policyDetails = [this.policyDetailsCamp];
    } else {
      this.policyDetails = this.sessionStorageService.getUserPolicies();
    }
    this.getPolicis();
    if (this.isNomineeUpdatedin24hrs()) {
      this.displayPopUpComponent.showPopUp(
        "New Nomination changes will reflected in Smart Care after 24 hrs.",
      );
      return;
    }
  }

  getPolicis() {
    this.policyService
      .getAllPolicies("nominee", this.loginType)
      .then((policies: any) => {
        let policyNos = policies;
        if (policyNos == 0) {
          this.displayPopUpComponent.showPopUp(
            "No policy is eligible for Nominee change",
            this.routerParamService.redirectToHome,
          );
        }
      })
      .catch((err: any) => {
        console.log("Error :-", err);
      });
  }

  toggleContent(): void {
    this.isExpanded = !this.isExpanded;
  }

  isRestrictedPolicy(policyNumber: string): boolean {
    const restrictedCodes = ["1W", "1P", "51", "07", "17", "30", "43"];
    return restrictedCodes.some((code) => policyNumber.startsWith(code));
  }

  isPolicyIndigo() {
    this.policyIndicatorService
      .isIndigoPolicy(this.policySelected, this.loginType)
      .then((response: any) => {
        this.isIndigoPolicy = response;
      });
    return this.isIndigoPolicy;
  }

  isNomineeUpdatedin24hrs(): boolean {
    const lastUpdateTimestamp: any =
      this.LocalStorageService.getLastNomineeUpdateTimestamp();
    if (lastUpdateTimestamp != undefined && lastUpdateTimestamp != null) {
      if (lastUpdateTimestamp.length >= 1) {
        for (let i = 0; i < lastUpdateTimestamp.length; i++) {
          if (lastUpdateTimestamp[i].policy == this.policySelected) {
            const currentTime = Date.now();
            const timeElapsed =
              currentTime - lastUpdateTimestamp[i].lastUpdatedTime;
            const hoursElapsed = timeElapsed / (1000 * 60 * 60);
            if (hoursElapsed <= 24) {
              return true;
            }
          }
        }
        return false;
      }
    }
    return false;
  }

  async isIndividualPolicy(policyNo: any): Promise<boolean> {
    let isIndividual: boolean = false;
    for (let i = 0; i < this.policyDetails.length; i++) {
      if (this.policyDetails[i].policyNumber == policyNo) {
        isIndividual =
          this.policyDetails[i].policycategory === "Individual" ? true : false;
      }
    }
    return isIndividual;
  }

  updateNominee() {
    if (this.policySelected == "" || this.policySelected == undefined) {
      this.displayPopUpComponent.showPopUp("Unable to update Nominee");
      return;
    } else if (this.isNomineeUpdatedin24hrs()) {
      this.displayPopUpComponent.showPopUp(
        "New Nomination change can be requested only after 24 hours.",
      );
      return;
    } else if (this.isRestrictedPolicy(this.policySelected)) {
      this.displayPopUpComponent.showPopUp(
        "Hi, Apologies that your policy not eligible for digital nomination process. Please approach nearest SBI Life Branch for further details.",
      );

      return;
    } else if (!this.isIndividualPolicy(this.policySelected)) {
      this.displayPopUpComponent.showPopUp(
        "Hi, Apologies that your policy not eligible for digital nomination process. Please approach nearest SBI Life Branch for further details.",
      );
      return;
    } else if (this.isPolicyIndigo()) {
      this.displayPopUpComponent.showPopUp(
        "Hi, Apologies that your policy not eligible for digital nomination process. Please approach nearest SBI Life Branch for further details.",
      );
      return;
    } else {
      this.fundSwitchService
        .checkAssignee(this.policySelected, this.loginType)
        .then(
          (response: any) => {
            if (response == "YES") {
              this.displayPopUpComponent.showPopUp(
                "We will not be able to update nominee is your policy as you policy is currently Assigned. Please approach nearest SBI Life Branch for further details.",
              );
            } else {
              if (this.loginType == "post") {
                this.route.navigate([`post/update-nominee`], {
                  queryParams: {
                    policyNumber: this.policySelected,
                  },
                });
              } else {
                this.route.navigate([`campaign/update-nominee`], {
                  queryParams: {
                    policyNumber: this.policySelected,
                    custId: this.custId,
                    loginType: this.loginType,
                    otp: this.otp,
                  },
                });
                // this.showForm.emit(true)
              }
            }
          },
          (err: any) => {
            console.log("Error", err);
          },
        );
    }
  }
}
