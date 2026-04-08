import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { UserDetailsService } from '../../../shared/services/user-detail/user-details.service';
import { PolicyIndicatorService } from '../../../shared/services/policy-indicator/policy-indicator.service';
import { FundValuedetailsService } from '../../../shared/common-component/fund-details/fund-valuedeatils.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import { NomineeUpdateService } from '../../../shared/services/nominee-update/nominee-update.service';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import moment from 'moment';
import { PayPremiumComponent } from '../../../shared/common-component/pay-premium/pay-premium.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { RevivalService } from '../../../shared/services/revival/revival.service';
import { formatDate } from '@angular/common';
import { PayPremiumServiceService } from '../../../shared/common-component/pay-premium/pay-premium-service.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PremiumCertificateService } from '../../../shared/common-component/download-and-statement/premium-certificate/premium-certificate.service';
import { SendMailService } from '../../../shared/services/send-mail/send-mail.service';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';
import { FundDetailsComponent } from '../../../shared/common-component/fund-details/fund-details.component';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';

@Component({
  selector: 'app-my-policy',
  standalone: false,
  templateUrl: './my-policy.component.html',
  styleUrl: './my-policy.component.scss',
})
export class MyPolicyComponent implements AfterViewInit {
  @ViewChild(PayPremiumComponent)
  payPremiumComponent!: PayPremiumComponent;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @Output() errorMsgg = new EventEmitter();
  @ViewChild('tabsWrapper') tabsWrapper!: ElementRef;
  @ViewChildren('policyTab') policyTabs!: QueryList<ElementRef>;
  premiumPayable: any = '';
  selectedPolicyDetail: any;
  policyNavExtras: any;
  showAutoDebit: boolean = false;
  yearList: any;
  isSendOnMail: boolean;
  @ViewChildren('yearElement') yearElements!: QueryList<ElementRef>;
  @ViewChild(FundDetailsComponent)
  fundDetailsComponent: FundDetailsComponent;
  selectedYear: any;
  diffinDays: number;
  // personalData: any;
  alternateMode: any;
  matchedStatus: any;
  errorDisplay(value: any) {
    this.errorMsgg.emit(value);
  }
  policyDetails: any;
  alerts = new Array();
  userdata: any;
  totalFundValue: any = 0;
  fundData: any = {
    isFundAvailable: false,
    data: [],
  };
  loginType = 'post';
  isUlipPolicy = false;
  tillageAtLastPayment: number;
  nomineename: any;
  nomineerelation: any;
  nominees: any;
  selectedPolicyNo: string | null = null;
  policyRules = [
    {
      policyType: ['traditional', 'health'],
      policyTypeSub: ['health insurance', 'term assurance'],
      category: 'Protection',
    },
    {
      policyType: ['traditional'],
      policyTypeSub: ['term assurance'],
      category: 'Protection - TROP',
    },
    {
      policyType: ['traditional'],
      policyTypeSub: ['variable life insurance', 'endowment'],
      category: 'Savings - Non-Participating',
    },
    {
      policyType: ['traditional', 'endowment'],
      policyTypeSub: [
        'endowment',
        'endowment plan',
        'money back',
        'traditional',
        'whole life',
      ],
      category: 'Savings - Par',
    },
    {
      policyType: ['ulip'],
      policyTypeSub: ['ulip'],
      category: 'ULIP',
    },
    {
      policyType: ['ulip pension'],
      policyTypeSub: ['ulip'],
      category: 'Retirement - ULIP',
    },
    {
      policyType: ['pension', 'individual pension', 'pension qrops'],
      policyTypeSub: ['pension', 'individual pension'],
      category: 'Retirement - Non ULIP',
    },
  ];

  downloadlist = [
    {
      label: 'Renewal Receipt',
      icon: 'assets/updated-icons/Renewal premium receipt.svg',
      route: 'post/renewal-premium-receipt',
    },
    {
      label: 'Premium Certificate',
      icon: 'assets/updated-icons/Premium Paid certificate.svg',
      route: 'post/premium-certificate',
    },
    {
      label: 'Fund Statement',
      icon: 'assets/updated-icons/Unit Statement.svg',
      route: 'post/unit-statement',
    },

    {
      label: 'Policy Document',
      icon: 'assets/updated-icons/Policy document.svg',
      route: 'post/policy-document',
    },
    {
      label: 'TDS Certificate',
      icon: 'assets/updated-icons/TDS certificate.svg',
      route: 'post/tds-certificate',
    },
    {
      label: 'Payment Confirmation',
      icon: 'assets/updated-icons/Premium payment acknowledgement.svg',
      route: 'post/acknowledgement',
    },
    {
      label: '',
      icon: '',
      route: '',
    },
    {
      label: '',
      icon: '',
      route: '',
    },
  ];

  singlePolicyDetails: any;
  isFUP: any;
  paymentDueText: any;
  policyData: any;
  policyObj: any;
  sumAssured: any;
  // openpremium: boolean = false;
  showsSlideNaming: any = '';
  policypaypremium: string;
  productCode: any;

