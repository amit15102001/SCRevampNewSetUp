import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { BiometryType } from '@capgo/capacitor-native-biometric';
import { Modal } from 'bootstrap';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import { Subject, tap, switchMap, finalize, firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { MpinService } from '../../../shared/common-component/mpin-success/mpin-success.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { NavMenuService } from '../../../shared/services/nav-menu/nav-menu.service';
import { EndSessionService } from '../../../shared/services/referashe_token/end-session.service';
import { RefreshTokenService } from '../../../shared/services/referashe_token/refresh-token.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { PreLoginService } from '../prelogin-login/pre-login.service';
import { BiomatricService } from '../../../shared/services/biomatric.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-enter-mpin',
  standalone: false,
  templateUrl: './enter-mpin.component.html',
  styleUrl: './enter-mpin.component.scss',
})
export class EnterMpinComponent {
  constructor(
    private encryptDecryptService: EncryptionService,
    private mpinService: MpinService,
    private fb: FormBuilder,
    private apiService: ApiServiceService,
    private apiservice: ApiServiceService,
    private tknService: RefreshTokenService,
    private cs: CryptoService,
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private encryptService: EncryptionService,
    private preLoginService: PreLoginService,
    private as: ApiServiceService,
    private stringConstantService: StringConstantService,
    private navmenu: NavMenuService,
    private ES: EndSessionService,
    private biometricService: BiomatricService,
  ) {}
  ngOnInit(): void {
    // this.autoLogin();
    if (Capacitor.isNativePlatform()) {
      this.checkAuth();
    }
  }

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild('msgModal') msgModal!: ElementRef;
  private bsModal!: Modal;
  private destroy$ = new Subject<void>();
  otpArray = new Array(6);
  mpinError: boolean = false;
  confirmError: boolean = false;
  loading: boolean = false;
  userDetails: any = { Table: [], UniqueIdDetails: [] };
  userDetails1: any;
  otpSent: boolean = false;
  LoginMode = LoginMode;
  isBiometricAvailable: boolean = false;

