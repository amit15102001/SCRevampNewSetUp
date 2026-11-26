import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { Route, Router } from '@angular/router';
import moment from 'moment';
import { environment } from '../../../../environments/environment';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { VerifyOtpComponent } from '../../../shared/global-component/verify-otp/verify-otp.component';
import { CommonFieldFormComponent } from '../../../shared/common-component/common-field-form/common-field-form.component';
import { validDateRangeValidator } from '../../../shared/utils/validators/dateRangeValidator';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { TokenGenerator } from '../../../shared/utils/token-generator.util';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { policyValidator } from '../../../shared/validators/policyNoValidator';
import { finalize, switchMap, tap } from 'rxjs';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { DeviceService } from '../../../shared/device.service';
import { Preferences } from '@capacitor/preferences';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import { DoubleActionPopupComponent } from '../../../shared/global-component/double-action-popup/double-action-popup.component';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-set-mpin',
  standalone: false,
  templateUrl: './set-mpin.component.html',
  styleUrl: './set-mpin.component.scss',
})
export class SetMpinComponent {
  imageurl = 'https://sbiluatposservices.sbilife.co.in/SmartCareUI/';
  activeTab: 'mobile' | 'email' | 'policy' = 'mobile';
  loginForm: FormGroup;
  captchaAns: any;
  personData: any;
  activeTab1: any;
  showmpin: boolean = false;
  showdob: boolean = true;
  otp = '';
  showOtp = false;
  mpin: boolean = true;
  heading: string = 'Set MPIN';
  startDate = new Date(1980, 0, 1);
  today = new Date();
  triggerTimer!: boolean;
  commonForm!: FormGroup;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(VerifyOtpComponent) verifyComp?: VerifyOtpComponent;
  @ViewChild(CommonFieldFormComponent)
  commonComponent?: CommonFieldFormComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;

  @ViewChild('mobileTabBtn') mobileTabBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('emailTabBtn') emailTabBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('policyTabBtn') policyTabBtn!: ElementRef<HTMLButtonElement>;
  loading: boolean;
  validateOtpPayload: any;
  loginDetails: string;
  userDetails: string;
  deviceInfo: any;
  userinfo: any;
  //  mpinText: string = 'Set MPIN';

  constructor(
    private router: Router,
    private otpVerificationService: OtpVerificationService,
    private fb: FormBuilder,
    private apiService: ApiServiceService,
    private cs: CryptoService,
    private tg: TokenGenerator,
    private sessionStorageService: SessionStorageService,
    private device: DeviceService,
    private encryptDecryptService: EncryptionService,
  ) {
    const nav = this.router.currentNavigation();
    const state = nav?.extras.state;

    if (state?.['type'] === 'set') {
      this.heading = 'Set MPIN';
    } else if (state?.['type'] === 'forgot') {
      this.heading = 'Forgot M-Pin?';
    }
    this.loginForm = new FormGroup({
      policy: new FormControl('', [Validators.required, policyValidator]),
      dob: new FormControl('', [
        Validators.required,
        validDateRangeValidator(),
      ]),
    });

    this.commonForm = this.fb.group({
      dob: ['', [Validators.required, validDateRangeValidator()]],
      captcha: ['', Validators.required],
    });
  }

  async ngOnInit() {
    this.loginForm.get('userLoginType')?.valueChanges.subscribe((value) => {
      this.loginForm.get('captchaAns')?.patchValue('');
      this.loginForm.get('dob')?.patchValue('');
      this.loginForm.get('mobileNumber')?.patchValue('');
      // this.loginForm.get('dob')?.patchValue(this.datePlaceHolder);
    });
    await this.loadDeviceInfo(); // wait for device info
  }
  async loadDeviceInfo() {
    try {
      if (Capacitor.isNativePlatform()) {
        this.deviceInfo = await this.device.getDeviceFingerprint();
        // alert(this.deviceInfo);
        console.log('Device Info:', this.deviceInfo);
      }
    } catch (error) {
      console.log('Device info error', error);
    }
  }

