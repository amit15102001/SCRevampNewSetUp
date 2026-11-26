import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { finalize } from 'rxjs';
import moment from 'moment';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-setup-mpin',
  standalone: false,
  templateUrl: './setup-mpin.component.html',
  styleUrl: './setup-mpin.component.scss',
})
export class SetupMpinComponent {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChildren('otpInputnew') otpInputnew!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  otpArray = new Array(6);
  otpArraynew = new Array(6);
  mpinError: boolean = false;
  confirmError: boolean = false;
  respon: string;
  response: string;
  loading: boolean = false;

  constructor(
    private router: Router,
    private as: ApiServiceService,
    private cs: CryptoService,
    private stringConstantService: StringConstantService,
    private encryptDecryptService: EncryptionService,
  ) {}

  validateMPIN(): void {
    const mpin = this.getMPIN(this.otpInputs);
    const confirmMpin = this.getMPIN(this.otpInputnew);

    // Validate MPIN length
    if (mpin.length !== this.otpArray.length) {
      this.mpinError = true;
      this.confirmError = false;
      return;
    } else {
      this.mpinError = false;
    }

    // Validate match
    if (mpin !== confirmMpin) {
      this.confirmError = true;
      return;
    } else {
      this.confirmError = false;
    }
    let dob: any = sessionStorage.getItem('dob');
    const convertedDate = moment(dob.replace('DD-MMM-YYYY', true));
    let formattedDate: any = convertedDate.format('DDMMYY');
    if (confirmMpin === formattedDate) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.mpinNotDob,
      );
      return;
    }
    // All OK -> navigate
    this.navigatetompinsuccess();
  }

  // ----------------------
  // HELPER: JOIN INPUT VALUES
  // ----------------------
  getMPIN(list: QueryList<ElementRef>) {
    let pin = '';
    list.toArray().forEach((box) => {
      pin += box.nativeElement.value || '';
    });
    return pin;
  }

  // navigatetompinsuccess() {
  //   this.loading = true;
  //   let userDetail: any = sessionStorage.getItem('userDetail');
  //   let data = JSON.parse(userDetail);
  //   let dob = sessionStorage.getItem('dob');
  //   let initMpinData: any = sessionStorage.getItem('setMpinData');
  //   initMpinData = JSON.parse(initMpinData);
  //   console.log(initMpinData)
  //   let strRequest = {
  //     policyno: initMpinData.loginBy,
  //     dob: dob,
  //     customerid: data.Table[0].PL_PERSON_ID,
  //     mobileno: data.Table[0].PR_MOBILE,
  //     emailid: data.Table[0].PR_EMAIL,
  //     mpin: this.getMPIN(this.otpInputs)
  //   }
  //   console.log(strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.as.showLoader(uniqueLoaderId);
  //   this.as.post(ENDPOINTS.AUTH.SET_MPIN, strRequest)
  //     .pipe(
  //       finalize(() => {
  //         this.as.hideLoader(uniqueLoaderId);
  //         this.loading = false;
  //       })).subscribe({
  //         next: (res) => {
  //           this.response = this.cs.decryptKey(res.response, environment.key, environment.iv);
  //           console.log(this.response);
  //         },
  //         error: (err) => {
  //           this.displayPopUpComponent.showPopUp(
  //             err.error.Message
  //           );
  //           this.loading = false;
  //         },
  //         complete: () => {
  //           let data = JSON.parse(this.response);
  //           if (data == "" || data == undefined || data == null) {
  //             this.displayPopUpComponent.showPopUp(
  //               'No response'
  //             );
  //             this.loading = false;
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               data.Desc[0].StatusDesc
  //             );
  //             this.router.navigate(['/mpin-success']);
  //             sessionStorage.clear();
  //             localStorage.clear();
  //           }
  //         }
  //       })
  // }
  async navigatetompinsuccess() {
    this.loading = true;

    try {
      const { value } = await SecureStoragePlugin.get({ key: 'UserInfo' });

      if (!value) {
        console.error('UserInfo missing');
        this.displayPopUpComponent.showPopUp('User information not found');
        this.loading = false;
        return;
      }

      const decrypted = this.encryptDecryptService.decryptUsingAES256(value);
      let response = JSON.parse(decrypted || '{}');

      if (typeof response === 'string') {
        response = JSON.parse(response);
      }

      const userData = response;

      if (!userData?.policynumber) {
        this.displayPopUpComponent.showPopUp('Policy number missing');
        this.loading = false;
        return;
      }

      const dob = sessionStorage.getItem('dob');
      let initMpinData: any = sessionStorage.getItem('setMpinData');
      let flagData = sessionStorage.getItem('flag');
      initMpinData = JSON.parse(initMpinData);

      const mpin = this.getMPIN(this.otpInputs);
      /** API request payload (DECRYPTED FORMAT) **/
      let strRequest = {
        policynumber: userData?.policynumber || '',
        mobilenumber: userData?.mobilenumber || '',
        emailid: userData?.emailid || '',
        dob: dob,
        mpinno: mpin,
        deviceuuid: userData.deviceuuid,
        platform: userData?.platform || '',
        platformid: userData.platformid,
        modelno: userData?.modelno || '',
        manufacturer: userData?.manufacturer || '',
        osversion: userData?.osversion || '',
        appversion: userData?.appversion || '',
        type: 'M',
        flag: flagData || 'N',
      };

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
              this.displayPopUpComponent.showPopUp(statusDesc);
              const mpin = this.getMPIN(this.otpInputs);
              console.log(mpin);
              const encryptedPassword =
                this.encryptDecryptService.encryptUsingAES256(
                  JSON.stringify(mpin!),
                );
                await Preferences.set({
                key: 'mpin',
                value: 'true',
              }); 
              // console.log(this.generateSessionID());
              // this.sessionStorageService.setSessionId(this.generateSessionID());
              // console.log( this.sessionStorageService.setSessionId(this.generateSessionID()))
              await SecureStoragePlugin.set({
                key: 'PINVALUE',
                value: JSON.stringify(encryptedPassword),
              });
              this.router.navigate(['/mpin-success']);

              sessionStorage.clear();
            } else if (message === 'Failed') {
              this.displayPopUpComponent.showPopUp(
                'MPIN setup failed. Please try again.',
              );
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
    } catch (error) {
      console.error('MPIN setup error', error);
      this.displayPopUpComponent.showPopUp('Something went wrong');
    } finally {
      this.loading = false;
    }
  }
  // moveToNext(event: any, index: number) {
  //   const input = event.target;
  //   const value = input.value;
  //   input.value = input.value.replace(/[^0-9]/g, '');

  //   if (input.value && index < this.otpInputs.length - 1) {
  //     this.otpInputs.toArray()[index + 1].nativeElement.focus();
  //   }
  //   // Move to next input if value entered
  //   if (value && index < this.otpInputs.length - 1) {
  //     const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
  //     nextInput.focus();
  //   }

  //   // If user presses backspace on empty box → go back
  //   if (!value && index > 0) {
  //     const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
  //     previousInput.focus();
  //   }
  // }
  moveToNext(event: any, index: number) {
    const input = event.target as HTMLInputElement;

    // Keep only digits
    const cleanedValue = input.value.replace(/[^0-9]/g, '');
    input.value = cleanedValue;

    // 👉 Move forward ONLY if a digit exists
    if (cleanedValue && index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
      return;
    }

    // 👉 Move backward only if input is empty
    if (!cleanedValue && index > 0) {
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }
  }

  //   moveToNextnew(event: any, index: number) {
  //   const input = event.target;
  //   const value = input.value;

  //   // Move to next input if value entered
  //   if (value && index < this.otpInputnew.length - 1) {
  //     const nextInput = this.otpInputnew.toArray()[index + 1].nativeElement;
  //     nextInput.focus();
  //   }

  //   // If user presses backspace on empty box → go back
  //   if (!value && index > 0) {
  //     const previousInput = this.otpInputnew.toArray()[index - 1].nativeElement;
  //     previousInput.focus();
  //   }
  // }

  moveToNextnew(event: any, index: number) {
    const input = event.target as HTMLInputElement;

    // Keep only digits
    const cleanedValue = input.value.replace(/[^0-9]/g, '');
    input.value = cleanedValue;

    // 👉 Move forward if a digit is present (even if already present)
    if (cleanedValue && index < this.otpInputnew.length - 1) {
      this.otpInputnew.toArray()[index + 1].nativeElement.focus();
      return;
    }

    // 👉 Move backward on backspace when empty
    if (!cleanedValue && index > 0) {
      this.otpInputnew.toArray()[index - 1].nativeElement.focus();
    }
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

  onOtpInputNew(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputnew.length - 1) {
      this.otpInputnew.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDownNew(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace â†’ clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace â†’ move to previous box
        const prevInput = this.otpInputnew.toArray()[index - 1].nativeElement;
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
}
