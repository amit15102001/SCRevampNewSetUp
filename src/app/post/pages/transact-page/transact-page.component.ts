import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';

@Component({
  selector: 'app-transact-page',
  standalone: false,
  templateUrl: './transact-page.component.html',
  styleUrl: './transact-page.component.scss',
})
export class TransactPageComponent {
  showAllDownloads = false;
  showAllTracks = false;
  showAllMYP = false;
  showAllRP = false;
  showAllkyc = false;
  showAllVDetail = false;
  favouriteList: any[] = [];
  maxFav = 6;
  mobileNo: any;
  isEditFav: boolean = true;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  mostAccessed = [
    // {
    //   label: 'Pay Premium',
    //   icon: 'assets/images/purse.png',
    //   route: 'pay-renewal',
    // },
    // {
    //   label: 'Set Auto Debit',
    //   icon: 'assets/images/coins.png',
    //   route: 'set-auto-pay',
    // },
    // {
    //   label: 'Online Revival',
    //   icon: 'assets/images/online.png',
    //   route: 'online-revival-quotation',
    // },
    // {
    //   label: 'Life Certificate (COE)',
    //   icon: 'assets/images/coe.svg',
    //   route: 'certificate-of-existence',
    // },
    // {
    //   icon: 'assets/images/unit.png',
    //   label: 'Loan Repayment',
    //   route: 'loan-repayment',
    // },
    // {
    //   label: 'Frequency Change',
    //   icon: 'assets/images/receipt.png',
    //   route: 'update-frequency',
    // },
    // { label: 'Premium Receipt', icon: 'assets/images/receipt.png', route: 'receipt-download' },
    // {
    //   label: 'Update Preferred hit date',
    //   icon: 'assets/images/debit.png',
    //   route: 'update-debit-date',
    // },
    // {
    //   label: 'Bonus Details',
    //   icon: 'assets/images/bonus.png',
    //   route: 'bonus-details',
    // },
    // {
    //   label: 'Fund Value',
    //   icon: 'assets/images/fund.png',
    //   route: 'fund-value',
    // },
    // { label: 'Claim Tracker', icon: 'assets/images/purse.png', route: 'claim-tracker' },
    // {
    //   label: 'Partial Withdrawal Quote',
    //   icon: 'assets/images/withdraw.png',
    //   route: 'partial-withdrawal-quote',
    // },
    // {
    //   label: 'De-activate Auto Debit',
    //   icon: 'assets/images/autoDebit.png',
    //   route: 'deactivate-auto-pay',
    // },
    // {
    //   label: 'Fund Switch',
    //   icon: 'assets/images/switch.png',
    //   route: 'fund-switch',
    // },
    // {
    //   label: 'Payment History',
    //   icon: 'assets/images/clock.svg',
    //   route: 'payment-history',
    // },
    // {
    //   label: 'Loan Quote',
    //   icon: 'assets/images/loan.png',
    //   route: 'loan-quote',
    // },
    // {
    //   label: 'Unclaimed Details',
    //   icon: 'assets/images/quote.png',
    //   route: 'unclaimed-details',
    // },
    // {
    //   label: 'Premium Paid Certificate',
    //   icon: 'assets/images/quote.png',
    //   route: 'premium-certificate',
    // },
    // { label: 'Unit Statement', icon: 'assets/images/quote.png', route: 'unit-statement' },
    // {
    //   label: 'Fund Redirection',
    //   icon: 'assets/images/switch.png',
    //   route: 'fund-redirection',
    // },
    // {
    //   label: 'Lapsed Terminated refunded',
    //   icon: 'assets/images/clock.svg',
    //   route: 'LTR-request',
    // },
    // {
    //   label: 'ABR-Rider',
    //   icon: 'assets/images/clock.svg',
    //   route: 'abr-rider',
    // },
    // {
    //   label: 'ABR-Rider-Status',
    //   icon: 'assets/images/clock.svg',
    //   route: 'abr-rider/abr-status',
    // },
    //  {
    //   label: 'Avail Policy Loan',
    //   icon: 'assets/images/clock.svg',
    //   route: 'policy-loan',
    // },
    //    {
    //   icon: 'assets/images/unit.png',
    //   label: 'Online Loan Repayment',
    //   route: 'loan-repayment',
    // },
  ];

