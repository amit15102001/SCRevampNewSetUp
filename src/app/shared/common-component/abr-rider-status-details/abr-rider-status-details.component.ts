import { formatDate } from '@angular/common';
import {
  Component,
  ElementRef,
  Input,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { AbrRiderDetailsService } from '../abr-rider-details/service/abr-rider-details.service';
import { AbrRiderStatusService } from '../abr-rider-details/service/abr-rider-status.service';
import { DoubleActionPopupComponent } from '../double-action-popup/double-action-popup.component';
import { FundValuedetailsService } from '../fund-details/fund-valuedeatils.service';
import { MandateTypesComponent } from '../mandate-types/mandate-types.component';
import { SetAutoDebitService } from '../set-auto-debit-details/set-auto-debit.service';
import { AbrRiderEligibiltyService } from '../abr-rider-details/service/abr-rider-eligibilty.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { PayPremiumServiceService } from '../pay-premium/pay-premium-service.service';

@Component({
  selector: 'app-abr-rider-status-details',
  standalone: false,
  templateUrl: './abr-rider-status-details.component.html',
  styleUrl: './abr-rider-status-details.component.scss',
})
export class AbrRiderStatusDetailsComponent {
  @Input() policyDetails: any;
  abrData: any;
  objectKeys = Object.keys;
  totalFields: number;
  abrDataKeys: string[];
  isPayNow: boolean = false;
  isShowMandate: boolean = false;
  isfileUpload: boolean = false;
  policyData: any = {};
  private intervalId: any;
  isSTP: boolean = false;
  wfData: any;
  totalAcceptedAmount: any;
  TotalPremium: any;
  adbRiders: any[] = [];
  appbRiders: any[] = [];
  payableDataReady: boolean = false;
  Cancelled: boolean = false;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(MandateTypesComponent)
  mandateTypesComponent: MandateTypesComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  @ViewChild('mandateSection') mandateSection!: ElementRef;
  constructor(
    private abrRiderStatus: AbrRiderStatusService,
    private setAutoDebitService: SetAutoDebitService,
    private sessionStorageService: SessionStorageService,
    private encryptDecryptService: EncryptionService,
    private abrRiderService: AbrRiderDetailsService,
    private fundValueDetailsService: FundValuedetailsService,
    private riderEligibilityService: AbrRiderEligibiltyService,
    private apiService: ApiServiceService,
    private router: Router,
    private payrenewalService: PayPremiumServiceService,
    private dateService: DateMethodsService,
  ) {}

  ngOnInit() {
    console.log(this.policyDetails);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['policyDetails'] && this.policyDetails) {
      this.getABRdata();
    }
  }
  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  async getABRdata() {
    try {
      if (this.policyDetails.loginType == 'pre') {
        this.policyDetails = this.policyDetails.proposalNo;
        this.policyData.loginType = 'pre';
      }
      const response: any = await this.abrRiderStatus
        .getABRData(this.policyDetails)
        .toPromise();
      if (response == 0) {
        this.displayPopUpComponent.showPopUp('No Data Found');
        this.isSTP = false;
        this.wfData = 0;
        this.isPayNow = false;
        return;
      }
      const tablesData = response?.NewDataSet?.Table;
      // if (tablesData?.PROCESS_FLG == "M") {
      //   this.isSTP = false;
      //   this.wfData = 0;
      //   this.isPayNow = false;
      //   this.displayPopUpComponent.showPopUp("No Data Found");
      //   return;
      // }

      if (tablesData?.ACTIVE_FLAG == 'Y') {
        this.isSTP = false;
        this.wfData = 0;
        this.isPayNow = false;
        console.log('No Data Found');

        this.displayPopUpComponent.showPopUp('No Data Found');
        return;
      }

      const tables = Array.isArray(tablesData)
        ? tablesData
        : tablesData
          ? [tablesData]
          : [];
      // Filter out those where ACTIVE_FLAG !== 'Y'
      const activeTables = tables.filter(
        (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != 'Y',
      );
      const data = activeTables[0];
      if (activeTables?.length == 0) {
        this.displayPopUpComponent.showPopUp('No Data Found');
        this.isSTP = false;
        this.wfData = 0;
        this.isPayNow = false;
        return;
      }
      if (!data) {
        this.abrData = null;
        this.abrDataKeys = [];
        return;
      }

      //  Assign base data
      this.abrData = data;
      this.abrDataKeys = Object.keys(data);
      this.policyData.policyNumber = data.PL_POL_NUM;
      this.policyData.PROPOSAL_NO = data.PL_PROP_NUM;
      this.policyData.dob = data?.LA_DOB;
      const anniversaryDate = new Date(this.abrData.ANNIVERSARY);

      const today = new Date();
      // Remove time portion for exact date comparison
      anniversaryDate.setHours(0, 0, 0, 0);
      today.setHours(0, 0, 0, 0);

      //  If STP flag is 'Y' → simple flow
      if (data.RIDER_STP_NSTP_FLAG !== 'N') {
        this.isSTP = true;
        if (today.getTime() <= anniversaryDate.getTime()) {
          console.log('Allowed — today is same or before anniversary date.');
        } else {
          if (data?.PREMIUM_RECEIVED == 'Y') {
            return;
          }
          this.abrData.REMARKS = 'Cancelled';
          this.Cancelled = true;
          return;
        }
        if (data?.PREMIUM_RECEIVED == 'Y') {
          // if()
          await this.handleRemarksAndMandate(this.abrData?.REMARKS || '');
          this.savePolicyDetails(data, this.abrData?.TOTAL_PREMIUM);
          return;
        }
        if (this.abrData.REMARKS == 'Mandate Pending for process completion') {
          const processFlagIs =
            await this.riderEligibilityService.checkprocessflag(
              this.policyData,
              this.TotalPremium,
            );

          if (processFlagIs.isProcessFlagTrue) {
            // remarks = "Mandate Pending for process completion";
            await this.handleRemarksAndMandate(this.abrData.REMARKS);
            this.displayPopUpComponent.showPopUp(
              `Congrats!! Your rider cover has been accepted.Your Rider premium is ${(
                parseFloat(this.abrData.RIDER_PREMIUM1) +
                parseFloat(this.abrData.RIDER_PREMIUM2)
              ).toFixed(
                2,
              )}. Your total revised policy premium is ${this.formatIndianNumber(
                this.abrData.TOTAL_PREMIUM,
              )}. As the existing mandate is no longer sufficient to process payments Please proceed with new mandate registration`,
              //this.mandatetrue.bind(this)
              //deactivet emandat pending
            );
            this.savePolicyDetails(data, this.abrData.TOTAL_PREMIUM);
            setTimeout(() => {
              this.mandateSection?.nativeElement.scrollIntoView({
                behavior: 'smooth',
              });
            }, 0);
          } else {
            this.doubleActionPopupComponent.popUpMsgg =
              'If renewal premium is debited from your bank account based on your existing mandate while rider request is under process, same will be refunded';
            this.doubleActionPopupComponent.action1 = 'Cancel';
            this.doubleActionPopupComponent.action2 = 'Proceed';
            this.doubleActionPopupComponent.show = true;
          }
          this.savePolicyDetails(data, this.TotalPremium);
        }
        await this.handleRemarksAndMandate(this.abrData?.REMARKS || '');
        this.savePolicyDetails(data, this.abrData?.TOTAL_PREMIUM);
        return;
      }
      const Simultaneous: any =
        await this.abrRiderService.getProposalDetails_abr(
          this.apiService.getIsLogin()
            ? this.sessionStorageService.getCustomerId()
            : this.abrData.LA_CLIENT_ID,
        );
      const parsedRes = JSON.parse(Simultaneous);
      const list = parsedRes?.policyDataList;

      //if data not found as per the Vinod Sir
      if (parsedRes?.statusCode == 500) {
        this.isSTP = true;
        await this.handleRemarksAndMandate(this.abrData?.REMARKS);
        this.savePolicyDetails(data, this.abrData?.TOTAL_PREMIUM);
        return;
      }
      //  If list is not an array (null / undefined / NaN / object), treat as valid
      if (!Array.isArray(list)) {
        this.isSTP = true;
        await this.handleRemarksAndMandate(this.abrData?.REMARKS);
        this.savePolicyDetails(data, this.abrData?.TOTAL_PREMIUM);
        return;
      }
      //as per live
      let premiumAmount: any;

      const apiResponse: any = await firstValueFrom(
        this.payrenewalService.getPolicyPayPremiumDetails(
          this.policyData.policyNumber,

          this.policyData.dob
            ? this.policyData.dob
            : this.dateService.convertDate(
                this.sessionStorageService.getCustomerDOB(),
              ),
          this.policyData.loginType == "pre" ? "chatbot" : "post",
          false,
          this.policyData.otp || "",
        ),
      );
      // console.log(apiResponse?.PolicyDetails?.ScreenData?.PremAmt);
      if (apiResponse?.PolicyDetails?.ScreenData?.ErrCode == 1) {
        this.displayPopUpComponent.showPopUp(response.ErrDesc);
        return;
      }
      console.log(apiResponse?.PolicyDetails?.ScreenData);

      if (apiResponse?.PolicyDetails?.ScreenData?.ErrCode == 0) {
        //  Use emitEvent: false to avoid triggering form valueChanges
        premiumAmount = apiResponse?.PolicyDetails?.ScreenData?.PremAmt;
      }
      // let premiumAmount: any;

      // this.payrenewalService
      //   .getPolicyPayPremiumDetails(
      //     this.policyData.policyNumber,
      //     this.policyData.dob
      //       ? this.policyData.dob
      //       : this.dateService.convertDate(
      //           this.sessionStorageService.getCustomerDOB(),
      //         ),
      //     this.policyData.loginType === 'pre' ? 'chatbot' : 'post',
      //     false,
      //     // this.policyData.otp || ''
      //   )

      //   .subscribe((apiResponse: any) => {
      //     console.log(apiResponse?.PolicyDetails?.ScreenData);

      //     if (apiResponse?.PolicyDetails?.ScreenData?.ErrCode === 1) {
      //       this.displayPopUpComponent.showPopUp(
      //         apiResponse?.PolicyDetails?.ScreenData?.ErrDesc,
      //       );
      //       return;
      //     }

      //     if (apiResponse?.PolicyDetails?.ScreenData?.ErrCode === 0) {
      //       premiumAmount = apiResponse?.PolicyDetails?.ScreenData?.PremAmt;
      //       // Use premiumAmount here
      //     }
      //   },(error) => {
      //     console.error('API Error:', error);
      //     this.displayPopUpComponent.showPopUp('Something went wrong');
      //   });
      const listOfProducts = list.find(
        (res) => res.proposalNumber == this.policyDetails,
      );
      const RidergetStatus =
        listOfProducts?.riderDetails.map((res: any) => res.riderStatus) || [];
      const acceptedRiders = listOfProducts?.riderDetails.filter(
        (res: any) => res.riderStatus?.toUpperCase() === 'ACCEPTED',
      );

      this.totalAcceptedAmount = acceptedRiders?.reduce(
        (sum: number, res: any) => sum + Number(res.totalPremium || 0),
        0,
      );

      console.log(
        'Total Premium of Accepted Riders:',
        this.totalAcceptedAmount,
      );

      //  Process Workflow Data
      this.wfData = listOfProducts.riderDetails || [];
      if (this.wfData.length <= 0) {
        this.isSTP = true;
      }
      const allRiders = listOfProducts.riderDetails || [];
      // Separate based on riderCd
      this.adbRiders = allRiders.filter((rider: any) => rider.riderCd == 'ADB');
      this.appbRiders = allRiders.filter(
        (rider: any) => rider.riderCd == 'APPD',
      );
      const result = RidergetStatus.join('')
        .toUpperCase()
        .includes('REQUIREMENTS AWAITED')
        ? 'Requirements Awaited'
        : '';
      if (result == 'Requirements Awaited') {
        await this.handleRemarksAndMandate(result);
        return;
      }
      //let remarks = "Accepted".toUpperCase();
      let remarks = RidergetStatus.join('').toUpperCase().includes('ACCEPTED')
        ? 'ACCEPTED'
        : '';
      const isMandateExist = this.abrData?.IS_EXISTING_MANDATE === 'Y';
      const isRemarkAccepted =
        this.abrData?.REMARKS ===
        'Accepted- Payment Received- Realisation Awaited';
      this.TotalPremium = (
        parseFloat(premiumAmount) + parseFloat(this.totalAcceptedAmount)
      ).toFixed(2);
      if (today.getTime() <= anniversaryDate.getTime()) {
        console.log('Allowed — today is same or before anniversary date.');
      } else {
        remarks = 'Cancelled';
        this.Cancelled = true;
        return;
      }

      if (
        isMandateExist &&
        remarks == 'ACCEPTED' &&
        this.abrData.IS_NEW_MANDATE != 'Y'
      ) {
        if (!isRemarkAccepted) {
          if (
            this.abrData.PREMIUM_RECEIVED == 'Y' &&
            this.abrData.IS_NEW_MANDATE == 'Y'
          ) {
            return;
          }
          this.isPayNow = true;
          await this.handleRemarksAndMandate(remarks);
          this.savePolicyDetails(data, this.TotalPremium);
        } else {
          const processFlagIs =
            await this.riderEligibilityService.checkprocessflag(
              this.policyData,
              this.TotalPremium,
            );
          if (processFlagIs.isProcessFlagTrue) {
            remarks = 'Mandate Pending for process completion';
            await this.handleRemarksAndMandate(remarks);
            this.displayPopUpComponent.showPopUp(
              `Congrats!! Your rider cover has been accepted.Your Rider premium is ${this.formatIndianNumber(this.totalAcceptedAmount)}. Your total revised policy premium is ${this.formatIndianNumber(this.TotalPremium)}. As the existing mandate is no longer sufficient to process payments Please proceed with new mandate registration`,
              //this.mandatetrue.bind(this)
              //deactivet emandat pending
            );
            this.savePolicyDetails(data, this.TotalPremium);
            setTimeout(() => {
              this.mandateSection?.nativeElement.scrollIntoView({
                behavior: 'smooth',
              });
            }, 0);
          } else {
            this.doubleActionPopupComponent.popUpMsgg =
              'If renewal premium is debited from your bank account based on your existing mandate while rider request is under process, same will be refunded';
            this.doubleActionPopupComponent.action1 = 'Cancel';
            this.doubleActionPopupComponent.action2 = 'Proceed';
            this.doubleActionPopupComponent.show = true;
          }
          this.savePolicyDetails(data, this.TotalPremium);
        }
        this.savePolicyDetails(data, this.TotalPremium);
      } else {
        if (!isRemarkAccepted) {
          if (
            this.abrData.PREMIUM_RECEIVED == 'Y' &&
            this.abrData.IS_NEW_MANDATE == 'Y'
          ) {
            return;
          }
          await this.handleRemarksAndMandate(remarks);
          this.savePolicyDetails(data, this.TotalPremium);
          if (remarks == 'ACCEPTED') {
            this.displayPopUpComponent.showPopUp(
              `Congrats!! Your rider cover has been accepted.Your Rider premium is <b>${this.formatIndianNumber(this.totalAcceptedAmount)}</b>. Your total revised policy premium is <b>${this.formatIndianNumber(this.TotalPremium)}</b>. Please proceed with payment to continue.`,
              this.callPaymentGateway.bind(this),
            );
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      this.abrData = null;
      this.abrDataKeys = [];
    }
  }
  async UpdateAbrStatusProcessFlag() {
    try {
      await this.apiService.callServiceHits(
        'ABRNSTPMandateProceed',
        `${this.policyDetails}|IsMandate${this.abrData?.IS_EXISTING_MANDATE}`,
        this.policyData.policyNumber,
      );
      const getAbrData: any = await this.abrRiderStatus
        .getABRData(this.policyDetails)
        .toPromise();
      // let premiumFlag = getAbrData.PREMIUM_RECEIVED == "Y" ? "Y" : "N";
      const tablesData = getAbrData?.NewDataSet?.Table;
      const tables = Array.isArray(tablesData)
        ? tablesData
        : tablesData
          ? [tablesData]
          : [];
      // Filter out those where ACTIVE_FLAG !== 'Y'
      const activeTables = tables.filter(
        (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != 'Y',
      );
      const premiumFlag = activeTables[0]?.PREMIUM_RECEIVED == 'Y' ? 'Y' : 'N';
      const flagstatus =
        await this.abrRiderService.UpdateAbrStatusforProcessFlag(
          this.policyDetails,
          'Accepted ',
          premiumFlag,
          'Accepted',
          'Y',
          'N',
        );
      if (flagstatus == 1) {
        this.displayPopUpComponent.showPopUp(
          `Congrats!! Your rider cover has been accepted.
              Your Rider premium is  ${this.formatIndianNumber(this.totalAcceptedAmount)}. Your total revised policy premium  is ${this.TotalPremium}. The total premium will be debited from your card / bank account. In case of any query write to info@sbilife.co.in or call 18002679090`,
          this.redirectToABrHome.bind(this),
        );
      } else {
        this.displayPopUpComponent.showPopUp(
          'Please raise your ABR status request',
          this.redirectToABrHome.bind(this),
        );
      }
    } catch (error) {
      console.error('Error while updating ABR status', error);
      this.displayPopUpComponent.showPopUp(
        'Something went wrong. Please try again.',
      );
    }
  }

  /** Handles remarks and mandate fetch */
  private async handleRemarksAndMandate(remarks: string) {
    this.setFlagsByRemarks(remarks || '');
    await this.getMandateDetails();
  }
  private setFlagsByRemarks(remarks: string) {
    const isRemarkAccepted =
      this.abrData?.REMARKS ===
      'Accepted- Payment Received- Realisation Awaited';
    if (!isRemarkAccepted) {
      this.isPayNow =
        remarks === 'Accepted- Awaiting Premium payment' ||
        remarks === 'ACCEPTED';
    }

    this.isfileUpload = remarks === 'Requirements Awaited';
    if (remarks === 'Mandate Pending for process completion') {
      setTimeout(() => {
        this.isShowMandate = true;
      });
    } else {
      this.isShowMandate = false;
    }
  }
  /** Builds, encrypts and saves policy details */
  public savePolicyDetails(data: any, premium: any) {
    console.log(data, premium);
    const policyDetails = {
      proposalNumber: data?.PL_PROP_NUM,
      policyNumber: data.PL_POL_NUM,
      loginType: this.policyData.loginType,
      accountNumber: this.policyData.ACCOUNTNUMBER,
      ifscCode: this.policyData.IFSCCODE,
      pptEndDate: this.policyData.maturitypptEnddate,
      policyDetails: this.policyData,
      premiumAmountPayale: premium,
    };
    const encrypted = this.encryptDecryptService.encryptUsingAES256(
      JSON.stringify(policyDetails),
    );
    sessionStorage.setItem('payableAmount', encrypted);
    this.payableDataReady = true;
  }

  async getMandateDetails() {
    const holderDetails = this.sessionStorageService.getCustomerDetails();
    const policyList = this.sessionStorageService.getUserPolicies();
    const filteredPolicy = policyList.find(
      (res: any) => res.policyNumber === this.policyData.policyNumber,
    );

    if (this.policyDetails.loginType == 'pre') {
      this.policyData = {
        policyNumber: this.policyDetails.policyNo,
        dob: this.policyDetails.dob,
        loginType: this.policyDetails.loginType,
      };
    } else {
      this.policyData = {
        ...this.policyData,
        dob: holderDetails.HOLDERPERSONDOB,
        loginType: 'post',
      };
    }

    try {
      let response: any = await this.setAutoDebitService.getPolicyDetails(
        this.policyData,
      );

      if (response === '0') {
        this.displayPopUpComponent.showPopUp('Try after sometime');
        return;
      }

      if (!response?.CustDls) return;

      const custDetails = response.CustDls.CustomerPolicyDetails;
      const accountDetails = response.CustDls.AccountDetails;
      const status = custDetails?.STATUS?.toLowerCase() || '';

      const mandateAllowedStatus = [
        'inforce',
        'in force',
        'lapse',
        'tech lapse',
        'technical lapse',
        'lapse surrendered reinvested auto',
      ];

      if (mandateAllowedStatus.includes(status)) {
        const maturitypptEnddate = this.getPPTEndDate(
          custDetails.PAYMENT_TERM,
          custDetails.DOC,
        );

        this.policyData = {
          ...this.policyData,
          ...custDetails,
          ...accountDetails,
          ...holderDetails,
          ...filteredPolicy,
          INST_PREM: custDetails.INST_PREM,
          maturitypptEnddate,
        };
      } else {
        this.displayPopUpComponent.showPopUp('Try again');
      }
    } catch (error) {
      console.error('Error fetching mandate details:', error);
    }
  }

  setPPTEndDate() {
    this.policyData.pptEndDate = this.getPPTEndDate(
      this.policyData?.premiumTerm,
      this.policyData?.doc,
    );
  }
  getPPTEndDate(premiumTerm: any, doc: any) {
    let madateYear =
      this.mandateTypesComponent?.mandateType == 'cc_upi' ? 30 : 40;
    let temp: any = doc;
    temp = temp.split('-');
    premiumTerm =
      Number(premiumTerm) > madateYear ? madateYear : Number(premiumTerm);
    doc = new Date(`${temp[2]}-${temp[1]}-${temp[0]}`);
    let premiumEndDate = new Date(
      doc.setFullYear(Number(doc.getFullYear()) + Number(premiumTerm)),
    );
    return `${('0' + premiumEndDate.getDate()).slice(-2)}-${('0' + (premiumEndDate.getMonth() + 1)).slice(-2)}-${premiumEndDate.getFullYear()}`;
  }

  callPaymentGateway() {
    let formattedDate = formatDate(Date(), 'dd-MM-yyyy', 'en-US');
    let finalUrl = '';
    if (this.abrData?.RIDER_STP_NSTP_FLAG != 'N') {
      this.apiService.callServiceHits(
        'ABRRiderStpPayment',
        `STP ${this.abrData?.PL_POL_NUM} | ${this.TotalPremium}`,
        this.abrData?.PL_POL_NUM,
      );
      finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${this.abrData?.PL_POL_NUM}&PremiumAmount=${this.abrData?.TOTAL_PREMIUM}&Date=${formattedDate}&Source=ABR`;
    } else {
      this.apiService.callServiceHits(
        'ABRRiderNStpPayment',
        `NSTP ${this.abrData?.PL_POL_NUM} |${this.TotalPremium}`,
        this.abrData?.PL_POL_NUM,
      );
      finalUrl = `https://sbiluatposservices.sbilife.co.in/razorpay/payment.aspx?PolicyNo=${this.abrData?.PL_POL_NUM}&PremiumAmount=${this.TotalPremium}&Date=${formattedDate}&Source=ABR`;
    }
    // window.location.href = finalUrl
    setTimeout(() => (window.location.href = finalUrl), 0);
  }

  formatIndianNumber(value: any): string {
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
  redirectToABrHome() {
    this.router.navigate(['post']);
  }

  cancelledProcess() {
    this.apiService.callServiceHits(
      `${this.policyDetails?.loginType == 'pre' ? 'pre' : 'post'}ABRNSTPMandateCancel`,
      `${this.policyDetails?.loginType == 'pre' ? 'pre' : 'post'}|IsMandate${this.abrData?.IS_EXISTING_MANDATE}`,
      this.policyData.policyNumber,
    );
  }
}
