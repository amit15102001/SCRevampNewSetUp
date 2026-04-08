import { Component, ElementRef, Input, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Component({
  selector: 'app-verify-otp',
  standalone: false,
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.scss',
})
export class VerifyOtpComponent {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  @Input() personData: any;
  @Input() otp: string = '';
  frontendPK = "";
  k = "3142";
  pk = "5495";
  otpArray = new Array(5);


  constructor(private router: Router, private apiService: ApiServiceService,
    private encryptDecryptService: EncryptionService,
    private sessionStorageService: SessionStorageService
  ) { }

  ngOnInit(): void {
    console.log(this.personData, 'personData')
  }
  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  validateOTPLogin = () => {
    ;
    // var OTP = this.otpInputComponent.otp.value!;
    // var mobile = this.loginForm.value.mobileOrEmail;
    // if (!this.validateCapcha()) return;
    // const loginData = this.getLoginData();
    const type = "p";
    this.goHome()
    // this.apiService
    //   .validateOTPAndProceed(this.personData.otp, this.personData.policy, type)
    //   .subscribe((response: any) => {
    //     this.goHome();
    //     response = Object.values(response)[0];
    //     if (typeof response == "string") {
    //       const errCode = this.verifyAuthKey(response, "O");
    //     } else {
    //       response = response?.PolicyDetails?.ScreenData;
    //       const errCode: any = this.verifyAuthKey(response.ErrCode, "O");
    //       if (errCode === false) {

    //       }
    //       // this.displayPopUp.showPopUp(
    //       //   this.stringService.loginErr.notAuthUser,
    //       // );
    //       else {
    //         if (response != undefined) {
    //           if (errCode == 0) {
    //             var custIdArr = response.ErrorMsg.split("|");
    //             if (custIdArr.length > 1) {
    //               // this.displayPopUp.showPopUp(
    //               //   this.stringService.loginErr.multipleClientsLinkedMsg,
    //               // );
    //               // this.loginForm.controls.mobileOrEmail.patchValue("");
    //               // this.isMultipleClientIdFound = true;
    //               // this.isOTPSent = false;
    //               // this.isOTPVerified = false;
    //               return;
    //             }
    //             this.sessionStorageService.setSessionId(
    //               this.generateSessionID(),
    //             );
    //             this.sessionStorageService.setCustomerID(response.ErrorMsg);
    //             this.sessionStorageService.setCustomerMobile(
    //               this.personData.mobile!,
    //             );
    //             this.sessionStorageService.setAuthData(
    //               "O",
    //               this.personData.mobile,
    //               this.personData.otp,
    //             );
    //             // this.saveWAGTM(this.personData.mobile);

    //             this.router.navigate(['/post']);
    //           } else {
    //             // this.generateCaptcha();
    //             // if (errCode == undefined)
    //             //   this.displayPopUp.showPopUp(
    //             //     this.stringService.loginErr.notAuthUser,
    //             //   );
    //             // else if (errCode == 1)
    //             //   this.displayPopUp.showPopUp(
    //             //     this.stringService.loginErr.invalidCreds1,
    //             //   );
    //             // else if (errCode == 2)
    //             //   this.displayPopUp.showPopUp(
    //             //     this.stringService.loginErr.invalidCreds2,
    //             //   );
    //             // else if (errCode >= 3)
    //             //   this.displayPopUp.showPopUp(
    //             //     this.stringService.loginErr.invalidCreds3,
    //             //   );
    //             // else
    //             //   this.displayPopUp.showPopUp(
    //             //     this.stringService.loginErr.noServer,
    //             //   );
    //             return;
    //           }
    //         } else {
    //           // this.generateCaptcha();
    //           // this.displayPopUp.showPopUp(
    //           //   this.stringService.loginErr.invalidCreds1,
    //           // );
    //         }
    //       }
    //     }
    //   });
  };

  goHome() {
    // this.router.navigate(['setup-mpin']);
    if (this.personData.mpin) {
      this.router.navigate(['setup-mpin']);

    } else {
      this.router.navigate(['/post/home']);


    }
  }

  generateSessionID = () => {
    this.apiService.IDGenerator();
    return this.apiService.generate!();
  };

  verifyAuthKey = (serverPK: any, loginType: any) => {
    var serverPKs = new Array();
    var serverPKsStr = localStorage.getItem("serverPKs");

    if (
      serverPKsStr == undefined ||
      serverPKsStr == null ||
      serverPKsStr == "null" ||
      serverPKsStr?.trim() == ""
    ) {
      serverPKs = new Array();
    } else {
      serverPKs = JSON.parse(serverPKsStr);
    }

    if (loginType === "U" && serverPKs.includes(serverPK.ErrCode)) {
      return false;
    } else if (serverPKs.includes(serverPK)) {
      return false;
    }
    if (serverPK.length == 30 && loginType != "U") {
      if (loginType === "M") {
        if (
          this.encryptDecryptService.decryptData(this.frontendPK, this.pk) ==
          this.encryptDecryptService.decryptData(
            this.encryptDecryptService.encryptData(
              serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19],
              this.pk,
            ),
            this.pk,
          )
        ) {
          serverPKs.push(
            typeof serverPK == "object" ? serverPK.ErrCode : serverPK,
          );
          localStorage.setItem("serverPKs", JSON.stringify(serverPKs));
          return 0; //3142
        } else {
          if (
            serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19] ==
            "7586"
          ) {
            return 1;
          } else if (
            serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19] ==
            "5364"
          ) {
            return 3;
          } else if (
            serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19] ==
            "6475"
          ) {
            return 2;
          } else if (
            serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19] ==
            "9073"
          ) {
            return 4;
          }
        }
      } else if (loginType === "O") {
        if (
          this.encryptDecryptService.decryptData(this.frontendPK, this.pk) ==
          this.encryptDecryptService.decryptData(
            this.encryptDecryptService.encryptData(
              serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19],
              this.pk,
            ),
            this.pk,
          )
        ) {
          serverPKs.push(
            typeof serverPK == "object" ? serverPK.ErrCode : serverPK,
          );
          localStorage.setItem("serverPKs", JSON.stringify(serverPKs));
          return 0; //3142
        } else if (
          serverPK[4] + serverPK[9] + serverPK[14] + serverPK[19] ==
          "5364"
        ) {
          return 1;
        } else return "";
      }
    } else if (loginType === "U") {
      if (
        serverPK.ErrCode == undefined &&
        serverPK?.USER_ID !== undefined &&
        serverPK.PR_PERSON_ID !== undefined &&
        serverPK.PR_MOBILE !== undefined &&
        serverPK.PR_FIRST_NM !== undefined
      ) {
        localStorage.setItem("serverPKs", JSON.stringify(serverPKs));
        return 0; //data
      } else {
        if (
          serverPK.ErrCode[4] +
          serverPK.ErrCode[9] +
          serverPK.ErrCode[14] +
          serverPK.ErrCode[19] ==
          "7586" &&
          serverPK.ErrCode.length == 30
        ) {
          return 1;
        } else if (
          serverPK.ErrCode[4] +
          serverPK.ErrCode[9] +
          serverPK.ErrCode[14] +
          serverPK.ErrCode[19] ==
          "5364" &&
          serverPK.ErrCode.length == 30
        ) {
          return 3;
        } else if (
          serverPK.ErrCode[4] +
          serverPK.ErrCode[9] +
          serverPK.ErrCode[14] +
          serverPK.ErrCode[19] ==
          "6475" &&
          serverPK.ErrCode.length == 30
        ) {
          return 2;
        }
      }
    } else {
      return false;
    }
    return;
  };

}
