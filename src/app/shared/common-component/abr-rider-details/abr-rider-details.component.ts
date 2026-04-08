import {
  Component,
  ElementRef,
  Input,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../global-component/double-action-popup/double-action-popup.component';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ServiceListService } from '../../app-string/service-list.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { PolicyDetailsService } from '../../services/policy-details/policy-details.service';
import { UserDetailsService } from '../../services/user-detail/user-details.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { SetAutoDebitService } from '../set-auto-debit-details/set-auto-debit.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { PayPremiumServiceService } from '../pay-premium/pay-premium-service.service';
import { AbrRiderDetailsService } from './service/abr-rider-details.service';
import { AbrRiderEligibiltyService } from './service/abr-rider-eligibilty.service';
import { AbrRiderPdfService } from './service/abr-rider-pdf.service';
import {
  nationalities,
  occupationOptions,
  defenceForceNames,
  residentStatuses,
  DefenceOccupation,
  nRiCOuntryList,
  declinedCountries,
  standardCountries,
  AbrRiderList,
} from './service/abr-properties';
import { Tooltip } from 'bootstrap';
import { SucWrapperService } from './service/suc-wrapper.service';
import moment from 'moment';
import { catchError, firstValueFrom, map, of } from 'rxjs';
import { formatDate } from '@angular/common';
import { AbrRiderStatusService } from './service/abr-rider-status.service';
import { MandateTypesComponent } from '../mandate-types/mandate-types.component';
import { Preferences } from "@capacitor/preferences";
@Component({
  selector: 'app-abr-rider-details',
  standalone: false,
  templateUrl: './abr-rider-details.component.html',
  styleUrl: './abr-rider-details.component.scss',
})
export class AbrRiderDetailsComponent {
  @Input() policyData: any;
  @Input() holderPersonalDetails: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild('generateOTPBtn') generateOTPBtn: HTMLElement;
  @ViewChild(MandateTypesComponent)
  mandateTypesComponent: MandateTypesComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  @ViewChild('mandateSection') mandateSection!: ElementRef;
  @ViewChild('otpModal') otpModal!: ElementRef;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild('tooltipDiv', { static: false }) tooltipDiv!: ElementRef;

  policyDetail: any;
  policyForm: FormGroup;
  showPolicyForm: boolean = false;
  //json Data
  productList: any;
  DateDiff: any;

  //Form dropdown
  adbTerm: number[] = [];
  atpdTerm: number[] = [];

  isMedicalOpen = false;
  isOccupationOpen = false;
  // DueDate: any;
  premiumData: AbrPremiumService | null = null;
  ShowTable: boolean = false;
  premiumAmountPayale: any;
  ValidationPassed: boolean = false;
  isOTPSent = false;
  isOTPVerified = false;
  inputData: any;

  nationalityOptions = nationalities;
  occupationOptions = occupationOptions.sort((a, b) =>
    a.label.localeCompare(b.label),
  );
  defenceForceNames = defenceForceNames;
  residentStatuses = residentStatuses;
  DefenceOccupation = DefenceOccupation;
  nriCountryList = nRiCOuntryList;
  declinedCountries = declinedCountries;
  private premiumCalculationTimeoutADB: any;
  private premiumCalculationTimeoutATPD: any;
  documentData = {
    base64: '',
    fileName: '',
    ext: '',
    policydata: '',
    logintype: '',
    policyProposalNumber: '',
    mobileno: '',
  };
  originalOccupation: any;
  mandateconfig: boolean = false;
  planIdToFaceAmount: Record<string, string> = {};
  DefenceSumassured: number = 20000000;
  private intervalId: any;
  iAgreeFlag: boolean = true;
  isTermsAndConditionViewed: boolean = true;
  isModalVisible: boolean = false;
  modalHeader: string = '';
  modalContent: string = '';
  isDisable: boolean = false;
  customerID: any;
  private cachedPremiumDetails: any = null;
  isLoadingPayPremiumDetails = false;
  holderDetails: any;
  isNstpSucFailed: boolean = false;
  riderInfo = new Array();
  isAbrRiderProposalValid: boolean = false;
  isAbrRiderProposalFailed: boolean = false;
  riderGroupByValue: any;
  existRiderSumTotalObj = {};
  failedConditionhandle = false;
  sucRiderCapingData: {
    [policyExtId: string]: {
      planIdToFaceAmount: Record<string, string>;
    };
  } = {};
  extraObject: any;
  Math = Math;
  maxSumassured: { [key: string]: number } = {
    ADB: 20000000,
    APPD: 15000000,
  };
  hasCalculatedOutstanding: boolean = false;
  isModalVisiblePreview: boolean = false;
  Holderformdetailmodal: string = '';
  HolderformdetailmodalContent: string = '';
  isformPreview: boolean = false;
  calciPremData: any;
  policyFormData: any;
  productname: any = '';
  existingADBFaceAmount: number = 0;
  existingAPPD_ATPDFaceAmount: number = 0;
  loginType: string;
  private tooltipInstance!: Tooltip;
  private policyFormDefaults = {
    policyNumber: '',
    name: '',
    currentOccupation: '',
    natureOfDuties: '',
    occupationCategory: '',
    occupationNew: false,
    otherOccupationDetails: '',
    nationalityDetails: '',
    residentStatus: '',
    nationality: '',
    nationalityNew: false,
    countryOfResidence: '',

    insuranceHistory: false,
    insuranceHistoryDetails: '',
    occupationalHazard: false,
    occupationalHazardDetails: '',
    hazardousActivity: false,
    hazardousActivityDetails: '',
    healthCondition: false,
    healthConditionDetails: '',

    showADB: true,
    sumAmounttext: '50000',
    sumAmount: '50000',

    showATPD: true,
    sumAmountATPDtext: '50000',
    sumAmountATPD: '50000',

    ADBpremiumAmount: '',
    ATPDPremiumAmount: '',
    adbpolicyTerm: '',
    atpdpolicyTerm: '',

    GrossAmount: '',
    BasePremiumAmount: '',
    isSTP: '',
    isChangeComunicationAdrs: false,
    NriCountry: '',
    PremiumAmount: '',
    isDefence: false,
    NSTP_RULE_FAILURE: '',
    SALUTATION: '',
    FIRST_NAME: '',
    MIDDLE_NAME: '',
    LAST_NAME: '',
  };
  resetOnChange(): void {
    // Form
    this.showPolicyForm = false;

    // Flags
    this.isMedicalOpen = false;
    this.isOccupationOpen = false;
    this.ShowTable = false;
    this.ValidationPassed = false;
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.mandateconfig = false;
    this.iAgreeFlag = true;
    this.isTermsAndConditionViewed = true;
    this.isModalVisible = false;
    this.isDisable = false;
    this.isNstpSucFailed = false;
    this.isAbrRiderProposalValid = false;
    this.isAbrRiderProposalFailed = false;
    this.failedConditionhandle = false;
    this.hasCalculatedOutstanding = false;
    this.isModalVisiblePreview = false;
    this.isformPreview = false;
    this.isLoadingPayPremiumDetails = false;

    // Data objects
    this.policyDetail = null;
    this.productList = null;
    this.DateDiff = null;
    this.premiumData = null;
    this.premiumAmountPayale = null;
    this.inputData = null;
    this.originalOccupation = null;
    this.customerID = null;
    this.holderDetails = null;
    this.extraObject = null;
    this.calciPremData = null;
    this.policyFormData = null;
    this.productname = '';
    this.cachedPremiumDetails = null;

    // Arrays & maps
    this.adbTerm = [];
    this.atpdTerm = [];
    this.riderInfo = [];
    this.existRiderSumTotalObj = {};
    this.planIdToFaceAmount = {};
    this.sucRiderCapingData = {};
    this.riderGroupByValue = null;

    // Amounts
    this.existingADBFaceAmount = 0;
    this.existingAPPD_ATPDFaceAmount = 0;

    // Document
    this.documentData = {
      base64: '',
      fileName: '',
      ext: '',
      policydata: '',
      logintype: '',
      policyProposalNumber: '',
      mobileno: '',
    };

    // Clear timeouts / intervals
    if (this.premiumCalculationTimeoutADB) {
      clearTimeout(this.premiumCalculationTimeoutADB);
      this.premiumCalculationTimeoutADB = null;
    }

    if (this.premiumCalculationTimeoutATPD) {
      clearTimeout(this.premiumCalculationTimeoutATPD);
      this.premiumCalculationTimeoutATPD = null;
    }

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    // Tooltip cleanup (VERY IMPORTANT)
    if (this.tooltipInstance) {
      this.tooltipInstance.dispose();
    }
  }
  private isFormReady = false;

  resetPolicyForm() {
    this.policyForm.reset(this.policyFormDefaults);
  }

  constructor(
    private fb: FormBuilder,
    private policyDetailsService: PolicyDetailsService,
    private sessionStorageService: SessionStorageService,
    public dateMethodsService: DateMethodsService,
    public policyService: PolicyDetailsService,
    private router: Router,
    private http: HttpClient,
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private abrRiderService: AbrRiderDetailsService,
    private dateService: DateMethodsService,
    private abrRiderEligibilityService: AbrRiderEligibiltyService,
    private AbrPdfService: AbrRiderPdfService,
    private payrenewalService: PayPremiumServiceService,
    private setAutoDebitService: SetAutoDebitService,
    private sucWrapperService: SucWrapperService,
    private encryptDecryptService: EncryptionService,
    private userDetailsService: UserDetailsService,
    private abrRiderStatus: AbrRiderStatusService,
  ) {
    this.policyForm = this.fb.group({
      policyNumber: [''],
      name: [''],
      currentOccupation: [''],
      natureOfDuties: [''],
      occupationCategory: [''],
      occupationNew: [false],
      otherOccupationDetails: [''],
      nationalityDetails: [''],
      residentStatus: ['', [Validators.required]],
      nationality: [''],
      nationalityNew: [false],
      countryOfResidence: [''],
      // New questions
      insuranceHistory: [false],
      insuranceHistoryDetails: [''],
      occupationalHazard: [false],
      occupationalHazardDetails: [''],
      hazardousActivity: [false],
      hazardousActivityDetails: [''],
      healthCondition: [false],
      healthConditionDetails: [''],
      showADB: [true],
      sumAmounttext: ['50000', [Validators.required]],
      sumAmount: ['50000'],
      showATPD: [true],
      sumAmountATPDtext: ['50000', [Validators.required]],
      sumAmountATPD: ['50000'],
      ADBpremiumAmount: [''],
      ATPDPremiumAmount: [''],
      adbpolicyTerm: [''],
      atpdpolicyTerm: [''],
      //additionally added
      GrossAmount: [''],
      BasePremiumAmount: [''],
      isSTP: [''],
      isChangeComunicationAdrs: [false],
      NriCountry: [''],
      PremiumAmount: [''],
      isDefence: [false],
      NSTP_RULE_FAILURE: [''],
      SALUTATION: [''],
      FIRST_NAME: [''],
      MIDDLE_NAME: [''],
      LAST_NAME: [''],
    });
  }

  //darsh changes 30/11/25
  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (
      changes?.['policyData']?.currentValue?.policyNumber !==
      changes?.['policyData']?.previousValue?.policyNumber
    ) {
      //suresh changes 28/11/25
      this.isFormReady = false;
      this.resetPolicyForm();
      this.resetOnChange();
      this.policyDetail = this.policyData.policyData;

      await this.fetchMyPolicyDetails();
      const data = await this.onclickGetButton();
      if (this.failedConditionhandle) {
        return;
      }
      this.checkEligibilityofSelectedProduct();
      this.isFormReady = true;
    }
  }

  // async ngOnInit(): Promise<void> {
  //   console.log('hi');
  //   this.policyForm.get('insuranceHistory')?.valueChanges.subscribe((value) => {
  //     const otherDetailsControl = this.policyForm.get(
  //       'insuranceHistoryDetails',
  //     );
  //     if (value === true) {
  //       otherDetailsControl?.setValidators([Validators.required]);
  //     } else {
  //       otherDetailsControl?.clearValidators();
  //       otherDetailsControl?.setValue('', { emitEvent: false });
  //     }
  //   });

  //   this.policyForm.get('showADB')?.valueChanges.subscribe((val) => {
  //     console.log('ADB value changed:', val);
  //     this.calculatePremium();
  //     this.ShowTable = false;
  //     this.ValidationPassed = false;
  //     this.mandateconfig = false;
  //     this.isOTPSent = false;
  //     this.isOTPVerified = false;
  //     this.iAgreeFlag = true;
  //     this.isTermsAndConditionViewed = true;
  //     this.isformPreview = false;
  //   });

  //   this.policyForm.get('showATPD')?.valueChanges.subscribe((val) => {
  //     console.log('showATPD value changed:', val);
  //     this.calculatePremium();
  //     this.ShowTable = false;
  //     this.ValidationPassed = false;
  //     this.mandateconfig = false;
  //     this.isOTPSent = false;
  //     this.isOTPVerified = false;
  //     this.iAgreeFlag = true;
  //     this.isTermsAndConditionViewed = true;
  //     this.isformPreview = false;
  //   });

  //   //occupationalHazard
  //   this.policyForm
  //     .get('occupationalHazard')
  //     ?.valueChanges.subscribe((value) => {
  //       const otherDetailsControl = this.policyForm.get(
  //         'occupationalHazardDetails',
  //       );
  //       if (value === true) {
  //         otherDetailsControl?.setValidators([Validators.required]);
  //       } else {
  //         otherDetailsControl?.clearValidators();
  //         otherDetailsControl?.setValue('', { emitEvent: false });
  //       }
  //     });
  //   //hazardactivity
  //   this.policyForm
  //     .get('hazardousActivity')
  //     ?.valueChanges.subscribe((value) => {
  //       const otherDetailsControl = this.policyForm.get(
  //         'hazardousActivityDetails',
  //       );
  //       if (value === true) {
  //         otherDetailsControl?.setValidators([Validators.required]);
  //       } else {
  //         otherDetailsControl?.clearValidators();
  //         otherDetailsControl?.setValue('', { emitEvent: false });
  //       }
  //     });
  //   //healthConditionDetails
  //   this.policyForm.get('healthCondition')?.valueChanges.subscribe((value) => {
  //     const otherDetailsControl = this.policyForm.get('healthConditionDetails');
  //     if (value === true) {
  //       otherDetailsControl?.setValidators([Validators.required]);
  //     } else {
  //       otherDetailsControl?.clearValidators();
  //       otherDetailsControl?.setValue('', { emitEvent: false });
  //     }
  //   });
  //   //other
  //   this.originalOccupation = this.policyForm.get('occupationCategory')?.value;
  //   this.policyForm
  //     .get('occupationCategory')
  //     ?.valueChanges.subscribe((value) => {
  //       const otherDetailsControl = this.policyForm.get(
  //         'otherOccupationDetails',
  //       );
  //       this.isformPreview = false;

  //       const occ = this.policyForm.get('occupationNew')?.value;
  //       const { isDefence } = this.getOccupationCategory(value);

  //       //initital check if defence set the sum assured as per the term/non term product
  //       if (isDefence) {
  //         const isTermProduct = (policyNumber: string): boolean =>
  //           policyNumber?.toUpperCase().startsWith('3K') ||
  //           policyNumber?.toUpperCase().startsWith('2N');
  //         const isTerm = isTermProduct(this.policyData.policyNumber);
  //         this.DefenceSumassured = isTerm ? 1500000 : 3000000;
  //         this.minmax(
  //           this.policyForm.get('sumAmount')?.value,
  //           50000,
  //           Math.min(
  //             this.maxSumassured['ADB'],
  //             this.DefenceSumassured,
  //             this.policyDetail?.policySumAssured || 0,
  //           ),
  //         );
  //         this.minmax1(
  //           this.policyForm.get('sumAmountATPDtext')?.value,
  //           50000,
  //           Math.min(
  //             this.maxSumassured['APPD'],
  //             this.DefenceSumassured,
  //             this.policyDetail?.policySumAssured || 0,
  //           ),
  //         );
  //         this.calculatePremium();
  //       }

  //       if (value === 'Others') {
  //         otherDetailsControl?.setValidators([Validators.required]);
  //       } else {
  //         otherDetailsControl?.clearValidators();
  //         otherDetailsControl?.setValue('', { emitEvent: false });
  //       }
  //       otherDetailsControl?.updateValueAndValidity();
  //     });

  //   //occupation new check validation
  //   // this.policyForm
  //   //   .get('occupationNew')
  //   //   ?.valueChanges.subscribe((val: boolean) => {
  //   //     const occupationControl = this.policyForm.get('occupationCategory');
  //   //     if (val == true) {
  //   //       occupationControl?.disable({ emitEvent: false });
  //   //     } else {
  //   //       occupationControl?.enable({ emitEvent: false });
  //   //     }
  //   //   });

  //   // //occupation new nationlity check validation
  //   // this.policyForm
  //   //   .get('nationalityNew')
  //   //   ?.valueChanges.subscribe((val: boolean) => {
  //   //     const nationalityControl = this.policyForm.get('nationality');
  //   //     const residentStatusControl = this.policyForm.get('residentStatus');
  //   //     if (val == true) {
  //   //       nationalityControl?.disable({ emitEvent: true });
  //   //       residentStatusControl?.disable({ emitEvent: true });
  //   //     } else {
  //   //       nationalityControl?.enable({ emitEvent: true });
  //   //       residentStatusControl?.enable({ emitEvent: true });
  //   //     }
  //   //   });
  //   this.policyForm.get('nationality')?.valueChanges.subscribe((value) => {
  //     console.log('Selected nationality:', value);
  //     this.isformPreview = false;
  //   });

  //   //user can change value till the end of process and start from begining
  //   this.policyForm.valueChanges.subscribe(async () => {
  //     this.isformPreview = false;
  //     this.policyFormData = this.policyForm.value;
  //     if (this.ShowTable) {
  //       this.ShowTable = false;
  //       this.ValidationPassed = false;
  //       this.mandateconfig = false;
  //       this.isOTPSent = false;
  //       this.isOTPVerified = false;
  //       this.iAgreeFlag = true;
  //       this.isTermsAndConditionViewed = true;
  //       await this.abrRiderEligibilityService.updtABRPropstatus_sc(
  //         this.policyDetail.policyProposalNumber,
  //       );
  //     }
  //   });
  // }
  async ngOnInit(): Promise<void> {
    // Insurance History
    this.policyForm
      .get('insuranceHistory')
      ?.valueChanges.subscribe((value) =>
        this.toggleRequired(value, 'insuranceHistoryDetails'),
      );

    // Occupational Hazard
    this.policyForm
      .get('occupationalHazard')
      ?.valueChanges.subscribe((value) =>
        this.toggleRequired(value, 'occupationalHazardDetails'),
      );

    // Hazardous Activity
    this.policyForm
      .get('hazardousActivity')
      ?.valueChanges.subscribe((value) =>
        this.toggleRequired(value, 'hazardousActivityDetails'),
      );

    // Health Condition
    this.policyForm
      .get('healthCondition')
      ?.valueChanges.subscribe((value) =>
        this.toggleRequired(value, 'healthConditionDetails'),
      );

    // Riders
    this.riderValueChange('showADB');
    this.riderValueChange('showATPD');

    // Occupation Category
    this.originalOccupation = this.policyForm.get('occupationCategory')?.value;

    this.policyForm
      .get('occupationCategory')
      ?.valueChanges.subscribe((value) => {
        this.isformPreview = false;

        const { isDefence } = this.getOccupationCategory(value);

        if (isDefence) {
          this.handleDefenceOccupation();
        }

        this.toggleRequired(value === 'Others', 'otherOccupationDetails');
      });

    // Nationality
    this.policyForm.get('nationality')?.valueChanges.subscribe(() => {
      this.isformPreview = false;
    });

    // Global form changes
    this.policyForm.valueChanges.subscribe(async () => {
      this.isformPreview = false;
      this.policyFormData = this.policyForm.value;

      if (this.ShowTable) {
        this.resetProcessState();
        await this.abrRiderEligibilityService.updtABRPropstatus_sc(
          this.policyDetail.policyProposalNumber,
        );
      }
    });
  }
  private riderValueChange(controlName: string): void {
    this.policyForm.get(controlName)?.valueChanges.subscribe(() => {
      if (!this.isFormReady) return;
      this.calculatePremium();
      this.resetProcessState();
    });
  }
  private resetProcessState(): void {
    this.ShowTable = false;
    this.ValidationPassed = false;
    this.mandateconfig = false;
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.iAgreeFlag = true;
    this.isTermsAndConditionViewed = true;
    this.isformPreview = false;
  }
  private toggleRequired(triggerValue: boolean, controlName: string): void {
    const control = this.policyForm.get(controlName);
    if (!control) return;

    if (triggerValue) {
      control.setValidators([Validators.required]);
    } else {
      control.clearValidators();
      control.setValue('', { emitEvent: false });
    }
    control.updateValueAndValidity();
  }

  private handleDefenceOccupation(): void {
    const isTermProduct = (policyNo: string): boolean =>
      policyNo?.toUpperCase().startsWith('3K') ||
      policyNo?.toUpperCase().startsWith('2N');

    const isTerm = isTermProduct(this.policyData.policyNumber);

    this.DefenceSumassured = isTerm ? 1500000 : 3000000;

    this.minmax(
      this.policyForm.get('sumAmount')?.value,
      50000,
      Math.min(
        this.maxSumassured['ADB'],
        this.DefenceSumassured,
        this.policyDetail?.policySumAssured || 0,
      ),
    );

    this.minmax1(
      this.policyForm.get('sumAmountATPDtext')?.value,
      50000,
      Math.min(
        this.maxSumassured['APPD'],
        this.DefenceSumassured,
        this.policyDetail?.policySumAssured || 0,
      ),
    );

    // this.calculatePremium();
  }
  ngAfterViewInit() {
    if (!this.tooltipDiv) return; // prevent crash
    const tooltipElement = this.tooltipDiv?.nativeElement;
    this.tooltipInstance = new Tooltip(tooltipElement);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  showTooltip(element: HTMLElement, event: Event) {
    event.stopPropagation();
    if (!this.tooltipInstance) {
      this.tooltipInstance = new Tooltip(element);
    }
    this.tooltipInstance.show();
  }
  get form() {
    return this.policyForm.controls;
  }

  getFormValues() {
    var form = this.policyForm.getRawValue();
    return form;
  }
  //Term And condition Start
  onClickTermsAndCondition() {
    this.isModalVisible = true;
    this.modalHeader = 'Terms and Conditions';
    this.modalContent = `<b>Acknowledgement of consent notice by the Proposer / Life Assured:</b><br>
                          <br>I acknowledge that the Company needs my explicit consent to process my personal information/data as necessary to
                          conduct/continue business with me, in the manner given hereunder. I confirm to have read and understood the same.<br><br><b>Declarations and Authorisations by the Proposer / Life Assured:</b><br><br>
                          1. I hereby agree and declare that:<br>(a) I am aware that <b>${this.policyForm.get('showADB')?.value
        ? 'Accidental Death Benefit (ADB), '
        : ''
      },${this.policyForm.get('showATPD')?.value
        ? 'Accidental Partial Permanent Disability Benefit (APPD)'
        : ''
      } </b> is a <b>${this.policyDetail?.BENEFIT_TERM ==
        this.policyDetail?.PAYMENT_TERM
        ? 'Regular'
        : this.policyDetail?.PAYMENT_TERM == '1'
          ? 'Single'
          : 'Limited'
      }</b> Premium Rider and I would need to pay Rider Premium for <b>${this.policyDetail.OutstandingPPT
      }</b> years (Premium Payment Term) and have selected the Rider and the options applicable/available for me. <br> (b) I have received and fully understood the terms and benefits of the Rider which I have applied for. <br> (c) I have answered the questions in the Rider Request Form after having fully understood the nature of the questions and the importance of disclosing all requested information in true, accurate and complete manner. I understand that the information provided by me will form the basis of the Rider cover, to be issued upon acceptance of this proposal/Rider Request Form. <br> (d) To the best of my knowledge, the statements, answers, particulars and/or any supporting documents given by me are true and complete in all respects, and I have not concealed any material information which may affect the decision of SBI Life Insurance Company Ltd.to assess the risk to be underwritten under this proposal/ Rider Request Form.<br> (e) Documents (if any) submitted by me along with this Rider Request Form are the relevant true copies of the originals which are authentic and valid.<br> (f) I understand that the statements in this Rider Request Form constitute warranties. If there is any mis-statement or suppression of material information or if any untrue statements are contained therein or in case of fraud, the Rider cover issued, basis this Rider Request Form shall be treated as void subject to the provisions of Section 45 of the Insurance Act, 1938, as amended from time to time. <br> (g) After submission of this Rider Request Form, but before the acceptance of risk or issuance of the rider policy document by the Company, (i) if there are any adverse circumstances connected with my / our occupation, financial condition, health condition, or(ii) if a proposal for assurance on my life or on the life to be assured or any other insurance company has been withdrawn or dropped, oraccepted at an increased Premium or on terms other than as proposed by me or Life to be Assured, I shall forthwith intimate the same to the Company, in writing to reconsider the terms of acceptance of this Proposal / Rider Request Form.Any omission on my / our part to do so shall render the Rider cover invalid and void.The Company reserves the right to accept, decline or offer alternate terms on my / our proposal for life / health insurance.<br> (h) I undertake to inform the Company of any changes in KYC related data therein, immediately. In case any of the information is found to be false or untrue or misleading or misrepresenting, I am aware that I may be held liable for it.<br> 2. Further, I understand and agree that: <br> (a) coverage of risks by the Company, pursuant to this Rider Request Form, shall only commence after (i) acceptance of the proposal/Rider Request Form by the Company and such acceptance is communicated to me in writing; and (ii) payment of Rider Premium including applicable taxes, for the resulting policy, in full to the Company in accordance with applicable law.<br> (b) all Rider Premiums under resultant Rider policy/ies to be issued, pursuant to this Rider Request Form, shall be paid from bonafide sources and in accordance with the provisions of the Prevention of Money Laundering Act, 2002 (as amended from time to time) or any other applicable laws. <br> (c) the payer of Rider Premium is liable to pay all the applicable taxes and/or any other statutory levy/duty/ surcharge, at the rate notified by the State Government or Central Government of India, from time to time, as per the applicable tax laws on Rider Premium and/or other charges (if any) as per the product features.<br> (d) any resulting Rider policy, issued basis this Rider Request form, will be governed by the provisions of the Insurance Act, 1938 and the Indian Contract Act, 1872, as amended from time to time, and all other applicable statutes and prevailing laws in India.<br>(e) the information pertaining to my proposal or policy will be sent to the mobile number given in the Rider Request Form or to the number subsequently changed by me.<br> 3. I hereby voluntarily give my specific, informed, unconditional and unambiguous consent and authorization:<br>(a) to my past and present employers / business associates, any doctor/medical examiner / hospital / laboratory / clinic / insurance company (notwithstanding any usage or custom or rules/ regulations of such hospital or laboratory or clinic) to disclose and furnish such documents regarding my employment/business, my health and habits or health and habits of the life to be assured (without taking the prior consent of my family or of any member thereof) to the Company, as it may require either for the purpose of processing my proposal for insurance/Rider cover or at any time thereafter, for any other purpose in relation to the Rider cover/cover that may be issued in pursuance of this proposal/Rider Request Form.<br> (b) to the Company to furnish, without any reference to me or my family or any member thereof, any details/ information furnished in this Rider Request Form to any judicial or statutory or other authority, or to any insurer or reinsurer in connection with the processing of this proposal for insurance/Rider Cover, or to use for the purpose of servicing (including renewals) and settlement of claims under the resultant Rider cover/policy, as well as for profiling purposes.<br> (c) to the Company to assess the health status and conduct screening / confirmation / telephonic verification/reconfirmation of the life/ lives to be assured, including the health status through medical examinations which may include laboratory tests, cardiology, radiological investigations and other medical tests, including blood tests to detect bacterial/viral/fungal infections, if required by the Company, including without limitation to undergo HIV1/2 tests - I understand that this test is only for screening purpose and not confirmatory for HIV/AIDS or any other sickness or ailment.<br> (d) to the Company to provide and receive my data to/from banks, financial institutions, credit bureaus, insurance repository, third party service providers that the Company may have tie-ups with and insurance agent/ insurance intermediary (if any) for this proposal/ resulting policy for verification of the details of this proposal/Rider Request Form, servicing my Rider cover/policy or settlement of claims.<br> (e) to the bank, financial institution, insurance agent or insurance intermediary concerned to provide a copy of my/ our KYC documents available with them to the Company.<br> (f) the Company to consider data furnished above in the Rider Request Form and in this declaration for the purpose of retrieving KYC identifier (if the KYC identifier has not been provided by me) from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. Such information shall include (a) personal information such as name, parent’s name, date of birth, gender, PAN details, etc.; (b) proof of address; (c) proof of identification; (d) contact details; and (e) documents such as certificates to verify the above information<br> (g) to receiving information from CKYCR through sms / email on the above registered) number/ email address. Further, I hereby provide my consent to the Company to download and retrieve my KYC details and records from CKYCR, for the purpose of verification of my identity and address from the database of CKYCR. <br> (h) to the Company to receive, collect, process, use, store, disclose, transfer, share, or handle my/ our sensitive personal data or information, as defined in the Information Technology (Reasonable security practices and procedures and sensitive personal data or information) Rules 2011 and ‘personal data’ as defined under the Digital Personal Data Protection Act, 2023 (as amended from time to time), solely for the purpose of evaluation of the proposal/ issuance and servicing of Rider cover/policy, including sharing it with contracted third parties, reinsurers, appointed representatives, or vendors associated with the Company for various purposes and outsourced activities exclusively related to the evaluation of the proposal, issuance and servicing of the policy, investigation/ settlement of claims, fraud prevention, and monitoring. I understand that, following the conclusion of the business relationship with the Company, my data (including my sensitive personal data or information) shall be retained for the requisite period as prescribed under the applicable laws for the time being in force<br> 4. Notwithstanding the provision of any law, usage, custom or convention for the time being inforce prohibiting any doctor, hospital and/or employer from divulging any knowledge or information about me/Life Assured concerning my health or employment, I, my heirs, executors, administrator or any other person or persons having interest of any kind whatsoever in the life insurance cover provided to me, hereby agree that such authority, having such knowledge or information, shall be at any time at liberty to divulge any such knowledge or information to the Company.<br> 5. I understand that I am voluntarily giving my authorization for sharing of the above data to the specified third parties and for the specified purposes only, as described herein. This consent shall hold good even if I register my number with the National Customer Preference Register (NCPR). I understand that I have the right to: (a) withdraw my consent at any time where my personal data is processed by the Company with my consent; and (b) file a complaint with the Company and/or the relevant data protection authority in respect of performance of the Company’s obligations in relation to my personal data.<br> 6. I have read and understood in detail, SBI Life Insurance Company's Privacy Policy available at https://www.sbilife.co.in/en/privacy-policy <br> <br> I hereby authorize SBI LIFE to send any information/communication relating to this proposal/or the resulting policy through SMS /Email /Phone /Letter /WhatsApp /any other electronic mode of communication to my registered email id/mobile number.<br> <br> I agree that by submitting this application, I will be bound by all the statements / disclosures of material facts made through the electronic process in the same manner and to the same extent, as if I have signed and submitted the written proposal for insurance to the Company.I accept and agree to affix my signature(in electronic mode / tablet / mobile) here <br> <br>I agree to the above declaration.`;
  }

  onClickIAgree() {
    if (this.iAgreeFlag && this.isTermsAndConditionViewed) {
    }
  }

  formPreview() {
    const showIneligiblePopup = (reason: string) => {
      this.displayPopUpComponent.showPopUp(reason);
      return false;
    };
     const { showADB, showATPD } = this.policyForm.value;
    if (!showADB && !showATPD) {
      showIneligiblePopup('Please select at least one Rider');
      return;
    }

    this.scrollToFirstInvalidControl()
    this.ShowTable = false;

    const controls = this.policyForm.controls;
    console.log('sfdyfsd', controls);

    for (const name in controls) {
      console.log('name', name);

      if (controls[name].invalid) {
        console.log(
          `Control '${name}' is invalid. Errors:, controls[name].errors`,
        );
      } else {
        // Mark all fields as touched to show validation errors
        this.policyForm.markAllAsTouched();
        // Check form validity first
        console.log('this.policyForm.invalid', this.policyForm.invalid);

        if (this.policyForm.invalid) {
          return;
        }
        this.isModalVisiblePreview = true;
      }
    }
  }

  onCloseModalPreview = (action: 'confirm' | 'close') => {
    this.isModalVisiblePreview = false;

    if (action === 'confirm') {
      this.isformPreview = true; // confirmed
    } else {
      this.isformPreview = false; // just closed
    }
  };

  onCloseModal = (event: any) => {
    this.isModalVisible = false;
    this.isTermsAndConditionViewed = true;
  };
  //policy term change re trigger calculate service
  onPolicyTermChange(type: 'adb' | 'atpd') {
    // Optionally log or check value if needed:
    const value = this.policyForm.get(`${type}policyTerm`)?.value;
    // Recalculate premium
    this.calculatePremium();
  }

  async fetchSucCalculation() {
    const sucData = {
      SucCalculation: {
        xml: {
          id:
            this.policyDetail?.CUSTOMER_ID ||
            this.customerID ||
            this.sessionStorageService.getCustomerId(),
          proposal_date: moment().format('YYYY-MM-DD'),
        },
      },
    };
    const uniqueLoaderId = String(Math.random());
    let isWithLoader = true;
    if (isWithLoader) this.apiService.showLoader(uniqueLoaderId);
    this.sucWrapperService.submitSucCalculation(sucData, 'pranay').subscribe({
      next: async (res) => {
        this.apiService.hideLoader(uniqueLoaderId);
        const mirOutput =
          await res?.SucCalculationResponse?.xml?.['MIR-OUTPUT'];
        if (!mirOutput) {
          this.isNstpSucFailed = true;
          return;
        }
        let hasValidPolicy = false;
        Object.entries(mirOutput).forEach(([key, policy]: [string, any]) => {
          if (!key.startsWith('Policy')) return;

          //Check Rider exist or not
          if (policy['MIR-DETAIL-RIDER-T'] == 'Yes') {
            const policyExtId = policy['MIR-POL-EXT-ID-T'];
            if (!policyExtId) return;

            const planIds = policy['TableMIR-DETAIL-PLAN-ID-T'] || [];
            const faceAmts = policy['TableMIR-DETAIL-CVG-FACE-AMT-T'] || [];
            const claimStatus = policy['TableMIR-RDR-CLM-DCSN-T'] || [];
            const notEligible = claimStatus.some((obj: any) =>
              Object.values(obj).some((value) => value !== ''),
            );

            //Check the Claim status
            if (notEligible) {
              this.displayPopUpComponent.showPopUp(
                'Product is not eligible for ABR Rider',
                this.redirectToABrHome,
              );
              this.failedConditionhandle = true;
              const interval = setInterval(() => {
                if (!this.displayPopUpComponent.show) {
                  clearInterval(interval);
                  this.redirectToABrHome();
                }
              }, 200);
            }

            const planIdToFaceAmount: Record<string, string> = {};
            planIds.forEach((planObj: any, i: number) => {
              const planId = planObj?.['MIR-DETAIL-PLAN-ID-T'];
              const faceAmt = faceAmts[i]?.['MIR-DETAIL-CVG-FACE-AMT-T'];
              if (planId && faceAmt) {
                planIdToFaceAmount[planId] = faceAmt;
              }
            });
            this.sucRiderCapingData[policyExtId] = {
              planIdToFaceAmount,
            };
          }

          //Check allowed codes
          const allowedCodes = ['2', 'AC', 'AE', '7', 'AA'];
          const uwgSubCode = policy['MIR-CVG-UWGDECN-SUB-CD-T'];
          !allowedCodes.includes(uwgSubCode);

          //Check currecnt policy has any extra
          if (policy['MIR-POL-EXT-ID-T'] == this.policyData.policyNumber) {
            if (!allowedCodes.includes(uwgSubCode)) {
              this.displayPopUpComponent.showPopUp(
                'Policy is not eligible for ABR Rider',
                this.redirectToABrHome,
              );
              this.failedConditionhandle = true;
              const interval = setInterval(() => {
                if (!this.displayPopUpComponent.show) {
                  clearInterval(interval);
                  this.redirectToABrHome();
                }
              }, 200);
              return;
            }
            this.extraObject = {
              physExtra: policy['MIR-PHYS-XTRA-IND-T'] || '',
              occExtra: policy['MIR-OCCP-XTRA-IND-T'] || '',
              // nsapExtra: policy["MIR-NSAP-XTRA-IND-T"] || ""
            };
            //Check policy has extra // nsap extra removed as per lst dscn
            if (
              this.extraObject.physExtra != 'NO' ||
              this.extraObject.occExtra != 'NO'
            ) {
              this.displayPopUpComponent.showPopUp(
                'Policy is not eligible for ABR Rider',
                this.redirectToABrHome,
              );
              this.failedConditionhandle = true;
              const interval = setInterval(() => {
                if (!this.displayPopUpComponent.show) {
                  clearInterval(interval);
                  this.redirectToABrHome();
                }
              }, 200);
              return;
            }
          }
          hasValidPolicy = true;
        });

        if (!hasValidPolicy) {
          this.isNstpSucFailed = true;
          return;
        }
        // OPTIONAL: merge all planIds into a single string for service call
        const allPlanIds = Object.values(this.sucRiderCapingData).flatMap(
          (data) => Object.keys(data.planIdToFaceAmount),
        );
        //wrapping with single quote to the planid
        const keysWithSingleQuotes = allPlanIds
          .map((key) => `'${key}'`)
          .join(',');

        const getProductsCode = Object.keys(this.sucRiderCapingData)
          .map((policy) => `'${policy.slice(0, 2)}'`)
          .join(','); // First 2 characters of each
        let RiderDetails: any[] = [];
        if (keysWithSingleQuotes.length > 0) {
          try {
            const res = await this.abrRiderService.getIngPlanID(
              keysWithSingleQuotes,
              getProductsCode,
            );
            if (Array.isArray(res)) {
              RiderDetails = res;
            } else {
              console.log('Invalid RiderDetails response', res);
            }
          } catch (error) {
            console.error('Error in getIngPlanID:', error);
            return;
          }
        }
        //extract data form policydata sumamount for same plan id
        // Step 1: Collect all face amounts into one flat map
        const mergedFaceAmounts: Record<string, string> = {};

        for (const parentKey of Object.keys(this.sucRiderCapingData)) {
          const faceMap = this.sucRiderCapingData[parentKey].planIdToFaceAmount;
          for (const planId in faceMap) {
            mergedFaceAmounts[planId] = faceMap[planId]; // later keys overwrite earlier
          }
        }

        // Step 2: Attach sum amount to rider data
        const result = RiderDetails.map((item) => ({
          ...item,
          FaceAmount: mergedFaceAmounts[item.INGE_PLAN_ID] || 'N/A',
        }));
        let RiderGroupBy: { [key: string]: any[] } = {};

        for (let data of result) {
          let key = data?.['RIDER_GRP'];
          if (!RiderGroupBy[key]) {
            RiderGroupBy[key] = [];
          }
          RiderGroupBy[key].push(data);
        }
        this.riderGroupByValue = RiderGroupBy;
        //get the sum of sum amount value for each rider ADB ATPD
        const totalAPPD =
          RiderGroupBy['APPD']?.reduce(
            (sum, i) => sum + parseFloat(i.FaceAmount || '0'),
            0,
          ) || 0;
        const totalATPD =
          RiderGroupBy['ATPD']?.reduce(
            (sum, i) => sum + parseFloat(i.FaceAmount || '0'),
            0,
          ) || 0;
        const totalADB =
          RiderGroupBy['ADB']?.reduce(
            (sum, item) => sum + parseFloat(item.FaceAmount || '0'),
            0,
          ) || 0;
        const combinedAPPD_ATPD = totalAPPD + totalATPD;
        this.existingADBFaceAmount = totalADB;
        this.existingAPPD_ATPDFaceAmount = combinedAPPD_ATPD;
        for (const group in RiderGroupBy) {
          const total = RiderGroupBy[group].reduce((sum, item) => {
            const amount = parseFloat(item.FaceAmount || '0');
            return sum + amount;
          }, 0);
          // NEW: helper to compute combined APPD + ATPD total

          this.existRiderSumTotalObj = total;
          // this.maxSumassured[group] = group == 'ADB' ? 20000000 - total : 15000000-total;
          this.maxSumassured[group] =
            group === 'ADB'
              ? 20000000 - total
              : group === 'ATPD' || group === 'APPD'
                ? (this.maxSumassured['APPD'] = 15000000 - combinedAPPD_ATPD)
                : 15000000 - total; // fallback (optional)
        }
        console.log(
          'aaaaaaaaaa',
          this.policyDetail?.policySumAssured,
          typeof this.policyDetail?.policySumAssured,
        );
        this.policyForm.patchValue({
          sumAmounttext: this.showText(
            Math.min(
              this.maxSumassured?.['ADB'] || 0,
              this.DefenceSumassured,
              3 * this.policyDetail?.policySumAssured > 3000000
                ? 3000000
                : 3 * this.policyDetail?.policySumAssured || 0,
            ),
          ),
          sumAmountATPDtext: this.showText1(
            Math.min(
              this.maxSumassured?.['APPD'] || 0,
              this.DefenceSumassured,
              this.policyDetail?.policySumAssured > 3000000
                ? 3000000
                : this.policyDetail?.policySumAssured || 0,
            ),
          ),
          sumAmount: Math.min(
            Math.min(
              this.maxSumassured?.['ADB'] || 0,
              3 * this.policyDetail?.SUM_ASSURED > 3000000
                ? 3000000
                : 3 * this.policyDetail?.SUM_ASSURED || 0,
              20000000,
            ),
          ),
          sumAmountATPD: Math.min(
            Math.min(
              this.maxSumassured?.['APPD'] || 0,
              this.policyDetail?.SUM_ASSURED > 3000000
                ? 3000000
                : this.policyDetail?.SUM_ASSURED || 0,
              15000000,
            ),
          ),
        });
      },
      error: (err) => {
        console.error('SUC Calculation Error:', err);
        this.apiService.hideLoader(uniqueLoaderId);
        this.isNstpSucFailed = true;
        return;
      },
    });
    this.policyForm.patchValue({
      sumAmounttext: this.showText(
        Math.min(
          this.maxSumassured?.['ADB'] || 0,
          this.DefenceSumassured,
          3 * this.policyDetail?.policySumAssured > 3000000
            ? 3000000
            : 3 * this.policyDetail?.policySumAssured || 0,
        ),
      ),
      sumAmountATPDtext: this.showText1(
        Math.min(
          this.maxSumassured?.['APPD'] || 0,
          this.DefenceSumassured,
          this.policyDetail?.policySumAssured > 3000000
            ? 3000000
            : this.policyDetail?.policySumAssured || 0,
        ),
      ),
      sumAmount: Math.min(
        Math.min(
          this.maxSumassured?.['ADB'] || 0,
          3 * this.policyDetail?.SUM_ASSURED > 3000000
            ? 3000000
            : 3 * this.policyDetail?.SUM_ASSURED || 0,
          20000000,
        ),
      ),
      sumAmountATPD: Math.min(
        Math.min(
          this.maxSumassured?.['APPD'] || 0,
          this.policyDetail?.SUM_ASSURED > 3000000
            ? 3000000
            : this.policyDetail?.SUM_ASSURED || 0,
          15000000,
        ),
      ),
    });
  }
  //suc Calculation end

  //simultanous api called it help to check do u have applied / inporgress existing rider
  async getProposalDetails_abr() {
    let clientID =
      this.policyDetail?.CUSTOMER_ID ||
      this.customerID ||
      this.sessionStorageService.getCustomerId();

    this.abrRiderService.getProposalDetails_abr(clientID).then((res: any) => {
      try {
        const parsedRes = JSON.parse(res);
        const list = parsedRes?.policyDataList;

        //if data not found as per the Vinod Sir
        if (
          parsedRes?.statusCode == 500 &&
          parsedRes?.statusMsg == `No data found against client Id ${clientID}`
        ) {
          this.isAbrRiderProposalValid = false;
          return;
        }
        //  If list is not an array (null / undefined / NaN / object), treat as valid
        if (!Array.isArray(list)) {
          this.isAbrRiderProposalFailed = true;
          return;
        }
        //  If *any* riderDetails exists and has data, treat as invalid
        const hasRiderDetails = list.some(
          (policy) =>
            Array.isArray(policy.riderDetails) &&
            policy.riderDetails.length > 0,
        );
        if (hasRiderDetails) {
          this.isAbrRiderProposalValid = true;
        }
      } catch (error) {
        console.error('Parsing error:', error);
        this.isAbrRiderProposalFailed = true; // safe fallback
      }
    });
  }
  toggleOccupation() {
    this.isOccupationOpen = !this.isOccupationOpen;
    if (this.isOccupationOpen === false) {
      console.log('hi');
      const Holdernationality =
        this.policyDetail?.HOLDERCOUNTRY == 'INDIA' ? '01' : '02';
      this.policyForm.get('nationality')?.setValue(Holdernationality);

      const rawOccupation = (this.holderDetails.HOLDEROCCUPATION || '').trim();
      const { occupationCategory, otherOccupationDetails, isDefence } =
        this.getOccupationCategory(rawOccupation);
      this.policyForm.get('occupationCategory')?.setValue(occupationCategory);
    }
  }

  toggleMedicalSection() {
    this.isMedicalOpen = !this.isMedicalOpen;

    if (!this.isMedicalOpen) {
      // Reset all sub-questions
      this.policyForm.patchValue({
        insuranceHistory: false,
        insuranceHistoryDetails: '',
        occupationalHazard: false,
        occupationalHazardDetails: '',
        hazardousActivity: false,
        hazardousActivityDetails: '',
        healthCondition: false,
        healthConditionDetails: '',
      });

      // Mark controls as untouched (optional)
      Object.keys(this.policyForm.controls).forEach((key) => {
        this.policyForm.get(key)?.markAsPristine();
        this.policyForm.get(key)?.markAsUntouched();
      });
    }
    if (this.isMedicalOpen) {
      this.policyForm.patchValue({
        insuranceHistory: true
      })
      //  this.scrollToFirstInvalidControl();
    }
  }

  private scrollToFirstInvalidControl(): void {
    setTimeout(() => {
      const firstInvalidControl: HTMLElement | null =
        document.querySelector(
          '.ng-invalid[formcontrolname]'
        );

      if (firstInvalidControl) {
        firstInvalidControl.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });

        // Optional: focus for accessibility
        firstInvalidControl.focus();
      }
    }, 100);
  }
  //check eligiblity for selected product
  async checkEligibilityofSelectedProduct() {
    try {
      const res: any = await firstValueFrom(
        this.http.get('assets/Json/abr-products.json'),
      );
      this.productList = res.Product_Code;
      this.DateDiff = res.Date_Diff;

      // STOP if basic validation fails
      if (!this.basicValidationFunction()) return;
    } catch (error) {
      console.error('Error:', error);
    }
  }

  async fetchMyPolicyDetails() {
    let myPolicyData: any = await this.policyDetailsService.getMyPolicyDetails(
      this.policyData.policyNumber,
      this.policyData.loginType === 'pre' ||
        this.policyData.loginType === 'open'
        ? this.policyData.dob
        : '',
      this.policyData.loginType,
      this.policyData.loginType === 'pre' ||
        this.policyData.loginType === 'open'
        ? this.policyData.customerId
        : '',
    );
    const custDetails = myPolicyData?.CustDls?.CustomerPolicyDetails;
    if (!custDetails) {
      this.displayPopUpComponent.showPopUp('Policy details not found');
      return;
    }
    let riderDetails = myPolicyData.CustDls.PolicyDetails;
    if (riderDetails) {
      if (!Array.isArray(riderDetails)) riderDetails = [riderDetails];
      this.riderInfo = riderDetails.map((r: any) => r.RIDERNAME);
    }
    const { POLICYHOLDER, NUMERO, DOC, BENEFIT_TERM, PAYMENT_TERM } =
      custDetails;

    // Patch policy basic details
    this.policyForm.patchValue({
      policyNumber: NUMERO,
      name: POLICYHOLDER,
    });

    this.policyForm.get('name')?.disable();
    this.policyForm.get('policyNumber')?.disable();

    // Merge details
    this.policyDetail = { ...this.policyDetail, ...custDetails };
    // Calculate outstanding terms

    // let holderDetails;
    if (this.policyData.loginType === 'pre') {
      this.holderDetails = this.holderPersonalDetails;
    } else {
      this.holderDetails = this.sessionStorageService.getCustomerDetails();
      if (!this.holderDetails || Object.keys(this.holderDetails).length === 0) {
        const customerId = this.sessionStorageService.getCustomerId();

        this.holderDetails =
          await this.userDetailsService.getCustomerDetailsHome(
            'post',
            customerId,
          );
      }
    }
    //it help to get the life assured details
    const laDetils: any = await this.abrRiderService.getLFdetail_sc(
      this.policyDetail.policyProposalNumber,
    );

    //It help to get the holder details
    const holderDetails: any = await this.abrRiderService.getpoldetailabr_sc(
      this.policyDetail.policyProposalNumber,
    );

    this.holderDetails = {
      ...this.holderDetails,
      ...holderDetails?.NewDataSet?.Table,
      ...laDetils?.NewDataSet?.Table,
    };
    this.policyDetail = { ...this.policyDetail, ...this.holderDetails };

    //it help to calculate the outstanding terms
    this.apiService.showLoader('adb');
    await this.calculateOutstandingTerms(DOC, BENEFIT_TERM, PAYMENT_TERM);
    this.apiService.hideLoader('adb');
    this.customerID = this.holderDetails.CUSTOMER_ID;
    // Merge holder details
    const rawOccupation = (this.holderDetails.HOLDEROCCUPATION || '').trim();
    const { occupationCategory, otherOccupationDetails, isDefence } =
      this.getOccupationCategory(rawOccupation);
    // Handle defence specific details
    if (isDefence) {
      // this.patchDefenceDetails(rawOccupation);
      const isTermProduct = (policyNumber: string): boolean =>
        policyNumber?.toUpperCase().startsWith('3K') ||
        policyNumber?.toUpperCase().startsWith('2N');
      const isTerm = isTermProduct(this.policyData.policyNumber);
      this.DefenceSumassured = isTerm ? 1500000 : 3000000;
    }

    // Handle country & residency
    const { countryOfResidence, residentStatus, isEligibleCountry } =
      this.getCountryDetails(this.holderDetails);
    const matchedCountry = this.nriCountryList.find(
      (c) => c.value.toLowerCase() == countryOfResidence?.toLowerCase(),
    );
    // Final mapped data
    this.policyForm.patchValue({
      //darsh changes asked to comment 30/11/25
      // atpdpolicyTerm: this.adbTerm[0],
      // adbpolicyTerm: this.atpdTerm[0],
      occupationCategory,
      otherOccupationDetails,
      isDefence,
      countryOfResidence: matchedCountry?.value ? matchedCountry.value : '',
      residentStatus: countryOfResidence === 'INDIA' ? '01' : '02',
      nationality: countryOfResidence === 'INDIA' ? '01' : '02',

      sumAmountATPDtext: this.showText(
        Math.min(this.policyDetail?.SUM_ASSURED || 0, 15000000),
      ),
      sumAmountATPD: Math.min(this.policyDetail?.SUM_ASSURED || 0, 15000000),
      sumAmount: Math.min(this.policyDetail?.SUM_ASSURED || 0, 20000000),
      sumAmounttext: this.showText(
        Math.min(this.policyDetail?.SUM_ASSURED || 0, 20000000),
      ),
    });
    // this.policyForm.get("occupationCategory")?.disable();
    this.policyForm.get('residentStatus')?.disable();
    // this.policyForm.get("nationality")?.disable();
  }

  /**  Calculate outstanding terms */
  private calculateOutstandingTerms(
    dateOfCommencement: string,
    benefitTerm: string,
    paymentTerm: string,
  ) {
    if (!dateOfCommencement) return;

    const start = moment(dateOfCommencement);
    const yearsElapsed = moment().diff(start, 'years');
    const today = new Date();
    const docDate = new Date(dateOfCommencement);
    docDate.setFullYear(today.getFullYear());
    const holderdob = moment(this.policyData.dob, 'YYYY-MM-DD');
    const LaDob = moment(this.policyDetail.LIFEASSUREDDOB, 'MM-DD-YYYY');
    const referenceDate = moment(docDate, 'DD-MMM-YYYY').set(
      'year',
      today.getFullYear(),
    );
    // const dob = moment(LaDob || holderdob, "DD-MMM-YYYY");
    let dob;

    if (this.policyDetail.LIFEASSUREDDOB) {
      dob = moment(this.policyDetail.LIFEASSUREDDOB, 'MM-DD-YYYY', true);
    } else {
      dob = moment(this.policyData.dob, 'YYYY-MM-DD', true);
    }

    console.log('zzzzzzz', this.policyData, this.policyDetail);

    console.log('LaDob || holderdob', LaDob, holderdob);
    console.log('referenceDate', referenceDate, docDate);

    const age: any = referenceDate.diff(dob, 'years');
    console.log('dobage', dob, age);
    const maturityAge = 75;
    //commented line handled for the age per the exact dob
    // let minTerm = maturityAge - age;
    //this line handle as per the bsg requirement date month will conside as per the anniversary
    let minTerm = maturityAge - age;
    console.log('minTerm', minTerm);

    // Outstanding terms
    this.policyDetail.OutstandingPT = Number(benefitTerm) - yearsElapsed - 1;
    this.policyDetail.OutstandingPPT = Number(paymentTerm) - yearsElapsed - 1;
    // Validate
    if (
      isNaN(this.policyDetail.OutstandingPPT) ||
      isNaN(this.policyDetail.OutstandingPT)
    ) {
      this.displayPopUpComponent.showPopUp('You are not eligible');
      return;
    }

    // Prepare ADB/ATPD terms
    this.adbTerm = [];
    this.atpdTerm = [];

    if (this.policyDetail.OutstandingPPT < this.policyDetail.OutstandingPT) {
      for (
        let i = this.policyDetail.OutstandingPPT + 1;
        i <= Math.min(this.policyDetail.OutstandingPT, minTerm);
        i++
      ) {
        this.adbTerm.push(i);
        this.atpdTerm.push(i);
      }
      // setTimeout(() => {
      const lastValue = this.adbTerm[this.adbTerm.length - 1];
      this.policyForm.patchValue({
        adbpolicyTerm: lastValue,
        atpdpolicyTerm: lastValue,
      });
      // });
    } else {
      this.adbTerm.push(this.policyDetail.OutstandingPPT);
      this.atpdTerm.push(this.policyDetail.OutstandingPPT);
      // setTimeout(() => {
      const lastValue = this.adbTerm[this.adbTerm.length - 1];
      this.policyForm.patchValue({
        adbpolicyTerm: lastValue,
        atpdpolicyTerm: lastValue,
      });
      // });
    }
  }

  //get occupation category based on occupation details
  private getOccupationCategory(rawOccupation: string) {
    //  rawOccupation = "ARMY";
    rawOccupation = (rawOccupation || '').trim();
    const upperOcc = rawOccupation.toUpperCase();

    // Normalize defence force names for comparison
    const isDefence = this.defenceForceNames.some(
      (name) => name.trim().toUpperCase() === upperOcc,
    );

    // Normalize occupation options for comparison
    const validOccupations = this.occupationOptions.map((opt) =>
      opt.value.trim().toUpperCase(),
    );

    const isValidOccupation =
      validOccupations.includes(upperOcc) && upperOcc !== 'Others';
    const matchedOccupation = this.occupationOptions.find(
      (opt) => opt.value.trim().toUpperCase() === upperOcc,
    );
    const finalOccupationValue = matchedOccupation?.value || rawOccupation;

    if (isDefence) {
      return {
        occupationCategory: finalOccupationValue,
        otherOccupationDetails: '',
        isDefence,
      };
    } else if (isValidOccupation) {
      return {
        occupationCategory: finalOccupationValue,
        otherOccupationDetails: '',
        isDefence: false,
      };
    } else {
      return {
        occupationCategory: 'Others',
        otherOccupationDetails: rawOccupation,
        isDefence: false,
      };
    }
  }

  /** Process country & residency */
  getCountryDetails(holderDetails: any) {
    const country = holderDetails.HOLDERCOUNTRY?.trim() || '';
    const countryOfResidence =
      country === 'NRI' ? holderDetails.HOLDERNRICOUNTRY || '' : country;
    const upperCountry = countryOfResidence.toUpperCase();
    const standardCountriesUpper = standardCountries.map((c) =>
      c.toUpperCase(),
    );
    const isStandardCountry = standardCountriesUpper.includes(upperCountry);
    const residentStatus = countryOfResidence === 'INDIA' ? '01' : '02';
    return {
      countryOfResidence,
      residentStatus,
      isEligibleCountry:
        countryOfResidence === 'INDIA' ||
        isStandardCountry ||
        countryOfResidence == '',
    };
  }
  async calculatePremium() {
    this.ShowTable = false;
    this.isformPreview = false;
    console.log(this.policyForm.value);
    const { DOC, BENEFIT_TERM, PAYMENT_TERM } = this.policyDetail;
    // await this.calculateOutstandingTerms(DOC, BENEFIT_TERM, PAYMENT_TERM);
    if (!this.hasCalculatedOutstanding) {
      await this.calculateOutstandingTerms(DOC, BENEFIT_TERM, PAYMENT_TERM);
      this.hasCalculatedOutstanding = true; // mark as done
    }
    await new Promise((res) => setTimeout(res, 50)); //  proper delay

    let productCode = this.policyForm
      .getRawValue()
      .policyNumber.substring(0, 2);
    let apiName = this.serviceListService.apiNameList.abrRiderPremiumCal;
    var xmlBodyParam = `<getPremiumAbrCalci xmlns="http://tempuri.org/">
    <isStaff>${this.policyDetail.HOLDERSTAFFFLAG?.toUpperCase() == 'NO' ? false : true
      }</isStaff>
    <productCode>${productCode}</productCode>
    <ppt>${this.policyDetail.OutstandingPPT}</ppt>
    <premiumFreq>${this.policyDetail?.FREQUENCY}</premiumFreq>
    <isAdbRider>${this.policyForm.value.showADB}</isAdbRider>
    <adbTerm>${this.policyForm.value.showADB ? this.policyForm.value.adbpolicyTerm : 0
      }</adbTerm>
    <adbSa>${this.policyForm.value.showADB ? this.policyForm.value.sumAmount : 0
      }</adbSa>
    <isAppRider>${this.policyForm.value.showATPD}</isAppRider>
    <appdTerm>${this.policyForm.value.showATPD ? this.policyForm.value.atpdpolicyTerm : 0
      }</appdTerm>
    <appdSa>${this.policyForm.value.showATPD ? this.policyForm.value.sumAmountATPD : 0
      }</appdSa>
  </getPremiumAbrCalci>`;
    this.abrRiderService
      .calculatePremium(apiName, xmlBodyParam)
      .subscribe((res: any) => {
        console.log('res', res);
        if (res.errCode === '0') {
          this.premiumData = res;
          if (this.ValidationPassed === true) {
            this.ShowTable = true;
          }
          this.policyForm
            .get('ADBpremiumAmount')
            ?.setValue(this.formatIndianNumberWithZero(res.AdbPremium), {
              emitEvent: false,
            });
          this.policyForm
            .get('ATPDPremiumAmount')
            ?.setValue(this.formatIndianNumberWithZero(res.AppdPremium), {
              emitEvent: false,
            });
          if (this.policyForm.value.GrossAmount == undefined) {
            this.ShowTable = false;
            this.displayPopUpComponent.showPopUp('Something Went Wrong');
            return;
          }
          // this.premiumAmountPayale =
          //   parseFloat(res.ToatalRiderPremium) +
          //   parseFloat(this.policyForm.value.PremiumAmount);

          this.premiumAmountPayale = +(
            parseFloat(res.ToatalRiderPremium) +
            parseFloat(this.policyForm.value.PremiumAmount)
          ).toFixed(2);

          this.policyDetail.instantPremium = this.premiumAmountPayale;
          console.log(this.policyDetail.instantPremium);
          console.log('this.premiumAmountPayale', this.policyForm.value);
          console.log(
            'this.premiumAmountPayale',
            this.policyForm.value.showADB,
          );
          console.log(
            'this.premiumAmountPayale',
            this.policyForm.value.showATPD,
          );
          console.log('this.premiumAmountPayale', this.premiumAmountPayale);
          this.policyDetail = {
            ...this.policyDetail,
            premiumAmountPayale: this.premiumAmountPayale,
          };
          const utcDate = new Date();
          const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
          const istDate = new Date(utcDate.getTime() + istOffsetMs);
          const convertedDate = istDate.toISOString().replace('Z', '+05:30');
          let data = {
            proposalNumber: this.policyDetail.PROPOSAL_NO,
            policyNumber: this.policyData.policyNumber,
            premiumAmountPayale: this.premiumAmountPayale,
            loginType: this.policyData.loginType,
            userClickTime: convertedDate,
            accountNumber: this.policyDetail.ACCOUNTNUMBER,
            ifscCode: this.policyDetail.IFSCCODE,
            pptEndDate: this.policyDetail.maturitypptEnddate,
            policyDetails: this.policyDetail,
          };
          console.log('aaaadata', data);
          this.calciPremData = { ...res, data: data };

          sessionStorage.setItem(
            'payableAmount',
            this.encryptDecryptService.encryptUsingAES256(JSON.stringify(data)),
          );
        } else {
          let errorMessage =
            res.minRiderPremError == 'For input string: "undefined"'
              ? 'Please Try Again'
              : res.minRiderPremError;
          this.displayPopUpComponent.showPopUp(
            errorMessage,
            this.redirectToABrHome,
          );
          const interval = setInterval(() => {
            if (!this.displayPopUpComponent.show) {
              clearInterval(interval);
              this.redirectToABrHome();
            }
          }, 200);
          this.ShowTable = false;
          this.ValidationPassed = false;
        }
      });
  }
  async basicValidationFunction(): Promise<boolean> {
    let holderDetails: any;
    const showIneligiblePopup = (reason: string) => {
      this.apiService.callServiceHits(
        `${this.policyData?.loginType}ABRELigibilityFailed`,
        `${this.policyDetail?.policyProposalNumber} | ${reason}`,
        this.policyDetail.policyNumber,
      );
      // this.displayPopUpComponent.showPopUp(reason, this.redirectToABrHome);
      this.displayPopUpComponent.showPopUp(reason);
      const interval = setInterval(() => {
        if (!this.displayPopUpComponent.show) {
          clearInterval(interval);
          this.redirectToABrHome();
        }
      }, 200);
      this.showPolicyForm = false;
      return false;
    };

    if (this.policyData.loginType === 'pre') {
      holderDetails = this.holderPersonalDetails;
      console.log('inpre');
    } else {
      holderDetails = this.sessionStorageService.getCustomerDetails();
      console.log('inpost');
    }
    //get holder detils if something failed to get
    this.holderDetails = { ...this.holderDetails, ...this.policyDetail };

    //it chek the alternate policy propeser is in progress.
    const checkABRexist_sc = await this.abrRiderService.checkABRexist_sc(
      this.policyDetail?.CUSTOMER_ID ||
      this.customerID ||
      this.sessionStorageService.getCustomerId(),
    );

    if (checkABRexist_sc == '1') {
      return showIneligiblePopup(
        'Your rider request is already in progress, Please try after the Rider acceptance',
      );
    }

    //get life assured details

    const { policyNumber, dob, loginType } = this.policyData;
    console.log(this.policyData);
    if (this.policyDetail == undefined) {
      console.log('this.policyDetail == undefined');

      await this.fetchMyPolicyDetails();
    }
    console.log(this.policyDetail, 'ooo', this.policyData);
    // this.policyDetail = {
    //   ...this.policyDetail,
    //   ...this.policyData?.policyData,
    // };

    const { UIN, policycategory, status, unpaidPremium, dateOfCommencement } =
      this.policyDetail;
    console.log(UIN, policycategory, status, unpaidPremium, dateOfCommencement);

    const productCode = policyNumber.substring(0, 2).toUpperCase();
    const uinVersion = parseInt(UIN?.split('V')[1]);
    console.log(holderDetails);

    ///sss-for term products(Agricutarist,housewife,student)
    const disallowedOccupations = ['agriculturist', 'student', 'housewife'];
    const occupation =
      holderDetails?.HOLDEROCCUPATION?.trim().toLowerCase() || '';
    const policyNum = holderDetails?.POLICYNUMBER || '';
    // const proposalNum = holderDetails?.POLICYPROPOSALNUMBER || "";
    const isTermProduct = (policyNumber: string): boolean =>
      policyNumber?.toUpperCase().startsWith('3K') ||
      policyNumber?.toUpperCase().startsWith('2N');

    const isTerm = isTermProduct(policyNum);
    console.log(policyNumber, policyNum, occupation, productCode, uinVersion);

    const isDisallowedOccupation = disallowedOccupations.includes(occupation);
    if (isTerm && isDisallowedOccupation) {
      console.log('tesing data1740');
      return showIneligiblePopup('Product is not eligible for ABR Rider.');
    }
    ///sss-for term products(Agricutarist,housewife,student)
    // Precompute allowed codes
    const validProductCodes = this.productList.map((res: any) =>
      res.slice(0, 2),
    );
    const validUINVersions = this.productList.map((res: any) =>
      parseInt(res.slice(3, 5)),
    );

    console.log(validProductCodes, validUINVersions);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkRiderStatus: any = await this.abrRiderService.getABRRiderRequest(
      this.policyDetail.policyProposalNumber,
    );

    if (checkRiderStatus && checkRiderStatus != 0) {
      const tablesData = checkRiderStatus?.NewDataSet?.Table;
      const tables = Array.isArray(tablesData)
        ? tablesData
        : tablesData
          ? [tablesData]
          : [];
      // Filter out those where ACTIVE_FLAG !== 'Y'
      const activeTables = tables.filter(
        (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != 'Y',
      );
      if (activeTables.length > 0) {
        return showIneligiblePopup(
          'You have already submitted your rider request',
        );
      }
    }

    // Check product code + UIN version eligibility
    const productIndex = validProductCodes.indexOf(productCode);
    console.log(productIndex);
    const isValidProduct =
      productIndex !== -1 && uinVersion >= validUINVersions[productIndex];
    console.log(
      productIndex,
      uinVersion,
      validUINVersions[productIndex],
      productIndex !== -1 && uinVersion >= validUINVersions[productIndex],
    );
    if (!isValidProduct) {
      console.log('testing 1782');
      return showIneligiblePopup('Product is Not eligible for ABR Rider.');
    }

    //need to uncomment
    // Policy category must be 'individual'
    if (
      policycategory == undefined ||
      policycategory.toLowerCase() !== 'individual'
    ) {
      return showIneligiblePopup('Policy Category should be Individual');
    }

    //  Age should be > 18
    const age = moment().diff(moment(dob, 'YYYY-MM-DD'), 'years');
    if (age <= 18) {
      return showIneligiblePopup('Policy Holder should not be minor.');
    }

    // Policy status should be 'Inforce'
    const validStatuses = ['inforce', 'in-force'];
    if (!validStatuses.includes(status.toLowerCase())) {
      return showIneligiblePopup('Invalid Policy Status');
    }
    if (
      unpaidPremium.toUpperCase() !=
      moment(this.updateYearSameAsToday(dateOfCommencement, today))
        .format('DD-MMM-YYYY')
        .toUpperCase()
    ) {
      return showIneligiblePopup('Product is not eligible for abr rider');
    }
    //  Due date difference check
    const dueDateDiff = this.calculateDateDiff(unpaidPremium, today);
    if (dueDateDiff < 0) {
      return showIneligiblePopup('Due Date is in the past');
    }

    // DOC date window check (between min & max date)
    const docDateDiff = this.calculateDateDiff(
      this.updateYearSameAsToday(dateOfCommencement, today),
      today,
    );

    if (
      docDateDiff > this.DateDiff.maxDate ||
      docDateDiff < this.DateDiff.minDate
    ) {
      return showIneligiblePopup(
        'Rider request only allowed within 30 to 7 days from due date',
      );
    }

    //standard contoury
    const { isEligibleCountry } = this.getCountryDetails(holderDetails);
    if (!isEligibleCountry) {
      return showIneligiblePopup('You are not eligible (non-standard country)');
    }

    //  Outstanding Payment Term must be >= 5
    if (this.policyDetail.OutstandingPT < 5) {
      return showIneligiblePopup('You are not eligible (Outstanding PPT < 5)');
    }

    //  Check for assignee
    const hasAssignee = await this.abrRiderEligibilityService.checkAssignee(
      policyNumber,
      loginType,
    );
    console.log(hasAssignee, 'hasAssignee');
    if (hasAssignee) {
      return showIneligiblePopup('You are not eligible (Assignee found)');
    }
    // it help to get work flow decission
    const wFDscn: any = await this.abrRiderStatus.getABRWFStatus(
      this.policyDetail.PROPOSAL_NO,
      '',
    );
    const riderStatus = (wFDscn?.STATUS ?? '').toString().trim().toUpperCase();

    if (
      riderStatus === 'DECLINE' ||
      riderStatus === 'CANCEL BBU' ||
      riderStatus === 'CANCELLED INITIATED'
    ) {
      return showIneligiblePopup(
        'You are not eligible because one of your rider addition requests has been declined or cancelled.',
      );
    }
    //it help to check user already opted one of the rider initial stage when policy was purchased
    let isMatched = this.riderInfo.some((rider) =>
      AbrRiderList.includes(rider),
    );
    if (isMatched) {
      return showIneligiblePopup(
        'You have already added the ABR Rider to this policy. No further request is required.',
      );
    }
    const LaAge = moment().diff(
      moment(this.policyDetail.LIFEASSUREDDOB, 'MM-DD-YYYY'),
      'years',
    );
    if (LaAge <= 18) {
      return showIneligiblePopup('Life Assure should not be minor.');
    }

    const referenceDate = moment(dateOfCommencement, 'DD-MMM-YYYY').set(
      'year',
      today.getFullYear(),
    );

    const holdrage: any = referenceDate.diff(dob, 'years');

    if (parseInt(holdrage) + parseInt(this.policyDetail.OutstandingPT) > 75) {
      if (this.policyDetail.PAYMENT_TERM == this.policyDetail.BENEFIT_TERM) {
        return showIneligiblePopup(
          'You are not eligible for rider addition since maximum maturity age allowed is 75',
        );
      }
    }
    if (
      this.policyDetail?.CHANNELTECHNICALID &&
      this.policyDetail?.CHANNELTYPE
    ) {
      const checkEligible =
        await this.abrRiderEligibilityService.checkeligABR_sc(
          this.policyDetail.CHANNELTECHNICALID,
          this.policyDetail.CHANNELTYPE,
        );
      console.log(checkEligible);
      if (checkEligible == 1) {
        return showIneligiblePopup('You are not eligible');
      }
    }
    if (this.failedConditionhandle) {
      return false;
    }
    await this.getProposalDetails_abr();
    await this.fetchSucCalculation();
    if (this.failedConditionhandle) {
      return false;
    }
    // await this.calculatePremium();

    this.showPolicyForm = true;
    // this.apiService.callServiceHits(
    //   `${this.policyData?.loginType}ABRFormLoaded`,
    //   this.policyDetail?.policyProposalNumber,
    //   this.policyDetail.policyNumber,
    // );
    return true;
  }

  /** Helper: Calculate date difference in days */
  private calculateDateDiff(dateInput: string | Date, today: Date): number {
    const date = new Date(dateInput);
    return Math.round(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
  }

  /** Helper: Update DOC year to current year for comparison */
  private updateYearSameAsToday(docDateStr: string, today: Date): Date {
    const docDate = new Date(docDateStr);
    // Set year to current year first
    docDate.setFullYear(today.getFullYear());
    // If the date has already passed this year, move to next year
    if (docDate < today) {
      docDate.setFullYear(today.getFullYear() + 1);
    }
    return docDate;
  }

  //Submit Button
  onSubmit() {
    const showIneligiblePopup = (reason: string) => {
      this.apiService.callServiceHits(
        `${this.policyData?.loginType}ABRELigibilitySubmitFailed`,
        `${this.policyDetail?.policyProposalNumber} | ${reason}`,
        this.policyDetail.policyNumber,
      );
      this.displayPopUpComponent.showPopUp(reason);
      return false;
    };
    this.ShowTable = false;
    const controls = this.policyForm.controls;

    for (const name in controls) {
      if (controls[name].invalid) {
        console.log(
          `Control '${name}' is invalid. Errors:, controls[name].errors`,
        );
      }
    }

    // Mark all fields as touched to show validation errors
    this.policyForm.markAllAsTouched();
    // Check form validity first
    if (this.policyForm.invalid) {
      return;
    }

    if (!this.iAgreeFlag || !this.isTermsAndConditionViewed) {
      showIneligiblePopup('Please Accept Our Terms And Conditions');
      return;
    }
    this.isDisable = true;

    // Check if at least one rider is selected
    const { showADB, showATPD } = this.policyForm.value;
    if (!showADB && !showATPD) {
      showIneligiblePopup('Please select at least one Rider');
      return;
    }
    const disallowedOccupations = ['agriculturist', 'student', 'housewife'];
    const occupation =
      this.policyForm.get('occupationCategory')?.value?.trim().toLowerCase() ||
      '';
    const policyNum = this.policyForm.get('policyNumber')?.value;
    const isTermProduct = (policyNumber: string): boolean =>
      policyNumber?.toUpperCase().startsWith('3K') ||
      policyNumber?.toUpperCase().startsWith('2N');

    const isTerm = isTermProduct(policyNum);
    const isDisallowedOccupation = disallowedOccupations.includes(occupation);
    if (isTerm && isDisallowedOccupation) {
      showIneligiblePopup('You are not eligible');
      return;
    }
    const { isDefence } = this.getOccupationCategory(
      this.policyForm.get('occupationCategory')?.value,
    );
    //calculation check for defence
    if (isDefence) {
      const total =
        (this.policyForm.value.showADB
          ? this.policyForm.value.sumAmountATPD
          : 0) +
        (this.policyForm.value.showATPD ? this.policyForm.value.sumAmount : 0);

      if (isTerm) {
        if (total > 1500000) {
          showIneligiblePopup(
            'The combined sum assured for ADB and APPD cannot exceed 15,00,000',
          );
          return; // or show error / set validation
        }
      } else {
        if (total > 3000000) {
          showIneligiblePopup(
            'The combined sum assured for ADB and APPD cannot exceed 30,00,000',
          );
          return; // or show error / set validation
        }
      }
    }
    if (
      this.policyForm.get('nationality')?.value == '04' ||
      this.policyForm.get('nationality')?.value == '05'
    ) {
      // this.displayPopUpComponent.showPopUp("You are not eligible for Rider Addition as Nationality  is PIO/OCI or Foreign");
      showIneligiblePopup(
        'You are not eligible for Rider Addition as Nationality  is PIO/OCI or Foreign',
      );
      return;
    }

    this.calculatePremium();
    console.log(
      'nnnnnnnnnnn',
      this.policyForm.controls['hazardousActivity'].value,
      this.policyForm.controls['healthCondition'].value,
      this.policyForm.controls['insuranceHistory'].value,
      this.policyForm.controls['occupationalHazard'].value,
    );

    if (
      this.policyForm.controls['hazardousActivity'].value == false &&
      this.policyForm.controls['healthCondition'].value == false &&
      this.policyForm.controls['insuranceHistory'].value == false &&
      this.policyForm.controls['occupationalHazard'].value == false
    ) {
      this.isMedicalOpen = false;
    }
    this.ValidationPassed = true;
    if (this.ValidationPassed == true) {
      this.generateOTP();
      this.ValidationPassed = !this.ValidationPassed;
    }
  }
  //   async onclickGetButton() {
  //     if (this.cachedPremiumDetails) {
  //       console.log('Returning cached premium details...');
  //       return this.cachedPremiumDetails;
  //     }
  //     if (this.isLoadingPayPremiumDetails) {
  //       console.log(
  //         'Already fetching pay premium details, skipping duplicate call.',
  //       );
  //       return;
  //     }

  //     this.isLoadingPayPremiumDetails = true;
  //     try {
  //       // Convert Observable to Promise
  //       // const apiResponse: any = await firstValueFrom(
  //       //   this.payrenewalService.getPolicyPayPremiumDetails(
  //       //     this.policyData.policyNumber,

  //       //     this.policyData.dob
  //       //       ? this.policyData.dob
  //       //       : this.dateService.convertDate(
  //       //           this.sessionStorageService.getCustomerDOB(),
  //       //         ),
  //       //     this.policyData.loginType == "pre"
  //       //       ? "chatbot"
  //       //       : this.policyData.loginType,
  //       //     false,
  //       //     this.policyData.otp || "",
  //       //   ),
  //       // );
  //       const apiResponse: any =
  //         this.payrenewalService.getPolicyPayPremiumDetails(
  //           this.policyData.policyNumber,

  //           this.policyData.dob
  //             ? this.policyData.dob
  //             : this.dateService.convertDate(
  //                 this.sessionStorageService.getCustomerDOB(),
  //               ),
  //           this.policyData.loginType == 'pre'
  //             ? 'chatbot'
  //             : this.policyData.loginType,
  //           false,
  //           // this.policyData.otp || "",
  //         );

  //       if (apiResponse == 1) {
  //         this.failedConditionhandle = true;
  //         this.displayPopUpComponent.showPopUp(
  //           'server Down',
  //           this.redirectToABrHome,
  //         );

  //         this.showPolicyForm = false;

  //         this.ShowTable = false;

  //         return;
  //       }

  //       const response = apiResponse?.PolicyDetails?.ScreenData;

  //       if (response?.ErrCode == 1) {
  //         this.displayPopUpComponent.showPopUp(response.ErrDesc);
  //         this.failedConditionhandle = true;
  //         setTimeout(() => {
  //           this.showPolicyForm = false;
  //           this.ShowTable = false;
  //         }, 0);

  //         const interval = setInterval(() => {
  //           if (!this.displayPopUpComponent.show) {
  //             clearInterval(interval);

  //             this.redirectToABrHome();
  //           }
  //         }, 200);

  //         return;
  //       }
  // console.log(response);
  //       if (response.ErrCode == 0) {
  //         //  Use emitEvent: false to avoid triggering form valueChanges

  //         this.policyForm
  //           .get('GrossAmount')
  //           ?.patchValue(response.GrossAmt, { emitEvent: false });

  //         this.policyForm
  //           .get('PremiumAmount')
  //           ?.patchValue(response.PremAmt, { emitEvent: false });
  //       }

  //       if (this.failedConditionhandle) {
  //         return;
  //       }

  //       let getAccountNumber: any =
  //         await this.setAutoDebitService.getPolicyDetails(this.policyData);

  //       if (getAccountNumber == '0') {
  //         this.failedConditionhandle = true;
  //         this.displayPopUpComponent.showPopUp('try after sometime');
  //       } else {
  //         if (getAccountNumber.CustDls) {
  //           getAccountNumber = getAccountNumber.CustDls;

  //           const custDetails = getAccountNumber.CustomerPolicyDetails;

  //           const lowerCaseStatus = custDetails.STATUS.toLowerCase();

  //           const AccountDetails = getAccountNumber.AccountDetails;

  //           // Only below mentioned policies are allowed to set Emandate

  //           const mandateAllowedStatus = [
  //             'inforce',

  //             'in force',

  //             'lapse',

  //             'tech lapse',

  //             'technical lapse',

  //             'lapse surrendered reinvested auto',
  //           ];

  //           if (mandateAllowedStatus.includes(lowerCaseStatus)) {
  //             const maturitypptEnddate = this.getPPTEndDate(
  //               custDetails.PAYMENT_TERM,
  //               custDetails.DOC,
  //             );

  //             this.policyDetail = {
  //               ...this.policyDetail,
  //               maturitypptEnddate,
  //               ...AccountDetails,
  //             };
  //           } else {
  //             this.displayPopUpComponent.showPopUp('try again');
  //           }
  //         }

  //         this.cachedPremiumDetails = response;

  //         return response;
  //       }
  //     } catch (error) {
  //       console.error('Error in onclickGetButton:', error);
  //     } finally {
  //       this.isLoadingPayPremiumDetails = false;
  //     }
  //   }
  // async onclickGetButton() {
  //   if (this.cachedPremiumDetails) {
  //     console.log('Returning cached premium details...');
  //     return this.cachedPremiumDetails;
  //   }
  //   if (this.isLoadingPayPremiumDetails) {
  //     console.log(
  //       'Already fetching pay premium details, skipping duplicate call.',
  //     );
  //     return;
  //   }

  //   this.isLoadingPayPremiumDetails = true;

  //   try {
  //     let response: any;
  //     await this.payrenewalService
  //       .getPolicyPayPremiumDetails(
  //         this.policyData.policyNumber,
  //         this.policyData.dob
  //           ? this.policyData.dob
  //           : this.dateService.convertDate(
  //             this.sessionStorageService.getCustomerDOB(),
  //           ),
  //         'pre',
  //         false,
  //       )
  //       .subscribe((response: any) => {
  //         if (response == 1) {
  //           this.displayPopUpComponent.showPopUp('server Down');

  //           setTimeout(() => {
  //             this.showPolicyForm = false;
  //             this.ShowTable = false;
  //           }, 0);

  //           return;
  //         }
  //         response = response?.PolicyDetails?.ScreenData;
  //         if (response.ErrCode == 1) {
  //           if (response.ErrDesc == "Please check your policy no") {
  //             this.displayPopUpComponent.showPopUp("Policy not eleigible for ABR Rider");
  //           } else {
  //             this.displayPopUpComponent.showPopUp(response.ErrDesc);
  //           }
  //           // this.displayPopUpComponent.showPopUp(response.ErrDesc);
  //           this.failedConditionhandle = true;
  //           setTimeout(() => {
  //             this.showPolicyForm = false;
  //             this.ShowTable = false;
  //           }, 0);
  //           // const interval = setInterval(() => {
  //           //   if (!this.displayPopUpComponent.show) {
  //           //     clearInterval(interval);
  //           //     this.redirectToABrHome();
  //           //   }
  //           // }, 200);
  //           const interval = setInterval(() => {
  //             if (!this.displayPopUpComponent.show) {
  //               clearInterval(interval);
  //               // this.redirectToABrHome();
  //             }
  //           }, 200);
  //           return;
  //         }
  //         if (response.ErrCode == 0) {
  //           this.policyForm.get('GrossAmount')?.patchValue(response.GrossAmt);
  //           this.policyForm.get('PremiumAmount')?.patchValue(response.PremAmt);
  //         }
  //       });
  //     if (this.failedConditionhandle) {
  //       return;
  //     }

  //     let getAccountNumber: any =
  //       await this.setAutoDebitService.getPolicyDetails(this.policyData);
  //     if (getAccountNumber == '0') {
  //       // failure occured
  //       // this.displayPopUpComponent.showPopUp('try after sometime');
  //     } else {
  //       try {
  //         if (getAccountNumber.CustDls !== undefined) {
  //           getAccountNumber = getAccountNumber.CustDls;
  //           const custDetails = getAccountNumber.CustomerPolicyDetails;
  //           const lowerCaseStatus = custDetails.STATUS.toLowerCase();
  //           const AccountDetails = getAccountNumber.AccountDetails;

  //           // Only below mentioned policies are allowed to set Emandate
  //           const mandateAllowedStatus = [
  //             'inforce',
  //             'in force',
  //             'lapse',
  //             'tech lapse',
  //             'technical lapse',
  //             'lapse surrendered reinvested auto',
  //           ];

  //           if (mandateAllowedStatus.includes(lowerCaseStatus)) {
  //             let maturitypptEnddate = this.getPPTEndDate(
  //               custDetails.PAYMENT_TERM,
  //               custDetails.DOC,
  //             );
  //             this.policyDetail = {
  //               ...this.policyDetail,
  //               maturitypptEnddate,
  //               ...AccountDetails,
  //             };
  //           } else {
  //             this.displayPopUpComponent.showPopUp('try again');
  //           }
  //         }
  //         this.cachedPremiumDetails = response;
  //         return response;
  //       } catch (error) {
  //         console.log(error);
  //       }
  //     }
  //   } finally {
  //     this.isLoadingPayPremiumDetails = false;
  //   }
  // }
   async onclickGetButton() {
    if (this.cachedPremiumDetails) {
      console.log("Returning cached premium details...");
      return this.cachedPremiumDetails;
    }
    if (this.isLoadingPayPremiumDetails) {
      console.log(
        "Already fetching pay premium details, skipping duplicate call.",
      );
      return;
    }

    this.isLoadingPayPremiumDetails = true;
    try {
      // Convert Observable to Promise
      const apiResponse: any = await firstValueFrom(
        this.payrenewalService.getPolicyPayPremiumDetails(
          this.policyData.policyNumber,

          this.policyData.dob
            ? this.policyData.dob
            : this.dateService.convertDate(
                this.sessionStorageService.getCustomerDOB(),
              ),
          this.policyData.loginType == "pre"
            ? "chatbot"
            : this.policyData.loginType,
          false,
          this.policyData.otp || "",
        ),
      );

      if (apiResponse == 1) {
        this.failedConditionhandle = true;
        this.displayPopUpComponent.showPopUp(
          "server Down",
          this.redirectToABrHome,
        );

        this.showPolicyForm = false;

        this.ShowTable = false;

        return;
      }

      const response = apiResponse?.PolicyDetails?.ScreenData;

      if (response?.ErrCode == 1) {
          if (response.ErrDesc == "Please check your policy no") {
              this.displayPopUpComponent.showPopUp("Please try after some time");
            } else {
              this.displayPopUpComponent.showPopUp(response.ErrDesc);
            }
        // this.displayPopUpComponent.showPopUp(response.ErrDesc);
        this.failedConditionhandle = true;
        setTimeout(() => {
          this.showPolicyForm = false;
          this.ShowTable = false;
        }, 0);

        const interval = setInterval(() => {
          if (!this.displayPopUpComponent.show) {
            clearInterval(interval);

            this.redirectToABrHome();
          }
        }, 200);

        return;
      }

      if (response.ErrCode == 0) {
        //  Use emitEvent: false to avoid triggering form valueChanges

        this.policyForm
          .get("GrossAmount")
          ?.patchValue(response.GrossAmt, { emitEvent: false });

        this.policyForm
          .get("PremiumAmount")
          ?.patchValue(response.PremAmt, { emitEvent: false });
      }

      if (this.failedConditionhandle) {
        return;
      }

      let getAccountNumber: any =
        await this.setAutoDebitService.getPolicyDetails(this.policyData);

      if (getAccountNumber == "0") {
        this.failedConditionhandle = true;
        this.displayPopUpComponent.showPopUp("try after sometime");
      } else {
        if (getAccountNumber.CustDls) {
          getAccountNumber = getAccountNumber.CustDls;

          const custDetails = getAccountNumber.CustomerPolicyDetails;

          const lowerCaseStatus = custDetails.STATUS.toLowerCase();

          const AccountDetails = getAccountNumber.AccountDetails;

          // Only below mentioned policies are allowed to set Emandate

          const mandateAllowedStatus = [
            "inforce",

            "in force",

            "lapse",

            "tech lapse",

            "technical lapse",

            "lapse surrendered reinvested auto",
          ];

          if (mandateAllowedStatus.includes(lowerCaseStatus)) {
            const maturitypptEnddate = this.getPPTEndDate(
              custDetails.PAYMENT_TERM,
              custDetails.DOC,
            );

            this.policyDetail = {
              ...this.policyDetail,
              maturitypptEnddate,
              ...AccountDetails,
            };
          } else {
            this.displayPopUpComponent.showPopUp("try again");
          }
        }

        this.cachedPremiumDetails = response;

        return response;
      }
    } catch (error) {
      console.error("Error in onclickGetButton:", error);
    } finally {
      this.isLoadingPayPremiumDetails = false;
    }
  }

  //Redirect to abr Home
  redirectToABrHome() {
    const sessionID = this.sessionStorageService.getSessionID();
    console.log('sessionID', sessionID);
    this.resetOnChange();
    this.resetPolicyForm();
    // if (sessionID) {
    //   this.router.navigate(['/postLogin/home']);
    // } else {
    //   sessionStorage.clear();
    //   this.router.navigate(['/pre']);
    // }
  }

  //existing code
  showText(val: any) {
    this.policyForm.value.sumAmount = val;
    var parts = val.toString().split('.');
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    var OnlyNumber = str2.concat(',' + str1);
    this.form['sumAmounttext'].setValue(OnlyNumber);
    const policyTermValue = this.policyForm.get('adbpolicyTerm')?.value;
    clearTimeout(this.premiumCalculationTimeoutADB); // cancel previous call
    this.premiumCalculationTimeoutADB = setTimeout(() => {
      if (
        OnlyNumber.length > 5 &&
        policyTermValue !== null &&
        policyTermValue !== undefined &&
        policyTermValue !== '' &&
        !isNaN(policyTermValue)
      ) {
        this.calculatePremium(); //  Will call only after user stops sliding for X ms
      } else {
        this.ShowTable = false;
      }
    }, 400); // adjust delay (400ms) as needed

    return OnlyNumber;
  }
  //existing code
  showText1(val: any) {
    this.policyForm.value.sumAmountATPD = val;
    var parts = val.toString().split('.');
    var len = parts[0].length;
    if (len <= 3) {
      return val;
    }
    var str1 = parts[0].substring(len - 3, len);
    var str2 = parts[0].substring(0, len - 3);
    str2 = str2.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    var OnlyNumber = str2.concat(',' + str1);
    this.form['sumAmountATPDtext'].setValue(OnlyNumber);
    const policyTermValue = this.policyForm.get('atpdpolicyTerm')?.value;
    if (policyTermValue == '') {
      this.displayPopUpComponent.showPopUp('Please Select the Term For APPD');
    }

    clearTimeout(this.premiumCalculationTimeoutATPD);
    this.premiumCalculationTimeoutATPD = setTimeout(() => {
      if (
        OnlyNumber.length > 5 &&
        policyTermValue !== null &&
        policyTermValue !== undefined &&
        policyTermValue !== '' &&
        !isNaN(policyTermValue)
      ) {
        this.calculatePremium();
      } else {
        this.ShowTable = false;
      }
    }, 400);

    return OnlyNumber;
  }
  //existing code
  // mutipleof(control: AbstractControl) {
  //   //removing commas from number
  //   var parts = control.value.toString().split(',');
  //   var val = parts.join('');
  //   //Min max logic
  //   if (!isNaN(Number(val))) {
  //     var numberValue = Number(val);
  //     if (numberValue % 1000 != 0) {
  //       return { multipleErr: true };
  //     }
  //     return null;
  //   }
  //   return { invalidInput: true };
  // }

  minmax(val: any, min: number, max: number) {
    //  handle null/empty safely
    if (val == null || val === '') {
      this.form['sumAmounttext'].setValue(this.showText(min), {
        emitEvent: false,
      });
      this.form['sumAmount'].setValue(min, { emitEvent: false });
      return;
    }

    //  remove commas cleanly
    let cleaned = val.toString().replace(/,/g, '');
    let numberValue = Number(cleaned);

    // fallback to min if invalid number
    if (isNaN(numberValue)) {
      numberValue = min;
    }

    //  clamp instead of hard reset to 50k
    if (numberValue < min) numberValue = min;
    if (numberValue > max) numberValue = max;

    //  update both fields, prevent recursive triggers
    this.form['sumAmount'].setValue(numberValue, { emitEvent: false });
    this.form['sumAmounttext'].setValue(this.showText(numberValue), {
      emitEvent: false,
    });
  }

  minmax1(val: any, min: number, max: number) {
    //  Handle null/empty safely
    if (val == null || val === '') {
      this.form['sumAmountATPDtext'].setValue(this.showText1(min), {
        emitEvent: false,
      });
      this.form['sumAmountATPD'].setValue(min, { emitEvent: false });
      return;
    }

    //  remove commas in one step
    let cleaned = val.toString().replace(/,/g, '');
    let numberValue = Number(cleaned);

    // fallback to min if not a number
    if (isNaN(numberValue)) {
      numberValue = min;
    }

    // clamp instead of hard-resetting to 50k
    if (numberValue < min) numberValue = min;
    if (numberValue > max) numberValue = max;

    // update both controls, prevent recursive triggers
    this.form['sumAmountATPD'].setValue(numberValue, { emitEvent: false });
    this.form['sumAmountATPDtext'].setValue(this.showText1(numberValue), {
      emitEvent: false,
    });
  }

  onNumberInput(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.policyForm
      .get(controlName)
      ?.setValue(input.value, { emitEvent: false });
  }

  // generateOTP = () => {
  //   console.log(
  //     this.policyDetail.HOLDER_MOBILE,
  //     this.policyDetail.HOLDER_EMAILID,
  //   );
  //   this.otpService
  //     .generateOTPGlobal(
  //       this.policyDetail.HOLDER_MOBILE,
  //       this.policyDetail.HOLDER_EMAILID,
  //     )
  //     .then((result) => {
  //       if (result == 1) {
  //         this.isOTPSent = true;
  //         this.isOTPVerified = false;
  //         this.otpService.disableOTPBtn(
  //           this.generateOTPBtn,
  //           this.otpTimerComponent,
  //           'anchor',
  //           this.generateOTP,
  //         );
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.getOTPSentMsg(
  //             this.policyDetail.HOLDER_MOBILE,
  //             this.policyDetail.HOLDER_EMAILID,
  //           ),
  //         );
  //       }
  //     })
  //     .catch((err) => {
  //       alert(err);
  //     });
  // };
  generateOTP = () => {
    this.otpPopup.openModal({
      logintype: this.policyData.loginType,
      otptype: 'global',
      policynumber: this.policyData.policyNumber,
      dob: this.policyData.dob,
      inputs: this.policyData,
    });
  };
  async onOtpResult(event: { success: boolean; otp?: string; userdata?: any }) {
    if (event.success) {
      // let policyData: any = this.PolicyInputWithDob.getData();
      const formValues = this.policyForm.getRawValue();
      const isSTP = await this.abrRiderEligibilityService.checkSTPCondition(
        formValues,
        this.extraObject,
        this.isNstpSucFailed,
        this.isAbrRiderProposalValid,
        this.isAbrRiderProposalFailed,
        this.existRiderSumTotalObj,
        this.policyDetail,
      );
      const pdfData = await this.AbrPdfService.generatePdf(
        this.getFormValues(),
        this.policyForm.value.adbpolicyTerm,
        this.premiumData,
        this.policyData.policyNumber,
        this.policyDetail,
        isSTP,
      );
      console.log(this.policyDetail);
      const modifiedPdfBase64 = await this.AbrPdfService.ModifyPDF(
        pdfData.pdf,
        this.policyDetail.HOLDER_MOBILE,
        this.policyDetail.PROPOSAL_NO,
      );
      console.log(modifiedPdfBase64);
      // const getCustomerDetails =
      //   this.sessionStorageService.getCustomerDetails();
      // const proposalNumber = getCustomerDetails.PROPOSAL_NO;
      this.loginType = 'pre';
      this.documentData = {
        base64: modifiedPdfBase64,
        fileName: `${this.policyDetail.PROPOSAL_NO}_P_Rider.pdf`,
        ext: 'pdf',
        policydata: this.policyData.policyNumber,
        logintype: this.loginType,
        policyProposalNumber: this.policyDetail?.PROPOSAL_NO,
        mobileno: this.policyDetail.HOLDER_MOBILE,
      };
      // sessionStorage.setItem(
      //   'DocumentDataOfABR',
      //   JSON.stringify(this.documentData),
      // );
      // sessionStorage.setItem('PdfDataOfABR', pdfData.pdf);
      await Preferences.set({
        key: "DocumentDataOfABR",
        value: JSON.stringify(this.documentData),
      });

      await Preferences.set({
        key: "PdfDataOfABR",
        value: modifiedPdfBase64,
      });
      this.submitRequesttoTable();
    } else {
      console.log('OTP validation failed');
    }
  }

  // validate otp & proceed to save frequency change request
  // validateOTP() {
  //   if (this.otpInputComponent.otp.value == '') {
  //     this.displayPopUpComponent.showPopUp(this.stringConstantService.enterOTP);
  //     return false;
  //   }
  //   if (this.isOTPSent && !this.otpInputComponent.validateOTP()) {
  //     return false;
  //   }
  //   this.otpService
  //     .validateOTPGlobal(
  //       this.policyDetail.HOLDER_MOBILE,
  //       this.otpInputComponent.otp.value,
  //     )
  //     .then(async (result) => {
  //       if (result == 1) {
  //         try {
  //           // otp verified, proceed to save frequency change request
  //           this.apiService.callServiceHits(
  //             `${this.policyData?.loginType}ABROTPSucess`,
  //             `${this.policyDetail?.policyProposalNumber}`,
  //             this.policyDetail.policyNumber,
  //           );
  //           const formValues = this.policyForm.getRawValue();
  //           const isSTP =
  //             await this.abrRiderEligibilityService.checkSTPCondition(
  //               formValues,
  //               this.extraObject,
  //               this.isNstpSucFailed,
  //               this.isAbrRiderProposalValid,
  //               this.isAbrRiderProposalFailed,
  //               this.existRiderSumTotalObj,
  //               this.policyDetail,
  //             );
  //           const pdfData = await this.AbrPdfService.generatePdf(
  //             this.getFormValues(),
  //             this.policyForm.value.adbpolicyTerm,
  //             this.premiumData,
  //             this.policyData.policyNumber,
  //             this.policyDetail,
  //             isSTP,
  //           );
  //           console.log(this.policyDetail);
  //           const modifiedPdfBase64 = await this.AbrPdfService.ModifyPDF(
  //             pdfData.pdf,
  //             this.policyDetail.HOLDER_MOBILE,
  //             this.policyDetail.PROPOSAL_NO,
  //           );
  //           console.log(modifiedPdfBase64);
  //           this.loginType = 'pre';
  //           this.documentData = {
  //             base64: modifiedPdfBase64,
  //             fileName: `${this.policyDetail.PROPOSAL_NO}_P_Rider.pdf`,
  //             ext: 'pdf',
  //             policydata: this.policyData.policyNumber,
  //             logintype: this.loginType,
  //             policyProposalNumber: this.policyDetail?.PROPOSAL_NO,
  //             mobileno: this.policyDetail.HOLDER_MOBILE,
  //           };
  //           sessionStorage.setItem(
  //             'DocumentDataOfABR',
  //             JSON.stringify(this.documentData),
  //           );
  //           sessionStorage.setItem('PdfDataOfABR', pdfData.pdf);
  //           this.submitRequesttoTable();
  //         } catch (error) {
  //           console.error('Error during OTP validation or file upload:', error);
  //           this.apiService.callServiceHits(
  //             `${this.policyData?.loginType}ABRPDFOrOtpFailed.`,
  //             `${this.policyDetail?.policyProposalNumber}`,
  //             this.policyDetail.policyNumber,
  //           );
  //           this.displayPopUpComponent.showPopUp(
  //             'Something went wrong. Please try again.',
  //           );
  //         }
  //       } else {
  //         // otp verification failed
  //         this.apiService.callServiceHits(
  //           `${this.policyData?.loginType}ABROTPFailed`,
  //           this.policyDetail?.policyProposalNumber,
  //           this.policyDetail.policyNumber,
  //         );
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.otpVerificationFailed,
  //         );
  //       }
  //     })
  //     .catch(function (err) {
  //       // code crashed
  //       alert(err);
  //     });
  // }

  //submit request table
  submitRequesttoTable = async () => {
    try {
      const showIneligiblePopup = (reason: string, redirectFn: () => void) => {
        this.displayPopUpComponent.showPopUp(reason, redirectFn);

        const interval = setInterval(() => {
          if (!this.displayPopUpComponent.show) {
            clearInterval(interval);
            redirectFn();
          }
        }, 200);

        this.showPolicyForm = false;
        return false;
      };

      const formValues = this.policyForm.getRawValue();
      formValues.holderOccupation =
        this.policyDetail.HOLDEROCCUPATION.toUpperCase();
      formValues.holderNation =
        this.policyDetail.HOLDERCOUNTRY == 'INDIA' ? '01' : '02';
      // const isEmandatePresent =
      //   await this.setAutoDebitService.getIsAlreadyEmandatePresent(
      //     this.policyDetail.policyNumber,
      //     this.policyData.loginType,
      //   );
      const isEmandatePresent =
        await this.setAutoDebitService.getIsAlreadyEmandatePresent(
          this.policyDetail.policyNumber,
          this.policyData.loginType,
        );

      // 1. Check STP condition
      const isSTP = await this.abrRiderEligibilityService.checkSTPCondition(
        formValues,
        this.extraObject,
        this.isNstpSucFailed,
        this.isAbrRiderProposalValid,
        this.isAbrRiderProposalFailed,
        this.existRiderSumTotalObj,
        this.policyDetail,
      );
      this.policyForm
        .get('isSTP')
        ?.patchValue(isSTP?.status ? 'Y' : 'N', { emitEvent: false });
      this.policyForm
        .get('NSTP_RULE_FAILURE')
        ?.patchValue(isSTP?.reasons.join(','), { emitEvent: false });
      formValues.isSTP = this.policyForm.get('isSTP')?.value;
      // 2. Get coverage details
      const planType =
        Number(this.policyDetail.PAYMENT_TERM) ==
          Number(this.policyDetail.BENEFIT_TERM)
          ? 'RP'
          : 'LP';
      const coverageCodes = ['B', 'ADB', 'APPD'];
      const ULIPPolicy = ['3M', '3N'];
      const policyPrefix = this.policyDetail.policyNumber.substring(0, 2);

      // or: this.policyDetail.policyNumber.slice(0, 2)
      const isUlipPolicy = ULIPPolicy.includes(policyPrefix);

      // handled based on the policy type
      const policyTypes = coverageCodes.map((code) =>
        isUlipPolicy && code === 'B' ? 'L' : code,
      );
      const formattedCoverage = policyTypes
        .map((code) => `'${code}'`)
        .join(', ');
      let baseCoverage;
      let adbCoverage;
      let appdCoverage;
      try {
        const allCoverage = await this.abrRiderService.getABRCoverage(
          this.policyDetail?.PRODUCTTECHNICALID,
          formattedCoverage,
          planType,
        );

        if (Array.isArray(allCoverage)) {
          baseCoverage =
            allCoverage.find(
              (c) => c.CVRG_SUB_TYPE === 'B' || c.CVRG_SUB_TYPE === 'L',
            ) || '';

          if (this.policyForm.get('showADB')?.value) {
            adbCoverage =
              allCoverage.find((c) => c.CVRG_SUB_TYPE === 'ADB') || '';
          }

          if (this.policyForm.get('showATPD')?.value) {
            appdCoverage =
              allCoverage.find((c) => c.CVRG_SUB_TYPE === 'APPD') || '';
          }
        } else {
          console.warn('Invalid response: allCoverage is not an array.');
        }
      } catch (error) {
        console.error('Error fetching coverage:', error);
      }
      const processFlagIs: any =
        await this.abrRiderEligibilityService.checkprocessflag(
          this.policyDetail,
          this.premiumAmountPayale,
        );
      formValues.mandateAmount = processFlagIs?.mandateAmount ?? 0;
      if (!adbCoverage.SERIES_FLAG) {
        this.displayPopUpComponent.showPopUp(
          'Something went wrong while submitting your rider request.',
          this.redirectToABrHome,
        );
        return;
      }

      //////////////////start///////////////

      if (
        formValues.occupationCategory == this.policyDetail?.HOLDEROCCUPATION
      ) {
        formValues.occupationNew = false;
      } else {
        formValues.occupationNew = true;
      }

      const Holdernationality =
        this.policyDetail?.HOLDERCOUNTRY == 'INDIA' ? '01' : '02';
      if (formValues.nationality == Holdernationality) {
        formValues.nationalityNew = false;
      } else {
        formValues.nationalityNew = true;
      }
      console.log(
        'mmmmmmmmmmm',
        formValues,
        this.policyDetail,
        this.premiumData,
        isSTP,
      );
      console.log('formValues.isSTP', formValues.isSTP, 'isSTP', isSTP);

      const initialXml = await this.abrRiderService.generateABRRiderXML(
        formValues,
        this.policyDetail,
        this.premiumData,
        adbCoverage,
        appdCoverage,
        baseCoverage,
        isEmandatePresent,
        isSTP,
        this.existingADBFaceAmount,
        this.existingAPPD_ATPDFaceAmount,
      );
      const initialResponse =
        await this.abrRiderService.submitRiderRequest(initialXml);
      console.log('Initial Rider Request Response:', initialResponse);

      // For initialResponse
      if (initialResponse != 1) {
        const errorMessage =
          initialResponse == 2
            ? 'Rider Addition Request Already Submitted'
            : 'Request submission has failed';
        showIneligiblePopup(errorMessage, () => this.redirectToABrHome());
        return;
      }
      //if value is not Y then it is nstp process
      if (this.policyForm.value.isSTP != 'Y') {
        await this.abrRiderService.uploadPDFABR();
        showIneligiblePopup(
          'Your Rider addition request is in progress',
          this.redirecttotarcker.bind(this),
        );
        return;
      } else {
        //stp mandate does not exist
        if (!isEmandatePresent) {
          let paymentInitiated = false;
          this.displayPopUpComponent.buttonName = 'Pay Now';
          this.displayPopUpComponent.showPopUp(
            `Congrats!! Your rider cover has been accepted.Your Rider premium is ${this.premiumData?.ToatalRiderPremium}. Your total revised policy premium is ${this.premiumAmountPayale}. Please proceed with payment to continue.`,
            () => {
              paymentInitiated = true;
              this.callPaymentGateway();
            },
          );
          const interval = setInterval(() => {
            if (!this.displayPopUpComponent.show) {
              clearInterval(interval);
              if (!paymentInitiated) {
                this.cancelledProcess();
              }
            }
          }, 200);
          return;
        }
      }

      // 4. Check for Emandate
      if (processFlagIs.isProcessFlagTrue) {
        this.displayPopUpComponent.showPopUp(
          `Congrats!! Your rider cover has been accepted.Your Rider premium is ${this.premiumData?.ToatalRiderPremium}. Your total revised policy premium is ${this.premiumAmountPayale}. As the existing mandate is no longer sufficient to process payments Please proceed with new mandate registration`,

          this.mandatetrue.bind(this),
          //deactivet emandat pending
        );
        const interval = setInterval(() => {
          if (!this.displayPopUpComponent.show) {
            clearInterval(interval);
            this.mandatetrue();
          }
        }, 200);
      } else {
        this.doubleActionPopupComponent.popUpMsgg =
          'If renewal premium is debited from your bank account based on your existing mandate while rider request is under process, same will be refunded';
        this.doubleActionPopupComponent.action1 = 'Cancel';
        this.doubleActionPopupComponent.action2 = 'Proceed';
        this.doubleActionPopupComponent.show = true;
      }
    } catch (error) {
      console.error('Error during rider request processing:', error);
      this.displayPopUpComponent.showPopUp(
        'Something went wrong while submitting your rider request.',
        this.redirectToABrHome,
      );
    }
  };

  //Update process flag
  async UpdateAbrStatusProcessFlag() {
    try {
      await this.apiService.callServiceHits(
        `${this.policyData?.loginType}ABRSTPMandateProceed`,
        this.policyDetail?.policyProposalNumber,
        this.policyDetail.policyNumber,
      );
      await this.abrRiderService.uploadPDFABR();
      await this.abrRiderService.updtABRPropstatus(
        this.policyDetail?.policyProposalNumber,
        'N',
      );
      const flagstatus =
        await this.abrRiderService.UpdateAbrStatusforProcessFlag(
          this.policyDetail?.policyProposalNumber,
          'Accepted ',
          'N',
          'Accepted',
          'Y',
          'N',
        );
      if (flagstatus == 1) {
        this.displayPopUpComponent.showPopUp(
          `Congrats!! Your rider cover has been accepted.
              Your Rider premium is  ${this.premiumData?.ToatalRiderPremium}. Your total revised policy premium  is ${this.premiumAmountPayale}.Auto debit already registered and The total premium will be debited from your card / bank account. In case of any query write to info@sbilife.co.in or call 18002679090`,
          this.redirecttotarcker.bind(this),
        );
        const interval = setInterval(() => {
          if (!this.displayPopUpComponent.show) {
            clearInterval(interval);
            this.redirectToABrHome();
          }
        }, 200);
      } else {
        this.displayPopUpComponent.showPopUp(
          'Please raise your ABR status request',
          this.redirectToABrHome,
        );
        const interval = setInterval(() => {
          if (!this.displayPopUpComponent.show) {
            clearInterval(interval);
            this.redirecttotarcker();
          }
        }, 200);
      }
    } catch (error) {
      console.error('Error while updating ABR status', error);
      this.displayPopUpComponent.showPopUp(
        'Something went wrong. Please try again.',
        this.redirectToABrHome,
      );
      const interval = setInterval(() => {
        if (!this.displayPopUpComponent.show) {
          clearInterval(interval);
          this.redirectToABrHome();
        }
      }, 200);
    }
  }

  //if user stp process cancelled payment or cancel mandate rider request will be cancel
  async cancelledProcess() {
    const formValues = this.policyForm.getRawValue();
    const isSTP = await this.abrRiderEligibilityService.checkSTPCondition(
      formValues,
      this.extraObject,
      this.isNstpSucFailed,
      this.isAbrRiderProposalValid,
      this.isAbrRiderProposalFailed,
      this.existRiderSumTotalObj,
      this.policyDetail,
    );
    const servicePipe = `isSTP${isSTP?.status}&${isSTP?.reasons}`;
    await this.apiService.callServiceHits(
      `${this.policyData?.loginType}ABRRiderStpPaymentORMandateCancel`,
      servicePipe,
      this.policyDetail.policyNumber,
    );
    await this.abrRiderEligibilityService.updtABRPropstatus_sc(
      this.policyDetail.PROPOSAL_NO,
    );
    this.displayPopUpComponent.buttonName = 'OK';
    this.displayPopUpComponent.showPopUp(
      'Your Rider request will be cancelled',
      this.redirectToABrHome,
    );
    const interval = setInterval(() => {
      if (!this.displayPopUpComponent.show) {
        clearInterval(interval);
        this.redirectToABrHome();
      }
    }, 200);
  }

  redirecttotarcker() {
    const sessionID = this.sessionStorageService.getSessionID();
    const currentRoute = this.router.url;

    if (sessionID && currentRoute.includes('abr-Rider')) {
      console.log('qqqqqqqqqqqqqqqqq');

      sessionStorage.clear();
      this.router.navigate(['track-abr'], {
        queryParams: { policy: this.policyDetail.policyNumber },
      });
      return;
    }

    console.log('qqqqqqqqqsssssqqqqqqqq');
    // this.router.navigate(['post/abr-rider-tracker'], {
    //   queryParams: { policy: this.policyDetail.policyNumber },
    // });
    this.router.navigate(['post/abr-rider/abr-status'], {
      queryParams: { policy: this.policyDetail.policyNumber },
    });
  }

  //it help to show mandate component
  mandatetrue() {
    this.mandateconfig = true;
    // this.startPolling()
    setTimeout(() => {
      this.mandateSection?.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }

  //Call Razorpay If STP
  async callPaymentGateway() {
    let formattedDate = formatDate(Date(), 'dd-MM-yyyy', 'en-US');
    const formValues = this.policyForm.getRawValue();
    const isSTP = await this.abrRiderEligibilityService.checkSTPCondition(
      formValues,
      this.extraObject,
      this.isNstpSucFailed,
      this.isAbrRiderProposalValid,
      this.isAbrRiderProposalFailed,
      this.existRiderSumTotalObj,
      this.policyDetail,
    );
    const servicePipe = `isSTP${isSTP}`;
    await this.apiService.callServiceHits(
      `${this.policyData?.loginType}ABRRiderStpPayment`,
      servicePipe,
      this.policyDetail.policyNumber,
    );
    let finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${this.policyDetail.policyNumber}&PremiumAmount=${this.premiumAmountPayale}&date=${formattedDate}&Source=ABR`;
    // window.location.href = finalUrl
    setTimeout(() => (window.location.href = finalUrl), 0);
  }
  setPPTEndDate() {
    this.policyDetail.pptEndDate = this.getPPTEndDate(
      this.policyDetail.premiumTerm,
      this.policyDetail.doc,
    );
  }
  getPPTEndDate(premiumTerm: any, doc: any) {
    let madateYear =
      this.mandateTypesComponent?.mandateType == 'cc_upi' ? 30 : 40;
    // let madateYear: any;
    let temp: any = doc;
    temp = temp.split('-');
    premiumTerm =
      Number(premiumTerm) > madateYear ? madateYear : Number(premiumTerm);
    doc = new Date(`${temp[2]}-${temp[1]}-${temp[0]}`);
    let premiumEndDate = new Date(
      doc.setFullYear(Number(doc.getFullYear()) + Number(premiumTerm)),
    );
    return `${('0' + premiumEndDate.getDate()).slice(-2)}-${(
      '0' +
      (premiumEndDate.getMonth() + 1)
    ).slice(-2)}-${premiumEndDate.getFullYear()}`;
  }
  // it help get converted indian currency format
  formatIndianNumber(value: any) {
    if (value === null || value === undefined || value === '') return '0';
    const num = Number(value);
    if (isNaN(num)) return '0';

    // check if decimal part exists
    if (num % 1 === 0) {
      // integer → no decimals
      return num.toLocaleString('en-IN');
    } else {
      // has decimals → keep them
      return num.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
  }

  formatIndianNumberWithZero(value: any) {
    // Handle null, undefined, or empty string
    if (value === null || value === undefined || value === '') return '0.00';

    // Convert to string and remove commas & trim spaces
    const cleanedValue = String(value).replace(/,/g, '').trim();

    // Convert to number
    const num = Number(cleanedValue);

    // If not a valid number, return "0.00"
    if (isNaN(num)) return '0.00';

    // Format number in Indian style with exactly 2 decimal places
    return num.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  getproductname() {
    this.abrRiderService
      .getproductname(this.policyData.policyNumber)
      .pipe(
        map((res: any) => {
          console.log('ressssss', res);

          // Normalize response → always an array
          const dataArray = Array.isArray(res) ? res : [res];

          // Find the product with matching UIN
          const product = dataArray.find(
            (item) => item?.UIN === this.policyDetail?.policyuin,
          );

          return product?.PRODUCT_NAME || null; // Return product name or null
        }),
        catchError((err) => {
          console.error('Error fetching product name:', err);
          this.productname = null; // fallback
          return of(null); // continue observable chain
        }),
      )
      .subscribe((productName) => {
        this.productname = productName;
        console.log('Product Name:', this.productname);
      });
  }
}
export interface AbrPremiumService {
  AdbPremWithGst: string;
  AdbPremium: string;
  AdbRiderTax: string;
  AdbSumassured: string;
  AdbTerm: string;
  AppdPremWithGst: string;
  AppdPremium: string;
  AppdRiderTax: string;
  AppdSumassured: string;
  AppdTerm: string;
  PPT: string;
  PremiumFreq: string;
  RiderSum: string;
  RiderSumTax: string;
  ToatalRiderPremium?: number;
  errCode: string;
}