  onPolicyTabClick(tab: 'mobile' | 'email' | 'policy') {
    this.activeTab = tab;

    const controlMap: any = {
      mobile: 'mobileNumber',
      email: 'email',
      policy: 'policy',
    };

    const controlName = controlMap[tab];
    const control = this.loginForm.get(controlName);

    control?.markAsTouched();
    control?.updateValueAndValidity();
  }

  ngAfterViewInit() {
    const tabElList = document.querySelectorAll(
      'button[data-bs-toggle="pill"]',
    );
    tabElList.forEach((tabEl) => {
      tabEl.addEventListener('shown.bs.tab', (event: any) => {
        const target = event.target as HTMLElement;
        if (target.id.includes('home')) this.activeTab1 = 'mobile';
        else if (target.id.includes('profile')) this.activeTab1 = 'email';
        else if (target.id.includes('contact')) this.activeTab1 = 'policy';

        console.log('Activated tab:', this.activeTab1);
      });
    });
    // Optionally activate Mobile tab on page load
    // this.activateMobileTab();
    this.onTabChange(this.activeTab);
  }

  onpolicyNoInput(event: any) {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 11) {
      input.value = input.value.slice(0, 11);
    }
  }

  async navigateVerifyOTP() {
    const policy = this.loginForm.value.policy;
    const mobile = this.loginForm.value.mobileNumber;
    const email = this.loginForm.value.email;
    const dob = this.loginForm.value.dob;
    const formattedDob = moment(dob).format('DD/MM/YYYY');

    let type = policy
      ? 'policy'
      : mobile
        ? 'mobileNumber'
        : email
          ? 'email'
          : '';

    if (this.loginForm.value.policy !== '') {
      type = 'PolicyNo';
    }

    // try {
    //   const response: any = await this.otpVerificationService.getContactDeails(
    //     type,
    //     policy,
    //     formattedDob
    //   );

    //   this.personData = {
    //     mobile: response?.mobile,
    //     email: response?.data,
    //     mpin: true
    //   };

    //   const otpResp = await this.otpVerificationService.generateOTPLogin(
    //     this.personData.mobile,
    //     this.personData.data,
    //     formattedDob
    //   );

    //   if (otpResp == 1) {
    // this.isOTPSent = true;
    // this.otpSentFor = type;
    this.otp = '';
    this.personData = {
      mobile: mobile,
      email: email,
      policy: this.loginForm.value.policy,
      otp: this.otp,
      mpin: true,
    };
    this.showOtp = true;
    // this.router.navigate(['/verify-otp']);
    //   }

    // } catch (err) {
    //   console.log(err);
    // }

    return true;
  }

  // generateOTP() {
  //   let type = 'Policy';
  //   if (!this.isFormValid()) return;
  //   this.loading = true;
  //   let strRequest: any = { type };
  //   let dt: any = this.loginForm.value.dob;
  //   const [year, month, day] = dt.split('-');
  //   let dob = this.loginForm.value.dob;
  //   const userInput = parseInt(this.commonForm.value.captcha);
  //   this.personData = {
  //     policy: this.loginForm.value.policy,
  //     otp: this.otp,
  //     mpin: true
  //   };
  //   if (type == 'Policy' && this.loginForm.get('policy')?.valid) {
  //     strRequest = { ...strRequest, loginBy: this.loginForm.value.policy, dob: dob };
  //     this.validateOtpPayload = strRequest;

  //   } else {
  //     this.displayPopUpComponent.showPopUp(
  //       'Please enter valid mobile or email first'
  //     );
  //     // this.loading = false; //new change
  //     //   this.toastr.error('Please enter valid mobile or email first');
  //   }

  //   // //new change
  //   // this.otpSent = true;
  //   // this.triggerTimer = true;

  //   // // Force immediate render (removes visible delay)
  //   // this.cdr.detectChanges();
  //   // //new change
  //   console.log(this.validateOtpPayload);
  //   const uniqueLoaderId = String(Math.random());
  //   this.apiService.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest).pipe(
  //     finalize(() => {
  //       this.apiService.hideLoader(uniqueLoaderId);
  //       this.loading = false;
  //     })
  //   ).subscribe(
  //     {
  //       next: (res: any) => {
  //         this.loginDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
  //         // localStorage.setItem('logDetails', this.loginDetails);
  //          this.sessionStorageService.setLoginDetails(this.loginDetails);
  //       },

  //       error: (err: any) => {
  //         if (err?.error?.Message == undefined) {
  //           this.displayPopUpComponent.showPopUp('Please try after some time');
  //         } else {
  //           this.displayPopUpComponent.showPopUp(err.error.Message);
  //         }
  //         this.loading = false;
  //       },
  //       complete: () => {
  //         let data = JSON.parse(this.loginDetails);
  //         //   if (data.Table[0].Message == 'Session Active') {
  //         //       this.otpSent = false;
  //         //       this.loading = false;
  //         //       this.bsModal.show();
  //         //   } else
  //         if (data.Table[0].Message == 'Record not found') {
  //           this.showOtp = false;
  //           this.loading = false;
  //           this.displayPopUpComponent.showPopUp(
  //             'Invalid User'
  //           );
  //           //   this.toastr.error('Invalid User');
  //         } else if (data.Table[0].Message == 'Exceeded number of OTP Generate') {
  //           this.showOtp = false;
  //           this.loading = false;
  //           this.displayPopUpComponent.showPopUp(
  //             'Exceeded number of OTP Generate'
  //           );
  //           //   this.toastr.error('Exceeded number of OTP Generate');
  //         } else {
  //           this.showOtp = true;
  //           this.loading = false;
  //           this.triggerTimer = true;
  //         }

  //       }
  //     });

  //   // this.otpSent = true;
  //   // this.loading = false;
  // }

  generateOTP() {
    let type = 'Policy';
    if (!this.isFormValid()) return;
    this.loading = true;
    let strRequest: any = {};
    let dt: any = this.loginForm.value.dob;
    const [year, month, day] = dt.split('-');
    let dob = this.loginForm.value.dob;
    console.log(dob);
    const userInput = parseInt(this.commonForm.value.captcha);
    this.personData = {
      policy: this.loginForm.value.policy,
      otp: this.otp,
      mpin: true,
    };
    console.log(this.deviceInfo);
    if (type == 'Policy' && this.loginForm.get('policy')?.valid) {
      console.log(strRequest);
      strRequest = {
        policynumber: this.loginForm.value.policy,
        dob: dob,
        deviceuuid: this.deviceInfo?.uuid || 'zgxwerwer45sd',
        platformid: this.deviceInfo?.platformId || 'abcd',
        flag: 'N',
      };

      this.validateOtpPayload = strRequest;
      console.log(this.validateOtpPayload);
    } else {
      this.displayPopUpComponent.showPopUp(
        'Please enter valid mobile or email first',
      );
    }
    console.log(this.validateOtpPayload);
    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);
    // this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest)
    // .pipe(

    this.apiService
      .post(ENDPOINTS.AUTH.TOKEN, null)
      .pipe(
        tap((token: any) => {
          let lastUnderscoreIndex = token.token.lastIndexOf('_');
          let encryptedToken = '';
          let datePart = '';
          if (lastUnderscoreIndex !== -1) {
            encryptedToken = token.token.substring(0, lastUnderscoreIndex);
            datePart = token.token.substring(lastUnderscoreIndex + 1);
          }

          sessionStorage.setItem('token', encryptedToken);
          sessionStorage.setItem('datePart', datePart);

          this.apiService.setToken(encryptedToken);
          this.apiService.setDateTime(datePart);
        }),
        switchMap(
          () => this.apiService.post(ENDPOINTS.AUTH.RequestMPINOTP, strRequest),
          // this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest),
        ),
        finalize(() => {
          this.apiService.hideLoader(uniqueLoaderId);
          this.loading = false;
        }),
      )
      .subscribe({
        next: (res: any) => {
          this.loginDetails = this.cs.decryptKey(
            res.response,
            environment.key,
            environment.iv,
          );
          // localStorage.setItem('logDetails', this.loginDetails);
          this.sessionStorageService.setLoginDetails(this.loginDetails);
        },

        error: (err: any) => {
          if (err?.error?.Message == undefined) {
            this.displayPopUpComponent.showPopUp('Please try after some time');
          } else {
            this.displayPopUpComponent.showPopUp(err.error.Message);
          }
          this.loading = false;
        },
        complete: () => {
          let data = JSON.parse(this.loginDetails);
          console.log(data);
          if (data == 'Alert') {
            this.showOtp = false;
            this.loading = false;
            this.doubleActionPopupComponent.popUpMsgg =
              'This account is already registered on another device. Do you want to register this device and remove the previous one ?';
            this.doubleActionPopupComponent.action1 = 'Cancel';
            this.doubleActionPopupComponent.action2 = 'Proceed';
            this.doubleActionPopupComponent.show = true;
          }
          // if (data == 'Direct') {
          //   this.userinfo = data;
          //   this.showOtp = true;
          //   this.loading = false;
          //   this.triggerTimer = true;
          // }
          if (data == 'Invalid Policy Number or DOB') {
            this.showOtp = false;
            this.loading = false;
            this.displayPopUpComponent.showPopUp(
              '"Invalid Policy Number or DOB"',
            );
          }

          if (data.Table[0].Message == 'Record not found') {
            this.showOtp = false;
            this.loading = false;
            this.displayPopUpComponent.showPopUp('Invalid User');
          } else if (
            data.Table[0].Message == 'Exceeded number of OTP Generate'
          ) {
            this.showOtp = false;
            this.loading = false;
            this.displayPopUpComponent.showPopUp(
              'Exceeded number of OTP Generate',
            );
          } else if (
            data.Table[0].Message == 'MPIN registration is already Completed'
          ) {
            this.showOtp = false;
            this.loading = false;
            this.displayPopUpComponent.showPopUp(
              'Exceeded number of OTP Generate',
            );
          } else {
            console.log(data);
            this.userinfo = data;
            this.showOtp = true;
            this.loading = false;
            this.triggerTimer = true;
          }
        },
      });
  }
  isFormValid() {
    return this.loginForm.valid;
  }
  async validateOTP(otpdata: any) {
    this.loading = true;

    try {
      const type = 'Policy';
      const otp = otpdata.otp;
      console.log(this.loginDetails);

      const emailid = this.userinfo.Table[0]?.EmailId ?? '';
      const mobilenumber = this.userinfo.Table[0]?.MobileNumber ?? '';

      if (!this.loginForm.get('policy')?.valid) {
        this.displayPopUpComponent.showPopUp(
          'Please enter valid policy number',
        );
        this.loading = false;
        return;
      }
      let data = JSON.parse(this.loginDetails);
      console.log(data);

      const strRequest = {
        otp,
        policynumber: this.loginForm.value.policy,
        deviceuuid: this.deviceInfo?.uuid || 'zgxwerwer23sd', // replace with real device UUID
        platformid: this.deviceInfo?.platformId || 'abcd', // replace with real platform ID
        emailid,
        mobilenumber,
        currentuserid: data?.Table[0]?.CurrentUserID,
      };

      const uniqueLoaderId = String(Math.random());
      this.apiService.showLoader(uniqueLoaderId);
      console.log(strRequest);

      const res: any = await this.apiService
        .post(ENDPOINTS.AUTH.ValidateMPINOTP, strRequest)
        .pipe(
          finalize(() => {
            this.apiService.hideLoader(uniqueLoaderId);
            this.loading = false;
          }),
        )
        .toPromise();

      // Decrypt API response
      this.userDetails = this.cs.decryptKey(
        res.response,
        environment.key,
        environment.iv,
      );

      if (!this.userDetails) {
        this.displayPopUpComponent.showPopUp('No response from server');
        return;
      }

      const userData = JSON.parse(this.userDetails);

      // Handle OTP attempts / failure messages
      if (userData?.Table?.[0]?.Message) {
        const attempt = parseInt(
          userData.Table[0].Message.split('_').pop() || '0',
          10,
        );
        if (attempt >= 4) {
          this.displayPopUpComponent.showPopUp(
            'Invalid OTP - you have reached maximum attempts.',
          );
          return;
        } else if (attempt >= 0) {
          this.displayPopUpComponent.showPopUp('Invalid OTP.');
          return;
        }
      }
      if (userData?.Table?.[0].Message == 'Success') {
        if (this.personData?.mpin) {
          sessionStorage.setItem('dob', this.loginForm.value.dob);
          console.log(this.loginForm.value.dob);
          sessionStorage.setItem(
            'setMpinData',
            JSON.stringify(this.validateOtpPayload),
          );
          const plcdtls = {
            policynumber: this.loginForm.value.policy,
            deviceuuid: this.deviceInfo?.uuid || 'zgxwerwer23sd', // replace with real device UUID
            platformid: this.deviceInfo?.platformId || 'abcd', // replace with real platform ID
            emailid,
            mobilenumber,
            manufacturer: this.deviceInfo?.manufacturer || 'RealMe',
            platform: this.deviceInfo?.platform || 'Android',
            modelno: this.deviceInfo?.model || '007',
            osversion: this.deviceInfo?.version || '14',
            appversion: this.deviceInfo?.appVersion || '7',
          };
          console.log('line 596', JSON.stringify(this.deviceInfo));

          await SecureStoragePlugin.set({
            key: 'UserInfo',
            value: this.encryptDecryptService.encryptUsingAES256(
              JSON.stringify(plcdtls),
            ),
          });
          // await Preferences.set({
          //   key: 'mpin',
          //   value: 'true',
          // });
          console.log(userData);
          this.router.navigate(['setup-mpin']);
        } else {
          this.displayPopUpComponent.showPopUp('Please try after sometime');
          return;
        }
      }
    } catch (err: any) {
      console.error('OTP Validation Error', err);

      // Decrypt error message if possible
      let msg = err?.error?.text
        ? this.cs.decryptKey(err.error.text, environment.key, environment.iv)
        : 'Please try after some time';

      this.displayPopUpComponent.showPopUp(msg);
    } finally {
      this.loading = false;
    }
  }

  // validateOTP(otpdata: any) {
  //   this.loading = true;
  //   // const form = this.selectedTab === 'Mobile' ? this.mobileForm : this.emailForm;
  //   let type = 'Policy';
  //   const otp = otpdata.otp;
  //   let strRequest: any = { type };
  //   if (type == 'Policy' && this.loginForm.get('policy')?.valid) {
  //     strRequest = { ...strRequest, otp: otp, loginBy: this.loginForm.value.policy };

  //   } else {
  //     this.displayPopUpComponent.showPopUp(
  //       'Please enter valid mobile or email first'
  //     );
  //   }

  //   // let data = {
  //   //     loginBy: this.mobileForm.get('mobileNumber')?.value,
  //   //     otp: otp,
  //   //     type: this.selectedTab
  //   // };
  //   const uniqueLoaderId = String(Math.random());
  //   this.apiService.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.VALIDATE_OTP, strRequest)
  //     .pipe(
  //       finalize(() => {
  //         this.apiService.hideLoader(uniqueLoaderId);
  //         this.loading = false;
  //       })).subscribe({
  //         next: (res: any) => {
  //           this.userDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
  //           sessionStorage.setItem('userDetail', this.userDetails)
  //         },
  //         error: (err: any) => {
  //           console.log(err);
  //           let msg = this.cs.decryptKey(err?.error?.text, environment.key, environment.iv);
  //           //   this.toastr.error(msg);
  //           this.loading = false;
  //           if (err?.error?.Message == undefined) {
  //             this.displayPopUpComponent.showPopUp('Please try after some time');
  //             return
  //           }
  //           this.displayPopUpComponent.showPopUp(
  //             msg
  //           );
  //         },
  //         complete: () => {
  //           let data = JSON.parse(this.userDetails);
  //           if (data == "" || data == undefined || data == null) {
  //             this.displayPopUpComponent.showPopUp(
  //               'No response'
  //             );
  //             //   this.toastr.error('No response');
  //             this.showOtp = false;
  //             this.loading = false;
  //           } else if (data.Table[0].hasOwnProperty('Message')) {
  //             let attempt = parseInt(data.Table[0].Message.split('_').pop() || '0', 10);
  //             if (attempt >= 4) {
  //               this.displayPopUpComponent.showPopUp(
  //                 'Invalid OTP - you have reached maximum attempts.'
  //               );
  //               //   this.toastr.error('Invalid OTP - you have reached maximum attempts.');
  //               this.showOtp = false;
  //               this.loading = false;
  //             } else if (attempt >= 0 && attempt < 4) {
  //               this.displayPopUpComponent.showPopUp(
  //                 `Invalid OTP.`
  //               );
  //               //   this.toastr.error(`Invalid OTP.`);
  //               this.loading = false;
  //             }

  //           } else {
  //             if (this.personData.mpin) {
  //               console.log(this.validateOtpPayload)
  //               this.router.navigate(['setup-mpin']);
  //               sessionStorage.setItem('dob', this.loginForm.value.dob);
  //               sessionStorage.setItem('setMpinData', JSON.stringify(this.validateOtpPayload))
  //             } else {
  //               sessionStorage.setItem('loginCheck', String(true));
  //               //   this.tknService.sartSessionWatcher();
  //               this.router.navigate(['post/home']);
  //             }

  //             this.loading = false;
  //           }
  //         }
  //       })

  // }

  onTabChange(tab: string, event?: Event) {
    event?.stopPropagation();
    this.activeTab1 = tab;
    console.log('Selected tab:', tab, this.activeTab1);
  }

  gotoLoginUsingMpin() {
    // this.router.navigate(['postLogin/home']);
    this.router.navigate(['/mpin-login']);
  }

  validatePolicyNo(e: any) {
    let policy = e.target.value;
    if (policy?.length <= 11) return this.alphanumericOnly(e);
    else return policy.slice(0, 11);
  }

  alphanumericOnly(e: any) {
    return e.target.value.replace(/[^0-9a-z]/gi, '');
  }

  navigateToSetUpMpin() {
    this.showmpin = true;
    this.showdob = false;
    // this.router.navigate(['/verify-mpin']);
  }

  validatePin = () => {
    var isValidated = true;
    for (let index: any = 1; index <= 6; index++) {
      const inputElement: any = (this as any)['val' + index];

      if (
        inputElement == '' ||
        inputElement == undefined ||
        inputElement == null
      ) {
        isValidated = false;
        return false;
      }
    }
    return true;
  };
  skip() {}
  wishToResetMpin() {
    const overrideRequest = {
      ...this.validateOtpPayload,
      flag: 'Y',
    };

    this.apiService
      .post(ENDPOINTS.AUTH.RequestMPINOTP, overrideRequest)
      .subscribe((res: any) => {
        this.loginDetails = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv,
        );

        let newData = JSON.parse(this.loginDetails);
        console.log('Override Response', newData);

        this.userinfo = newData;
        this.showOtp = true;
        this.triggerTimer = true;
        sessionStorage.setItem('flag', 'Y');
      });

    return;
  }
}
