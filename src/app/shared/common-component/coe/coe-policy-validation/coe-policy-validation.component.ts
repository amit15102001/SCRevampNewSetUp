import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, QueryList, ViewChild, ViewChildren, signal } from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { Router } from '@angular/router';
import { CoeService } from '../../../services/coe/coe.service';
import moment from 'moment';
import { Modal } from 'bootstrap';
import { error } from 'pdf-lib';
import { environment } from '../../../../../environments/environment';
import { ENDPOINTS } from '../../../utils/endpoints';
import { finalize, switchMap, tap } from 'rxjs';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { CryptoService } from '../../../services/cypto-service/crypto.service';
import { BasePostComponent } from '../../../../post/pages/base-post/base-post.component';

@Component({
  selector: 'app-coe-policy-validation',
  standalone: false,
  templateUrl: './coe-policy-validation.component.html',
  styleUrl: './coe-policy-validation.component.scss',
})

export class CoePolicyValidationComponent extends BasePostComponent implements OnInit, AfterViewInit {
  // @ViewChild('otpCOE') otpModal!: ElementRef;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild('otpModal123') otpModal!: ElementRef;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @Output() otpValidated = new EventEmitter<boolean>();
  @Output() generateOtpClicked = new EventEmitter<void>();
  @Input() inputData: any;
  @Input() validateForm!: () => { isValid: boolean; inputData?: any };

  // @Input() isChatBot: boolean = false;
  @Input() isChatBot: any;
  @Input() isChatBotID: any;
  otpArray = Array(6);
  otpErrorMsg: string = "";
  isOTPSent = false;
  isOTPVerified = false;
  private bsModal!: Modal;
  intervalId: any;
  timer = signal(30);
  isResendDisabled = signal(true);
  otpResponse: any;
  noCOEData = { isDataAvailable: false, data: {} };
  coeData: any = this.noCOEData;
  coeDetails: any = this.noCOEData;
  phoneNumber: any;
  emailID: any;
  otpValue: any;

