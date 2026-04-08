import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { BasePreComponent } from '../base-pre/base-pre.component';

@Component({
  selector: 'app-homepage',
  standalone: false,
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss',
})
export class HomepageComponent extends BasePreComponent {

  showAllDownloads = false;
  showAllRnp = false;
  showAlltracker = false;
  showAllclaimSupport = false;
  showAllproductSupport = false;
  showAllQuicklinks: boolean = false;
  paddingTop: number = 0
  marqueeMessage = "";

  quickAccessItems = [
    {
      icon: 'assets/images/QCWALLET.svg',
      label: 'Pay <br> Premium',
      route: '/pay-renewal',
    },
    {
      icon: 'assets/updated-icons/Set Auto debit.svg',
      label: 'Set Auto <br> Debit',
      route: '/set-auto-debit',
    },
    {
      icon: 'assets/images/QCCOE.svg',
      label: 'Loan<br>Repayment',
      route: '/online-loan-repayment',
    },
    {
      icon: 'assets/updated-icons/Life certificate.svg',
      // icon: 'assets/images/QCCOE.svg',
      label: 'Life Certificate',
      route: '/certificate-of-existence',
    },
    {
      icon: 'assets/updated-icons/Online revival.svg',
      label: 'Online Revival',
      route: '/campaign/online-revival',
    },
  ];

  downloads = [
    // {
    //   icon: 'assets/images/receipt.png',
    //   label: 'Premium Receipt',
    //   route: '/premium-receipt',
    // },
    {
      icon: 'assets/updated-icons/Renewal premium receipt.svg',
      // icon: 'assets/images/unit.png',
      label: 'Renewal Receipt',
      route: '/renewal-premium-receipt',
    },
    {
      icon: 'assets/updated-icons/Premium Paid certificate.svg',
      // icon: 'assets/images/certificate.png',
      label: 'Premium Certificate',
      route: '/premium-certificate',
    },
    {
      icon: 'assets/updated-icons/Unit Statement.svg',
      // icon: 'assets/images/unit.png',
      label: 'Fund Statement',
      route: '/unit-statement',
    },
    {
      icon: 'assets/updated-icons/Policy document.svg',
      // icon: 'assets/images/unit.png',
      label: 'Policy Document',
      route: '/policy-document',
    },
    {
      icon: 'assets/updated-icons/TDS certificate.svg',
      // icon: 'assets/images/unit.png',
      label: 'TDS Certificate',
      route: '/tds-certificate',
    },



    // {
    //   icon: 'assets/images/docs.svg',
    //   label: 'Bonus Statement',
    //   route: '/bonus-statement',
    // },

    {
      icon: 'assets/updated-icons/Premium payment acknowledgement.svg',
      // icon: 'assets/images/certificate.png',
      label: 'Payment Confirmation',
      route: '/acknowledgement',
    },

  ];

  tracker = [
    {
      icon: 'assets/updated-icons/Proposal tracker.svg',
      // icon: 'assets/images/switch.png',
      label: 'Proposal Tracker',
      routerLink: '/proposal-tracker',
    },
    {
      icon: 'assets/updated-icons/track loan.svg',
      label: 'Loan Tracker',
      routerLink: '/track-loan',
    },
    // {
    //   icon: 'assets/images/switch.png',
    //   label: 'Track Rider',
    //   routerLink: '/track-abr',
    // },
    // {
    //   icon: 'assets/images/receipt.png',
    //   label: 'Unclaimed Amount Disclosure',
    //   action: () =>
    //     (window.location.href =
    //       'https://epay.sbilife.co.in/Unclaimed-Amount-Disclosure'),
    // },
    // {
    //   icon: 'assets/images/certificate.png',
    //   label: 'Claim Intimation',
    //   action: () =>
    //     (window.location.href =
    //       'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity'),
    // },
    // {
    //   icon: 'assets/images/unit.png',
    //   label: 'Online Loan Repayment',
    //   routerLink: '/online-loan-repayment',
    // },
    // {
    //   icon: 'assets/images/docs.svg',
    //   label: 'Claim Tracker',
    //   routerLink: '/claim-tracker',
    // },  
    // {
    //   icon: 'assets/images/switch.png',
    //   label: 'ABR Rider',
    //   routerLink: 'abr-Rider',
    // },


  ];

  //  downloads = [
  //   {
  //     icon: 'assets/images/receipt.png',
  //     label: 'Premium Receipt',
  //     route: '/#',
  //   },
  //   {
  //     icon: 'assets/images/certificate.png',
  //     label: 'Premium Certificate',
  //     route: '/#',
  //   },
  //   {
  //     icon: 'assets/images/unit.png',
  //     label: 'Unit Statement',
  //     route: '/#',
  //   },
  //   {
  //     icon: 'assets/images/docs.svg',
  //     label: 'Bonus Statement',
  //     route: '/#',
  //   },
  //   {
  //     icon: 'assets/images/unit.png',
  //     label: 'TDS Certificate',
  //     route: '/#',
  //   },
  // ];


  claimSupport = [
    {
      icon: 'assets/images/certificate.png',
      label: 'Intimate Claim',
      action: () =>
      (window.location.href =
        'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity'),
    },
    {
      icon: 'assets/updated-icons/Claim tracker_option 1.svg',
      label: 'Claims Tracker',
      routerLink: '/claim-tracker',
    },
    {
      icon: 'assets/updated-icons/Unclaimed Amount disclosure.svg',
      // icon: 'assets/images/receipt.png',
      label: 'Unclaimed Amount',
      action: () =>
      (window.location.href =
        'https://epay.sbilife.co.in/Unclaimed-Amount-Disclosure'),
    },
  ];