  startIndex = 0;
  visibleCount = 5;
  isWebView = window.innerWidth >= 992;
  thumbPosition = 0;
isDragging = false;
isSlidingDone = false;
  constructor(
    private router: Router,
    private cs: CryptoService,
    private sessionStorageService: SessionStorageService,
    private userDetailsService: UserDetailsService,
    private policyIndicatorService: PolicyIndicatorService,
    private fundValuedetailsService: FundValuedetailsService,
    private policyService: PolicyService,
    private policyDetailsService: PolicyDetailsService,
    private nomineeupdateservice: NomineeUpdateService,
    private as: ApiServiceService,
    private apiService: ApiServiceService,
    private route: ActivatedRoute,
    private revivalService: RevivalService,
    private payRenewalService: PayPremiumServiceService,
    private errMsgListService: StringConstantService,
    private premiumCertificateService: PremiumCertificateService,
    private sendMailService: SendMailService,
    private cdr: ChangeDetectorRef,
    private deviceVerification: DeviceVerificationService,
    public dateMethodsService: DateMethodsService,
  ) { }

  // ngOnInit(): void {

  //   let polData = sessionStorage.getItem('policyDetails');
  //   let pData = this.cs.decryptKey(polData, environment.key, environment.iv);
  //   this.policyDetails = JSON.parse(pData);
  //        console.log("policyDetails",this.policyDetails);

  //    if (this.policyDetails?.Table?.length) {
  //   this.fetchFunValueDetails(this.policyDetails.Table[0].POLICYNO);
  // }
  //   let policies: any = this.sessionStorageService.getUserDetails();
  //   console.log("polxxx",policies);
  //   this.userdata = policies;

  // }

  ngOnInit(): void {
    let polData = sessionStorage.getItem('policyDetails');
    let pData = this.cs.decryptKey(polData, environment.key, environment.iv);
    this.policyDetails = JSON.parse(pData);
    console.log('policyDetails', this.policyDetails);

    this.policyDetails.Table = this.policyDetails.Table?.map((policy: any) => ({
      ...policy,
      isInforcePolicy: this.isinforcePolicy(policy.STATUS),
    }));

    this.route.queryParams.subscribe((params) => {
      this.selectedPolicyNo = params['policyNo'] || null;

      if (this.selectedPolicyNo) {
        this.fetchFunValueDetails(this.selectedPolicyNo);
      } else if (this.policyDetails?.Table?.length) {
        this.fetchFunValueDetails(this.policyDetails.Table[0].POLICYNO);
      }
    });

    let policies: any = this.sessionStorageService.getUserDetails();
    console.log('polxxx', policies);
    this.userdata = policies;
    window.addEventListener('resize', () => {
      this.isWebView = window.innerWidth >= 992;
    });
    // const data = this.sessionStorageService.getNomineeDetails();
    // this.nomineedetail = Array.isArray(data) ? data : data ? [data] : [];
    //     console.log("this.nomineedetail",this.nomineedetail);
    this.isUlipPolicy =
      this.policyDetails?.Table?.[0]?.POLICYTYPE?.toLowerCase() === 'ulip' ||
      this.productCode === '1M';
    this.detectMaturityDue();
  }

  ngAfterViewInit() {
    // this.yearElements.changes.subscribe(() => {
    //   if (this.selectedYear) {
    //     this.scrollToYear(
    //       this.selectedYear,
    //       this.selectedPolicyNo || this.policyDetails.Table[0].POLICYNO
    //     );
    //   }
    // });
  }

  onClick() {
    this.router.navigate(['/post/milestone']);
  }

  // scrollTo(sectionId: string): void {
  //   const element = document.getElementById(sectionId);
  //   if (element) {
  //     element.scrollIntoView({
  //       behavior: 'smooth',
  //       block: 'start'
  //     });
  //   }
  // }

  detectMaturityDue() {
    const today = new Date();
    var maturityDiff = this.dateMethodsService.getDiffInDays(
      today,
      new Date(this.policyDetails?.maturityDate),
    );

    if (maturityDiff >= 0 && maturityDiff <= 15) {
      this.alerts.push({
        type: "maturity",
        isDue: true,
        isPending: maturityDiff == 0 ? null : true,
      });
    }
  }