  constructor(
    private apiService: ApiServiceService,
    private cs: CryptoService,
    private stringsService: StringConstantService,
    private router: Router,
  ) {
    super();
  }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });

    this.otpModal.nativeElement.addEventListener('shown.bs.modal', () => {
      this.resetOtp();
      this.focusFirstInput();
    });
  }

  override ngOnInit(): void {
    console.log("isChatBotID", this.isChatBotID);
    if (this.isChatBot == true) {
      this.coeData = this.noCOEData;
      this.coeDetails = this.noCOEData;
    }
  }

  generateOTPClicked() {
    this.generateOtpClicked.emit();
    const validationData = this.validateForm();
    if (!validationData.isValid) return;
    this.inputData = validationData.inputData;
    console.log('data', this.inputData);
    this.coeData = this.noCOEData;
    this.coeDetails = this.noCOEData;
    this.sendOTP();
  }

  sendOTP() {
    const strRequest: any = {
      loginType: this.inputData?.loginType ?? "",
      PolicyNo: this.inputData?.policyNumber ?? "",
      DOB: this.inputData?.dob,
      AnnuityNo: this.inputData?.annutiyNumber ?? "",
      CONTACTMOBILE: this.inputData?.mobile ?? "",
      type: this.inputData?.annuitytype ?? "",
      Module: 'Generate OTP',
    };

    console.log('strRequest', strRequest);

    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);

    this.apiService.post(ENDPOINTS.POST.GenerateOTP_COE, strRequest).subscribe({
      next: (res) => {
        this.apiService.hideLoader(uniqueLoaderId);

        const decrypted = this.cs.decryptKey(res.response, environment.key, environment.iv);
        this.otpResponse = JSON.parse(decrypted);

        const message = this.otpResponse?.Table?.[0]?.Message;

        var applicatbleDate = this.getDifferenceDays(
          this.otpResponse.Table?.[0]?.COE_END_DATE
        );

        if (
          this.otpResponse &&
          Object.keys(this.otpResponse).length > 0
        ) {
          if (message === 'OTP Send') {
            this.phoneNumber = this.otpResponse.Table[0]?.PhoneEmail;
            this.emailID = this.otpResponse.Table[0]?.EmailID;
            this.isOTPSent = true;
            this.isOTPVerified = false;
            this.bsModal.show();
            this.startOtpTimer();
            return;
          }
          else if (this.otpResponse.Desc[0]?.StatusDesc == 'As on today, COE is not due for the entered policy') {
            this.displayPopUpComponent.showPopUp(
              // this.stringsService.Desc[0]?.StatusDesc
              this.stringsService.getCOEDueWillStartMsg(applicatbleDate ?? ''),
              this.goBack
            )
          }
          else if (this.otpResponse.Desc[0]?.StatusDesc == 'The request you submitted earlier is already in progress') {
            this.displayPopUpComponent.showPopUp(
              this.otpResponse?.Desc[0]?.StatusDesc,
              this.goBack
            )
          }
          else if (message === '2') {
            this.displayPopUpComponent.showPopUp(
              this.stringsService.mobileNotRegistered,
              this.goBack
            );
            this.bsModal.hide();
          }
          else {
            this.displayPopUpComponent.showPopUp(
              message || this.stringsService.serviceFailureMsg
            );
            this.bsModal.hide();
          }
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringsService.serviceFailureMsg
          );
          this.bsModal.hide();
        }
      },
      error: () => {
        this.apiService.hideLoader(uniqueLoaderId);
        if (this.bsModal) {
          this.bsModal.hide();
        }
      }
    });
  }

  getCOEData(otp: string) {

    const otpTable = this.otpResponse?.Table?.[0];

    const strRequest: any = {
      PolicyNo: this.inputData?.policyNumber || otpTable?.PolicyNumber,
      EmailPhone: otpTable?.PhoneEmail,
      Unique_ID: otpTable?.REQUESTID,
      AnnuityNo: this.inputData?.annutiyNumber || otpTable?.AnnuityNo,
      OTP: otp
    };

    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);

    console.log('[COE] Request strRequest:', strRequest);

    this.apiService.post(ENDPOINTS.POST.GetCOE_Details, strRequest).pipe(
      finalize(() => {
        this.apiService.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateCOE = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        const result = JSON.parse(generateCOE)
        console.log('[COE] Decrypted API Response:', result);

        /* ===== ERROR CASE ===== */
        if (result?.Table?.[0]?.Message === 'Record not found') {
          console.warn('[COE] Record not found');
          this.displayPopUpComponent.showPopUp(
            'Policy is not eligible to submit COE'
          );
          this.otpValidated.emit(false);
          return;
        }

        /* ===== NORMALIZE ===== */
        const rawData: any[] = result?.Table ?? [];

        if (!rawData.length) {
          this.otpValidated.emit(false);
          return;
        }

        const primaryData = rawData[0];

        console.log('[COE] Normalized Data Array:', rawData);
        console.log('[COE] Primary Record:', primaryData);

        /* ===== LOGIN TYPE LOGIC ===== */
        if (this.inputData?.loginType !== 'POST_LOGIN') {

          if (
            this.inputData?.isMobile &&
            this.inputData?.annuitytype === 'Group'
          ) {
            primaryData.NAMEOFANNUITANT =
              primaryData?.ANNUITANT_NAME || primaryData?.NAMEOFANNUITANT;
            primaryData.ADDRESS =
              primaryData?.ANNUITANT_ADDRESS || primaryData?.ADDRESS;
            primaryData.CONTACTMOBILE =
              primaryData?.ANN_PHONE || primaryData?.CONTACTMOBILE;
            primaryData.EMAILID =
              primaryData?.ANN_EMAIL_ID || primaryData?.EMAILID;
            primaryData.DATEOFBIRTHOFANNUITANT = moment(
              primaryData?.MEMBER_DOB || primaryData?.DATEOFBIRTHOFANNUITANT,
              'DD/MM/YYYY'
            ).format('DD-MMM-YYYY');
          }

          const policies = rawData.map((d: any) => ({
            policyNumber: d.POLICY_NO,
            codeStartDate: d.COE_END_DATE,
            annuityNo: d.ANNUITY_NO,
          }));

          this.coeData = {
            isDataAvailable: true,
            data: primaryData,
            coeData: primaryData,
            showPolicyDropdown: policies.length > 1,
            policies,
          };

        } else {
          this.coeData = {
            isDataAvailable: true,
            data: primaryData,
          };
        }

        console.log('[COE] Final coeData State:', primaryData);

        this.coeDetails = this.coeData;

        this.otpValidated.emit(true);

        if (this.bsModal) {
          this.bsModal.hide();
        }

        this.resetOtp();

        clearInterval(this.intervalId);

        return;
      },

      error: (err) => {
        console.error('[COE] API Error:', err);
        this.displayPopUpComponent.showPopUp(
          this.stringsService.serviceFailureMsg
        );
        this.otpValidated.emit(false);
      }
    });
  }

  getDifferenceDays(coeEndDate: any) {
    var days = moment().diff(coeEndDate, "days") * -1;
    try {
      if (days > 90) {
        return moment(coeEndDate).subtract(90, "days").format("DD/MM/YYYY");
      }
    } catch (error) {
      this.displayPopUpComponent.showPopUp("Please try again later.");
    }
    return null;
  }

  // OTP MODEL START HERE
  validateCOE() {
    const otp = this.otpInputs
      .toArray()
      .map(i => i.nativeElement.value)
      .join('');

    if (!otp) {
      this.displayPopUpComponent.showPopUp('Please enter OTP');
      this.isOTPVerified = false;
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      this.displayPopUpComponent.showPopUp('OTP must be a 6-digit number');
      this.isOTPVerified = false;
      return;
    }

    this.getCOEData(otp);
    this.isOTPVerified = true;
  }

  resetOtp() {
    this.otpInputs.forEach(input => {
      input.nativeElement.value = '';
    });
    this.otpArray = new Array(6);
    setTimeout(() => {
      this.focusFirstInput();
    });
    this.otpErrorMsg = '';
  }

  closeModal() {
    if (this.bsModal) {
      this.bsModal.hide();
    }
    this.resetOtp();
    clearInterval(this.intervalId);
  }

  onOtpInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    if (index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  startOtpTimer() {
    this.timer.set(30);
    this.isResendDisabled.set(true);

    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      if (this.timer() > 0) {
        this.timer.update(v => v - 1);
      } else {
        clearInterval(this.intervalId);
        this.isResendDisabled.set(false);
      }
    }, 1000);
  }

  private focusFirstInput() {
    const first = this.otpInputs?.first?.nativeElement;
    first?.focus();
  }

  getMaskedMobile(mobile: any) {
    mobile = String(mobile);
    var last4 = mobile.substring(mobile.length - 4);
    var mask = mobile.substring(0, mobile.length - 4).replace(/\d/g, "*");
    return mask + last4;
  }

  getMaskedEmail(email: any) {
    var emailStr = email.split("");
    let finalArr: any[] = [];
    let len = emailStr.indexOf("@");
    emailStr.forEach((item: any, pos: any) => {
      pos >= 1 && pos <= len - 2
        ? finalArr.push("*")
        : finalArr.push(emailStr[pos]);
    });

    return finalArr.join("");
  }
  // OTP MODEL END HERE

  onResetCliked() { window.location.reload(); }

  goBack = () => {
    if (this.loginType == 'post') {
      this.router.navigate(['post/home']);
    } else {
      this.router.navigate(['/']);
    }
  };

  returnHome() { this.router.navigateByUrl('/'); }
}
