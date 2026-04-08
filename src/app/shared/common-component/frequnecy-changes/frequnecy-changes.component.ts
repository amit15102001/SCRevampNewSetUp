import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { OtpModelComponent } from '../../global-component/otp-model/otp-model.component';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';
import { FrequencyChangeService } from './frequency-change.service';
import { QuotationModel } from './quotation-model/quotation-model';
import { PolicyEligibilityService } from '../../services/policy-eligibility/policy-eligibility.service';
import { FormControl, FormGroup } from '@angular/forms';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { RouteParamsService } from '../../services/route-params/route-params.service';
@Component({
  selector: 'app-frequnecy-changes-s',
  standalone: false,
  templateUrl: './frequnecy-changes.component.html',
  styleUrl: './frequnecy-changes.component.scss',
})
export class FrequnecyChangesComponent {
  @ViewChild('otpPopup') otpPopup!: any;

  @ViewChild(OtpModelComponent) otpModal!: OtpModelComponent;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  otpErrorMsg: string = '';
  otpArray = new Array(5);
  // showSuccess:boolean=false
  @Input() policyData: any;
  isRequestPlaced = true;
  @Output() showSuccessPage = new EventEmitter<boolean>();
  frequencyList = new Array(); // available frequency list for the policy
  freqChangeForm = new FormGroup({
    frequency: new FormControl(),
    OTP: new FormControl(),
  });
  productName: any;
  selectedPolicy: any;
  policyNumber: any;
  selectedQuotationData: any = {};

  constructor(
    private frequencyChangeService: FrequencyChangeService,
    private router: Router,
    private policylocatorService: PolicyIndicatorService,
    private policyEligibilityService: PolicyEligibilityService,
    public dateService: DateMethodsService,
    private cd: ChangeDetectorRef,
    private otpService: OtpVerificationService,
    private stringsService: StringConstantService,
    private routeParamsService: RouteParamsService,

  ) { }