  ngAfterViewInit() {
    this.bsModal = new Modal(this.msgModal.nativeElement);
    // Optional: automatically start timer after view loads
    // this.verifyComp?.startTimer();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onOtpInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace â†’ clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace â†’ move to previous box
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    // Allow navigation & control keys
    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    // Block non-numeric keys
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }
  getMPIN(list: QueryList<ElementRef>) {
    let pin = '';
    list.toArray().forEach((box) => {
      pin += box.nativeElement.value || '';
    });
    return pin;
  }
  async validateLogin(mode: LoginMode) {
    this.loading = true;

    let strRequest: any = { type: 'Policy' };
    let loginBy: string = '';
    let passwordOrMpin: string | undefined = undefined;

    try {
      // -----------------------------
      // GET STORED USER INFO
      // -----------------------------

      const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

      if (!value) {
        console.error('UserInfo missing');
        this.loading = false;
        return;
      }

      const decrypted = this.encryptDecryptService.decryptUsingAES256(value);
      let response = JSON.parse(decrypted || '{}');

      if (typeof response === 'string') {
        response = JSON.parse(response);
      }

      const policyNumber = response?.policynumber;

      if (!policyNumber) {
        console.error('Policy number not found');
        this.loading = false;
        return;
      }

      // -----------------------------
      // MPIN LOGIN
      // -----------------------------

      if (mode === 'MPIN') {
        const mpin = this.getMPIN(this.otpInputs);

        if (mpin.length !== this.otpArray.length) {
          this.mpinError = true;
          this.loading = false;
          return;
        }

        this.mpinError = false;

        loginBy = policyNumber;
        passwordOrMpin = mpin;

        strRequest = {
          ...strRequest,
          mpinno: mpin,
          mobilenumber: response.mobilenumber,
          emailid: response.emailid,
          type: 'M',
          deviceuuid: response.deviceuuid,
          platformid: response.platformid,
        };
        console.log(response);
      }

      sessionStorage.setItem(
        'mode',
        JSON.stringify({ type: 'Policy', mode: mode[0] }), // M / B / F
      );

      sessionStorage.setItem('loginBy', loginBy);

      // -----------------------------
      // CALL API
      // -----------------------------

      const uniqueLoaderId = String(Math.random());
      this.as.showLoader(uniqueLoaderId);

      this.apiService
        .post(ENDPOINTS.AUTH.TOKEN, null)
        .pipe(
          tap((token: any) => {
            const lastUnderscoreIndex = token.token.lastIndexOf('_');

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

          switchMap(() =>
            this.apiService.post(ENDPOINTS.AUTH.NewMPINLogin, strRequest),
          ),

          finalize(() => {
            this.as.hideLoader(uniqueLoaderId);
            this.loading = false;
          }),
        )
        .subscribe({
          next: (res: any) => {
            console.log(res);
            this.handleLoginSuccess(res, passwordOrMpin, mode);
          },

          error: (err: any) => {
            this.handleLoginError(err);
          },
        });
    } catch (error) {
      console.error('Login failed', error);
      this.loading = false;
    }
  }
  async handleLoginSuccess(
    res: any,
    passwordOrMpin: string | undefined,
    mode: LoginMode,
  ) {
    this.userDetails = this.cs.decryptKey(
      res.response,
      environment.key,
      environment.iv,
    );


    if (
      JSON.parse(this.userDetails) === '' ||
      JSON.parse(this.userDetails) == null
    ) {
      alert('Unauthorized user');
      return;
    }
    const response = JSON.parse(this.userDetails);
    const message = response?.Table?.[0]?.Message;

    // if (message?.includes('Invalid MPIN')) {
    //   const attempt = parseInt(message.split('_').pop() || '0', 10);

    //   if (attempt >= 4) {
    //     this.displayPopUpComponent.showPopUp(
    //       'Invalid MPIN - You have reached maximum attempts.',
    //     );
    //   } else {
    //     this.displayPopUpComponent.showPopUp(
    //       `Invalid MPIN. Attempt ${attempt} of 4`,
    //     );
    //   }
    //   return;
    // }
    if (message?.includes('Invalid MPIN')) {
      const attempt = parseInt(message.split('_').pop() || '0', 10);
      const remainingAttempts = 4 - attempt;

      if (remainingAttempts <= 0) {
        this.displayPopUpComponent.showPopUp(
          'Invalid MPIN - You have reached maximum attempts.',
        );
      } else {
        this.displayPopUpComponent.showPopUp(
          `Invalid MPIN. ${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} remaining`,
        );
      }

      return;
    }
    if (message?.includes('Invalid BIOMetric')) {
      this.displayPopUpComponent.showPopUp('Invalid Bio metric');
      return;
    }
    if (message?.includes('Invalid BIOMetric')) {
      this.displayPopUpComponent.showPopUp('Invalid Bio metric');
      return;
    }
    if (message?.includes('Device is not Active')) {
      // this.displayPopUpComponent.showPopUp('Device is not Active');
      await SecureStoragePlugin.remove({ key: 'UserInfo' });
      await SecureStoragePlugin.remove({ key: 'PINVALUE' });
      await Preferences.remove({ key: 'mpin' });
      this.router.navigate(['/set-mpin']);
      return;
    }
    this.sessionStorageService.setUserData(this.userDetails);

    const userDetailsObj = JSON.parse(this.userDetails);
    this.navmenu.setUser(userDetailsObj);

    // Save additional session info
    // const encryptedPassword =
    //   mode === 'MPIN'
    //     ? this.encryptService.encrypt6PinPassword(passwordOrMpin!)
    //     : undefined;
    let encryptedPassword: any = undefined;

    if (mode === 'MPIN') {
      encryptedPassword = this.encryptService.encrypt6PinPassword(
        passwordOrMpin!,
      );
    } else if (
      mode === 'Biometric' ||
      mode === 'Fingerprint' ||
      mode === 'B' ||
      mode === 'F'
    ) {
      try {
        const { value } = await SecureStoragePlugin.get({ key: 'PINVALUE' });

        if (value) {
          const encryptedPin = JSON.parse(value);
          const decryptedPin = JSON.parse(
            this.encryptDecryptService.decryptUsingAES256(encryptedPin),
          );
          encryptedPassword =
            this.encryptService.encrypt6PinPassword(decryptedPin);
        } else {
          encryptedPassword = undefined;
        }
      } catch (error) {
        console.log('PINVALUE not found');
        encryptedPassword = undefined;
      }
    }
    this.sessionStorageService.setSessionId(this.generateSessionID());
    // this.sessionStorageService.setAuthData(
    //   mode[0],
    //   userDetailsObj.Table[0].PR_MOBILE,
    //   encryptedPassword,
    // );
    // var encryptedPassword = this.encryptService.encrypt6PinPassword(mpin);

    this.userDetails = this.cs.decryptKey(
      res.response,
      environment.key,
      environment.iv,
    );
    // localStorage.setItem('userData', this.userDetails);
    this.sessionStorageService.setUserData(this.userDetails);
    this.navmenu.setUser(JSON.parse(this.userDetails));
    this.userDetails1 = JSON.parse(this.userDetails);
    // var encryptedPassword = this.encryptService.encrypt6PinPassword(mpin);
    // this.sessionStorageService.setSessionId(this.generateSessionID());
    this.sessionStorageService.setCustomerID(
      this.userDetails1?.Table?.[0]?.PL_PERSON_ID,
    );
    this.sessionStorageService.setCustomerMobile(
      this.userDetails1?.Table?.[0]?.PR_MOBILE,
    );
    this.sessionStorageService.setAuthData(
      'M',
      this.userDetails1?.Table?.[0]?.PR_MOBILE,
      encryptedPassword,
    );
    this.sessionStorageService.setCustomerEmail(
      this.userDetails1?.Table?.[0]?.PR_EMAIL,
    );
    this.sessionStorageService.setCustomerDOB(
      this.userDetails1?.Table?.[0]?.HOLDERPERSONDOB,
    );
    this.sessionStorageService.setCustomerPAN(
      this.userDetails1?.Table?.[0]?.HOLDERPANNUMBER,
    );
    this.sessionStorageService.setCustomerPANStatus(
      this.userDetails1?.Table?.[0]?.AADHARSEEDING,
      this.userDetails1?.Table?.[0]?.PANSTATUS,
    );

    // Navigate
    sessionStorage.setItem('loginCheck', String(true));
    this.router.navigate(['post/home']);
    this.ES.startSessionTimer();
  }

  handleLoginError(err: any) {
    let msg = this.cs.decryptKey(
      err.error?.text,
      environment.key,
      environment.iv,
    );
    if (err?.error?.Message == undefined) {
      this.displayPopUpComponent.showPopUp('Please try after some time');
    } else {
      this.displayPopUpComponent.showPopUp(err.error.Message);
    }
  }

  async autoLogin() {
    try {
      const enabled = await this.biometricService.isBiometricEnabled();
      if (!enabled) return this.showMPINScreen();

      const availability = await this.biometricService.isAvailable();
      this.isBiometricAvailable = availability?.isAvailable || false;

      if (!availability.isAvailable) return this.showMPINScreen();

      const { biometryType } = availability;

      // Type-safe conversion
      const loginMethod: LoginMode = this.getLoginMode(biometryType);
      const biometricTypeStr: string =
        this.getBiometricTypeString(biometryType);
      const creds = await this.biometricService.biometricLogin();
      const username = this.encryptDecryptService.decryptUsingAES256(
        creds.username,
      );
      const password = this.encryptDecryptService.decryptUsingAES256(
        creds.password,
      );

      // Pass enum + string to validateLoginWithCredentials
      await this.validateLoginWithCredentials(
        username,
        password,
        loginMethod,
        biometricTypeStr,
      );
    } catch (error) {
      console.log('Biometric failed, fallback to MPIN', error);
      this.showMPINScreen();
    }
  }
  async checkAuth(): Promise<boolean> {
    try {
      const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

      if (!value) {
        return false;
      }

      const decrypted = this.encryptDecryptService.decryptUsingAES256(value);
      let userData = JSON.parse(decrypted || '{}');

      if (typeof userData === 'string') {
        userData = JSON.parse(userData);
      }

      // const strRequest = {
      //   deviceuuid: userData?.deviceuuid || 'abcd',
      //   platformid: userData?.platformid || 'abcd',
      // };

      const strRequest = {
        deviceuuid: userData.deviceuuid,
        platformid: userData.platformid,
      };
      const res: any = await this.as
        .post(ENDPOINTS.AUTH.CheckAuth, strRequest)
        .toPromise();

      const decryptedResponse = this.cs.decryptKey(
        res.response,
        environment.key,
        environment.iv,
      );

      const parsed = JSON.parse(decryptedResponse);
      const authStatus = parsed?.Table?.[0]?.AuthStatus;

      if (authStatus === 'TRUE') {
        await this.autoLogin();
        return true;
      }

      return false;
    } catch (error) {
      console.error('CheckAuth error', error);
      return false;
    }
  }

  getBiometricTypeString(biometryType: any): string {
    if (biometryType === BiometryType.FACE_ID || biometryType === 'face') {
      return 'F';
    }

    if (
      biometryType === BiometryType.FINGERPRINT ||
      biometryType === 'fingerprint'
    ) {
      return 'B';
    }

    return 'B';
  }

  getLoginMode(biometryType: BiometryType): LoginMode {
    switch (biometryType) {
      case BiometryType.FINGERPRINT:
        return LoginMode.Fingerprint;
      case BiometryType.FACE_ID:
        return LoginMode.Biometric; // You can add LoginMode.FaceID if you extend enum
      default:
        return LoginMode.Biometric; // fallback for generic biometric
    }
  }

  async bioMatricLogin() {
    this.otpInputs.toArray().forEach((input) => {
      input.nativeElement.value = '';
    });

    try {
      const availability = await this.biometricService.isAvailable();
      if (!availability.isAvailable) return this.showMPINScreen();

      const creds = await this.biometricService.biometricLogin();
      const username = this.encryptDecryptService.decryptUsingAES256(
        creds.username,
      );
      const password = this.encryptDecryptService.decryptUsingAES256(
        creds.password,
      );

      const loginMethod = this.getLoginMode(availability.biometryType);
      const biometricTypeStr = this.getBiometricTypeString(
        availability.biometryType,
      );

      await this.validateLoginWithCredentials(
        username,
        password,
        loginMethod,
        biometricTypeStr,
      );
    } catch (error) {
      console.log('Biometric authentication failed', error);
      this.showMPINScreen();
    }
  }

  async validateLoginWithCredentials(
    username: string,
    password: string,
    mode: LoginMode, // MPIN / Fingerprint / Biometric
    biometricType?: string, // FINGERPRINT / FACEID / ''
  ) {
    let loginBy: string = '';
    const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

    if (!value) {
      console.error('UserInfo missing');
      this.loading = false;
      return;
    }

    const decrypted = this.encryptDecryptService.decryptUsingAES256(value);
    let response = JSON.parse(decrypted || '{}');

    if (typeof response === 'string') {
      response = JSON.parse(response);
    }

    const policyNumber = response?.policynumber;

    if (!policyNumber) {
      console.error('Policy number not found');
      this.loading = false;
      return;
    }
    loginBy = policyNumber;

    let decryptedPin: any;
    let encryptedPin: any;
    const mpinValue = await SecureStoragePlugin.get({ key: 'PINVALUE' });

    if (mpinValue) {
      encryptedPin = JSON.parse(mpinValue.value); // remove extra quotes

      decryptedPin =
        this.encryptDecryptService.decryptUsingAES256(encryptedPin);
    }
    sessionStorage.setItem(
      'mode',
      JSON.stringify({ type: 'Policy', mode: mode[0] }), // M / B / F
    );

    sessionStorage.setItem('loginBy', loginBy);

    const strRequest = {
      type: biometricType,
      // loginBy: username,
      // password: password,
      mobilenumber: response.mobilenumber,
      emailid: response.emailid,
      deviceuuid: response.deviceuuid,
      platformid: response.platformid,
      mpinno: JSON.parse(decryptedPin),
      mode: mode, //  use parameter, not enum name
      biometricType: biometricType || '',
    };
    console.log('strRequest', strRequest);

    const uniqueLoaderId = String(Math.random());
    this.as.showLoader(uniqueLoaderId);

    try {
      const token: any = await firstValueFrom(
        this.apiService.post(ENDPOINTS.AUTH.TOKEN, null),
      );
      const lastIndex = token.token.lastIndexOf('_');
      const encryptedToken = token.token.substring(0, lastIndex);
      const datePart = token.token.substring(lastIndex + 1);

      sessionStorage.setItem('token', encryptedToken);
      sessionStorage.setItem('datePart', datePart);
      this.apiService.setToken(encryptedToken);
      this.apiService.setDateTime(datePart);

      const loginRes: any = await firstValueFrom(
        this.apiService.post(ENDPOINTS.AUTH.NewMPINLogin, strRequest),
      );

      this.handleLoginSuccess(loginRes, password, mode);
    } catch (error) {
      console.log('Login failed', error);
      this.handleLoginError(error);
      if (mode !== LoginMode.MPIN) this.showMPINScreen();
    } finally {
      this.as.hideLoader(uniqueLoaderId);
    }
  }
  showMPINScreen() {
    this.router.navigate(['/enter-mpin']);
  }

  generateSessionID = () => {
    return this.apiService.IDGenerator();
  };
  // validateMPIN(mpindata: any) {}
  closeSessionPopup() {
    this.bsModal.hide();
    window.sessionStorage.clear();
    // this.resetForms()
    // ref.generateRandomNum();
    // ref.loginform.controls['captcha'].reset()
  }

  getToken() {
    this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).subscribe((token: any) => {
      let lastUnderscoreIndex = token.token.lastIndexOf('_');
      let encryptedToken;
      let datePart;
      if (lastUnderscoreIndex !== -1) {
        encryptedToken = token.token.substring(0, lastUnderscoreIndex);
        datePart = token.token.substring(lastUnderscoreIndex + 1);
      }

      let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);

      console.log(dtpr);

      let tkn: any = sessionStorage.setItem('token', encryptedToken);
      let dtp: any = sessionStorage.setItem('datePart', datePart);

      this.apiService.setToken(tkn);
      this.apiService.setDateTime(dtp);
    });
  }
  async signOutAllSession() {
    var ref: any = this;
    // var tempinitialObj: any = localStorage.getItem('logDetails') || null
    var tempinitialObj: any = this.sessionStorageService.getLoginDetails();
    var initialObj = JSON.parse(tempinitialObj);
    // var tempMpinUserData: any = localStorage.getItem('userData') || null
    var tempMpinUserData: any = this.sessionStorageService.getUserData();
    var mpinUserData = JSON.parse(tempMpinUserData);
    let mode: any = sessionStorage.getItem('mode');
    mode = JSON.parse(mode);
    let loginBy = sessionStorage.getItem('loginBy');
    let type = 'Policy';
    let data: any;
    if (mode.mode == 'M') {
      data = {
        loginBy: loginBy,
        uniqueid: mpinUserData.Table[0].UniqueID,
        type: mode.type,
        mode: mode.mode,
      };
    } else {
      data = {
        loginBy: loginBy,
        uniqueid: initialObj.Table[0].UniqueID,
        type: mode.type,
        mode: mode.mode,
      };
    }
    const { value } = await Preferences.get({ key: 'UserInfo' });

    if (!value) {
      console.error('UserInfo missing');
      return;
    }

    const decrypted = this.encryptDecryptService.decryptUsingAES256(value);

    let response = JSON.parse(decrypted || '{}');

    if (typeof response === 'string') {
      response = JSON.parse(response);
    }

    const policyNumber = response?.Table?.[0]?.POLICYNUMBER;
    data = { ...data, loginBy: policyNumber };
    this.apiService.post(ENDPOINTS.AUTH.LOGOUT, data).subscribe(
      (newresponse: any) => {
        let newresult = this.cs.decryptKey(
          newresponse.response,
          environment.key,
          environment.iv,
        );
        let result = JSON.parse(newresult);
        let temp = result?.Table[0]?.Message;
        if (temp.toLowerCase() == 'success') {
          this.bsModal.hide();
          this.displayPopUpComponent.showPopUp(
            'You have successfully logged out from all sessions. Kindly log in again.',
          );
          window.sessionStorage.clear();
          this.getToken();
          // this.commonComponent?.refreshCaptcha();
          // this.resetForms();
          // $("#exampleModal").modal("show");
          // this.loginFlag = false;
          // this.router.navigateByUrl('');
          // this.searchFlag = false;
        } else {
          // $("#loader").modal("hide");
          this.bsModal.hide();
          this.displayPopUpComponent.showPopUp('Failed');
          //   this.toastr.error('Failed');
          // this.loginFlag = false;
          // this.router.navigateByUrl('');
          // this.searchFlag = false;
        }
      },
      (error: any) => {
        // $("#loader").modal("hide");
      },
    );
  }
  forgotMpin() {
    // sessionStorage.setItem('Forget', 'Forget');
    // this.router.navigate(['/set-mpin']);
    this.router.navigate(['/set-mpin'], {
      state: { type: 'forgot' },
    });
  }
}

export enum LoginMode {
  MPIN = 'MPIN',
  Biometric = 'Biometric',
  Fingerprint = 'Fingerprint',
}

export type BiometricString = 'FINGERPRINT' | 'FACEID' | 'BIOMETRIC';