  scrollTo(sectionId: string): void {
    if (!this.singlePolicyDetails?.CustomerPolicyDetails[0]?.NUMERO) return;

    console.log(
      'ssssssss',
      this.singlePolicyDetails?.CustomerPolicyDetails[0]?.NUMERO,
      sectionId,
    );

    const element = document.getElementById(
      `${sectionId}-${this.singlePolicyDetails?.CustomerPolicyDetails[0]?.NUMERO}`,
    );

    console.log(
      'scroll target',
      sectionId,
      this.singlePolicyDetails?.CustomerPolicyDetails[0]?.NUMERO,
      element,
    );

    if (!element) return;

    const yOffset = -120;
    const y =
      element.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  //  async fetchFunValueDetails(policyNumber: any) {
  //   console.log("policyNumber",policyNumber);
  //   this.policydata(policyNumber);
  //   this.getNomineeData(policyNumber);
  //   try {
  //     const isIndigo = await this.policyIndicatorService
  //       .isIndigoPolicy(policyNumber, this.loginType);

  //     let response;

  //     if (isIndigo) {
  //       response = await this.fundValuedetailsService
  //         .getMyPolicyDetailsIndigo(policyNumber, this.loginType);
  //     } else {
  //       response = await this.fundValuedetailsService
  //         .AsyncFundSwitchDetails(policyNumber, this.loginType);
  //     }

  //     this.handleFundResponse(response);

  //   } catch (error) {
  //     console.error('Error fetching fund value details:', error);
  //     this.totalFundValue = 0;
  //     // Optional: show user-friendly message
  //     // this.showErrorToast('Something went wrong. Please try again.');
  //   }
  // }

  // process funds response
  handleFundResponse(response: any) {
    console.log('responsefundvaue', response);

    if (response == 0) {
      // failure
      this.resetAll(); // reset in failure
    } else if (response?.fundData?.length > 0) {
      this.fundData = {
        isFundAvailable: true,
        data: response.fundData,
        productName: response.productName,
      };
      console.log('fundData', this.fundData);

      this.totalFundValue =
        this.fundData.data[this.fundData.data.length - 1].totalFundValue;
    } else {
      this.resetAll(); // reset in failure
    }
  }

  resetAll() {
    this.fundData = {
      isFundAvailable: false,
      data: [],
    };
    this.totalFundValue = 0;
  }

  policydata(policyNumber: any) {
    this.policyDetailsService
      .getMyPolicyDetails(policyNumber, '', this.loginType)
      .then((myPolicyData: any) => {
        console.log('policydara', myPolicyData);
        // Raw values
        const dobStr = this.userdata.HOLDERPERSONDOB;
        const docStr = myPolicyData?.CustDls?.CustomerPolicyDetails?.DOC;
        const paymentTerm = Number(
          myPolicyData?.CustDls?.CustomerPolicyDetails?.PAYMENT_TERM,
        );

        this.policyData = myPolicyData?.CustDls?.CustomerPolicyDetails;
        this.isFUP = myPolicyData?.CustDls?.CustomerPolicyDetails?.FUP_DATE;
        this.calculateFUP();

        //  Parse DOB (MM-DD-YYYY)
        const [month, day, year] = dobStr.split('-');
        const dob = new Date(year, month - 1, day);

        // Parse DOC
        const doc = new Date(docStr);

        // Calculate last payment date
        const lastPaymentDate = new Date(doc);
        lastPaymentDate.setFullYear(
          lastPaymentDate.getFullYear() + paymentTerm,
        );

        // Calculate age at last payment date
        let ageAtLastPayment =
          lastPaymentDate.getFullYear() - dob.getFullYear();

        const birthdayOccurred =
          lastPaymentDate.getMonth() > dob.getMonth() ||
          (lastPaymentDate.getMonth() === dob.getMonth() &&
            lastPaymentDate.getDate() >= dob.getDate());

        if (!birthdayOccurred) {
          ageAtLastPayment--;
        }
        this.tillageAtLastPayment = ageAtLastPayment;

        console.log('Customer will pay till age:', ageAtLastPayment);
      });
  }

  async getNomineeData(policyNumber: string) {
    try {
      const response: any =
        await this.nomineeupdateservice.getNomineeAppointeeDetails(
          this.loginType,
        );
      console.log('Nominee data for policy', policyNumber, response);

      const table = response?.NewDataSet?.Table;
      if (!table || !Array.isArray(table)) {
        console.warn('No nominee data available for policy', policyNumber);
        this.nominees = []; // reset
        return;
      }

      // Filter all nominees for the given policy number (case-insensitive)
      this.nominees = table
        .filter(
          (val: any) =>
            val.POLICYNUMBER?.toLowerCase() === policyNumber.toLowerCase(),
        )
        .map((nominee: any) => ({
          name: nominee.NOMINEE_APPOINTEE_NAME || '',
          relation: nominee.RELATIONSHIP || '',
        }));

      if (this.nominees.length === 0) {
        console.warn('No nominees found for policy', policyNumber);
      }
    } catch (error) {
      console.error(
        'Error fetching nominee data for policy',
        policyNumber,
        error,
      );
      this.nominees = []; // reset on error
    }
  }

  getDisplayProductName(productName: string): string {
    if (!productName) return '';
    // Remove "Life Of - " (case-insensitive) from start
    return productName.replace(/^Sbi Life -\s*/i, '');
  }

  fetchFunValueDetails(policyNumber: any) {
    console.log('policyNumber', policyNumber);
    this.selectedPolicyNo = policyNumber;

    const selectedIndex = this.policyDetails.Table.findIndex(
      (p: any) => p.POLICYNO === policyNumber,
    );
    if (this.isWebView) {
      if (selectedIndex < this.startIndex) {
        this.startIndex = selectedIndex;
      } else if (selectedIndex >= this.startIndex + this.visibleCount) {
        this.startIndex = selectedIndex - this.visibleCount + 1;
      }
    }
    setTimeout(() => {
      const selectedTab = document.getElementById(`tab-${policyNumber}-btn`);

      if (selectedTab && this.tabsWrapper) {
        const wrapper = this.tabsWrapper.nativeElement;

        wrapper.scrollTo({
          left: selectedTab.offsetLeft - 10,
          behavior: 'smooth',
        });
      }
    }, 200);
    this.getAlternateMode(policyNumber);
    this.getPolicy(policyNumber);
    this.policydata(policyNumber);
    this.getNomineeData(policyNumber);
    this.setautodebitactions(policyNumber);
    this.loadDetails(policyNumber);
  }

  getPolicy(obj: any) {
    // const clientid = this.userDetail?.Table[0]?.PL_PERSON_ID;
    const policynumber = obj;
    let strRequest: any = { policynumber };

    console.log(strRequest);

    this.as.post(ENDPOINTS.POST.GET_POLICY_DETAIL, strRequest).subscribe({
      next: (res: any) => {
        let response = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv,
        );
        console.log(response);
        this.singlePolicyDetails = JSON.parse(response);
        console.log(this.singlePolicyDetails);
        this.calculateTotalFund(this.singlePolicyDetails?.FundValueDetails)
        console.log(
          this.singlePolicyDetails?.CustomerPolicyDetails[0]?.NOMINEE,
        );
        // this.perPolicy = response;

        // console.log(this.perPolicy);
        // this.policyNo = policynumber;
        // this.cdr.detectChanges();
      },
      error: (err: any) => {
        let msg = this.cs.decryptKey(
          err.error.text,
          environment.key,
          environment.iv,
        );
      },
      complete: () => {
        // this.respectivePolicyDetails
        // this.tempPolicy = sessionStorage.getItem('policyDetails');
        // let pData = this.cs.decryptKey(this.tempPolicy, environment.key, environment.iv);
        // this.policyDetails = JSON.parse(pData);
        // this.policyCount = this.policyDetails?.Table?.length;
        // console.log("policydetaiols",this.policyDetails);
        //   let data = JSON.parse(pData);
        //   if (data == "" || data == undefined || data == null) {
        //   }
        //   else {
        //     let pData = JSON.parse(this.policyDetails);
        //     this.policyCount = pData.Table.length;
        //   }
      },
    });
  }

