import { Component, HostListener, ViewChild } from '@angular/core';
import { GlobalConstantService } from './shared/services/global-constant/global-constant.service';
import { TokenGenerator } from './shared/utils/token-generator.util';
import { EndSessionService } from './shared/services/referashe_token/end-session.service';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { SessionStorageService } from './shared/services/web-storage/session-storage.service';
import { App } from '@capacitor/app';
import { NavMenuService } from './shared/services/nav-menu/nav-menu.service';
import { DisplayPopUpComponent } from './shared/global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from './shared/global-component/double-action-popup/double-action-popup.component';
import { StringConstantService } from './shared/app-string/string-constant.service';
import { DeviceService } from './shared/device.service';
import { LocalStorageService } from './shared/services/web-storage/local-storage.service';
import { Capacitor } from '@capacitor/core';
import { RootChecker } from "root-checker";
import { PrivacyScreen } from "@capacitor-community/privacy-screen";
import { AppUpdate, AppUpdateInfo } from '@capawesome/capacitor-app-update';
import { TapJacking } from "@capacitor-community/tap-jacking";
import { tamperProtection } from "@harshallcode/tamper-protection";
import { Preferences } from '@capacitor/preferences';
import { Toast } from "@capacitor/toast";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  showFooter = true;
  title = 'SmartCareRevamp';
  isPostLogin = false;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(DoubleActionPopupComponent)
  DoubleActionPopupComponent: DoubleActionPopupComponent;
   day: string = new Date().getDay().toString();
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private gc: GlobalConstantService,
    private tg: TokenGenerator,
    private ES: EndSessionService,
    private auth: SessionStorageService,
    private navMenuService: NavMenuService,
    private stringConstantService: StringConstantService,
    private deviceService: DeviceService,
    private localStorageService: LocalStorageService,
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isPostLogin = event.urlAfterRedirects.startsWith('/post');
      }
    });
  }

  ngOnInit(): void {
    if (!window.navigator.onLine) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.checkInternetConn,
      );
      return;
    }
    if (Capacitor.isNativePlatform()) {
      let lastTouchEnd = 0;

      document.addEventListener(
        'touchend',
        function (event) {
          const now = Date.now();

          if (now - lastTouchEnd <= 300) {
            event.preventDefault();
          }

          lastTouchEnd = now;
        },
        false,
      );
    }

    if (this.auth.getSessionID()) {
      this.ES.startSessionTimer();
    }
  }

   ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
      if (Capacitor.isNativePlatform()) {
      PrivacyScreen.enable();
      TapJacking.preventOverlays();
      this.checkUpdate();
      // let isDeveloperDevice = await this.simCardService.isDeveloperDevice();
      // if (!this.deviceService.isIOS() && !isDeveloperDevice) {
       if (!this.deviceService.isIOS()) {
        this.checkDeviceSecurity();
        this.checkIntegrity();
      }
    }
  }

  @HostListener('document:mousemove')
  @HostListener('document:keypress')
  @HostListener('document:scroll')
  @HostListener('document:touchstart')
  @HostListener('document:click')
  @HostListener('window:load')
  resetTimer() {
    if (!this.router.url.includes('/home') && this.auth.getSessionID()) {
      this.ES.resetTimer();
    }
  }
  initializeBackButton() {
    App.addListener('backButton', ({ canGoBack }) => {
      if (this.navMenuService.isRightNavOpen) {
        this.navMenuService.close();
        return;
      }
      if (canGoBack) {
        window.history.back(); // normal back navigation
      } else {
        sessionStorage.clear();
        App.exitApp(); // close app
      }
    });
  }

