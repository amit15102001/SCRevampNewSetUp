import { Injectable } from "@angular/core";
import {
  AvailableResult,
  NativeBiometric,
} from "@capgo/capacitor-native-biometric";
import { LocalStorageService } from "../web-storage/local-storage.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { SimCardService } from "../sim-card/sim-card.service";
@Injectable({
  providedIn: "root",
})
export class FingerPrintService {
  constructor(
    private localStorageService: LocalStorageService,
    private sessionStrageService: SessionStorageService,
    private simCardService: SimCardService,
  ) {}

  isEnable_biometric: any;
  async SaveCredentials(enableFingerPrint: any) {
    return new Promise((resolve, reject) => {
      var loginData: any, pass: any, type: any, method: any;
      loginData = this.localStorageService.getlgData();
      pass = this.localStorageService.getenPas();
      type = this.localStorageService.getType();
      method = this.localStorageService.getlgMethod();
      this.getCredentials()
        .then((creds: any) => {
          if (creds != "") {
            pass = creds?.password;
            var logdata = JSON.parse(creds?.username);
            loginData = logdata?.value;
            type = logdata?.type;
            method = logdata?.userLoginType;
          }
        })
        .finally(() => {
          NativeBiometric.isAvailable().then((result: AvailableResult) => {
            const isAvailable = result.isAvailable;
            if (isAvailable) {
              NativeBiometric.setCredentials({
                username: JSON.stringify({
                  value: loginData,
                  type: type,
                  userLoginType: method,
                  isEnabled: enableFingerPrint,
                }),
                password: pass,
                server: "www.example.com",
              })
                .then((response) => {
                  resolve(true);
                })
                .finally(() => {
                  // this.localStorageService.removeLogData()
                });
            } else resolve(false);
          });
        });
    });
  }

  checkBiometric() {
    return new Promise((resolve, reject) => {
      NativeBiometric.isAvailable().then((result: AvailableResult) => {
        const isAvailable = result.isAvailable;

        if (isAvailable) {
          this.getCredentials()
            .then((credentials: any) => {
              if (credentials != "") {
                var logindata = JSON.parse(credentials?.username);
                resolve(logindata.isEnabled);
              } else resolve(false);
            })
            .catch((error) => {
              resolve(false);
            });
        } else resolve(false);
      });
    });
  }

  getFingerPrintCreds() {
    return new Promise((resolve, reject) => {
      NativeBiometric.isAvailable().then((result: AvailableResult) => {
        const isAvailable = result.isAvailable;
        var logindata: any, encpass: any;

        if (isAvailable) {
          // Get user's credentials
          NativeBiometric.verifyIdentity({
            reason: "For easy log in",
            title: "Log in",
            subtitle: "Login with fringerprint",
            // description: 'Maybe a description too?',
          })
            .then(() => {
              //     // Authentication successful
              this.getCredentials().then((creds: any) => {
                resolve(creds);
              });
            })
            .catch((err) => {
              //   // Failed to authenticate
              resolve("");
            });
        }
      });
    });
  }

  getCredentials() {
    return new Promise((resolve, reject) => {
      NativeBiometric.getCredentials({
        server: "www.example.com",
      })
        .then((credentials) => {
          resolve(credentials);
        })
        .catch(() => {
          resolve("");
        });
    });
  }

  isSimcardMatched() {
    return new Promise((resolve, reject) => {
      this.simCardService.getSimCardNumbers().then((mobile: any) => {
        mobile.filter((num: any) => {
          if (num.number == this.sessionStrageService.getCustomerMobile())
            resolve(true);
        });
        resolve(false);
      });
    });
  }
}