  getAlternateMode(policyNumber: any) {
    this.policyDetailsService
      .getAlternatMode(policyNumber, this.loginType)
      .then((response) => {
        this.alternateMode = response;
        this.detectPremiumDue();
      });
  }

  detectPremiumDue = () => {
    const today = new Date();

    var renewalDiff = this.dateMethodsService.getDiffInDays(
      new Date(this.policyDetails?.FUP_DATE),
      today,
    );
    var policyStatus = this.policyDetails?.STATUS.toLowerCase();

    if (
      renewalDiff >= -15 &&
      renewalDiff <= 15 &&
      this.alternateMode == "Direct Bill" &&
      (policyStatus == "inforce" ||
        policyStatus == "in force" ||
        policyStatus?.includes("lapse"))
    ) {
      this.alerts.push({
        type: "premium",
        isDue: true,
        isPending: renewalDiff == 0 ? null : renewalDiff > 0 ? false : true,
      });
    }
  };

  calculateTotalFund(response: any) {
    console.log('calculateTotalFund responseee', response)
    var jsonData = new Array();

    if (!Array.isArray(response)) jsonData.push(response);
    else jsonData = response;

    var totalFundValue = 0;
    for (var i = 0; i < jsonData.length; i++) {
      var VALUE;

      VALUE = Math.round(jsonData[i].VALUE * 100) / 100;
      if (VALUE == undefined) {
        VALUE = 0;
      }
      totalFundValue = totalFundValue + VALUE;
    }

    this.totalFundValue = totalFundValue;
  }

  getMatchedPolicy(policy: any) {
    if (
      policy?.POLICYNO === this.singlePolicyDetails?.CustomerPolicyDetails?.[0]?.NUMERO
    ) {

      return this.singlePolicyDetails.CustomerPolicyDetails[0];
    }
    return null;
  }

  calculateFUP() {
    if (!this.isFUP) {
      // No due pending / fully paid
      this.paymentDueText = null;
      return;
    }

    const today = new Date();
    const fupDate = new Date(this.isFUP);

    // Remove time for accurate day diff
    today.setHours(0, 0, 0, 0);
    fupDate.setHours(0, 0, 0, 0);

    console.log('ffffffff', fupDate, this.isFUP);

    const diffInMs = fupDate.getTime() - today.getTime();
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays > 0) {
      // Future FUP
      this.paymentDueText = `${diffInDays} Days Left`;
    } else {
      // Overdue
      this.paymentDueText = `${this.formatDate(fupDate)} [Over due]`;
    }
    console.log('diffInDays', diffInDays);
    this.diffinDays = diffInDays

    if (diffInDays >= -180) {
      this.showsSlideNaming = 'Slide to Pay Premium';
      return;
    }