  ngOnInit(): void {
    console.log('policyData', this.policyData);
    this.productName = this.policyData?.productName;
    // this.getFrequencyQuotation();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['policyData']?.currentValue?.policyNumber !==
      changes['policyData']?.previousValue?.policyNumber
    ) {
      // reset whole state of component
      this.frequencyList = [];
      this.frequencyList = [];
      this.isRequestPlaced = false;

      // check policy eligibility and proceed to fetch data
      // this.checkPolicyEligibility(changes["policyData"]?.currentValue);
      this.getFrequencyQuotation();
    }
  }

  ngAfterViewInit() {
    // Delay the check until after view initialization

    if (this.otpModal) {
      console.log('OtpModalComponent is available.');
    }
  }


  isgenerateOTP: boolean = false;

  onClick() {
    // this.showSuccessPage.emit(true);
    // this.router.navigate(['/postLogin/success-payment-frequency']);
  }

  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  openOtpModal() {
    this.isgenerateOTP = true;

    // Delay execution until the next change detection cycle
    setTimeout(() => {
      if (this.otpModal) {
        this.otpModal.opennationalitymodal(); // Now it's safe to call the method
      }
    }, 0);
  }
  onActiveTabChanged(tab: any) {
    console.log('Parent got active tab:', tab);

    //  you can now update parent data or trigger logic
  }

  getFrequencyQuotation() {
    this.policylocatorService
      .isIndigoPolicy(this.policyData.policyNumber, this.policyData.loginType)
      .then((isIndigo: any) => {
        this.frequencyChangeService
          .getQuotationdetail(
            this.policyData.policyNumber,
            this.policyData.loginType,
            isIndigo,
          )
          .then((result: any) => {
            try {
              var valError = '';
              if (valError == undefined) {
              } else {
                var quotationData = new QuotationModel();
                if (isIndigo || this.policyData.loginType != 'post') {
                  var jsonArr: any = result.NewDataSet.Table;
                  if (!Array.isArray(jsonArr)) jsonArr = [jsonArr];

                  for (var i = 0; i < jsonArr.length; i++) {
                    quotationData = new QuotationModel(
                      jsonArr[i].POLICYNUMBER,
                      jsonArr[i].POLICYPROPOSALNUMBER,
                      jsonArr[i].PRODUCTNAME,
                      jsonArr[i].POLICYSUMASSURED,

                      jsonArr[i].INSTALLMENT_PREMIUM,

                      jsonArr[i].PREMIUMPAYMENTFREQUENCY,
                      jsonArr[i].POLICYRISKCOMMENCEMENTDATE,
                      jsonArr[i].PREMIUMFUP,
                      isIndigo,
                    );
                  }
                } else {
                  var jsonArr: any = result.Result;
                  if (!Array.isArray(jsonArr)) jsonArr = [jsonArr];

                  for (var i = 0; i < jsonArr.length; i++) {
                    quotationData = new QuotationModel(
                      jsonArr[i].POL_EXT_ID,
                      jsonArr[i].POL_ID,
                      jsonArr[i].PRODUCT,
                      jsonArr[i].SUM_ASSURED,
                      jsonArr[i].INSTALLMENT_PREMIUM,
                      jsonArr[i].FREQUENCY,
                      jsonArr[i].DOC,
                      jsonArr[i].FUP,
                      isIndigo,
                    );
                  }
                }
                console.log('quotationData', quotationData);

                // save data in global policy details object
                this.policyData.isPolicyEligible = true;
                this.policyData.policyProposalNumber =
                  quotationData.policyProposalNumber;
                this.selectedQuotationData = {
                  frequency: quotationData.frequency,
                  sumassured: quotationData.policySumAssured,
                  FUP: quotationData.fup,
                  PremiumAmount: quotationData.premiumAmount,
                  PolicyProposalNumber: quotationData.policyProposalNumber,
                  productName: quotationData.productName,
                  policyNumber: this.policyData?.policyuin,
                };

                this.policyData.productName = this.policyData.productName;
                this.policyData.policySumAssured =
                  quotationData.policySumAssured;
                this.policyData.frequency = quotationData.frequency;
                this.policyData.unpaidPremium = quotationData.unpaidPremium;
                this.policyData.fup = quotationData.fup;
                this.policyData.doc = quotationData.doc;
                // this.policyData.premiumAmount =
                //   quotationData.premiumAmount == ""
                //     ? this.policyData.premiumAmount
                //     : quotationData.premiumAmount;
                this.policyData.premiumAmount = quotationData.premiumAmount;
                this.checkPolicyEligibility(this.policyData);
              }
            } catch (error) {
              // code crashed
              this.displayNotAllowedForModeChangeMsg(true);
            }
          });
      });
  }

  checkPolicyEligibility = (policyData: any) => {
    try {
      if (
        this.policyEligibilityService.isPolicyEligibleForFrequencyChange(
          policyData,
        )
      ) {
        // policy eligible
        this.getAvailableFrequencies();
        // fetch available frequencies
      } else {
        // policy not eligible
        this.policyData.isPolicyEligible = false;
        setTimeout(() => {
          this.displayPopUpComponent?.showPopUp(
            'Only inforce policy is allowed to update frequency',
          );
        });
      }
    } catch (error) {
      //  code crashed

      this.policyData.isPolicyEligible = false;
      this.displayPopUpComponent.showPopUp(
        this.stringsService.inforcePolicyAllowedErr,
      );
    }
  };

  getAvailableFrequencies() {
    this.frequencyChangeService
      .getAvailableFrequenciesAndPremium(
        this.policyData.policyProposalNumber,
        this.policyData.loginType,
      )
      .then((policyData: any) => {
        if (policyData == '0') {
          // failure

          this.displayNotAllowedForModeChangeMsg(true);

          // this.displayPopUpComponent?.showPopUp('"Unable to process your request. Please refer policy conditions to check eligibility";')
        } else if (policyData !== undefined) {
          // success

          var availableFrequencyList =
            policyData?.PolicyDetail?.TableMIR_POL_BILL_MODE_CD_T
              ?.MIR_POL_BILL_MODE_CD_T;
          var premiumForAvailableFrequencyList =
            policyData?.PolicyDetail?.TableMIR_POL_MPREM_AMT_T
              ?.MIR_POL_MPREM_AMT_T;

          // var isShowavailableFrequencyList = policyData?.PolicyDetail?.TableMIR_POL_MOD_ALO_IND_T?.MIR_POL_MOD_ALO_IND_T

          var taxForAvailableFrequencyList =
            policyData?.PolicyDetail?.TableMIR_SERV_TAX_AMT_T
              ?.MIR_SERV_TAX_AMT_T;
          var totalPremForAvailableFrequencyList =
            policyData?.PolicyDetail?.TableMIR_POL_INST_PREM_AMT_T
              ?.MIR_POL_INST_PREM_AMT_T;
          var isShowavailableFrequencyList =
            policyData?.PolicyDetail?.TableMIR_POL_MOD_ALO_IND_T
              ?.MIR_POL_MOD_ALO_IND_T;
          for (let index = 0; index < availableFrequencyList.length; index++) {
            const frequencyCode = availableFrequencyList[index];

            if (typeof frequencyCode == 'string') {
              if (frequencyCode?.trim() !== '') {
                const frequency =
                  this.getFrequencyByCode(frequencyCode)?.frequency;
                if (
                  frequency !== '' &&
                  frequency !== undefined &&
                  frequency !== null &&
                  frequency !== this.policyData.frequency &&
                  isShowavailableFrequencyList[index] == 'Y'
                ) {
                  this.frequencyList.push({
                    frequency: frequency,
                    premium: parseFloat(
                      premiumForAvailableFrequencyList[index],
                    ),
                    tax: parseFloat(taxForAvailableFrequencyList[index]),
                    totalPrem: parseFloat(
                      totalPremForAvailableFrequencyList[index],
                    ),
                  });
                }
              }
            }
          }

          if (this.frequencyList.length > 0) {
            this.freqChangeForm
              .get('frequency')
              ?.setValue(this.frequencyList[0]);
          } else {
            this.policyData.isPolicyEligible = false;
            this.displayPopUpComponent?.showPopUp(
              'Frequency change is not allowed for this product.',
              // "   No alternate frequency available for this policy"

            );
          }
        } else {
          // failure
          // this.displayPopUpComponent?.showPopUp('"Unable to process your request. Please refer policy conditions to check eligibility";')
          this.displayNotAllowedForModeChangeMsg(true);
        }
      });
  }
  // get frequency code/frequncy
  getFrequencyByCode(frequencyCode: any) {
    switch (frequencyCode) {
      case '01':
      case 'Monthly':
        return { frequency: 'Monthly', code: '01' };

      case '03':
      case 'Quarterly':
        return { frequency: 'Quarterly', code: '03' };

      case '06':
      case 'Half yearly':
        return { frequency: 'Half yearly', code: '06' };

      case '12':
      case 'Yearly':
        return { frequency: 'Yearly', code: '12' };

      default:
        return {};
    }
  }

  proceedToPlaceModeChangeRequest() {
    const policyKey = `freqChangeRequest_${this.policyData.policyNumber}`;
    const lastRequestStr = localStorage.getItem(policyKey);
    const graceDays = this.dateService.getDiffInDays(
      new Date(this.policyData.unpaidPremium),
      new Date(),
    );

    if (lastRequestStr) {
      const lastRequestDate = new Date(lastRequestStr);
      const today = new Date();
      const diffInDays = Math.abs(
        this.dateService.getDiffInDays(new Date(lastRequestDate), today),
      );
      const formattedDate = `${lastRequestDate.getDate().toString().padStart(2, '0')}/${(lastRequestDate.getMonth() + 1).toString().padStart(2, '0')}/${lastRequestDate.getFullYear()}`;
      if (diffInDays < 3) {
        this.displayPopUpComponent?.showPopUp(
          `You have already submit a request on ${formattedDate}.You can Submit any new request only after 3 days`,
          // this.goBack
        );
        return;
      }
    }
    const isGraceAndYearly =
      graceDays >= 1 &&
      graceDays <= 30 &&
      this.policyData.frequency === 'Yearly';
    if (
      this.policyEligibilityService.isTechLapseEligibleForModeChange(
        this.policyData,
      ) ||
      isGraceAndYearly
    ) {
      var frequency = this.freqChangeForm.value.frequency.frequency;
      var newMode = this.getFrequencyByCode(frequency)?.frequency;
      this.frequencyChangeService
        .saveModeChangeRequest(this.policyData, newMode)
        .then((result: any) => {
          if (result == '1') {
            localStorage.setItem(policyKey, new Date().toISOString());
            this.displayPopUpComponent?.showPopUp(
              `Request submitted successfully. It will take 3 working days to process the request. New Frequency shall be effective from ${this.policyData.unpaidPremium}`,
              // this.routeParamsService.redirectToHome,
            );
            this.showSuccessPage.emit(true);
          } else {
            this.displayNotAllowedForModeChangeMsg();
          }
        });
    } else {
      this.updateFrequencyAPI();
    }
  }

  displayNotAllowedForModeChangeMsg(isGoback: boolean = false) {

    this.policyData.isPolicyEligible = false;
    if (this.policyEligibilityService.isInforcePolicy(this.policyData.status)) {
      this.displayPopUpComponent?.showPopUp(
        'Unable to process your request. Please refer policy conditions to check eligibility',
      );
    } else {
      this.displayPopUpComponent?.showPopUp(
        ' Only inforce policy is allowed to update frequency',
      );
    }
  }
  // updateFrequencyAPI() {
  //   var frequency = this.freqChangeForm.value.frequency.frequency;
  //   var frequencyCode = this.getFrequencyByCode(frequency)?.code;

  //   // save frequency change request
  //   this.frequencyChangeService
  //     .saveFrequencyChangeRequest(
  //       this.policyData.policyProposalNumber,
  //       frequencyCode,
  //       this.policyData.doc,
  //     )
  //     .then((result: any) => {
  //       try {
  //         if (result?.includes('Errors')) {
  //           this.displayNotAllowedForModeChangeMsg();
  //         } else {
  //           this.closeModalManually();
  //           // this.showSuccessPage.emit(true);

  //           // this.showSuccess=true

  //           // success
  //           this.routeParamsService.loginType = this.policyData.loginType;
  //           this.displayPopUpComponent.showPopUp(
  //             result,
  //             this.routeParamsService.redirectToHome,
  //           );
  //         }

  //         this.policyData.newFrequency =
  //           this.freqChangeForm.controls['frequency']?.value.frequency;
  //         this.isRequestPlaced = true;
  //       } catch (error) {
  //         this.displayPopUpComponent?.showPopUp(
  //           'We are unable to process your request. Kindly approach nearest SBI Life branch executive to submit offline request',
  //         );
  //       }
  //     });
  // }
  updateFrequencyAPI() {
    var frequency = this.freqChangeForm.value.frequency.frequency;
    var frequencyCode = this.getFrequencyByCode(frequency)?.code;

    // save frequency change request
    this.frequencyChangeService
      .saveFrequencyChangeRequest(
        this.policyData.policyProposalNumber,
        frequencyCode,
        this.policyData.doc,
      )
      .then((result: any) => {
        try {
          if (result?.includes('Errors')) {
            this.displayNotAllowedForModeChangeMsg();
          }
          else if (result?.includes('Request has been process successfully.')) {
            this.closeModalManually();

            this.routeParamsService.loginType = this.policyData.loginType;

            // Show success message
            // this.displayPopUpComponent.showPopUp(
            //   'Request Submitted successfully.',
            //   this.routeParamsService.redirectToHome,
            // );
            




            this.displayPopUpComponent.showPopUp(
            'Request Submitted successfully.',
            () => this.routeParamsService.redirectToHome( this.routeParamsService.loginType)
            ,
          );
          }
          else {
            this.closeModalManually();
            // this.showSuccessPage.emit(true);

            // this.showSuccess=true

            // success
            // this.routeParamsService.loginType = this.policyData.loginType;
            // this.displayPopUpComponent.showPopUp(
            //   result,
            //   this.routeParamsService.redirectToHome,
            // );

            this.displayPopUpComponent.showPopUp(
            result,
            () => this.routeParamsService.redirectToHome(this.policyData.loginType)
            ,
          );
          }

          this.policyData.newFrequency =
            this.freqChangeForm.controls['frequency']?.value.frequency;
          this.isRequestPlaced = true;
        } catch (error) {
          this.displayPopUpComponent?.showPopUp(
            'We are unable to process your request. Kindly approach nearest SBI Life branch executive to submit offline request',
          );
        }
      });
  }

  getFrequencyLabel(freqName: string): string {
    switch (freqName?.toLowerCase()) {
      case 'yearly':
        return '1 time a year';
      case 'half-yearly':
      case 'half yearly':
        return '2 times a year';
      case 'quarterly':
        return '4 times a year';
      case 'monthly':
        return '12 times a year';
      default:
        return '';
    }
  }
  closeModalManually() {
    const modal = document.getElementById('otpModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName('modal-backdrop');
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }

  generateOTP = () => {
    console.log(this.policyData);
    this.otpPopup.openModal({
      logintype: this.policyData.loginType,
      otptype: 'global',
      policynumber: this.policyData.policyNumber,
      dob: this.policyData.dob,
      // inputs: { mobileNumber: this.policyData.mobileNumber },
    });
  };
  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.proceedToPlaceModeChangeRequest();
    } else {
      console.log('OTP validation failed');
    }
  }

  getSumAssured(sumassured: any): string {
    if (sumassured === null || sumassured === undefined || sumassured === '') {
      return '0.00';
    }

    // If value comes as string or number (like "118668")
    if (typeof sumassured === 'string' || typeof sumassured === 'number') {
      const value = Number(sumassured);
      return isNaN(value) ? '0.00' : value.toFixed(2);
    }

    // If value comes as object
    if (typeof sumassured === 'object') {
      const value = Number(sumassured.amount || sumassured.value || 0);
      return isNaN(value) ? '0.00' : value.toFixed(2);
    }

    return '0.00';
  }
}
