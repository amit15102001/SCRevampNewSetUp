import { Injectable } from '@angular/core';
import {
  BiometryType,
  NativeBiometric,
} from '@capgo/capacitor-native-biometric';
import { LoginMode } from '../../pre/pages/enter-mpin/enter-mpin.component';
import { EncryptionService } from './encryption/encryption.service';
import { SecureStorageService } from './secure-storage.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BiomatricService {
   private BIO_KEY = 'BIOMETRIC_ENABLED';
   biometricState = new BehaviorSubject<boolean>(false);
   biomatricHideForOTP = new BehaviorSubject<boolean>(false);

  constructor(
    private secureStorage: SecureStorageService,
    private encryptDecryptService: EncryptionService,
  ) {}

  async isAvailable() {
    // const result = await NativeBiometric.isAvailable();
    return await NativeBiometric.isAvailable();
  }

  async enableBiometric(username: string, password: string) {
    username = this.encryptDecryptService.encryptUsingAES256(username);
    password = this.encryptDecryptService.encryptUsingAES256(password);
    // Store credentials securely in OS keystore

    console.log('Original username:', username);
    console.log('Original password:', password);
    console.log(
      'Encrypted username:',
      this.encryptDecryptService.encryptUsingAES256(username),
    );
    console.log(
      'Encrypted password:',
      this.encryptDecryptService.encryptUsingAES256(password),
    );

    await NativeBiometric.setCredentials({
      username,
      password,
      server: 'secure-login',
    });


    // Store flag in secure storage
    await this.secureStorage.set(this.BIO_KEY, true);
  }

  async isBiometricEnabled(): Promise<boolean> {
    const enabled = await this.secureStorage.get(this.BIO_KEY);
    return enabled === true;
  }

  async biometricLogin() {
    await NativeBiometric.verifyIdentity({
      reason: 'Login using biometric',
      title: 'Biometric Login',
      subtitle: 'Authenticate to continue',
      maxAttempts: 3,
    });

    const credentials = await NativeBiometric.getCredentials({
      server: 'secure-login',
    });

    return credentials;
  }

  async disableBiometric() {
    await NativeBiometric.deleteCredentials({ server: 'secure-login' });
    await this.secureStorage.remove(this.BIO_KEY);
  }

  async getBiomatricAvailable() {
    const availability = await this.isAvailable();

    if (!availability?.isAvailable) {
      return null;
    }

    const loginMethod = this.getLoginMode(availability.biometryType);

    const biometricTypeStr = this.getBiometricTypeString(
      availability.biometryType,
    );

    return {
      availability,
      loginMethod,
      biometricTypeStr,
    };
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
}
