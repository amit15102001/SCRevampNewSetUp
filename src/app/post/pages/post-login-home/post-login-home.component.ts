import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { UpdateEmailPANService } from '../../../shared/services/update-email-pan/update-email-pan.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { BasePostComponent } from '../base-post/base-post.component';
import { DisplayNotificationService } from '../../../shared/services/display-notification/display-notification.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { RefreshTokenService } from '../../../shared/services/referashe_token/refresh-token.service';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { CommonFieldFormComponent } from '../../../shared/common-component/common-field-form/common-field-form.component';
import { VerifyOtpComponent } from '../../../shared/common-component/verify-otp/verify-otp.component';
import { validDateRangeValidator } from '../../../shared/validators/dateRangeValidator';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { Carousel } from 'bootstrap';
import { SetAutoDebitService } from '../../../shared/common-component/set-auto-debit-details/set-auto-debit.service';
import { BankAccountService } from '../../../shared/services/bank-account/bank-account.service';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import moment from 'moment';
import { finalize, Subject, takeUntil } from 'rxjs';
import { BiomatricService } from '../../../shared/services/biomatric.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { BiometryType } from '@capgo/capacitor-native-biometric';
import { MpinComponent } from '../../../shared/global-component/mpin/mpin.component';
import { MpinService } from '../../../shared/services/mpin.service';
import { Capacitor } from '@capacitor/core';
import { FundValuedetailsService } from '../../../shared/common-component/fund-details/fund-valuedeatils.service';
import { BonusDetailsService } from '../../../shared/common-component/bonus-details-s/bouns-details.service';
import { PolicyIndicatorService } from '../../../shared/services/policy-indicator/policy-indicator.service';