  kyclist = [
    {
      label: 'Update <br>Contact Details',
      icon: 'assets/updated-icons/icons_Mobile number update.svg',
      route: 'update-contact-details',
    },
    {
      label: 'Update <br>Email ID',
      icon: 'assets/updated-icons/Update Email ID.svg',
      route: 'update-email',
    },
    {
      label: 'Update <br>Bank',
      icon: 'assets/updated-icons/Update Bank Account.svg',
      route: 'update-bank-account',
    },
    {
      label: 'Update <br>Address',
      icon: 'assets/updated-icons/Update Address.svg',
      // icon: 'assets/images/AddressBook.svg',
      route: 'address-list',
    },
    {
      label: 'Update<br> PAN',
      icon: 'assets/updated-icons/Update PAN.svg',
      route: 'update-pan',
    },
  ];

  downloadlist = [
    {
      label: 'Premium<br> Certificate',
      // icon: 'assets/images/certificate.png',
      icon: 'assets/updated-icons/Premium Paid certificate.svg',
      route: 'premium-certificate',
    },
    {
      label: 'Renewal<br> Receipt',
      // icon: 'assets/images/quote.png',
      icon: 'assets/updated-icons/Renewal premium receipt.svg',
      route: 'renewal-premium-receipt',
    },
    {
      label: 'Policy<br> Document',
      // icon: 'assets/images/quote.png',
      icon: 'assets/updated-icons/Policy document.svg',
      route: 'policy-document',
    },
    {
      label: 'Payment<br> Confirmation',
      // icon: 'assets/images/certificate.png',
      icon: 'assets/updated-icons/Premium payment acknowledgement.svg',
      route: 'acknowledgement',
    },
    {
      label: 'Fund <br>Statement',
      // icon: 'assets/images/quote.png',
      icon: 'assets/updated-icons/Unit Statement.svg',
      route: 'unit-statement',
    },

    {
      label: 'TDS<br> Certificate',
      // icon: 'assets/images/quote.png',
      icon: 'assets/updated-icons/TDS certificate.svg',
      route: 'tds-certificate',
    },
  ];

  trackList = [
    {
      label: 'Service <br>Tracker',
      icon: 'assets/updated-icons/Track your service request.svg',
      route: 'track-your-service-request',
    },
    {
      label: 'Payout <br>Schedule',
      icon: 'assets/updated-icons/Benefit Schedule.svg',
      disabled: true,
    },
    {
      label: 'Loan<br> Tracker',
      icon: 'assets/updated-icons/track loan.svg',
      route: 'policy-loan/track-policy-loan',
    },
    {
      label: 'Track<br> Rider',
      icon: 'assets/updated-icons/Track ABR.svg',
      route: 'abr-rider/abr-status',
    },
    {
      label: 'Proposal<br> Tracker',
      // icon: 'assets/images/switch.png',
      icon: 'assets/updated-icons/Proposal tracker.svg',
      route: 'proposal-list',
    },
    {
      label: 'Claims<br> Tracker',
      icon: 'assets/updated-icons/Claim tracker_option 1.svg',
      route: 'claim-tracker',
    },
  ];

