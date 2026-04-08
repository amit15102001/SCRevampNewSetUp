import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router, ActivatedRoute,Event, Scroll } from '@angular/router';
import { filter, distinctUntilChanged } from 'rxjs';
import { AuthService } from '../../shared/auth/auth.service';
import { KeyWordSearchService } from '../../shared/services/keyWordSearch/key-word-search.service';
import { LoanDataService } from '../../shared/services/loan-data/loan-data.service';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { LoanDataModel } from '../../shared/services/loan-data/loan-data-model';

@Component({
  selector: 'app-header-tag',
  standalone: false,
  templateUrl: './header-tag.component.html',
  styleUrl: './header-tag.component.scss',
})
export class HeaderTagComponent implements OnInit {

  showHeader: boolean = false;

  @Input() id: number = 1;
  @Output() seledtedId = new EventEmitter<number>();

  loanObj: LoanDataModel;

  constructor(
    private router: Router,
    private data: AuthService,
    private loanDataService: LoanDataService,
    private keywordSearches: KeyWordSearchService,
    private apiService: ApiServiceService,
    private route: ActivatedRoute
  ) {

    router.events
      .pipe(
        filter((e: Event): e is Scroll => e instanceof Scroll),
        distinctUntilChanged()
      )
      .subscribe((e: any) => {
        this.getRoute(e.routerEvent.url);
      });
  }

  ngOnInit(): void {

    this.loanDataService.loanData$.subscribe(data => {
      this.loanObj = data;
    });

    // initial route load
    this.getRoute(this.router.url);
  }

  getStepperClass() {
  if (this.loanObj?.isPolicyHolderSignied?.isPHSigned) {
    return 'step-4';
  }
  if (this.loanObj?.witnessDetails?.isValid) {
    return 'step-3';
  }
  if (this.loanObj?.bankDetails?.isValid) {
    return 'step-2';
  }
  if (this.loanObj?.loanDetails?.isValid) {
    return 'step-1';
  }
  return 'step-0';
}
  getRoute(url: any) {

    let endRoute: string;

    if (url.includes("?")) {
      url = url.substr(0, url.toString().indexOf("?"));
    }

    let words = url.split("/");
    endRoute = words[words.length - 1];
    endRoute = endRoute.replaceAll("-", "_");

    switch (endRoute) {

      case 'policy_loan':
        this.id = 1;
        this.showHeader = true;
        break;

      case 'update_bank_account':
        this.id = 2;
        this.showHeader = true;
        break;

      case 'witness_details':
        this.id = 3;
        this.showHeader = true;
        break;

      case 'policy_loan_document':
        this.id = 4;
        this.showHeader = true;
        break;

      case 'track_policy_loan':
        this.showHeader = false;
        break;

      default:
        this.showHeader = false;
        break;
    }
  }

  changeScreen(screen: number) {

    switch (screen) {

      case 1:
        if (this.apiService.FromCampaign) {
          this.router.navigate(['/campaign/policy-loan']);
        } else {
          this.router.navigate(['/post/policy-loan']);
        }
        break;

      case 2:
        if (this.apiService.FromCampaign) {
          this.router.navigate(['/campaign/policy-loan/update-bank-account']);
        } else {
          this.router.navigate(['/post/policy-loan/update-bank-account']);
        }
        break;

      case 3:
        if (this.apiService.FromCampaign) {
          this.router.navigate(['/campaign/policy-loan/witness-details']);
        } else {
          this.router.navigate(['/post/policy-loan/witness-details']);
        }
        break;

      case 4:
        if (this.apiService.FromCampaign) {
          this.router.navigate(['/campaign/policy-loan/policy-loan-document']);
        } else {
          this.router.navigate(['/post/policy-loan/policy-loan-document']);
        }
        break;

      default:
        break;
    }
  }

}