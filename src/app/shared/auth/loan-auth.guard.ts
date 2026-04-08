// 
import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  RouterStateSnapshot,
} from "@angular/router";

import { Observable } from "rxjs/internal/Observable";
import { LoanDataModel } from "../services/loan-data/loan-data-model";
import { UpdateBankAccountComponent } from "../../policy-loan/update-bank-account/update-bank-account.component";
import { WitnessDetailsComponent } from "../../policy-loan/witness-details/witness-details.component";
import { PolicyLoanDocumentComponent } from "../../policy-loan/policy-loan-document/policy-loan-document.component";
import { LoanDataService } from "../services/loan-data/loan-data.service";

@Injectable({
  providedIn: "root",
})
export class loanAuthGuard implements CanActivate {
  constructor(private LoanDataService: LoanDataService) {}
  loanObj: LoanDataModel;

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<boolean> | Promise<boolean> | boolean {
    const component = next.component;

    this.LoanDataService.loanData$.subscribe((data) => {
      this.loanObj = data;
    });
    if (
      component === UpdateBankAccountComponent &&
      !this.loanObj.loanDetails?.isValid
    ) {
      return false;
    } else if (
      component === WitnessDetailsComponent &&
      !this.loanObj.bankDetails?.isValid
    ) {
      return false;
    } else if (
      component === PolicyLoanDocumentComponent &&
      !this.loanObj.witnessDetails?.isValid
    ) {
      return false;
    } 
    // else if (
    //   component === ProteanEsignComponent &&
    //   !this.loanObj.isPolicyHolderSignied?.isValid
    // ) {
    //   return false;
    // }
    return true;
  }
}
