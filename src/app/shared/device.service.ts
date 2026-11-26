// import { Injectable } from '@angular/core';
// import { v4 as uuidv4 } from 'uuid';
// import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
// import { Device } from '@awesome-cordova-plugins/device/ngx';
// // import { Platform } from '@ionic/angular';
// import { Capacitor } from '@capacitor/core';
// import { AppUpdate, AppUpdateInfo } from '@capawesome/capacitor-app-update';
// import { SafeArea } from 'capacitor-plugin-safe-area';


// @Injectable({
//   providedIn: 'root',
// })
// export class DeviceService {
//   private DEVICE_KEY = 'device_uuid';

//   constructor(private device: Device) {}

//   async getUUID(): Promise<string> {
//     try {
//       const stored = await SecureStoragePlugin.get({ key: this.DEVICE_KEY });

//       if (stored.value) {
//         return stored.value;
//       }
//     } catch (err) {}

//     const newUUID = uuidv4();

//     await SecureStoragePlugin.set({
//       key: this.DEVICE_KEY,
//       value: newUUID,
//     });

//     return newUUID;
//   }

//   async getDevicePlatformId(): Promise<string | null> {
//     const platform = Capacitor.getPlatform();
//     if (platform === 'android') {
//       try {
//         return this.device.uuid;
//       } catch {
//         return null;
//       }
//     } else if (platform === 'ios') {
//       try {
//         return this.device.uuid;
//       } catch {
//         return null;
//       }
//     }

//     return null;
//   }

//   async getDeviceFingerprint(): Promise<any> {
//     const uuid = await this.getUUID();
//     const platformId = await this.getDevicePlatformId();

//     return {
//       uuid,
//       platformId,
//       model: this.device.model,
//       platform: this.device.platform,
//       version: this.device.version,
//       manufacturer: this.device.manufacturer,
//       appVersion: '1.0.0',
//     };
//   }

//   async getAppVersion(): Promise<string> {
//     try {
//       const result: AppUpdateInfo = await AppUpdate.getAppUpdateInfo();

//       // Prefer versionName (1.2.3) over versionCode (10203)
//       return (
//         result.currentVersionName ||
//         result.currentVersionCode?.toString() ||
//         'unknown'
//       );
//     } catch (err) {
//       console.warn('Error fetching app version', err);
//       return 'unknown';
//     }
//   }


//   isIOS() {
//     return (
//       [
//         'iPad Simulator',
//         'iPhone Simulator',
//         'iPod Simulator',
//         'iPad',
//         'iPhone',
//         'iPod',
//       ].includes(navigator.platform) ||
//       // iPad on iOS 13 detection
//       (navigator.userAgent.includes('Mac') && 'ontouchend' in document)
//     );
//   }

//   getAnchorTarget() {
//     // load links in self tab in IOS device, else in new tab
//     return this.isIOS() ? '_self' : '_blank';
//   }

//   getDeviceType() {
//     if (screen.width < 768) {
//       return 'mobile';
//     } else if (screen.width >= 768 && screen.width < 992) {
//       return 'tablet';
//     } else {
//       return 'laptop or desktop';
//     }
//   }
// }

import { Injectable } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
import { AppUpdate, AppUpdateInfo } from '@capawesome/capacitor-app-update';
import { Device } from '@capacitor/device';

import { SafeArea } from 'capacitor-plugin-safe-area';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class DeviceService {
  private DEVICE_KEY = 'device_uuid';
   private closeMenuSource = new Subject<void>();
  closeMenu$ = this.closeMenuSource.asObservable();

  constructor() {}

   triggerCloseMenu() {
    this.closeMenuSource.next();
  }

  async getUUID(): Promise<string> {
    try {
      const stored = await SecureStoragePlugin.get({ key: this.DEVICE_KEY });

      if (stored.value) {
        return stored.value;
      }
    } catch (err) {}

    const newUUID = uuidv4();

    await SecureStoragePlugin.set({
      key: this.DEVICE_KEY,
      value: newUUID,
    });

    return newUUID;
  }
    async getDevicePlatformId(): Promise<string | null> {
    try {
      const id = await Device.getId();
      return id.identifier;
    } catch {
      return null;
    }
  }
    async getDeviceFingerprint(): Promise<any> {
    const uuid = await this.getUUID();
    const platformId = await this.getDevicePlatformId();
    const info = await Device.getInfo();
    const appVersion = await this.getAppVersion();

    return {
      uuid,
      platformId,
      model: info.model,
      platform: info.platform,
      version: info.osVersion,
      manufacturer: info.manufacturer,
      appVersion,
    };
  }


  async getAppVersion(): Promise<string> {
    try {
      const result: AppUpdateInfo = await AppUpdate.getAppUpdateInfo();

      // Prefer versionName (1.2.3) over versionCode (10203)
      return (
        result.currentVersionName ||
        result.currentVersionCode?.toString() ||
        'unknown'
      );
    } catch (err) {
      console.warn('Error fetching app version', err);
      return 'unknown';
    }
  }


  isIOS() {
    return (
      [
        'iPad Simulator',
        'iPhone Simulator',
        'iPod Simulator',
        'iPad',
        'iPhone',
        'iPod',
      ].includes(navigator.platform) ||
      // iPad on iOS 13 detection
      (navigator.userAgent.includes('Mac') && 'ontouchend' in document)
    );
  }

  getAnchorTarget() {
    // load links in self tab in IOS device, else in new tab
    return this.isIOS() ? '_self' : '_blank';
  }

  getDeviceType() {
    if (screen.width < 768) {
      return 'mobile';
    } else if (screen.width >= 768 && screen.width < 992) {
      return 'tablet';
    } else {
      return 'laptop or desktop';
    }
  }
}