  ViewDetailsDownload = [
    {
      label: 'Fund <br>Value',
      icon: 'assets/updated-icons/Fund value.svg',
      route: 'fund-value',
    },
    {
      label: 'View<br> Bonus',
      icon: 'assets/updated-icons/Bonus Details.svg',
      // icon: 'assets/images/bonus.png',
      route: 'bonus-details',
    },
    {
      label: 'Payment <br>History',
      icon: 'assets/updated-icons/payment History-2.svg',
      route: 'payment-history',
    },
    {
      label: 'Loan<br> Quote',
      icon: 'assets/updated-icons/Loan Quote.svg',
      // icon: 'assets/images/loan.png',
      route: 'loan-quote',
    },
    {
      label: 'Unclaimed <br>Amount',
      icon: 'assets/updated-icons/Unclaimed details.svg',
      route: 'unclaimed-details',
    },
    {
      label: 'Partial <br>Withdrawal Quote',
      icon: 'assets/updated-icons/Partial Withdrawal.svg',
      route: 'partial-withdrawal-quote',
    },
    {
      label: 'Generate <br>Surrender Quote',
      icon: 'assets/updated-icons/SurrenderQuoteFinal.svg',
      route: 'surrender-quote',
    }
  ];

  mypList = [
    {
      label: 'Fund<br> Switch',
      // icon: 'assets/images/switch.png',
      icon: 'assets/updated-icons/Fund switch.svg',
      route: 'fund-switch',
    },
    {
      label: 'Fund <br>Redirection',
      icon: 'assets/updated-icons/Fund Redirection.svg',
      route: 'fund-redirection',
    },
    {
      label: 'Frequency<br> Change',
      icon: 'assets/updated-icons/Frequency Change.svg',
      // icon: 'assets/images/receipt.png',
      route: 'update-frequency',
    },

    {
      label: 'Lapse <br>Refund',
      icon: 'assets/updated-icons/Lapse Termination Refund.svg',
      // icon: 'assets/images/clock.svg',
      route: 'LTR-request',
    },
    {
      label: 'Life<br> Certificate',
      icon: 'assets/updated-icons/Life certificate.svg',
      // icon: 'assets/images/coe.svg',
      route: 'certificate-of-existence',
    },
    {
      label: 'Update <br>Nominee',
      icon: 'assets/updated-icons/Nominee Change.svg',
      // icon: 'assets/images/clock.svg',
      route: 'nominee-details',
    },
    {
      label: 'Apply <br>For Rider',
      icon: 'assets/updated-icons/ABR Rider.svg',
      route: 'abr-rider',
    },
    {
      label: 'Avail <br>Policy Loan',
      icon: 'assets/updated-icons/Avail policy Loan.svg',
      route: 'policy-loan',
    },
    {
      icon: 'assets/updated-icons/Online loan repayment.svg',
      label: 'Loan <br>Repayment',
      route: 'loan-repayment',
    },
  ];

  rpList = [
    {
      label: 'Pay<br> Premium',
      icon: 'assets/updated-icons/Premium paying_post login option.svg',
      route: 'pay-renewal',
    },
    {
      label: 'Update <br>Debit Date',
      icon: 'assets/updated-icons/Update Preferred hit date.svg',
      route: 'update-debit-date',
    },
    {
      label: 'Online<br> Revival',
      icon: 'assets/updated-icons/Online revival.svg',
      route: 'online-revival-quotation',
    },
    {
      label: 'Set<br> Auto Debit',
      icon: 'assets/updated-icons/Set Auto debit.svg',
      route: 'set-auto-pay',
    },
    {
      label: 'Deactivate<br> Mandate',
      icon: 'assets/updated-icons/Deactivate Auto debit.svg',
      route: 'deactivate-auto-pay',
    },
    {
      label: 'Premium<br> Holiday',
      icon: 'assets/updated-icons/Premium Holiday.svg',
      route: 'premium-holiday',
    },
  ];

  constructor(
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private activatedRoute: ActivatedRoute,
  ) { }

