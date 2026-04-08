import { Injectable } from "@angular/core";
import { Capacitor } from "@capacitor/core";
import { SafeArea } from "capacitor-plugin-safe-area";
@Injectable({
  providedIn: "root",
})
export class DeviceVerificationService {
  constructor() {}
  isIOS() {
    return (
      [
        "iPad Simulator",
        "iPhone Simulator",
        "iPod Simulator",
        "iPad",
        "iPhone",
        "iPod",
      ].includes(navigator.platform) ||
      // iPad on iOS 13 detection
      (navigator.userAgent.includes("Mac") && "ontouchend" in document)
    );
  }

  getAnchorTarget() {
    // load links in self tab in IOS device, else in new tab
    return this.isIOS() ? "_self" : "_blank";
  }

  getDeviceType() {
    if (screen.width < 768) {
      return "mobile";
    } else if (screen.width >= 768 && screen.width < 992) {
      return "tablet";
    } else {
      return "laptop or desktop";
    }
  }

  getStatusBarHeight() {
    if (this.isIOS() && Capacitor.isNativePlatform()) {
      return SafeArea.getStatusBarHeight();
    }
    return undefined;
  }
}
