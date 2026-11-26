import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { NavMenuService } from '../../services/nav-menu/nav-menu.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { Router } from '@angular/router';
import { CryptoService } from '../../services/cypto-service/crypto.service';
import { ENDPOINTS } from '../../utils/endpoints';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';
import { environment } from '../../../../environments/environment';
import { finalize, switchMap, tap } from 'rxjs';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { BiometryType } from '@capgo/capacitor-native-biometric';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import moment from 'moment';
import { BiomatricService } from '../../services/biomatric.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { MpinService } from '../../services/mpin.service';
import { Capacitor } from '@capacitor/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-right-nav',
  standalone: false,
  templateUrl: './right-nav.component.html',
  styleUrl: './right-nav.component.scss',
})
export class RightNavComponent {
  isOpen = false;
  userDetail: any;
  userName: any;
  initials: any;
  customerMobile: any;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  biometricEnabled = false;
  isMobileDevice: boolean = false;
  biometricOtpHide:boolean=false;
  constructor(
    private router: Router,
    private as: ApiServiceService,
    private cs: CryptoService,
    private navmenu: NavMenuService,
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private biometricService: BiomatricService,
    private encryptDecryptService: EncryptionService,
    private mpinService: MpinService,
    private location: Location,
  ) {
    this.navmenu.rightNav$.subscribe((state) => {
      this.isOpen = state;
    });
    this.navmenu.user$.subscribe((user) => {
      if (user) {
        this.userDetail = user;
        this.userName = user?.Table[0]?.PR_FULL_NM || '';
        this.setInitials(this.userName);
      }
    });
  }

