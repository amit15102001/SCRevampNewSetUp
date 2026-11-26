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
      icon: 'assets/updated-icons/Premium paying_post login option.svg',
      label: 'Pay <br> Premium',
      route: '/pay-renewal',
    },
    {
      icon: 'assets/updated-icons/Set Auto debit.svg',
      label: 'Set  <br> Auto Debit',
      route: '/set-auto-debit',
    },
     {
      icon: 'assets/updated-icons/Online revival.svg',
      label: 'Online <br> Revival',
      route: '/campaign/online-revival',
    },
    {
      icon: 'assets/updated-icons/Premium payment acknowledgement.svg',
      // icon: 'assets/images/certificate.png',
      label: 'Payment <br> Confirmation',
      route: '/acknowledgement',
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
      label: 'Renewal <br> Receipt',
      route: '/renewal-premium-receipt',
    },
    {
      icon: 'assets/updated-icons/Premium Paid certificate.svg',
      // icon: 'assets/images/certificate.png',
      label: 'Premium <br> Certificate',
      route: '/premium-certificate',
    },
    {
      icon: 'assets/updated-icons/Policy document.svg',
      // icon: 'assets/images/unit.png',
      label: 'Policy <br> Document',
      route: '/policy-document',
    },
    {
      icon: 'assets/updated-icons/Unit Statement.svg',
      // icon: 'assets/images/unit.png',
      label: 'Fund <br> Statement',
      route: '/unit-statement',
    },
    
    // {
    //   icon: 'assets/updated-icons/TDS certificate.svg',
    //   // icon: 'assets/images/unit.png',
    //   label: 'TDS <br> Certificate',
    //   route: '/tds-certificate',
    // },



    // {
    //   icon: 'assets/images/docs.svg',
    //   label: 'Bonus Statement',
    //   route: '/bonus-statement',
    // },

    

  ];

  tracker = [
    {
      icon: 'assets/updated-icons/Proposal tracker.svg',
      // icon: 'assets/images/switch.png',
      label: 'Proposal <br> Tracker',
      route: '/proposal-tracker',
    },
    {
      icon: 'assets/updated-icons/track loan.svg',
      label: 'Loan  <br>Tracker',
      route: '/track-loan',
    },
    {
      icon: 'assets/updated-icons/Claim tracker_option 1.svg',
      label: 'Claims <br> Tracker',
      route: '/claim-tracker',
    },
    {
      label: 'Branch <br> Locator', 
      icon: 'assets/updated-icons/icons_SBIL Branch Locator.svg',
      // icon: 'assets/images/PQ.svg', 
      action: () =>
      (window.location.href =
        'https://www.sbilife.co.in/contact-us')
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
      icon: 'assets/updated-icons/Claim Intimation.svg',
      label: 'Intimate <br> Claim',
      action: () =>
      (window.location.href =
        'https://smartcare.sbilife.co.in/OnlineServices/en/services/claims-and-maturity'),
    },
    
    {
      icon: 'assets/updated-icons/Life certificate.svg',
      // icon: 'assets/images/QCCOE.svg',
      label: 'Life <br> Certificate',
      route: '/certificate-of-existence',
    },
    {
      icon: 'assets/updated-icons/Online loan repayment.svg',
      label: 'Loan<br>Repayment',
      route: '/online-loan-repayment',
    },
        { label: 'Payout <br>Schedule', icon: 'assets/updated-icons/Benefit Schedule.svg', disabled: true },
   
    // {
    //   icon: 'assets/updated-icons/Claim Tracker.svg',
    //   label: 'Claims <br> Tracker',
    //   route: '/claim-tracker',
    // },
    // {
    //   icon: 'assets/updated-icons/Unclaimed Amount disclosure.svg',
    //   // icon: 'assets/images/receipt.png',
    //   label: 'Unclaimed <br> Amount',
    //   action: () =>
    //   (window.location.href =
    //     'https://epay.sbilife.co.in/Unclaimed-Amount-Disclosure'),
    // },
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
      label: 'Generate <br> Quote',
      icon: 'assets/updated-icons/Generate Quote.svg',
      // icon: 'assets/images/TP.svg',
      route: '/bi',
    },
    // { label: 'Track Proposal', icon: 'assets/images/TP.svg', route: 'proposal-tracker-input' },
    { label: 'Tools & <br> Calculators', 
      // icon: 'assets/images/PQ.svg', 
      icon: 'assets/updated-icons/Tools and calculators.svg', 
      route: 'tools-and-calculator',
   },
   { label: 'Need <br> Analysis', icon: 'assets/updated-icons/Need Ananlysis.svg', action: () =>
      (window.location.href =
        'https://needassessment.sbilife.co.in/Solution/NavigateToLandingPage?UserTypeid=4') },
    // {
    //   label: 'Branch <br> Locator', 
    //   icon: 'assets/updated-icons/icons_SBIL Branch Locator.svg',
    //   // icon: 'assets/images/PQ.svg', 
    //   action: () =>
    //   (window.location.href =
    //     'https://www.sbilife.co.in/contact-us')
    // },
    
    // { label: 'Product Info', icon: 'assets/images/PQ.svg', route: '' },
   { label: 'ULIP<br> Newsletters', icon: 'assets/updated-icons/ULIP newsletter.svg', action: () =>
      (window.location.href =
        'https://www.sbilife.co.in/customer-services/nav-and-fund-performance') },
  //   { label: 'Need Analysis', icon: 'assets/updated-icons/Need Ananlysis.svg', action: () =>
  //     (window.location.href =
  //       'https://needassessment.sbilife.co.in/Solution/NavigateToLandingPage?UserTypeid=4') },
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
    } else if (item.route) {
      this.router.navigate([item.route]); // internal routing
    }
  }
  onProductSupportLink(item: any) {
    if (item.action) {
      item.action(); // external / window.location
    } else if (item) {
      this.router.navigate([item]); // internal routing
    }
  }
}
// export interface QuickLink {
//   icon: string;
//   label: string;
//   action?: () => void; // for window.location / external links
//   routerLink?: string; // for Angular router navigation
// }