checkUpdate = async () => {
    const getCurrentAppVersion = async () => {
      const result: AppUpdateInfo = await AppUpdate.getAppUpdateInfo();
      if (Capacitor.getPlatform() === "android") {
        return Array.from(result.currentVersionCode!, Number);
      } else {
        return result.currentVersionName!.split(".").map(Number);
      }
    };
    const getAvailableAppVersion = async () => {
      const result: AppUpdateInfo = await AppUpdate.getAppUpdateInfo();
      if (Capacitor.getPlatform() === "android") {
        return Array.from(result.availableVersionCode!, Number);
      } else {
        return result.availableVersionName!.split(".").map(Number);
      }
    };

    //Start here
    try {
      let current = await getCurrentAppVersion();
      let latest = await getAvailableAppVersion();
      console.log(current);
      console.log(latest);
      let storeName = this.deviceService.isIOS()
        ? "App Store"
        : "Play Store";
      let savedDate = "";
      this.checkItem().then((val) => {
        savedDate = val!;
        if (savedDate != this.day) {
          if (Number(current.join("")) < Number(latest.join(""))) {
            if (latest[2] == 2) {
              this.forceUpdate();
            } else if (latest[2] == 6) {
              return;
            } else if (current[1] < latest[1] || current[0] < latest[0]) {
              this.optionalUpdate(storeName);
            }
          }
        }
      });
    } catch (error) {
      console.error(error);
    }
  };

  optionalUpdate = (storeName: string) => {
    this.DoubleActionPopupComponent.show = true;
    this.DoubleActionPopupComponent.popUpMsgg = `A New Version is Available on ${storeName}`;
    this.DoubleActionPopupComponent.action1 = "Update Now";
    this.DoubleActionPopupComponent.action2 = "Update Later";
    this.localStorageService.setItemInLocalStorage(this.day, "day");
    this.removeItem();
    this.setItem(this.day);
  };



  forceUpdate = () => {
    let storeName = this.deviceService.isIOS()
      ? "App Store"
      : "Play Store";
    this.displayPopUpComponent.buttonName = "Update Now";
    this.displayPopUpComponent.showPopUp(
      `A New Version is Available on ${storeName}`,
      this.forceOpenStore,
    );false
  };

  forceOpenStore = () => {
    AppUpdate.openAppStore();
    App.exitApp();
  };
   runIntegrity() {
    this.verifyPlayItegrity();
  }

  openDeveloperMode = () => {
    RootChecker.openDeveloperSetting();
    Toast.show({
      text: "Please turn off developer mode from your mobile settings.",
      duration: "long",
    });
    App.exitApp();
  };

  private setItem = async (item: any) => {
    await Preferences.set({
      key: "day",
      value: item,
    });
  };

  private checkItem = async () => {
    const { value } = await Preferences.get({ key: "day" });
    return value;
  };

  private removeItem = async () => {
    await Preferences.remove({ key: "day" });
  };

   private async checkDeviceSecurity(): Promise<void> {
    this.displayPopUpComponent.buttonName = "Click to Proceed";
    try {
      const [
        emulatorCheckResult,
        cpuArchResult,
        rootCheckResult,
        fridaCheckResult,
        developerModeResult,
        adbEnabledResult,
      ] = await Promise.all([
        RootChecker.isEmulatorPresent(),
        RootChecker.getCpuArchitecture(),
        RootChecker.checkRoot(),
        RootChecker.checkFridaPresence(),
        RootChecker.isDeveloperModeEnable(),
        RootChecker.isADBEnabled(),
      ]);

      if (
        developerModeResult.isEnabled ||
        adbEnabledResult.isADBEnabled ||
        fridaCheckResult.isFridaDetected
      ) {
        this.displayPopUpComponent.showPopUp(
          "Please turn off developer mode from your mobile settings.",
          this.openDeveloperMode,false
        );
      } else if (
        emulatorCheckResult.isEmulator ||
        ["x86_64", "x86", "i686"].includes(cpuArchResult.cpuArch)
      ) {
        this.displayPopUpComponent.showPopUp(
          "Your device is running on an emulator; Kindly run the device on an eligible device.",
          App.exitApp,false
        );
      } else if (rootCheckResult.isRooted) {
        this.displayPopUpComponent.showPopUp(
          "For security reasons, this app cannot be used on rooted devices.",
          App.exitApp,false
        );
        // } else {
        //   this.verifyPlayItegrity();
      }
    } catch (error) {
      console.error("An error occurred during security checks:", error);
      this.displayPopUpComponent.showPopUp(
        "An unexpected error occurred during security checks.",
        () => {
          console.log("User acknowledged the error.");
        },false
      );
    }
  }

  checkIntegrity = () => {
    // tamperProtection
    //   .verifySignatures({ playStoreMd5: environment.pm5 })
    //   .then((result) => {
    //     if (!result.isSigned) App.exitApp();
    //   });
  };
  async verifyPlayItegrity() {
    // try {
    //   if (!this.isDeviceLegit) {
    //     const result = await PlayIntegrity.requestIntegrityToken({
    //       nonce: "5a388e8e-09eb-4778-a242-ea663f3c7e5e",
    //       googleCloudProjectNumber: 0,
    //     });
    //     // this.token = result.token;
    //     const decryptIntegrityResult =
    //       this.playIntegrityService.decryptIntegrityToken(result.token);
    //     this.apiService.showLoader("jw", true);
    //     decryptIntegrityResult.subscribe((result: TokenPayloadExternal) => {
    //       this.apiService.hideLoader("jw");
    //       // const appIntegrity = result.appIntegrity.appRecognitionVerdict ?? "";
    //       const deviceIntegrity = result.deviceIntegrity
    //         .deviceRecognitionVerdict
    //         ? result.deviceIntegrity.deviceRecognitionVerdict
    //         : "";
    //       // const isAppLegit = appIntegrity === "PLAY_RECOGNIZED";
    //       const isDeviceLegit = deviceIntegrity.includes(
    //         "MEETS_DEVICE_INTEGRITY",
    //       );
    //       if (!isDeviceLegit) {
    //         this.displayPopUpComponent.showPopUp(
    //           "For security reasons, this app cannot be used on rooted devices.",
    //           App.exitApp,
    //         );
    //       }
    //       // else if (!isAppLegit) {
    //       //   this.displayPopUpComponent.showPopUp(
    //       //     "Please install SmartCare from Play Store Only.",
    //       //     App.exitApp,
    //       //   );
    //       // } else {
    //       //   alert(JSON.stringify(result.deviceIntegrity));
    //       //   alert(result.deviceIntegrity);
    //       // }
    //       // else {
    //       //   this.isDeviceLegit = true;
    //       // }
    //     });
    //   }
    // } catch (err) {
    //   this.displayPopUpComponent.showPopUp(
    //     this.stringConstantService.checkInternetConn,
    //     this.runIntegrity,
    //   );
    // }
  }


  // hiddenFooterRoutes = ['/loginpre', '/verify-otp','/','/update-pan','/update-email','/set-auto-debit','/pay-renewal','/payment-frequency','/payment-history','/fund-switch','/update-debit-date','deactivate-auto-pay'];
  // constructor(private gc: GlobalConstantService, private router: Router) {
  //   this.router.events.subscribe(event => {
  //     if (event instanceof NavigationEnd) {
  //       // Hide footer if current route is in the hiddenFooterRoutes array
  //       this.showFooter = !this.hiddenFooterRoutes.includes(this.router.url);
  //     }
  //   });
  // }
}
