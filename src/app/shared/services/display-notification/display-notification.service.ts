import { Injectable } from '@angular/core';
import { StringConstantService } from '../../app-string/string-constant.service';
import { SessionStorageService } from '../web-storage/session-storage.service';
import { LocalStorageService } from '../web-storage/local-storage.service';
import { FingerPrintService } from '../finger-print/finger-print.service';
import { RouteParamsService } from '../route-params/route-params.service';
import { SetAutoDebitService } from '../../common-component/set-auto-debit-details/set-auto-debit.service';
import { Router } from '@angular/router';
import { Capacitor } from "@capacitor/core";
import JSConfetti from "js-confetti";
import {
  NativeBiometric,
  AvailableResult,
} from "@capgo/capacitor-native-biometric";

@Injectable({
  providedIn: 'root',
})
export class DisplayNotificationService {

  constructor(
    private stringConstantService: StringConstantService,
    private sessionStorageService: SessionStorageService,
    private localStorageService: LocalStorageService,
    public router: Router,
    public fingerprintService: FingerPrintService,
    public routeParamsService: RouteParamsService,
    private setAutoDebitService: SetAutoDebitService,
  ) { }

  displayPopupArray: any = [];

  async displayNotificationsOnHome(onlinePolicies: any) {
    this.checkDOB();
    this.chechPinLength();
    this.checkPAN();
    this.chechEmail();
    // if (Capacitor.isNativePlatform()) await this.enableFingeprint();
    this.checkEmandate(onlinePolicies);
  }

  confitee: any;
  endConfitee = () => {
    clearInterval(this.confitee);
  };

  loadPar = () => {
    const jsConfetti = new JSConfetti();
    jsConfetti.addConfetti({
      confettiColors: [" #280071", "#530467", "#7F075C", "#AA0B52", "#d50e47"],
      confettiRadius: 6,
      confettiNumber: 50,
    });
  };
  checkDOB() {
    try {
      var dob = this.sessionStorageService.getCustomerDOB();
      var dobArr = dob?.split("-");
      var dobDate: any = dobArr?.[0];
      var dobMonth: any = dobArr?.[1];
      var todayDate = new Date().getDate();
      var todayMonth = Number(new Date().getMonth()) + 1;
      var lastLoginTimes: any = this.localStorageService.getLastLoginTimes();
      var lastTime =
        lastLoginTimes[this.sessionStorageService.getCustomerMobile()];
      if (
        lastTime !== undefined &&
        lastTime !== null &&
        lastTime !== "null" &&
        lastTime?.trim() !== ""
      ) {
        if (
          Number(dobDate) == Number(todayDate) &&
          Number(dobMonth) == Number(todayMonth) &&
          (Number(dobDate) != Number(new Date(lastTime).getDate()) ||
            Number(dobMonth) != Number(new Date(lastTime).getMonth() + 1))
        ) {
          this.loadPar();
          this.displayPopupArray.push({
            type: "Birthday",
            isSingleAction: true,
            data: this.stringConstantService.getBirthdayMsg(
              this.sessionStorageService.getHolderName(),
            ),
            closeAction: this.endConfitee,
          });
          this.confitee = setInterval(this.loadPar, 2000);
        }
      } else {
        if (dobDate == todayDate && dobMonth == todayMonth) {
          this.loadPar();
          this.displayPopupArray.push({
            type: "Birthday",
            isSingleAction: true,
            data: this.stringConstantService.getBirthdayMsg(
              this.sessionStorageService.getHolderName(),
            ),
            closeAction: this.endConfitee,
          });
          this.confitee = setInterval(this.loadPar, 2000);
        }
      }
    } catch (error) {
      alert(error);
    }
  }

  chechPinLength() {
    var pinLength = history.state.pinLength;
    if (pinLength == 4) {
      this.displayPopupArray.push({
        type: "pinLength",
        isSingleAction: true,
        data: "Your MPIN has been expired, Kindly set new 6 digit MPIN",
        closeAction: this.routeParamsService.redirectToChangeMpin,
      });
    }
  }