    // 2️⃣ Overdue more than 180 days → Online Revival
    if (diffInDays < -180) {
      this.showsSlideNaming = 'Slide to Revive Now';
      return;
    }
  }

  redirectToPayPremium(policyno: any) {
    console.log(
      'policyDataredirectToPayPremium',
      this.policyData,
      this.policyDetails,
    );

    this.selectedPolicyDetail = this.policyDetails?.Table.find(
      (val: any) => val.POLICYNO == policyno,
    );

    console.log('this.slecetdpolicydetail', this.selectedPolicyDetail);

    this.policypaypremium =
      policyno + '_payPrem_' + this.sessionStorageService.getCustomerId();

    //////////////////////////////////////////

    var fupa = moment(this.selectedPolicyDetail?.UNPAIDPREMIUM);
    var advancePremAllowedBeforeDaysa =
      this.policyData?.FREQUENCY.toLowerCase() == 'monthly' ? 15 : 30;
    if (fupa.diff(moment(), 'days') > advancePremAllowedBeforeDaysa) {
      var advancePremMsga = `Premium can be paid only ${advancePremAllowedBeforeDaysa} days in advance. Your next due date is ${moment(
        fupa,
        'DD MM YYYY hh:mm:ss',
      ).format('DD-MM-YYYY')}`;
      this.displayPopUpComponent.showPopUp(advancePremMsga, () =>
        window.location.reload(),
      );
      return;
    }

    console.log('redirectToPayPremiumpolicyDetails', this.selectedPolicyDetail);

    let isAdvancePremiumAllowed = () => {
      let fup = moment(this.selectedPolicyDetail?.PREMIUMDUEDATE, 'DD/MM/YYYY');
      let frequency = this.selectedPolicyDetail?.FREQUENCY;
      let advancePremAllowedBeforeDays =
        frequency?.toLowerCase() == 'monthly' ? 15 : 30;
      if (fup.diff(moment(), 'days') > advancePremAllowedBeforeDays) {
        let advancePremMsg = `Premium can be paid only ${advancePremAllowedBeforeDays} days in advance. Your next due date is ${moment(
          fup,
          'DD MM YYYY hh:mm:ss',
        ).format('DD-MM-YYYY')}`;
        this.errorDisplay(advancePremMsg);
        return false;
      } else {
        return true;
      }
    };
    let isLapsedPolicy = () => {
      return new Promise<boolean>((resolve) => {
        let fup = moment(
          this.selectedPolicyDetail?.PREMIUMDUEDATE,
          'DD/MM/YYYY',
        );
        const policyStatus = this.policyData?.STATUS?.toLowerCase();

        console.log('policyStatus', policyStatus);

        if (policyStatus == this.errMsgListService.policyStatus) {
          this.errorDisplay(this.errMsgListService.lapseSurrenderedNotAllowed);
          return resolve(true);
        }
        if (
          this.revivalService.productsCompulsoryAllowedForRenewal.includes(
            policyno.slice(0, 2),
          )
        ) {
          return resolve(false);
        }

        let today = moment();
        let dif = Math.abs(fup.diff(today, 'days'));
        if (policyStatus.includes('lapse') && dif > 179) {
          this.revivalService
            .isDHGFilledOnSameDay(policyno)
            .then((isDGHFilled) => {
              if (isDGHFilled) resolve(false);
              else {
                this.errorDisplay(this.errMsgListService.postLoginReviveMsg);
                resolve(true);
              }
            });
        } else {
          resolve(false);
        }
      });
    };

    /////////////////////////////////////////

    this.apiService.callServiceHits(
      'PayPremiumPageLoad',
      this.policypaypremium,
      '',
    );
    this.payRenewalService
      .getPolicyPayPremiumDetails(
        policyno,
        this.userdata.HOLDERPERSONDOB,
        'post',
        false,
      )
      .subscribe(async (response: any) => {
        console.log('getPolicyPayPremiumDetailsresponse', response);
        this.premiumPayable = response?.PolicyDetails?.ScreenData?.GrossAmt;

        if (response?.PolicyDetails?.ScreenData?.ErrDesc) {
          this.displayPopUpComponent.showPopUp(
            response?.PolicyDetails?.ScreenData?.ErrDesc,
            () => window.location.reload(),
          );
          return;
        }

        console.log(
          'this.userdata.HOLDERPERSONDOB',
          this.userdata.HOLDERPERSONDOB,
        );

        if (await isLapsedPolicy()) {
          return;
        } else if (!isAdvancePremiumAllowed()) {
          return;
        }

        this.revivalService
          .getRPPaymentStatusGlobal(
            policyno,
            this.userdata.HOLDERPERSONDOB,
            'post',
          )
          .then((response: any) => {
            console.log('responsegetRPPaymentStatusGlobal', response);

            let transactionStatus =
              response?.PolicyData?.Table?.TXN_STATUS.toLowerCase().trim();
            transactionStatus = transactionStatus == 'success' ? 1 : 0;
            console.log('transactionStatus', transactionStatus);

            if (transactionStatus == '0') {
              // removed Check pan exeist code
              this.apiService
                .callServiceHits('PayPremium', this.policypaypremium, policyno)
                .then(() => {
                  let formattedDate = formatDate(Date(), 'dd-MM-yyyy', 'en-US');
                  // let finalUrl = "";
                  let finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${policyno}&PremiumAmount=${this.premiumPayable}&quotation=2AOL5117000990134795030820114127&date=${formattedDate}&Source=PL&PLDate=${formattedDate}`;
                  // let finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${this.formInputs.policyNumber}&&PremiumAmount=${this.premiumPayable}&Date=${formattedDate}`;

                  if (false) window.open(finalUrl, '_self');
                  else if (this.deviceVerification.isIOS()) {
                    window.location.href = finalUrl;
                  } else {
                    window.open(finalUrl, '_blank');
                  }
                });
            } else {
              this.displayPopUpComponent.showPopUp(
                this.errMsgListService.noPremiumPending,
              );
            }
          });
      });
  }

  redirectToOnlineRevival(policyNumber: any) {
    // this.showsSlideNaming = "Slide to Revive Now"
    // this.router.navigate(['/postLogin/online-revival-quotation']);

    //       var fupa = moment(this.policyData?.UNPAIDPREMIUM);
    // var advancePremAllowedBeforeDaysa =
    //   this.policyData?.FREQUENCY.toLowerCase() == "monthly" ? 15 : 30;
    // if (fupa.diff(moment(), "days") > advancePremAllowedBeforeDaysa) {
    //   var advancePremMsga = `Premium can be paid only ${advancePremAllowedBeforeDaysa} days in advance. Your next due date is ${moment(
    //     fupa,
    //     "DD MM YYYY hh:mm:ss",
    //   ).format("DD-MM-YYYY")}`;
    //   this.displayPopUpComponent.showPopUp(advancePremMsga);
    //   return;
    // }

    this.router.navigate(['/post/online-revival-quotation'], {
      queryParams: { policyNumber },
    });
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  onReviveSlideOLD(event: Event, policyno: any) {
    const checked = (event.target as HTMLInputElement).checked;

    console.log('policyData', this.policyData, policyno);

    if (checked) {
      console.log('Redirecting...');
      // call API, navigate, etc.
      // this.router.navigate(['/revive']);

      if (policyno) {
        const today = new Date();
        const fupDate = new Date(this.isFUP);

        // Remove time for accurate day diff
        today.setHours(0, 0, 0, 0);
        fupDate.setHours(0, 0, 0, 0);

        console.log('ffffffff', fupDate, this.isFUP);

        const diffInMs = fupDate.getTime() - today.getTime();
        const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
        console.log('policyno', policyno);

        console.log('Diff in days:', diffInDays, this.isFUP);

        // 1️⃣ Future OR overdue up to 180 days → Pay Premium
        if (diffInDays >= -180) {
          this.redirectToPayPremium(policyno);
          return;
        }

        // 2️⃣ Overdue more than 180 days → Online Revival
        if (diffInDays < -180) {
          this.redirectToOnlineRevival(policyno);
          return;
        }

        //   this.openpremium = true;

        // //  this.payPremiumComponent.showPolicyDetails = false;

        //   var fup = moment(this.policyData?.UNPAIDPREMIUM);
        //   var advancePremAllowedBeforeDays =
        //     this.policyData?.FREQUENCY.toLowerCase() == "monthly" ? 15 : 30;
        //   if (fup.diff(moment(), "days") > advancePremAllowedBeforeDays) {
        //     var advancePremMsg = `Premium can be paid only ${advancePremAllowedBeforeDays} days in advance. Your next due date is ${moment(
        //       fup,
        //       "DD MM YYYY hh:mm:ss",
        //     ).format("DD-MM-YYYY")}`;
        //     this.displayPopUpComponent.showPopUp(advancePremMsg);
        //   } else {
        //     // policyno = this.policyData?.policyNumber;
        //     this.policyObj = {
        //       policyNumber: policyno,
        //       DOB: this.sessionStorageService.getCustomerDOB(),
        //       loginType: this.loginType,
        //       isFormOR: false,
        //     };
        //     // this.payPremiumComponent.sumAssured = this.policyData?.policySumAssured
        //     //   ? this.policyData?.policySumAssured
        //     //   : "";

        //     this.sumAssured = this.policyData?.policySumAssured ? this.policyData?.policySumAssured : "";
        //     // this.fetchMyPolicyDetails(this.policyNo);
        //   }
      }
    }
  }
  onReviveSlide(event: Event | null, policyno: any) {
    //  Fix: handle null safely
    let checked = true; // default for button

    if (event) {
      checked = (event.target as HTMLInputElement).checked;
    }

    console.log('policyData', this.policyData, policyno);

    if (checked) {
      console.log('Redirecting...');

      if (policyno) {
        const today = new Date();
        const fupDate = new Date(this.isFUP);

        today.setHours(0, 0, 0, 0);
        fupDate.setHours(0, 0, 0, 0);

        const diffInMs = fupDate.getTime() - today.getTime();
        const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

        console.log('Diff in days:', diffInDays, this.isFUP);

        if (diffInDays >= -180) {
          this.redirectToPayPremium(policyno);
          return;
        }

        if (diffInDays < -180) {
          this.redirectToOnlineRevival(policyno);
          return;
        }
      }
    }
  }

  onclickGetButton(isFormOr: any = false) {
    console.log('isFormOr', isFormOr);

    // this.payRenewalComponent.showPolicyDetails = false;
    // let policyData = this.policyDropdownComponent.getSelectedPolicyData();
    // console.log("policyData",policyData);
  }

  showPopup(msg: any) {
    // if (this.errMsgserviceList.postLoginReviveMsg == msg) {
    //   this.doubleActionComponent.action1 = "skip";
    //   this.doubleActionComponent.action2 = "reviveNow";
    //   this.doubleActionComponent.show = true;
    //   this.doubleActionComponent.popUpMsgg = msg;
    // } else {
    this.displayPopUpComponent.showPopUp(msg);
    // }
  }

  getPolicyCategory(policyType: string, policyTypeSub: string): string {
    const pt = policyType?.toLowerCase().trim();
    const pts = policyTypeSub?.toLowerCase().trim();

    const rule = this.policyRules.find(
      (r) =>
        r.policyType.some((t) => pt.includes(t)) &&
        r.policyTypeSub.some((s) => pts.includes(s)),
    );

    return rule?.category ?? 'N/A';
  }

  setautodebitactions(policyno: any): void {
    const policy = this.policyDetails?.Table?.find(
      (p: any) => p?.POLICYNO == policyno,
    );

    if (!policy) {
      this.showAutoDebit = false;
      return;
    }

    console.log('policyxxxx', policy);

    if (policy?.POLICYTYPESUB?.toLowerCase() === 'ulip') {
      this.downloadlist.push({ label: '', icon: '', route: '' });
    }

    this.showAutoDebit =
      this.inforcetechlapseorrenewal(policy, 'setautodebit') &&
      policy.POLICYPAYMENTMECHANISM?.toLowerCase() === 'direct bill';
    console.log(this.showAutoDebit, "showautodebit")
  }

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

  redirecttocomponent(policyNo: any, routerLink: any) {
    console.log('sssssredirecttocomponentpolicy', policyNo);

    this.policyNavExtras = {
      state: { policyData: { policy: policyNo } },
    };
    this.router.navigate([`/${routerLink}`], this.policyNavExtras);
  }

  loadDetails(policyNo: any) {
    let customerDetails = this.sessionStorageService.getCustomerDetails();
    var encryptedPolicyList: any = this.sessionStorageService.getUserPolicies();
    if (typeof encryptedPolicyList === 'string') {
      encryptedPolicyList = JSON.parse(encryptedPolicyList);
    }
    if (Array.isArray(encryptedPolicyList)) {
      const matchedPolicy = encryptedPolicyList.find(
        (policy: any) => policy.policyNumber === policyNo,
      );

      console.log('matchedPolicy', matchedPolicy);
      console.log(matchedPolicy.maturityDate, "hello")
      this.matchedStatus=matchedPolicy.status
      console.log("theMatchedStatus",this.matchedStatus)

      if (matchedPolicy) {
        const issueDate = matchedPolicy.policyIssueDate;
        console.log('Matched Policy Issue Date:', issueDate);

        this.generateYearList(issueDate);
        this.cdr.detectChanges();
        if (this.yearList.length) {
          this.selectedYear = this.yearList[0];

          // setTimeout(() => {
          //   this.scrollToYear(this.selectedYear,policyNo);
          // }, 200);
        }
        console.log('helo2', matchedPolicy);
      } else {
        console.log('No matching policy found for policyNo:', policyNo);
      }
    } else {
      console.log('Invalid policy list format:', encryptedPolicyList);
    }
    console.log(policyNo);

    console.log(customerDetails, 'customerDetails', encryptedPolicyList);
  }

  //   generateYearList(issueDateStr: string) {
  //     this.yearList = []; // clear old values

  //     // convert DD-MM-YYYY or YYYY-MM-DD to date safely
  //     let parts = issueDateStr.includes("-")
  //       ? issueDateStr.split("-")
  //       : [issueDateStr];
  //     let year =
  //       parts[2]?.length === 4
  //         ? parseInt(parts[2]) // if DD-MM-YYYY
  //         : parseInt(parts[0]); // if YYYY-MM-DD

  //     const today = new Date();
  //     const currentYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;

  //     for (let y = year; y <= currentYear; y++) {
  //       const nextYear = (y + 1).toString().substring(2);
  //       this.yearList.push(`${y}-${nextYear}`);
  //     }
  // this.yearList.reverse();
  // this.selectedYear = null;
  //     // set latest year by default
  //     // this.selectedYear = this.yearList[0];
  //     console.log('genYearList', this.yearList);

  //     setTimeout(() => {
  //   if (this.receiptContainer) {
  //     this.receiptContainer.nativeElement.scrollLeft = 0;
  //   }
  // }, 0);

  //   }

  // generateYearList(issueDateStr: string) {

  //   this.yearList = [];
  //   this.selectedYear = ''; // reset dropdown

  //   let parts = issueDateStr.includes("-")
  //     ? issueDateStr.split("-")
  //     : [issueDateStr];

  //   let year =
  //     parts[2]?.length === 4
  //       ? parseInt(parts[2])
  //       : parseInt(parts[0]);

  //   const today = new Date();
  //   const currentYear = today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;

  //   for (let y = year; y <= currentYear; y++) {
  //     const nextYear = (y + 1).toString().substring(2);
  //     this.yearList.push(`${y}-${nextYear}`);
  //   }

  //   this.yearList.reverse();
  // }

  onClickDownload(
    policyNo: any,
    action: any,
    input1: any,
    input2: any,
    isEmail: any,
  ) {
    this.isSendOnMail = isEmail;
    this.proceedForStatement(policyNo, action, input1, input2);
  }

  async proceedForStatement(
    policyNo: any,
    action: any,
    inputValue: any,
    toDate: any,
  ) {
    try {
      const dob = moment(
        this.sessionStorageService.getCustomerDOB(),
        'DD-MM-YYYY',
      ).format('MM/DD/YYYY');

      // ---------- PPC ACTION ----------
      if (action !== 'PPC') return;

      const dobFormatted = this.formatDOBtoMMDDYYYY(dob);

      if (!dobFormatted) {
        console.error('Invalid DOB. Cannot proceed with PDF download.');
        return;
      }

      // ---------- DOWNLOAD PDF ----------
      const data: any = await this.premiumCertificateService.downloadPPCPDF(
        policyNo,
        inputValue,
        dob,
        this.loginType,
        this.isSendOnMail,
        dobFormatted,
      );

      console.log(data, 'PDF data');

      if (!this.isSendOnMail) return;

      // ---------- SEND MAIL ----------
      const response: any = await this.sendMailService.sendMail(
        data,
        `${policyNo}_PPC.pdf`,
        this.sessionStorageService.getCustomerEmail(),
        'PC',
        '',
        policyNo,
        dob,
      );

      if (response === '1') {
        this.displayPopUpComponent.showPopUp(
          this.errMsgListService.sendStatementOnEmailSuccess(
            this.sessionStorageService.getCustomerEmail(),
          ),
        );
      } else {
        this.emailFailureMsg('Premium Paid Certificate');
      }
    } catch (err: any) {
      console.error(err);
      this.displayPopUpComponent.showPopUp(err);
    }
  }

  formatDOBtoMMDDYYYY(dob: string): string {
    const date = new Date(dob);

    if (isNaN(date.getTime())) {
      console.error('Invalid date format received:', dob);
      return '';
    }

    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${month}${day}${year}`;
  }

  emailFailureMsg(docName: string) {
    this.displayPopUpComponent.showPopUp(
      `Failed to send ${docName} on email. Kindly try again later.`,
    );
  }

  onYearChange(event: any, policy: any) {
    this.selectedYear = event.target.value;
    this.scrollToYear(this.selectedYear, policy);
  }

  // scrollToYear(year: string, policy: any) {
  //   const element = document.getElementById(`year-${policy}-${year}`);

  //   if (element) {
  //     element.scrollIntoView({
  //       behavior: 'smooth',
  //       inline: 'center',
  //       block: 'nearest'
  //     });
  //   }
  // }

  scrollToYear(year: string, policy: any) {
    const element = document.getElementById(`year-${policy}-${year}`);

    if (!element) return;

    const container = element.closest('.receipt-scroll') as HTMLElement;

    if (!container) return;

    const elementLeft = element.offsetLeft;
    const elementWidth = element.offsetWidth;
    const containerWidth = container.clientWidth;

    let scrollPosition;

    // const scrollPosition =
    //      elementLeft - (containerWidth / 1) + (elementWidth / 2);
    if (window.innerWidth < 992) {
      // Mobile / Tablet
      scrollPosition = elementLeft - containerWidth / 2 + elementWidth / 2;
    } else {
      // Desktop
      scrollPosition = elementLeft - containerWidth / 1 + elementWidth / 2;
    }

    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    });
  }

  generateYearList(issueDateStr: string) {
    this.yearList = [];
    let parts = issueDateStr.includes('-')
      ? issueDateStr.split('-')
      : [issueDateStr];
    let year = parts[2]?.length === 4 ? parseInt(parts[2]) : parseInt(parts[0]);

    const today = new Date();
    const currentYear =
      today.getMonth() >= 3 ? today.getFullYear() : today.getFullYear() - 1;

    for (let y = year; y <= currentYear; y++) {
      const nextYear = (y + 1).toString().substring(2);
      this.yearList.push(`${y}-${nextYear}`);
    }
    this.yearList.reverse();

    // Reset selected year after list generation
    this.selectedYear = this.yearList[0]; // Default to the most recent year
  }

  trackByYear(index: number, year: string) {
    return year;
  }

  //policy tab
  get visiblePolicies() {
    if (!this.policyDetails?.Table) return [];

    if (!this.isWebView) {
      return this.policyDetails.Table;
    }

    return this.policyDetails.Table.slice(
      this.startIndex,
      this.startIndex + this.visibleCount,
    );
  }

  nextTabs() {
    if (this.startIndex + this.visibleCount < this.policyDetails.Table.length) {
      this.startIndex++;
    }
  }

  prevTabs() {
    if (this.startIndex > 0) {
      this.startIndex--;
    }
  }

  isinforcePolicy(status: string) {
    let lowerCaseStatus = status.toLowerCase();
    lowerCaseStatus = lowerCaseStatus.replaceAll(" ", "");
    return lowerCaseStatus == "inforce" ? true : false;
  }

  canShowAction(): boolean {
  return (
    this.isFUP &&
    (
      this.matchedStatus == 'Inforce' ||
      this.matchedStatus == 'in force' ||
      this.matchedStatus?.toLowerCase().includes('lapse')
    )
  );
}
startDrag(event: any) {
  this.isDragging = true;
}

onDrag(event: any) {
  if (!this.isDragging) return;

  const clientX = event.touches
    ? event.touches[0].clientX
    : event.clientX;

  const track = document.querySelector('.slide-track') as HTMLElement;
  if (!track) return;

  const rect = track.getBoundingClientRect();

  let position = ((clientX - rect.left) / rect.width) * 100;

  if (position < 0) position = 0;
  if (position > 100) position = 100;

  this.thumbPosition = position;
}

endDrag(policyNo: any) {
  if (!this.isDragging) return;

  this.isDragging = false;

  if (this.thumbPosition > 80) {
    //  Success
    this.thumbPosition = 100;
    this.isSlidingDone = true;

    setTimeout(() => {
      this.onReviveSlide(null, policyNo);
    }, 300);
  } else {
    //  Reset
    this.thumbPosition = 0;
  }
}
isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}
}