  // quickLinks = [
  //   {
  //     icon: 'assets/images/receipt.png',
  //     label: 'Unclaimed Amount Disclosure',
  //     action: () =>
  //       (window.location.href =
  //         'https://epay.sbilife.co.in/Unclaimed-Amount-Disclosure'),
  //   },
  //   {
  //     icon: 'assets/images/certificate.png',
  //     label: 'Claim Intimation',
  //     action: () =>
  //       (window.location.href =
  //         'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity'),
  //   },
  //   {
  //     icon: 'assets/images/unit.png',
  //     label: 'Online Loan Repayment',
  //     routerLink: '/online-loan-repayment',
  //   },
  //   {
  //     icon: 'assets/images/docs.svg',
  //     label: 'Claim Tracker',
  //     routerLink: '/claim-tracker',
  //   },
  //   {
  //     icon: 'assets/images/switch.png',
  //     label: 'Proposal Tracker',
  //     routerLink: 'proposal-tracker',
  //   },

  //   {
  //     icon: 'assets/images/switch.png',
  //     label: 'ABR Rider',
  //     routerLink: 'abr-Rider',
  //   },
  //   {
  //     icon: 'assets/images/switch.png',
  //     label: 'ABR Status',
  //     routerLink: 'track-abr',
  //   },
  //    {
  //     icon: 'assets/images/switch.png',
  //     label: 'Track Loan',
  //     routerLink: 'track-loan',
  //   },
  // ];


  // purchasepolicylist = [
  //   {
  //     label: 'Track Proposal',
  //     icon: 'assets/images/TP.svg',
  //     route: '',
  //   },
  //   // { label: 'Track Proposal', icon: 'assets/images/TP.svg', route: 'proposal-tracker-input' },
  //   { label: 'Product Quote', icon: 'assets/images/PQ.svg', route: 'bi' },
  //   { label: 'Health Tax Savings', icon: 'assets/images/PQ.svg', route: '' },
  //   { label: 'Need Analysis Planner', icon: 'assets/images/TP.svg', route: '' },
  // ];

  productSupport = [
    {
      label: 'Generate Quote',
      icon: 'assets/updated-icons/Premium quotes and Buy Online.svg',
      // icon: 'assets/images/TP.svg',
      route: '/bi',
    },
    // { label: 'Track Proposal', icon: 'assets/images/TP.svg', route: 'proposal-tracker-input' },
    { label: 'Tools & Calculators', 
      // icon: 'assets/images/PQ.svg', 
      icon: 'assets/updated-icons/Tools and calculators.svg', 
      route: 'tools-and-calculator',
   },
    {
      label: 'Branch Locator', 
      icon: 'assets/updated-icons/Branch Locator.svg',
      // icon: 'assets/images/PQ.svg', 
      action: () =>
      (window.location.href =
        'https://www.sbilife.co.in/contact-us')
    },
    { label: 'Product Info', icon: 'assets/images/PQ.svg', route: '' },
   { label: 'ULIP Newsletters', icon: 'assets/updated-icons/ULIP newsletter.svg', action: () =>
      (window.location.href =
        'https://www.sbilife.co.in/services-check--nav') },
    { label: 'Need Analysis', icon: 'assets/updated-icons/Need Ananlysis.svg', action: () =>
      (window.location.href =
        'https://needassessment.sbilife.co.in/Solution/NavigateToLandingPage?UserTypeid=4') },
  ];

  //  { label: 'ULIP Newsletters', icon: 'assets/images/PQ.svg', action: () =>
  //     (window.location.href =
  //       'https://www.sbilife.co.in/services-check--nav') },

  toggleDownloads() {
    this.showAllDownloads = !this.showAllDownloads;
  }

  toggleRnP() {
    this.showAllRnp = !this.showAllRnp;
  }

  toggletracker() {
    this.showAlltracker = !this.showAlltracker;
  }

  toggleclaimSupport() {
    this.showAllclaimSupport = !this.showAllclaimSupport;
  }

  toggleproductSupport() {
    this.showAllproductSupport = !this.showAllproductSupport;
  }

  toggleQuickLinks() {
    this.showAllQuicklinks = !this.showAllQuicklinks;
  }


  constructor(
    private router: Router,
    private apiService: ApiServiceService,
    private deviceVerificationService: DeviceVerificationService
  ) {
    super()
    this.deviceVerificationService
      .getStatusBarHeight()
      ?.then((statusBarHeight: any) => {

        this.paddingTop = statusBarHeight;
      });
    this.apiService.getMsgString("marque").then((res: any) => {
      if (res.APP_MSG) {
        this.marqueeMessage = res.APP_MSG;
      }
    });
  }

  navigateToPayremium() {
    this.router.navigate(['post/my-policy']);
  }

  navigate(route: any) {
    this.router.navigate([route]);
  }

  navigatePreTDS(path: string) {
    this.router.navigate(['', path]);
  }

  navigatePreunit(path: string) {
    this.router.navigate(['', path]);
  }

  openUnclaimedAmount() {
    window.location.href =
      'https://epay.sbilife.co.in/Unclaimed-Amount-Disclosure';
  }

  openClaimIntimation() {
    window.location.href =
      'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity';
  }

  onQuickLinkClick(item: any) {
    if (item.action) {
      item.action(); // external / window.location
    } else if (item.routerLink) {
      this.router.navigate([item.routerLink]); // internal routing
    }
  }
  onProductSupportLink(item: any) {
    if (item.action) {
      item.action(); // external / window.location
    } else if (item.route) {
      this.router.navigate([item.route]); // internal routing
    }
  }
}
// export interface QuickLink {
//   icon: string;
//   label: string;
//   action?: () => void; // for window.location / external links
//   routerLink?: string; // for Angular router navigation
// }