  setInitials(name: string) {
    if (!name) return;

    const nameParts = name.trim().split(/\s+/);
    this.initials =
      nameParts.length === 1
        ? nameParts[0][0].toUpperCase()
        : (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
  }

  ngOnInit() {
    // const userData = localStorage.getItem('userData');
    const userData = this.sessionStorageService.getUserData();
    if (userData) {
      this.navmenu.setUser(JSON.parse(userData));
    }
    // if (Capacitor.isNativePlatform()) {
    //   this.isMobileDevice = true;
    //   this.checkAuth();
    // }
    // this.checkAuth();
    this.biometricService.biometricState.subscribe((value) => {
      this.biometricEnabled = value;
    });
    this.biometricService.biomatricHideForOTP.subscribe((value) => {
      // window.alert(value);
      this.biometricOtpHide = value;
      if (Capacitor.isNativePlatform()) {
      if (this.biometricOtpHide) {
        this.isMobileDevice = true;
        this.checkAuth();
      }
    }
    });

    this.location.subscribe(() => {
      if (this.isOpen) {
        this.close();
      }
    });
  }

  close() {
    this.navmenu.close();
  }

  navigateToPersonalDetails() {
    this.navmenu.close();
    this.router.navigate(['post/personal-details']);
  }
  navigateToNominee() {
    this.navmenu.close();
    this.router.navigate(['post/nominee-details']);
  }

  // logout() {
  //   const uniqueLoaderId = String(Math.random());
  //   this.as.showLoader(uniqueLoaderId);

  //   let loginBy = sessionStorage.getItem('loginBy');
  //   let mode: any = JSON.parse(sessionStorage.getItem('mode') || '{}');

  //   let data = {
  //     loginBy: loginBy,
  //     uniqueid: this.userDetail.UniqueTable[0].Unique_ID,
  //     type: mode.type,
  //     mode: mode.mode
  //   };

  //   this.getToken()
  //     .pipe(
  //       switchMap(() => this.as.post(ENDPOINTS.AUTH.LOGOUT, data))
  //     )
  //     .subscribe({
  //       next: (res) => {
  //         this.as.hideLoader(uniqueLoaderId);
  //         this.close();
  //         this.router.navigate(['']);
  //         localStorage.clear();
  //         sessionStorage.clear();
  //       },
  //       error: (err) => {
  //         this.as.hideLoader(uniqueLoaderId);
  //         console.log(err);
  //         let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
  //         // this.displayPopUpComponent.showPopUp(msg);
  //         this.router.navigate(['']);
  //         localStorage.clear();
  //         sessionStorage.clear();
  //       }
  //     });
  // }

  // getToken() {
  //   return this.as.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken;
  //       let datePart;

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.as.setToken(encryptedToken);
  //       this.as.setDateTime(datePart);
  //     })
  //   );
  // }

  // logout() {
  //   const uniqueLoaderId = String(Math.random());
  //   this.as.showLoader(uniqueLoaderId);
  //   let loginBy = sessionStorage.getItem('loginBy');
  //   let mode: any = sessionStorage.getItem('mode');
  //   mode = JSON.parse(mode);
  //   let data = {
  //     loginBy: loginBy,
  //     uniqueid: this.userDetail.UniqueTable[0].Unique_ID,
  //     type: mode.type,
  //     mode: mode.mode
  //   }
  //   this.getToken()
  //   setTimeout(() => {
  //     this.as.post(ENDPOINTS.AUTH.LOGOUT, data).subscribe({
  //     next: (res) => {
  //       this.as.hideLoader(uniqueLoaderId);
  //       this.close();
  //       this.router.navigate(['']);
  //       localStorage.clear();
  //       sessionStorage.clear();

  //     },
  //     error: (err) => {
  //       console.log(err);
  //       let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
  //       this.displayPopUpComponent.showPopUp(msg);
  //     },
  //     complete: () => {

  //     }
  //   })
  //   }, 2000);

  // }

  logout() {
    this.customerMobile = this.sessionStorageService.getCustomerMobile();
    let loginBy = sessionStorage.getItem('loginBy');
    let mode: any = sessionStorage.getItem('mode');
    mode = JSON.parse(mode);
    // let userDetails: any = localStorage.getItem('userData');
    let userDetails: any = this.sessionStorageService.getUserData();
    console.log(userDetails);
    userDetails = JSON.parse(userDetails);
    let data = {
      loginBy: loginBy,
      uniqueid: userDetails.UniqueTable[0].Unique_ID,
      type: mode.type,
      mode: mode.mode,
    };
    const uniqueLoaderId = String(Math.random());
    this.as.showLoader(uniqueLoaderId);
    // this.as.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
    //   tap((token: any) => {
    //     let lastUnderscoreIndex = token.token.lastIndexOf('_');
    //     let encryptedToken = '';
    //     let datePart = '';

    //     if (lastUnderscoreIndex !== -1) {
    //       encryptedToken = token.token.substring(0, lastUnderscoreIndex);
    //       datePart = token.token.substring(lastUnderscoreIndex + 1);
    //     }

    //     let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
    //     console.log(dtpr);
    //     sessionStorage.setItem('token', encryptedToken);
    //     sessionStorage.setItem('datePart', datePart);
    //     this.as.setToken(encryptedToken);
    //     this.as.setDateTime(datePart);
    //   }),
    // switchMap(() => this.as.post(ENDPOINTS.AUTH.LOGOUT, data)),
    // finalize(() => {
    //   this.as.hideLoader(uniqueLoaderId);
    // })
    this.as.post(ENDPOINTS.AUTH.LOGOUT, data).subscribe({
      next: (res) => {
        this.as.hideLoader(uniqueLoaderId);
        this.apiService.isFeedBackShow = true;
        this.apiService.loggedoutCustomerMobile = this.customerMobile;
        this.close();
        this.router.navigate(['']);
        // localStorage.clear();
        sessionStorage.clear();
      },
      error: (err) => {
        this.as.hideLoader(uniqueLoaderId);
        this.close();
        this.router.navigate(['']);
        localStorage.clear();
        sessionStorage.clear();
        console.log(err);
        let msg = this.cs.decryptKey(
          err.error.text,
          environment.key,
          environment.iv,
        );
        this.displayPopUpComponent.showPopUp(msg);
      },
      complete: () => {},
    });
  }

  navigateToReferFriend() {
    this.navmenu.close();
    this.router.navigate(['post/refer-friend']);
  }

  navigateToChangeMPIN() {
    this.navmenu.close();
    this.router.navigate(['post/change-mpin']);
  }

  navigateToQueryandComplaint() {
    this.navmenu.close();
    this.router.navigate(['post/queries-and-complaints']);
  }
  // getToken() {

  //   this.as.post(ENDPOINTS.AUTH.TOKEN, null).subscribe((token: any) => {
  //     let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //     let encryptedToken;
  //     let datePart;
  //     if (lastUnderscoreIndex !== -1) {
  //       encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //       datePart = token.token.substring(lastUnderscoreIndex + 1);
  //     }

  //     let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);

  //     console.log(dtpr);

  //     let tkn: any = sessionStorage.setItem('token', encryptedToken);
  //     let dtp: any = sessionStorage.setItem('datePart', datePart);

  //     this.as.setToken(tkn);
  //     this.as.setDateTime(dtp);
  //   })
  // }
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

      const strRequest = {
        deviceuuid: userData.deviceuuid || 'abcd',
        platformid: userData.platformid || 'abcd',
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
        // await this.autoLogin();
        this.biometricEnabled = true;
        return true;
      }

      return false;
    } catch (error) {
      console.error('CheckAuth error', error);
      return false;
    }
  }
  loading: boolean = false;
  // async toggleBiometric(event: any) {
  //   this.biometricEnabled = event.target.checked;
  //   console.log(this.biometricEnabled);
  //   if (this.biometricEnabled) {
  //     this.enableBiometric();
  //   } else {
  //     this.disableBiometric();
  //   }
  // }
  async toggleBiometric(event: any) {
    const checked = event.target.checked;

    if (checked) {
      const availability = await this.biometricService.isAvailable();

      if (!availability || !availability.isAvailable) {
        this.biometricEnabled = false;
        event.target.checked = false;

        this.displayPopUpComponent.showPopUp(
          'Biometric authentication is not available on this device or is disabled in device settings.',
        );
        return;
      }

      this.biometricEnabled = true;
      await this.enableBiometric();
    } else {
      this.biometricEnabled = false;
      await this.disableBiometric();
    }
  }
  // showBiometricModal: false;
  async enableBiometric() {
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
            // alert(parsed);
            this.displayPopUpComponent.showPopUp('Your Biometric enabled');
            await this.biometricService.enableBiometric(policyNumber, mpin);
            this.biometricService.biometricState.next(true);
            // this.router.navigate(['/mpin-success']);

            // sessionStorage.clear();
          } else if (message === 'Failed') {
            this.displayPopUpComponent.showPopUp('Biometric enabled failed');
          } else {
            this.displayPopUpComponent.showPopUp(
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
          } catch {}

          this.displayPopUpComponent.showPopUp(errorMsg);
        },
      });

    // alert("Biometric login enabled!");
  }
  getBiometricTypeString(biometryType: any): string {
    if (biometryType === BiometryType.FACE_ID || biometryType === 'face') {
      // alert(JSON.stringify(BiometryType.FACE_ID));
      return 'F';
    }

    if (
      biometryType === BiometryType.FINGERPRINT ||
      biometryType === 'fingerprint'
    ) {
      // alert(JSON.stringify(BiometryType.FINGERPRINT));
      return 'B';
    }

    return 'B';
  }
  async disableBiometric() {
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
            this.displayPopUpComponent.showPopUp('Your Bio matrics Disabled');
            await this.biometricService.enableBiometric(policyNumber, mpin);
            this.biometricService.biometricState.next(false);

            // this.router.navigate(['/mpin-success']);

            // sessionStorage.clear();
          } else if (message === 'Failed') {
            this.displayPopUpComponent.showPopUp('Bio matrics enabled failed');
          } else {
            this.displayPopUpComponent.showPopUp(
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
          } catch {}

          this.displayPopUpComponent.showPopUp(errorMsg);
        },
      });
    // this.showBiometricModal = false;
  }
}