@Component({
  selector: 'app-post-login-home',
  standalone: false,
  templateUrl: './post-login-home.component.html',
  styleUrl: './post-login-home.component.scss',
})
export class PostLoginHomeComponent
  extends BasePostComponent
  implements OnInit, AfterViewInit {
  sessionID: any = '';
  policyList = new Array();

  @ViewChild(DisplayPopUpComponent)
  displayPopupComponent!: DisplayPopUpComponent;
  userDetail: any;
  policyDetails: any;
  tempPolicy: any;
  policyCount: any;
  policyListForAbr: any[] = [];
  currentIndex = 0;
  carouselItems: CarouselItem[] = [];

  private stepIndex = 0;
  private stepFunctions: Array<() => Promise<void> | void> = [];

  productList: any;
  policyData: any;
  validProductCode: boolean = false;
  showBiometricModal = false;
  loading: boolean = false;
  quickLinksServices: any;

  ///disbale it for tester smartcareRevampUI
  // mostAccessed = [
  //   { label: 'Debit Date', icon: 'assets/images/debit.png', route: 'update-debit-date' },
  //   { label: 'Auto Debit', icon: 'assets/images/coins.png', route: 'set-auto-debit' },
  //   { label: 'Payment Frequency', icon: 'assets/images/receipt.png', route: 'payment-frequency' },
  //   { label: 'Premium Receipt', icon: 'assets/images/receipt.png', route: 'home' },
  //   { label: 'Pay Premium', icon: 'assets/images/purse.png', route: 'home' },
  //   { label: 'Bonus Details', icon: 'assets/images/quote.png', route: 'home' },
  //   { label: 'Fund Value', icon: 'assets/images/quote.png', route: 'home' },
  //   { label: 'Claim Tracker', icon: 'assets/images/quote.png', route: 'home' },
  //   { label: 'Partial Withdrawal Quote', icon: 'assets/images/quote.png', route: 'partial-withdrawal-quote' },
  //   { label: 'Loan Quote', icon: 'assets/images/quote.png', route: 'home' },
  //   { label: 'Certificate of Existence', icon: 'assets/images/quote.png', route: 'certificate-of-existence' },
  //   // { label: 'Deactivate Auto Pay', icon: 'assets/images/quote.png', route: 'deactivate-auto-pay' },
  //   { label: 'Payment History', icon: 'assets/images/clock.svg', route: 'payment-history' },
  //   // { label: 'Fund Redirection', icon: 'assets/images/quote.png', route: 'fund-redirection' },
  //   // { label: 'Unit Statement', icon: 'assets/images/quote.png', route: 'unit-statement' },

  // ];

  ///smartcareRevampTesting all modules enabled
  mostAccessed = [
    {
      label: 'Online <br> Services',
      icon: 'assets/updated-icons/Online Services.svg',
      route: 'transact-now',
    },
    {
      label: 'Payments',
      icon: 'assets/updated-icons/Premium quotes and Buy Online.svg',
      // icon: 'assets/images/coins.png',
      route: 'transact-now',
    },
    {
      label: 'Downloads',
      icon: 'assets/updated-icons/Renewal premium receipt.svg',
      // icon: 'assets/images/quote.png',
      route: 'transact-now',
    },
    // {
    //   label: 'Premium <br> Quote',
    //   icon: 'assets/updated-icons/Premium quotes and Buy Online.svg',
    //   // icon: 'assets/images/coins.png',
    //   route: 'bi',
    // },
    // {
    //   label: 'Tools &<br>  Calculator',
    //   icon: 'assets/updated-icons/Tools and calculators.svg',
    //   // icon: 'assets/images/quote.png',
    //   route:'tools-and-calculator',
    // },
    //   {
    //   icon: 'assets/images/unit.png',
    //   label: 'Online Loan Repayment',
    //   route: 'loan-repayment',
    // },
    {
      icon: 'assets/updated-icons/icons_SBIL Branch Locator.svg',
      // icon: 'assets/images/unit.png',
      label: 'Track',
      route: 'transact-now',
    },
    // {
    //   icon: 'assets/updated-icons/icons_SBIL Branch Locator.svg',
    //   // icon: 'assets/images/unit.png',
    //   label: 'Branch <br> Locator',
    //   action: () =>
    //   (window.location.href =
    //     'https://www.sbilife.co.in/contact-us'),
    // },
  ];

  kyclist = [
    {
      label: 'Update Email ID',
      icon: 'assets/images/email-add.svg',
      route: 'update-email',
    },
    {
      label: 'Update Bank Account',
      icon: 'assets/images/bank.svg',
      route: 'update-bank-account',
    },
    {
      label: 'Update Address',
      icon: 'assets/images/AddressBook.svg',
      route: 'address-list',
    },
    { label: 'Update PAN', icon: 'assets/images/pan.svg', route: 'update-pan' },
  ];

  downloadlist = [
    {
      label: 'Premium Paid Certificate',
      icon: 'assets/images/certificate.png',
      route: 'premium-certificate',
    },
    {
      label: 'Renewal Premium Receipt',
      icon: 'assets/images/quote.png',
      route: 'renewal-premium-receipt',
    },
    {
      label: 'Policy Document',
      icon: 'assets/images/quote.png',
      route: 'policy-document',
    },
    {
      label: 'Acknowledgement',
      icon: 'assets/images/certificate.png',
      route: 'acknowledgement',
    },
    {
      label: 'Unit Statement',
      icon: 'assets/images/quote.png',
      route: 'unit-statement',
    },


    {
      label: 'TDS',
      icon: 'assets/images/quote.png',
      route: 'tds-certificate',
    },

  ];

  trackList = [
    {
      label: 'Track Your Service Request',
      icon: 'assets/images/certificate.png',
      route: 'track-your-service-request',
    },
    { label: 'Benefit Calendar', icon: 'assets/images/quote.png', route: '#' },
    {
      label: 'Loan Tracker',
      icon: 'assets/images/switch.png',
      route: 'policy-loan/track-policy-loan',
    },
    {
      label: 'Proposal Tracker',
      icon: 'assets/images/switch.png',
      route: 'proposal-list',
    },
    {
      label: 'Claim Tracker',
      icon: 'assets/images/purse.png',
      route: 'claim-tracker',
    },
  ];
  showAllDownloads = false;
  showAllMostaccessed = false;
  policyDetailsbanner: any;
  policy60count: any;
  policybanner: any;
  policynext60count: any;
  inforcetechlapseorrenewaldata: any;
  setautodebitnextstepdata: any;
  policyNavExtras: any;
  policybannerRevival: any;
  policyBannerAutoPay: any;
  dynamicSlides: any;
  slides: any;
  visiblePolicies: any[] = [];
  chunkSize = 3;
  currentIndex3 = 0;
  intervalId: any;
  @ViewChild('mainCarousel') carouselRef!: ElementRef;
  @ViewChildren('slideBox') slideBoxes!: QueryList<ElementRef>;
  carouselInstance: Carousel | null = null;
  policyDetailsinforcebanner: any;
  intervalIdCong: any;
  currentPolicy: any;
  currentIndexCong = 0;
  private destroy$ = new Subject<void>();
  chunkIndexMap: { [key: string]: number } = {};
  chunkIntervalMap: { [key: string]: any } = {};
  chunkSizenext = 3;
  allpolicy: any;

  constructor(
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private updateEmailPANService: UpdateEmailPANService,
    private userDetailsService: UserDetailsService,
    private displayNotificationService: DisplayNotificationService,
    private policyService: PolicyService,
    private setAutoDebitService: SetAutoDebitService,
    private fb: FormBuilder,
    private apiService: ApiServiceService,
    private tknService: RefreshTokenService,
    private cs: CryptoService,
    private bankAccountService: BankAccountService,
    private dateService: DateMethodsService,
    private productCodeService: ProductCodeService,
    private biometricService: BiomatricService,
    private encryptDecryptService: EncryptionService,
    private mpinService: MpinService,
    private as: ApiServiceService,
    private fundValuedetailsService: FundValuedetailsService,
    private bonusDetailsService: BonusDetailsService,
    private policyIndicatorService: PolicyIndicatorService,
  ) {
    super();
  }

  override ngOnInit(): void {
    this.sessionID = this.sessionStorageService.getSessionID();
    const custId = this.sessionStorageService.getCustomerId();
    // let userData: any = localStorage.getItem('userData');
    let userData: any = this.sessionStorageService.getUserData();
    this.userDetail = JSON.parse(userData);
    this.getAllPolicy();
    this.quickLinksServices = this.getUpdatedQuickLinks();
    // this.staticServices = this.transactService.staticServices[0].services;
    // this.discoverServices = this.transactService.discoverServices.services;
    const holderName = this.sessionStorageService.getHolderName();
    if (
      holderName == undefined ||
      holderName == null ||
      holderName?.trim() == ''
    ) {
      this.updateEmailPANService
        .getCustomerDetails_sc(custId, this.loginType)
        .then((userData: any) => {
          // this.welcomeUserChild.displayHolderFirstName();
          this.userDetailsService
            .getCustomerDetailsHome(this.loginType)
            .then((userData: any) => {
              this.getUserPolicies();
            });
          const isLoginToRevive = sessionStorage.getItem('isLoginToRevive');
          if (isLoginToRevive) {
            sessionStorage.removeItem('isLoginToRevive');
            this.router.navigate(['/post/online-revival-quotation']);
          }
        });
    } else {
      this.getUserPolicies();
    }
    this.checkBiometricModal();
  }

  // ngAfterViewInit() {
  //   const carouselElement = document.querySelector('#mainCarousel');
  //   if (carouselElement) {
  //     new Carousel(carouselElement, {
  //       interval: 6000,
  //       ride: 'carousel',
  //       pause: false,
  //       wrap: true,
  //     });
  //   }
  // }

  // getUpdatedQuickLinks() {
  //   let allUserQuickLinksStored: any = localStorage.getItem("quickLinksServices");
  //   try {
  //     allUserQuickLinksStored = allUserQuickLinksStored
  //       ? JSON.parse(allUserQuickLinksStored)
  //       : {};
  //   } catch {
  //     allUserQuickLinksStored = {};
  //   }
  //   let custMob: any = this.sessionStorageService.getCustomerMobile();
  //   if (!custMob) {
  //     const keys = Object.keys(allUserQuickLinksStored);
  //     custMob = keys.length > 0 ? keys[0] : null;
  //   }
  //   let quickLinks = allUserQuickLinksStored?.[custMob];
  //   if (quickLinks && Array.isArray(quickLinks) && quickLinks.length > 0) {
  //     return quickLinks;
  //   }
  //   if (quickLinks?.services && quickLinks.services.length > 0) {
  //     return quickLinks.services;
  //   }
  //   return [];
  // }
  getUpdatedQuickLinks() {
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
    let allUserQuickLinksStored: any =
      localStorage.getItem("quickLinksServices");
    try {
      allUserQuickLinksStored = allUserQuickLinksStored
        ? JSON.parse(allUserQuickLinksStored)
        : {};
    } catch {
      allUserQuickLinksStored = {};
    }

    let custMob: any =
      this.sessionStorageService.getCustomerMobile();
    if (!custMob) {
      const keys = Object.keys(allUserQuickLinksStored);
      custMob = keys.length > 0 ? keys[0] : null;
    }

    // First time set default data
    if (!allUserQuickLinksStored[custMob]) {
      allUserQuickLinksStored[custMob] = defaultQuickLinks;
      localStorage.setItem(
        "quickLinksServices",
        JSON.stringify(allUserQuickLinksStored)
      );
    }
    let quickLinks = allUserQuickLinksStored[custMob];
    if (
      quickLinks &&
      Array.isArray(quickLinks) &&
      quickLinks.length > 0
    ) {
      return quickLinks;
    }
    if (
      quickLinks?.services &&
      quickLinks.services.length > 0
    ) {
      return quickLinks.services;
    }
    return [];
  }

  ngAfterViewInit() {
    this.slideBoxes.changes
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.adjustSlideHeight());
    setTimeout(async () => {
      await this.checkBiometricModal();
    }, 300);
  }
  private async checkBiometricModal() {
    // Only run on mobile devices
    if (!Capacitor.isNativePlatform()) return;

    // Check if device supports biometric
    const available = await this.biometricService.isAvailable();
    // alert(available);
    const availability = await this.biometricService.isAvailable();
    const { biometryType } = availability;
    // console.log;
    const biometricTypeStr: string = this.getBiometricTypeString(biometryType);
    // alert(biometricTypeStr);
    if (!available.isAvailable) {
      //alert('Biometric not available');
      console.log('Biometric not available');
      return;
    }
    // Check if biometric is already enabled
    const enabled = await this.biometricService.isBiometricEnabled();
    if (enabled) return; // Already enabled → skip modal
    const { value } = await SecureStoragePlugin.get({
      key: 'biometricDisabled',
    }).catch(() => ({ value: null }));

    if (value === 'true') return;
    // Show modal 
    // this.showBiometricModal = true;
    if (this.sessionStorageService.getLoginType() == 'M') {
      this.biometricService.biomatricHideForOTP.next(true);
      this.showBiometricModal = true;
    }
  }

  policydata(DOC: any, PAYMENT_TERM: any, FUP_DATE: any, MATURITYDATE?: any) {
    const dobStr = this.userDetail.Table[0].HOLDERPERSONDOB;
    const paymentTerm = Number(PAYMENT_TERM);

    // Parse DOB (MM-DD-YYYY)
    const [month, day, year] = dobStr.split('-');
    const dob = new Date(+year, +month - 1, +day);

    // Parse DOC
    const doc = new Date(DOC);

    // Last payment date
    const lastPaymentDate = new Date(doc);
    lastPaymentDate.setFullYear(
      lastPaymentDate.getFullYear() + paymentTerm
    );

    // Age calculation
    let ageAtLastPayment =
      lastPaymentDate.getFullYear() - dob.getFullYear();

    const birthdayOccurred =
      lastPaymentDate.getMonth() > dob.getMonth() ||
      (lastPaymentDate.getMonth() === dob.getMonth() &&
        lastPaymentDate.getDate() >= dob.getDate());

    if (!birthdayOccurred) {
      ageAtLastPayment--;
    }

    // Call FUP calculation
    const { paymentDueText, diffinDays } = this.calculateFUP(FUP_DATE);
    const isFullyPaid = !FUP_DATE; // or FUP_DATE == null

    let fullyPaidYear: number | null = null;

    if (isFullyPaid) {
      const doc = new Date(DOC);
      const lastPaymentDate = new Date(doc);
      lastPaymentDate.setFullYear(
        lastPaymentDate.getFullYear() + Number(PAYMENT_TERM)
      );

      fullyPaidYear = lastPaymentDate.getFullYear();
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let isMatured = false;

    if (MATURITYDATE) {
      const maturityDate = new Date(MATURITYDATE);
      maturityDate.setHours(0, 0, 0, 0);

      isMatured = maturityDate <= today;
    }
    return {
      tillageAtLastPayment: ageAtLastPayment,
      paymentDueText,
      diffinDays,
      fullyPaidYear,
      isMatured
    };
  }

  calculateFUP(isFUP: any) {
    if (!isFUP) {
      return {
        paymentDueText: null,
        diffinDays: null
      };
    }

    const today = new Date();
    const fupDate = new Date(isFUP);

    today.setHours(0, 0, 0, 0);
    fupDate.setHours(0, 0, 0, 0);

    const diffInMs = fupDate.getTime() - today.getTime();
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    let paymentDueText = '';

    if (diffInDays > 0) {
      if (diffInDays < 365) {
        paymentDueText = `In ${diffInDays} days`;
      }
    } else {
      if (diffInDays > -180) {
        paymentDueText = `Overdue by ${Math.abs(diffInDays)} days`;
      }
    }

    return {
      paymentDueText,
      diffinDays: diffInDays
    };
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  // policydata(DOC:any,PAYMENT_TERM:any,FUP_DATE:any) {
  //   const dobStr = this.userDetail.HOLDERPERSONDOB;
  //   const docStr = DOC;
  //   const paymentTerm = Number(PAYMENT_TERM);
  //   const isFUP = FUP_DATE;
  //   this.calculateFUP(isFUP);
  //   //  Parse DOB (MM-DD-YYYY)
  //   const [month, day, year] = dobStr.split('-');
  //   const dob = new Date(year, month - 1, day);
  //   // Parse DOC
  //   const doc = new Date(docStr);
  //   // Calculate last payment date
  //   const lastPaymentDate = new Date(doc);
  //   lastPaymentDate.setFullYear(
  //     lastPaymentDate.getFullYear() + paymentTerm,
  //   );
  //   // Calculate age at last payment date
  //   let ageAtLastPayment =
  //     lastPaymentDate.getFullYear() - dob.getFullYear();
  //   const birthdayOccurred =
  //     lastPaymentDate.getMonth() > dob.getMonth() ||
  //     (lastPaymentDate.getMonth() === dob.getMonth() &&
  //       lastPaymentDate.getDate() >= dob.getDate());
  //   if (!birthdayOccurred) {
  //     ageAtLastPayment--;
  //   }
  //   this.tillageAtLastPayment = ageAtLastPayment;
  //   console.log('Customer will pay till age:', ageAtLastPayment);
  // }

  // calculateFUP(isFUP : any) {
  //   if (!isFUP) {
  //     // No due pending / fully paid
  //     this.paymentDueText = null;
  //     return;
  //   }

  //   const today = new Date();
  //   const fupDate = new Date(isFUP);

  //   // Remove time for accurate day diff
  //   today.setHours(0, 0, 0, 0);
  //   fupDate.setHours(0, 0, 0, 0);

  //   console.log('ffffffff', fupDate, isFUP);

  //   const diffInMs = fupDate.getTime() - today.getTime();
  //   const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

  //   if (diffInDays > 0) {
  //     // Future FUP
  //     this.paymentDueText = `${diffInDays} Days Left`;
  //   } else {
  //     // Overdue
  //     this.paymentDueText = `${this.formatDate(fupDate)} [Over due]`;
  //   }
  //   console.log('diffInDays', diffInDays);
  //   this.diffinDays = diffInDays
  // }

  resetCarouselTimer() {
    const carousel = this.carouselInstance;

    if (!carousel) return;

    carousel.pause();

    setTimeout(() => {
      carousel.cycle();
    }, 50);
  }

  // adjustSlideHeight() {
  //   if (!this.slideBoxes || !this.slideBoxes.first) return;

  //   const height = this.slideBoxes.first.nativeElement.offsetHeight;

  //   this.slideBoxes.forEach((box) => {
  //     box.nativeElement.style.minHeight = height + 'px';
  //   });

  //   this.initCarousel();
  // }
  adjustSlideHeight() {
    if (!this.slideBoxes || !this.slideBoxes.first) return;

    let height = this.slideBoxes.first.nativeElement.offsetHeight;

    const isMobile = window.innerWidth < 992;

    if (isMobile) {
      const minHeightPx = 21 * 16; // 18rem ≈ 288px (assuming root font-size = 16px)
      height = Math.max(height, minHeightPx);
    }

    this.slideBoxes.forEach((box) => {
      box.nativeElement.style.minHeight = height + 'px';
    });

    this.initCarousel();
  }

  initCarousel() {
    if (!this.carouselRef) return;

    if (this.carouselInstance) {
      this.carouselInstance.dispose();
      this.carouselInstance = null; // ✅ IMPORTANT
    }

    this.carouselInstance = new Carousel(this.carouselRef.nativeElement, {
      interval: 10000,
      ride: 'carousel',
      pause: false,
      wrap: true,
    });
  }

  getUserPolicies() {
    try {
      this.policyService
        .getAllPolicies('', this.loginType, this.diplayNotification)
        .then((response: any) => {
          response.forEach((policy: any) => {
            if (this.getIsPolicyAllowedToShowOnHomePage(policy.status))
              this.policyList.push(policy);
          });
          // this.policySliderInit();
        });
    } catch (e) {
      // alert('Not Authorise User!!');
      // this.apiService.getLostFromHere();
      // this.policySliderInit();
    }
  }

  getIsPolicyAllowedToShowOnHomePage(status: string) {
    let lowerCaseStatus = status?.toLowerCase();
    lowerCaseStatus = lowerCaseStatus.replaceAll(' ', '');
    return (
      lowerCaseStatus == 'inforce' ||
      lowerCaseStatus == 'maturityinforce' ||
      (lowerCaseStatus.includes('lapse') &&
        status !== this.policyService.statusNotAllowedForRevival)
    );
  }

  diplayNotification = () => {
    var displayPopupArray = this.displayNotificationService.displayPopupArray;
    if (displayPopupArray.length > 0) {
      setTimeout(() => {
        //have to uncomment
        // let popupComponent: any;
        // if (displayPopupArray[0]?.isSingleAction) {
        //   popupComponent = this.displayPopupComponent;
        //   popupComponent.showPopUp(
        //     displayPopupArray[0]?.data,
        //     displayPopupArray[0]?.closeAction,
        //   );
        // } else {
        //   popupComponent = this.doubleActionPopUpComponent;
        //   popupComponent.popUpMsgg = displayPopupArray[0]?.data;
        //   popupComponent.action1 = displayPopupArray[0]?.action1;
        //   popupComponent.action2 = displayPopupArray[0]?.action2;
        //   this.popUpAction = displayPopupArray[0]?.closeAction;
        // }
        // popupComponent.show = true;
        var notificationList =
          this.sessionStorageService.getNotificationsData();
        this.displayNotificationService.displayPopupArray.splice(0, 1);
        notificationList = notificationList.concat(
          this.displayNotificationService.displayPopupArray,
        );
        this.sessionStorageService.setNotificationsData(notificationList);
        if (notificationList.length > 0) {
          var notifications = document.getElementById(
            'notoficationCount',
          ) as HTMLElement;
          notifications.innerHTML = notificationList.length.toString();
        }
      }, 1000);
    }
  };

  goToPolicy(policyNo: string) {
    this.router.navigate(['post/my-policy'], {
      queryParams: { policyNo },
    });
  }

  onClick() {
    this.router.navigate(['post/my-policy']);
  }
  // navigate(path: string) {
  //   // this.router.navigate(['postLogin', path]);
  //   if(path == 'bi'){
  //     this.router.navigateByUrl(`${path}`)
  //   }else{
  //     this.router.navigateByUrl(`/post/${path}`)
  //   }
  // }

  navigate(item: any) {
    if (item.action) return item.action();

    // if (item.route === 'bi') {
    //   this.router.navigateByUrl(item.route);
    // } else {
    this.router.navigateByUrl(`/post/${item.route}`, {
      state: { data: item }
    });
    // }
  }

  getAllPolicy() {
    // this.loading = true;

    const clientid = this.userDetail?.Table[0]?.PL_PERSON_ID;
    let strRequest: any = { clientid };

    console.log(strRequest);

    // let data = {
    //     loginBy: this.mobileForm.get('mobileNumber')?.value,
    //     otp: otp,
    //     type: this.selectedTab
    // };
    this.apiService
      .post(ENDPOINTS.POST.GetAllPolicyDetails, strRequest)
      .subscribe({
        next: (res: any) => {
          sessionStorage.setItem('policyDetails', res.response);
        },
        error: (err: any) => {
          console.log(err);
          let msg = this.cs.decryptKey(
            err.error.text,
            environment.key,
            environment.iv,
          );
          alert(msg);
          //   this.toastr.error(msg);
          // this.loading = false;
        },
        complete: () => {
          this.tempPolicy = sessionStorage.getItem('policyDetails');
          let pData = this.cs.decryptKey(
            this.tempPolicy,
            environment.key,
            environment.iv,
          );
          this.policyDetails = JSON.parse(pData);
          console.log('policydetails', this.policyDetails);

          this.policyDetails.Table = this.policyDetails.Table
            .filter((item: any) => item.POLICYNO); // remove null/invalid policies
          console.log('valid policydetails', this.policyDetails);
          this.policyDetails.Table = this.sortPolicies(
            this.policyDetails.Table,
          );
          this.allpolicy = this.policyDetails?.Table?.length;
          //  Filter only valid POLICYNO records
          this.policyDetails.Table = this.policyDetails.Table.filter(
            (p: any) => !!p.POLICYNO,
          );

          this.policyDetails.Table = this.policyDetails.Table.map((p: any) => ({
            ...p,
            computed: this.policydata(p.DATEOFCOMMENCEMENT, p.PAYMENT_TERM, p.UNPAIDPREMIUM, p.MATURITYDATE)
          }));
          // this.policyDetails.Table.forEach((policy: any) => {
          //   policy.showFund = false;
          //   policy.showBonus = false;

          //   this.fetchFunValueDetails(policy.POLICYNO, policy);
          //   this.fetchBonusDetails(policy.POLICYNO, policy);
          // });
          this.policyDetailsinforcebanner = this.policyDetails?.Table?.filter((p: any) =>
            this.inforcetechlapseorrenewal(p, 'inforce'),
          );
          this.startAutoScroll();


          console.log('policyDetailsinforcebanner', this.policyDetailsinforcebanner);

          this.policyCount = this.policyDetailsinforcebanner?.length;
          this.policyListForAbr.push(...this.policyDetails.Table);
          console.log(this.policyListForAbr);

          this.policyDetailsbanner = this.policyDetails.Table.filter((p: any) =>
            this.isWithinValidDays(p.LASTPAYMENT, p.FREQUENCY, p.STATUS),
          );
          if (this.policyDetailsbanner?.length) {
            this.currentPolicy = this.policyDetailsbanner[0];
            this.startAutoScrollforCong();
          }
          console.log('this.policyDetailsbanner', this.policyDetailsbanner);
          this.policy60count = this.policyDetailsbanner?.length;

          this.thirdBannerRenewal(this.policyDetails);
          this.thirdBannerRevival(this.policyDetails);
          this.thirdBannerAutoDebit(this.policyDetails);
          this.buildSlides();
          this.startChunkAutoScroll('renewal', this.policybanner);
          this.startChunkAutoScroll('revival', this.policybannerRevival);
          this.startChunkAutoScroll('autodebit', this.policyBannerAutoPay);
          // Build dynamic slides now
          // this.dynamicSlides = [
          //   ...(this.policybanner || []).map((p: any) => ({ type: 'renewal', data: p })),
          //   ...(this.policybannerRevival || []).map((p: any) => ({ type: 'revival', data: p })),
          //   ...(this.policyBannerAutoPay || []).map((p: any) => ({ type: 'autodebit', data: p })),
          // ];

          console.log('dynamicSlides', this.dynamicSlides);
          console.log('this.policybanner', this.policybanner);
          this.policynext60count = this.policybanner?.length;
          // this.policyDetails.Table = this.policyDetails?.Table?.filter(
          //   (policy: any) => policy.POLICYNO && policy.POLICYNO.trim() !== ''
          // );
          let data = JSON.parse(pData);

          this.carouselItems = [];
          this.stepIndex = 0;

          this.stepFunctions = [
            () => this.paypremiumnextstep(this.policyDetails),
            () => this.setautodebitnextstep(this.policyDetails),
            () => this.onlineRevivalNextStep(this.policyDetails),
            () => this.emailnextstep(),
            () => this.pannextstep(),
            // () => this.bankUpdatenextstep(),
          ];

          // call loader without await
          this.loadNextStep();

          if (data == '' || data == undefined || data == null) {
            // alert('No response');
            // this.loading = false;
          } else {
            let pData;

            if (typeof this.policyDetails === 'string') {
              pData = JSON.parse(this.policyDetails);
            } else {
              pData = this.policyDetails;
            }
            this.policyCount = this.policyDetailsinforcebanner?.length;
            // let pData = JSON.parse(this.policyDetails);
            // this.policyCount = pData.Table.length;

            // console.log(pData.Table);
            // sessionStorage.setItem('loginCheck', String(true));
            // this.tknService.sartSessionWatcher();
            // this.router.navigate(['postLogin/home']);
            // this.loading = false;
          }
        },
      });
  }

  getDisplayProductName(productName: string): string {
    if (!productName) return '';
    // Remove "Sbi Life", "Sbi Life -", "SBI LIFE -", etc. from start
    return productName.replace(/^sbi\s+life\s*-?\s*/i, '');
  }

  getPolicyClass(status: string): string {
    status = status.toLowerCase();

    if (status.includes('lapse')) {
      return 'policy-ribbon-red';
    }

    if (
      status.includes('matur') ||
      status.includes('surrender') ||
      status.includes('claim') ||
      status.includes('free look cancellation') ||
      status.includes('withdrawal') ||
      status.includes('cancel') ||
      status.includes('dishonour')
    ) {
      return 'policy-ribbon-golden';
    }

    if (status.includes('inforce')) {
      return 'policy-ribbon';
    }

    return '';
  }

  parseDOC(doc: string): Date {
    if (!doc) return new Date(0);

    const [day, mon, year] = doc.split('-');
    const monthMap: any = {
      JAN: 0,
      FEB: 1,
      MAR: 2,
      APR: 3,
      MAY: 4,
      JUN: 5,
      JUL: 6,
      AUG: 7,
      SEP: 8,
      OCT: 9,
      NOV: 10,
      DEC: 11,
    };

    return new Date(+year, monthMap[mon.toUpperCase()], +day);
  }

  getPolicyPriority(status: string): number {
    status = status.toLowerCase();

    if (status.includes('inforce')) return 1;

    if (status.includes('tech lapse') || status.includes('tach lapse'))
      return 2;

    if (status === 'lapse' || status.includes('lapse')) return 3;

    if (status.includes('matur')) return 4;

    // surrendered, withdrawal surrender, flc, claim, etc.
    return 5;
  }

  sortPolicies(policies: any[]): any[] {
    return policies.sort((a, b) => {
      const priorityDiff =
        this.getPolicyPriority(a.STATUS) - this.getPolicyPriority(b.STATUS);

      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      // Same priority → sort by latest DOC first
      return (
        this.parseDOC(b.DATEOFCOMMENCEMENT).getTime() -
        this.parseDOC(a.DATEOFCOMMENCEMENT).getTime()
      );
    });
  }

  get visibleDownloads() {
    return this.showAllDownloads
      ? this.downloadlist
      : this.downloadlist.slice(0, 4);
  }

  // sortDeathClaimPolicies(policies: any[]): any[] {
  //   return policies.sort((a, b) =>
  //     this.parseDOC(b.DATEOFCOMMENCEMENT).getTime() -
  //     this.parseDOC(a.DATEOFCOMMENCEMENT).getTime()
  //   );
  // }
  toggleDownloads() {
    this.showAllDownloads = !this.showAllDownloads;
  }

  toggleMostaccessed() {
    this.showAllMostaccessed = !this.showAllMostaccessed;
  }

  isWithinLast60Days(dateStr: string): boolean {
    if (!dateStr) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const givenDate = new Date(dateStr);
    givenDate.setHours(0, 0, 0, 0);

    const diffInMs = today.getTime() - givenDate.getTime();
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    return diffInDays >= 0 && diffInDays <= 60;
  }


  isWithinValidDays(dateStr: string, frequency: string, status: string): boolean {
    // console.log('aaaaaa', dateStr, frequency);
    // dateStr="2026-03-03T00:00:00"

    if (!dateStr) return false;

    const statusStr = status?.toLowerCase() || '';

    if (statusStr.includes('lapse')) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const givenDate = new Date(dateStr);
    givenDate.setHours(0, 0, 0, 0);

    const diffInMs = today.getTime() - givenDate.getTime();
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

    // Normalize frequency
    const freq = frequency?.toLowerCase()?.trim();

    let allowedDays = 60; // default

    if (freq === 'monthly') {
      allowedDays = 30;
    } else if (
      freq === 'annual' ||
      freq === 'yearly' ||
      freq === 'quarterly' ||
      freq === 'half yearly' ||
      freq === 'lppt'
    ) {
      allowedDays = 60;
    } else {
      return false; // ignore single or unknown
    }

    return diffInDays >= 0 && diffInDays <= allowedDays;
  }

  getFrequencyValue(freq?: string) {
    const longFreq = ['annual', 'yearly', 'quarterly', 'half yearly', 'lppt'];
    const normalizedFreq = freq?.toLowerCase().trim() || '';
    return longFreq.includes(normalizedFreq) ? '60 days' : '30 days';
  }

  isPayPremiumSet(policyData: any) {
    const unpaidPremium = policyData.UNPAIDPREMIUM || policyData.unpaidPremium;

    const daysDifference = Math.abs(
      this.dateService.getDiffInDays(new Date(), unpaidPremium),
    );

    if (policyData.FREQUENCY === 'Monthly' && daysDifference < 15) {
      return true;
    }
    if (
      (policyData.FREQUENCY === 'Yearly' ||
        policyData.FREQUENCY === 'Quarterly') &&
      daysDifference < 30
    ) {
      return true;
    }
    return false;
  }

  thirdBannerRenewal(policyDetails: any) {
    this.policybanner = policyDetails?.Table?.filter((p: any) => {
      const isEligible = this.inforcetechlapseorrenewal(p, 'payprenewal');
      const isWithinRange = this.isPayPremiumSet(p);
      return isEligible && isWithinRange && p?.POLICYPAYMENTMECHANISM?.toLowerCase() === 'direct bill';
    });
    console.log('policybanner', this.policybanner);

    if (!this.policybanner?.length) return;
  }

  thirdBannerRevival(policyDetails: any) {
    this.policybannerRevival = policyDetails?.Table?.filter((p: any) => {
      const isEligible = this.inforcetechlapseorrenewal(p, 'onlineRevival');
      const isWithinRange = this.isRevivalEligible(p);
      return isEligible && isWithinRange;
    });
    console.log('policybanner', this.policybannerRevival);

    if (!this.policybannerRevival?.length) return;
  }

  isRevivalEligible(policyData: any) {
    const unpaidPremium = policyData.UNPAIDPREMIUM || policyData.unpaidPremium;

    const diffInDays = Math.abs(
      this.dateService.getDiffInDays(new Date(), unpaidPremium),
    );
    // console.log('[diffInDays]', diffInDays);

    this.getProductJSONData(policyData.POLICYNO);

    if (
      (this.validProductCode && diffInDays <= 90) ||
      (!this.validProductCode && diffInDays <= 180)
    ) {
      return false;
    }
    return true;
  }

  thirdBannerAutoDebit(policyDetails: any) {
    console.log('policyDetailssss', policyDetails);

    const filteredPolicies = policyDetails?.Table?.filter((policy: any) => {
      const unpaidPremium = policy?.UNPAIDPREMIUM ?? policy?.unpaidPremium;

      return (
        this.inforcetechlapseorrenewal(policy, 'setautodebit') &&
        policy.POLICYPAYMENTMECHANISM?.toLowerCase() === 'direct bill' &&
        unpaidPremium != null
      );
    });

    console.log('filteredPolicies', filteredPolicies);
    this.policyBannerAutoPay = filteredPolicies;
  }

  async nextstepbanner(policyDetails: any) {
    this.carouselItems = [];

    await this.paypremiumnextstep(policyDetails);
    if (this.carouselItems.length >= 3) return;

    await this.setautodebitnextstep(policyDetails);
    if (this.carouselItems.length >= 3) return;

    await this.onlineRevivalNextStep(policyDetails);
    if (this.carouselItems.length >= 3) return;

    this.emailnextstep();
    if (this.carouselItems.length >= 3) return;

    this.pannextstep();
    if (this.carouselItems.length >= 3) return;

    // await this.bankUpdatenextstep();
  }

  async paypremiumnextstep(policyDetails: any) {
    console.log('kkkpaypremiumnextstep');

    // const data = policyDetails?.Table?.filter((p: any) =>
    //   this.inforcetechlapseorrenewal(p, 'payprenewal'),
    // );

    const data = policyDetails?.Table?.filter((p: any) => {
      const isEligible = this.inforcetechlapseorrenewal(p, 'payprenewal');
      const isWithinRange = this.isPayPremiumSet(p);
      const hasUnpaidPremium = p?.UNPAIDPREMIUM != null;

      return isEligible && isWithinRange && hasUnpaidPremium && p?.POLICYPAYMENTMECHANISM?.toLowerCase() === 'direct bill';
    });

    console.log('data', data);

    if (!data?.length) return;
    data.sort((a: any, b: any) => {
      const dateA = moment(a.UNPAIDPREMIUMUNPAIDPREMIUM, 'DD-MMM-YYYY');
      const dateB = moment(b.PREMIUMDUEDATE, 'DD-MMM-YYYY');
      return dateA.diff(dateB); // ascending order
    });
    const policyList = data.map((p: any) => ({
      POLICYNO: p.POLICYNO,
      premium: p.PREMIUMAMOUNT,
      dueDate: p.UNPAIDPREMIUM
    }));
    // const policyNames = data.map((p: any) => p.POLICYNO);

    this.carouselItems.push({
      title: 'Pay Premium',
      policyNames: policyList,
      image: 'assets/images/autpayimage.svg',
      routerLink: 'post/pay-renewal',
      buttonText: '',
      description: 'Click on a policy to quickly pay your premium.',
    });
  }

  async setautodebitnextstep(policyDetails: any) {
    console.log('kkksetautodebitnextstep');

    const policies = policyDetails?.Table || [];

    const filteredPolicies = policies.filter((policy: any) => {
      const unpaidPremium = policy?.UNPAIDPREMIUM ?? policy?.unpaidPremium;

      return (
        this.inforcetechlapseorrenewal(policy, 'setautodebit') &&
        (policy.POLICYPAYMENTMECHANISM || '').toLowerCase() === 'direct bill' &&
        unpaidPremium != null
      );
    });
    console.log('filteredPolicies', filteredPolicies);

    if (!filteredPolicies?.length) return;
    filteredPolicies.sort((a: any, b: any) => {
      const dateA = moment(a.UNPAIDPREMIUM, 'DD-MMM-YYYY');
      const dateB = moment(b.UNPAIDPREMIUM, 'DD-MMM-YYYY');
      return dateA.diff(dateB); // ascending order
    });
    const policyList = filteredPolicies.map((p: any) => ({
      POLICYNO: p.POLICYNO,
      premium: p.PREMIUMAMOUNT,
      dueDate: p.UNPAIDPREMIUM
    }));

    this.carouselItems.push({
      title: 'Set Auto Debit',
      policyNames: policyList,
      image: 'assets/images/autpayimage.svg',
      routerLink: 'post/set-auto-pay',
      buttonText: '',
      description: 'Click on a policy to quickly set up Auto Debit.',
    });
  }

  async onlineRevivalNextStep(policyDetails: any) {
    console.log('kkkonlineRevivalNextStep');

    const data = policyDetails?.Table?.filter((p: any) =>
      this.inforcetechlapseorrenewal(p, 'onlineRevival'),
    );

    if (!data?.length) return;
    data.sort((a: any, b: any) => {
      const dateA = moment(a.UNPAIDPREMIUM, 'DD-MMM-YYYY');
      const dateB = moment(b.UNPAIDPREMIUM, 'DD-MMM-YYYY');
      return dateA.diff(dateB); // ascending order
    });
    const policyList = data.map((p: any) => ({
      POLICYNO: p.POLICYNO,
      premium: p.PREMIUMAMOUNT,
      dueDate: p.UNPAIDPREMIUM
    }));

    this.carouselItems.push({
      title: 'Online Revival (E.DGH)',
      policyNames: policyList,
      image: 'assets/images/autpayimage.svg',
      routerLink: 'post/online-revival-quotation',
      buttonText: '',
      description: 'Click on a policy to quickly revive your policy.',
    });
  }

  emailnextstep() {
    console.log('kkkemailnextstep');

    if (!this.sessionStorageService.getCustomerEmail()) {
      this.carouselItems.push({
        title: 'Update E-mail',
        description: 'Click below to register your Email',
        buttonText: "Let's Go",
        routerLink: 'post/update-email',
        image: 'assets/images/autpayimage.svg',
      });
    }
  }

  pannextstep() {
    console.log('kkkpannextstep');

    if (!this.sessionStorageService.getCustomerPAN()) {
      this.carouselItems.push({
        title: 'Update PAN',
        description: 'Click below to register your PanCard',
        buttonText: "Let's Go",
        routerLink: 'post/update-pan',
        image: 'assets/images/autpayimage.svg',
      });
    }
  }

  // async bankUpdatenextstep() {
  //   console.log('kkkbankUpdatenextstep');

  //   const policyData: any =
  //     await this.bankAccountService.getExistingBankAccountDetails('post');

  //   const hasExistingAccount = !!policyData?.existingAccountNo;

  //   if (!hasExistingAccount) {
  //     this.carouselItems.push({
  //       title: 'Register Bank Account',
  //       description: 'Click below to register your Bank Account',
  //       buttonText: "Let's Go",
  //       routerLink: 'post/update-bank-account',
  //       image: 'assets/images/autpayimage.svg',
  //     });
  //   }
  // }

  inforcetechlapseorrenewal(policy: any, type: any): boolean {
    if (!policy?.STATUS) return false;

    const status = policy.STATUS.toLowerCase().replace(/\s+/g, '');

    let isValidStatus;
    if (type == 'onlineRevival') {
      isValidStatus = status === 'lapse';
    } else {
      isValidStatus =
        status === 'inforce' ||
        status === 'techlapse' ||
        status === 'tachlapse';
    }

    // const hasRenewalDate = !!policy?.RENEWALDATE;

    // return isValidStatus || hasRenewalDate;
    return isValidStatus;
  }

  async next() {
    if (
      this.currentIndex === this.carouselItems.length - 1 &&
      this.carouselItems.length < 3
    ) {
      await this.loadNextStep();
    }

    this.currentIndex = (this.currentIndex + 1) % this.carouselItems.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }

  async loadNextStep() {
    while (
      this.stepIndex < this.stepFunctions.length &&
      this.carouselItems.length < 3
    ) {
      const previousLength = this.carouselItems.length;

      await this.stepFunctions[this.stepIndex]();

      this.stepIndex++;

      if (this.carouselItems.length > previousLength) {
        // NEW: start auto scroll for this item
        const newIndex = this.carouselItems.length - 1;
        const item = this.carouselItems[newIndex];

        if (item.policyNames?.length) {
          this.startChunkAutoScroll('policy-' + newIndex, item.policyNames);
        }
        break;
      }
    }
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.carouselItems.length) %
      this.carouselItems.length;
  }

  redirecttocomponent(policyNo: any, routerLink: any) {
    console.log('sssssredirecttocomponentpolicy', policyNo);

    this.policyNavExtras = {
      state: { policyData: { policy: policyNo } },
    };
    this.router.navigate([`/${routerLink}`], this.policyNavExtras);
  }

  getProductJSONData(policyNumber: any) {
    try {
      // console.log(
      //   '[getProductJSONData] Started for policyNumber:',
      //   policyNumber,
      // );

      // Fetch policy data
      this.policyData = this.sessionStorageService
        .getUserPolicies()
        ?.find((res: any) => res.policyNumber == policyNumber);

      if (!this.policyData) {
        console.error('No policy found for policyNumber:', policyNumber);
        return;
      }

      // console.log('[Policy Data]', this.policyData);

      // Static product JSON
      const res: any = {
        Product_Code: [
          '1Y-01',
          '2Q-01',
          '45-07',
          '2N-01',
          '2T-01',
          '2Q-02',
          '3F-01',
          '3D-01',
          '3C-01',
          '3K-01',
          '2N-02',
          '45-08',
          '3F-02',
          '3D-02',
          '4C-01',
        ],
      };

      this.productList = res?.Product_Code || [];

      // Fetch product code
      const productCode = this.productCodeService.getProductCode(policyNumber);
      this.policyData.productCode = productCode;

      // Proceed only for lapse policies
      if (this.policyData?.status.toLowerCase().includes('lapse')) {
        const policyUin = this.policyData.policyuin;
        if (!productCode || !policyUin) {
          console.warn('Missing productCode or policyUin in policyData.');
          return;
        }

        // Extract version from policy UIN
        const versionMatch = policyUin.match(/V(\d+)$/);
        const finalVersionOutput = versionMatch?.[1] ?? null;
        if (!finalVersionOutput) {
          console.warn('Could not extract version from policyUin:', policyUin);
          return;
        }

        // Match with Product list
        const match = this.productList?.find((code: string) => {
          const [codePrefix, codeSuffix] = code.split('-');
          return (
            codePrefix === productCode &&
            parseInt(finalVersionOutput) >= parseInt(codeSuffix)
          );
        });

        if (match) {
          console.log('[MATCH FOUND] Product Code:', match);
          this.validProductCode = true;
        } else {
          console.warn(
            '[NO MATCH FOUND] ProductCode:',
            productCode,
            '| Version:',
            finalVersionOutput,
          );
          this.validProductCode = false;
        }
      } else {
        // console.log(
        //   'Policy is not in lapse status, skipping product match check.',
        // );
      }

      // console.log('[getProductJSONData] Execution completed successfully.');
    } catch (error) {
      console.warn('[Error in getProductJSONData]:', error);
    }
  }

  buildSlides() {
    this.slides = [];

    // SLIDE 1 (always)
    this.slides.push({
      type: 'activePolicies',
      image: 'assets/images/slide1Full.png',
    });

    // SLIDE 2 (only if data exists)
    if (this.policy60count > 0) {
      this.slides.push({
        type: 'recentRenewals',
        image: 'assets/images/slide2Full.png',
      });
    }

    // Renewal (single slide)
    if (this.policybanner?.length) {
      this.slides.push({
        type: 'renewal',
        data: this.policybanner,
        image: 'assets/images/slide3Full.png',
      });
    }

    // Revival (single slide)
    if (this.policybannerRevival?.length) {
      this.slides.push({
        type: 'revival',
        data: this.policybannerRevival,
        image: 'assets/images/slide3Full.png',
      });
    }

    // Auto debit (single slide)
    if (this.policyBannerAutoPay?.length) {
      this.slides.push({
        type: 'autodebit',
        data: this.policyBannerAutoPay,
        image: 'assets/images/slide3Full.png',
      });
    }
    // });

    console.log('slides', this.slides);
  }
  async enableBiometric() {
    this.showBiometricModal = false;
    const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

    if (!value) {
      console.error('UserInfo missing');
      return;
    }

    const decrypted = this.encryptDecryptService.decryptUsingAES256(value);

    let response = JSON.parse(decrypted || '{}');

    if (typeof response === 'string') {
      response = JSON.parse(response);
    }
    // alert(response);
    // const dob = sessionStorage.getItem('dob');
    let holderDetails = this.sessionStorageService.getCustomerDetails();
    const availability = await this.biometricService.isAvailable();
    const { biometryType } = availability;
    // console.log;
    const biometricTypeStr: string = this.getBiometricTypeString(biometryType);
    // let flagData = sessionStorage.getItem('flag');
    const formattedDate = moment(
      holderDetails.HOLDERPERSONDOB,
      'MM-DD-YYYY',
    ).format('DD/MM/YYYY');

    let strRequest = {
      policynumber: response?.policynumber || '',
      mobilenumber: response?.mobilenumber || '',
      emailid: response?.emailid || '',
      dob: formattedDate,
      mpinno: '',
      deviceuuid: response.deviceuuid,
      platform: response?.platform || '',
      platformid: response.platformid,
      modelno: response?.modelno || '',
      manufacturer: response?.manufacturer || '',
      osversion: response?.osversion || '',
      appversion: response?.appversion || '',
      type: biometricTypeStr,
      flag: 'N',
    };
    const policyNumber = response.policyNumber;
    const mpin = (await this.mpinService.getMPIN()) || '';
    const uniqueLoaderId = String(Math.random());
    this.as.showLoader(uniqueLoaderId);

    this.as
      // .post(ENDPOINTS.AUTH.SET_MPIN, strRequest)
      .post(ENDPOINTS.AUTH.registerMpin, strRequest)
      .pipe(
        finalize(() => {
          this.as.hideLoader(uniqueLoaderId);
          this.loading = false;
        }),
      )
      .subscribe({
        next: async (res: any) => {
          /** Decrypt API response **/
          const decryptedResponse = this.cs.decryptKey(
            res.response,
            environment.key,
            environment.iv,
          );

          const parsed = JSON.parse(decryptedResponse);

          const statusCode = parsed?.Desc?.[0]?.StatusCode;
          const statusDesc = parsed?.Desc?.[0]?.StatusDesc;
          const message = parsed?.Table?.[0]?.Message;

          /** Handle API responses */

          if (statusCode === '200' && message === 'Success') {
            //alert(parsed);
            this.displayPopupComponent.showPopUp('Your Bio matrics enabled');
            await this.biometricService.enableBiometric(policyNumber, mpin);
            this.biometricService.biometricState.next(true);
            // this.router.navigate(['/mpin-success']);

            // sessionStorage.clear();
          } else if (message === 'Failed') {
            this.displayPopupComponent.showPopUp('Bio matrics enabled failed');
          } else {
            this.displayPopupComponent.showPopUp(
              statusDesc || 'Unexpected response',
            );
          }
        },

        error: (err: any) => {
          console.error('SET MPIN API error', err);

          let errorMsg = 'Please try again later';

          try {
            if (err?.error?.response) {
              const decryptedErr = this.cs.decryptKey(
                err.error.response,
                environment.key,
                environment.iv,
              );
              const parsedErr = JSON.parse(decryptedErr);
              errorMsg = parsedErr?.Table?.[0]?.Message || errorMsg;
            }
          } catch { }

          this.displayPopupComponent.showPopUp(errorMsg);
        },
      });

    // alert("Biometric login enabled!");
  }

  // User chooses No
  // async disableBiometric() {
  //   await SecureStoragePlugin.set({
  //     key: 'biometricDisabled',
  //     value: 'true',
  //   });
  //   this.showBiometricModal = false;
  // }
  async disableBiometric() {
    // await SecureStoragePlugin.set({
    //   key: 'biometricDisabled',
    //   value: 'true',
    // });
    await SecureStoragePlugin.set({
      key: 'biometricDisabled',
      value: 'true',
    });

    // this.showBiometricModal = false;
    const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

    if (!value) {
      console.error('UserInfo missing');
      return;
    }

    const decrypted = this.encryptDecryptService.decryptUsingAES256(value);

    let response = JSON.parse(decrypted || '{}');

    if (typeof response === 'string') {
      response = JSON.parse(response);
    }
    // alert(response);
    // const dob = sessionStorage.getItem('dob');
    let holderDetails = this.sessionStorageService.getCustomerDetails();
    const availability = await this.biometricService.isAvailable();
    const { biometryType } = availability;
    // console.log;
    const biometricTypeStr: string = this.getBiometricTypeString(biometryType);
    // let flagData = sessionStorage.getItem('flag');
    const formattedDate = moment(
      holderDetails.HOLDERPERSONDOB,
      'MM-DD-YYYY',
    ).format('DD/MM/YYYY');

    let strRequest = {
      policynumber: response?.policynumber || '',
      mobilenumber: response?.mobilenumber || '',
      emailid: response?.emailid || '',
      dob: formattedDate,
      mpinno: '',
      deviceuuid: response.deviceuuid,
      platform: response?.platform || '',
      platformid: response.platformid,
      modelno: response?.modelno || '',
      manufacturer: response?.manufacturer || '',
      osversion: response?.osversion || '',
      appversion: response?.appversion || '',
      type: 'D',
      flag: 'N',
    };
    const policyNumber = response.policyNumber;
    const mpin = (await this.mpinService.getMPIN()) || '';
    const uniqueLoaderId = String(Math.random());
    this.as.showLoader(uniqueLoaderId);

    this.as
      // .post(ENDPOINTS.AUTH.SET_MPIN, strRequest)
      .post(ENDPOINTS.AUTH.registerMpin, strRequest)
      .pipe(
        finalize(() => {
          this.as.hideLoader(uniqueLoaderId);
          this.loading = false;
        }),
      )
      .subscribe({
        next: async (res: any) => {
          /** Decrypt API response **/
          const decryptedResponse = this.cs.decryptKey(
            res.response,
            environment.key,
            environment.iv,
          );

          const parsed = JSON.parse(decryptedResponse);

          const statusCode = parsed?.Desc?.[0]?.StatusCode;
          const statusDesc = parsed?.Desc?.[0]?.StatusDesc;
          const message = parsed?.Table?.[0]?.Message;

          /** Handle API responses */

          if (statusCode === '200' && message === 'Success') {
            // alert(parsed);
            this.displayPopupComponent.showPopUp('Your Bio matrics Disabled');
            await this.biometricService.enableBiometric(policyNumber, mpin);
            this.biometricService.biometricState.next(false);

            // this.router.navigate(['/mpin-success']);

            // sessionStorage.clear();
          } else if (message === 'Failed') {
            this.displayPopupComponent.showPopUp('Bio matrics enabled failed');
          } else {
            this.displayPopupComponent.showPopUp(
              statusDesc || 'Unexpected response',
            );
          }
        },

        error: (err: any) => {
          console.error('SET MPIN API error', err);

          let errorMsg = 'Please try again later';

          try {
            if (err?.error?.response) {
              const decryptedErr = this.cs.decryptKey(
                err.error.response,
                environment.key,
                environment.iv,
              );
              const parsedErr = JSON.parse(decryptedErr);
              errorMsg = parsedErr?.Table?.[0]?.Message || errorMsg;
            }
          } catch { }

          this.displayPopupComponent.showPopUp(errorMsg);
        },
      });
    this.showBiometricModal = false;
  }
  getBiometricTypeString(biometryType: any): string {
    if (biometryType === BiometryType.FACE_ID || biometryType === 'face') {
      //alert(JSON.stringify(BiometryType.FACE_ID));
      return 'F';
    }

    if (
      biometryType === BiometryType.FINGERPRINT ||
      biometryType === 'fingerprint'
    ) {
      //alert(JSON.stringify(BiometryType.FINGERPRINT));
      return 'B';
    }

    return 'B';
  }

  startAutoScroll() {
    if (!this.policyDetailsinforcebanner?.length) return;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.updateVisiblePolicies();

    this.intervalId = setInterval(() => {
      this.currentIndex3 += this.chunkSize;

      if (this.currentIndex3 >= this.policyDetailsinforcebanner.length) {
        this.currentIndex3 = 0; // loop back
      }

      this.updateVisiblePolicies();
    }, 3500); // 2.5 seconds (adjust as needed)
  }

  updateVisiblePolicies() {
    this.visiblePolicies = this.policyDetailsinforcebanner.slice(
      this.currentIndex3,
      this.currentIndex3 + this.chunkSize
    );
  }

  formatName(name: string): string {
    if (!name) return '';
    const isDesktop = window.innerWidth >= 992; // you can adjust breakpoint

    if (!isDesktop) {
      return name; // mobile → no line break
    }
    const parts = name.split(' ');
    if (parts.length <= 2) return name;

    return parts.slice(0, 2).join(' ') + '<br>' + parts.slice(2).join(' ');
  }

  formatNameSingle(name: string): string {
    if (!name) return '';

    const isDesktop = window.innerWidth >= 992; // you can adjust breakpoint

    if (!isDesktop) {
      return name; // mobile → no line break
    }

    const parts = name.split(' ');
    if (parts.length === 1) return name;

    return parts[0] + '<br>' + parts.slice(1).join(' ');
  }

  startAutoScrollforCong() {
    if (!this.policyDetailsbanner?.length) return;

    if (this.intervalIdCong) {
      clearInterval(this.intervalIdCong);
    }

    this.intervalIdCong = setInterval(() => {
      this.currentIndexCong =
        (this.currentIndexCong + 1) % this.policyDetailsbanner.length;

      this.currentPolicy = this.policyDetailsbanner[this.currentIndexCong];
    }, 3500);
  }

  getChunkedData(key: string, data?: any[]): any[] {
    if (!data?.length) return [];

    const index = this.chunkIndexMap[key] || 0;
    const start = index * this.chunkSizenext;

    return data.slice(start, start + this.chunkSizenext);
  }

  startChunkAutoScroll(key: string, data: any[]) {
    if (!data || data.length <= this.chunkSizenext) return;

    // prevent duplicate interval
    if (this.chunkIntervalMap[key]) return;

    this.chunkIndexMap[key] = 0;

    this.chunkIntervalMap[key] = setInterval(() => {
      const totalChunks = Math.ceil(data.length / this.chunkSizenext);

      this.chunkIndexMap[key] =
        (this.chunkIndexMap[key] + 1) % totalChunks;
    }, 3500);
  }

  fetchFunValueDetails(policyNumber: any, policyObj: any) {

    this.policyIndicatorService
      .isIndigoPolicy(policyNumber, this.loginType) // 1.
      .then((response: any) => {
        if (response) {

          console.log("responseresponseresponseresponse", response)
          // 2.
          this.fundValuedetailsService
            .getMyPolicyDetailsIndigo(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response, policyObj);
            });
        } else {
          // 3.
          this.fundValuedetailsService
            .AsyncFundSwitchDetails(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response, policyObj);
            });
        }
      });
  }

  handleFundResponse(response: any, policyObj?: any) {
    if (response == 0) {
      policyObj.showFund = false;
      return;
    }

    if (response?.fundData?.length > 0) {
      const totalFundValue = response.totalFundValue;

      policyObj.showFund = true;
      policyObj.fundValue =
        '₹' + Number(totalFundValue).toLocaleString('en-IN');

      policyObj.fundTag = 'Updated';
      policyObj.fundTagClass = 'tag-green';
    } else {
      policyObj.showFund = false;
    }
  }

  fetchBonusDetails(policyNumber: any, policyObj: any) {

    this.bonusDetailsService
      .getBonusStatement(policyNumber, this.loginType)
      .then((response: any) => {

        if (response === 0) {
          policyObj.showBonus = false;
          return;
        }

        if (response?.length > 0) {

          const sortedResponse = response.sort((a: any, b: any) => {
            const startYearA = Number(a.FINANCIALYEAR.split('-')[0]);
            const startYearB = Number(b.FINANCIALYEAR.split('-')[0]);
            return startYearB - startYearA;
          });

          const totalBonus = sortedResponse.reduce(
            (sum: number, item: any) => sum + Number(item.BONUS),
            0
          );

          //  attach to policy
          policyObj.showBonus = true;
          policyObj.totalBonus =
            '₹' + Number(totalBonus).toLocaleString('en-IN');

          policyObj.bonusTag = 'Accumulated';
          policyObj.bonusTagClass = 'tag-golden';

        } else {
          policyObj.showBonus = false;
        }
      });
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.intervalIdCong) {
      clearInterval(this.intervalIdCong);
    }
    Object.values(this.chunkIntervalMap).forEach(clearInterval);


    this.destroy$.next();
    this.destroy$.complete();
  }


}

export interface CarouselItem {
  title: string;
  description?: string;
  buttonText: string;
  image: string;
  policyNames?: string[];
  routerLink: string;
}