  checkPAN() {
    var pan = this.sessionStorageService.getCustomerPAN();
    if (pan == "" || pan == null || pan == undefined) {
      var popUpObj = {
        type: "PanCard",
        isSingleAction: false,
        data: "You have NOT Updated your PAN in your policy. Update now to avail hassle free services.",
        action1: "skip",
        action2: "Update PAN",
        closeAction: async () => {
          this.router.navigate(["/post/update-pan"]);
        },
      };
      this.displayPopupArray.push(popUpObj);
    }
  }
  chechEmail() {
    var userEmail = this.sessionStorageService.getCustomerEmail();
    if (userEmail == "" || userEmail == null || userEmail == undefined) {
      var popUpObj = {
        type: "Email",
        isSingleAction: false,
        data: "Please Register your Email .",
        action1: "skip",
        action2: "Register Email",
        closeAction: async () => {
          this.router.navigate(["/post/update-email"]);
        },
      };
      this.displayPopupArray.push(popUpObj);
    }
  }
  // async enableFingeprint() {
  //   var isMobileMatched = await this.fingerprintService
  //     .isSimcardMatched()
  //     .then((response) => {
  //       return response;
  //     });
  //   if (isMobileMatched) {
  //     var isAvailable = await NativeBiometric.isAvailable().then(
  //       (result: AvailableResult) => {
  //         return result.isAvailable;
  //       },
  //     );
  //     var logindata: any, encpass: any;
  //     var loginData: any = this.localStorageService.getlgData();
  //     var type: any = this.localStorageService.getType();
  //     if (isAvailable) {
  //       await this.fingerprintService
  //         .getCredentials()
  //         .then((credentials: any) => {
  //           if (credentials != "") {
  //             encpass = credentials?.password;
  //             logindata = JSON.parse(credentials?.username);
  //             if (type == "PolicyNo") {
  //               var policyList = this.sessionStorageService.getUserPolicies();
  //               var shouldCallpopup = true;
  //               policyList.forEach((policy: any) => {
  //                 if (policy.policyNumber == logindata.value) {
  //                   shouldCallpopup = false;
  //                 }
  //               });
  //               if (shouldCallpopup && !logindata?.isEnabled)
  //                 this.callPopup(loginData);
  //             } else if (!logindata?.isEnabled) this.callPopup(loginData);
  //           }
  //         })
  //         .finally(() => {
  //           localStorage.setItem("isLoggedinNow", "false");
  //         });
  //     }
  //   }
  // }

  // callPopup(userid: any) {
  //   var popUpObj = {
  //     type: "fingerPrint",
  //     isSingleAction: false,
  //     data:
  //       "For secure login please enable fingerprint authentication." +
  //       "Would you like to set fingerprint authentication for this " +
  //       userid +
  //       " ?",
  //     action1: "skip",
  //     action2: "Ok",
  //     closeAction: this.saveCreds,
  //   };
  //   this.displayPopupArray.push(popUpObj);
  // }

  // saveCreds = () => {
  //   this.fingerprintService.SaveCredentials(true).then((response: any) => {
  //     if (response) this.fingerprintService.isEnable_biometric = "true";
  //     else {
  //       this.displayPopupArray.push({
  //         type: "EnableSetting",
  //         isSingleAction: true,
  //         data: "Enable FingerPrint setting in your mobile to use this feature.",
  //       });
  //     }
  //   });
  // };

  checkEmandate(onlinePolicies: any) {
    if (onlinePolicies?.length > 0) {
      this.setAutoDebitService
        .getIsAlreadyEmandatePresent(onlinePolicies, "post")
        .then((emandatePresent: any) => {
          if (!emandatePresent) {
            this.displayPopupArray.push({
              type: "Emandate",
              isSingleAction: false,
              data: `We have noticed your E-mandate (Auto-Debit Facility) setup is pending
              "E-Mandate" will help in keeping your policy inforce even if you don't remember future premium payment dates.
              Setting up E-mandate is a real-time hassle-free & paperless process.`,
              action1: "skip",
              action2: "Proceed To Set up E-Mandate",
              closeAction: async () => {
                this.router.navigate(["/post/set-auto-pay"]);
              },
            });
          }
        });
    }
  }

}