  // navigate(path: string) {
  //   // this.router.navigate(['postLogin', path]);
  //   this.router.navigateByUrl(`/post/${path}`)
  // }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      const queryParamsData = params['edit'];
      this.isEditFav = queryParamsData == 'true' ? true : false;
    });
    this.mobileNo = this.sessionStorageService.getCustomerMobile();
    this.loadFavourites();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (history.state?.data) {
        const section = history.state?.data?.label;
        this.scrollTo(section);
      }
    }, 0);
  }

  scrollTo(sectionId: string): void {
    const element = document.getElementById(`${sectionId}`);
    console.log(element);
    if (!element) return;
    const yOffset = -120;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    const currentState = { ...history.state };
    delete currentState.data;
    history.replaceState(currentState, '');
  }

  isFavourite(item: any): boolean {
    return this.favouriteList.some(
      (fav) => this.getHeartId(fav.label) === this.getHeartId(item.label),
    );
  }

  toggleFavourite(item: any, event: any) {
    event.stopPropagation();
    const exists = this.isFavourite(item);
    if (!exists) {
      if (this.favouriteList.length >= this.maxFav) {
        this.displayPopUpComponent?.showPopUp(
          "Maximum six services can be added to favourites. Unselect any service from Quick Links to add new."
        );
        return;
      }
      this.favouriteList.push(item);
    } else {
      this.favouriteList = this.favouriteList.filter(
        (fav) => this.getHeartId(fav.label) !== this.getHeartId(item.label),
      );
    }
    this.saveFavourites();
  }

  saveFavourites() {
    let data: any = localStorage.getItem('quickLinksServices');
    try {
      data = data ? JSON.parse(data) : {};
    } catch {
      data = {};
    }
    data[this.mobileNo] = this.favouriteList;
    localStorage.setItem('quickLinksServices', JSON.stringify(data));
  }

  // loadFavourites() {
  //   let data: any = localStorage.getItem('quickLinksServices');

  //   try {
  //     data = data ? JSON.parse(data) : {};
  //   } catch {
  //     data = {};
  //   }

  //   this.favouriteList = data[this.mobileNo] || [];
  // }
  loadFavourites() {

    const defaultQuickLinks = [
      {
        label: "Payment <br>History",
        icon: "assets/updated-icons/payment History-2.svg",
        route: "payment-history"
      },
      {
        label: "Frequency<br> Change",
        icon: "assets/updated-icons/Frequency Change.svg",
        route: "update-frequency"
      },
      {
        label: "Update<br> PAN",
        icon: "assets/updated-icons/Update PAN.svg",
        route: "update-pan"
      },
      {
        label: "Renewal<br> Receipt",
        icon: "assets/updated-icons/Renewal premium receipt.svg",
        route: "renewal-premium-receipt"
      }
    ];

    let data: any = localStorage.getItem("quickLinksServices");

    try {
      data = data ? JSON.parse(data) : {};
    } catch {
      data = {};
    }

    const isDefaultAdded = localStorage.getItem("isDefaultQuickLinksAdded");

    // First time only
    if (
      !isDefaultAdded &&
      !data[this.mobileNo]
    ) {

      data[this.mobileNo] = defaultQuickLinks;

      localStorage.setItem(
        "quickLinksServices",
        JSON.stringify(data)
      );

      localStorage.setItem(
        "isDefaultQuickLinksAdded",
        "true"
      );
    }

    // if user removed all favourites
    // then keep empty array
    this.favouriteList = data[this.mobileNo] || [];
  }

  getHeartId(text: string) {
    return text?.replaceAll(' ', '').toLowerCase();
  }

  navigate(path?: string) {
    if (!path) return; // prevents undefined navigation
    this.router.navigateByUrl(`/post/${path}`);
  }

  get visibleDownloads() {
    return this.showAllDownloads
      ? this.downloadlist
      : this.downloadlist.slice(0, 4);
  }

  toggleVDetails() {
    this.showAllVDetail = !this.showAllVDetail;
  }

  toggleDownloads() {
    this.showAllDownloads = !this.showAllDownloads;
  }

  toggleTracks() {
    this.showAllTracks = !this.showAllTracks;
  }

  toggleMYP() {
    this.showAllMYP = !this.showAllMYP;
  }

  toggleRenewalP() {
    this.showAllRP = !this.showAllRP;
  }
  togglekyc() {
    this.showAllkyc = !this.showAllkyc;
  }
}
