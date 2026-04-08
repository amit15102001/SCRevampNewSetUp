import { Injectable } from '@angular/core';
import { EncryptionService } from './encryption/encryption.service';
import { SecureStorageService } from './secure-storage.service';

@Injectable({
  providedIn: 'root',
})
export class MpinService {
   private MPIN_KEY = 'USER_MPIN';

  constructor(
    private secureStorage: SecureStorageService,
    private encryptDecryptService: EncryptionService,
  ) {}

  async setMPIN(mpin: string) {
    const encrypted = this.encryptDecryptService.encryptUsingAES256(mpin);

    await this.secureStorage.set(this.MPIN_KEY, encrypted);
  }

  async getMPIN(): Promise<string | null> {
    const encrypted = await this.secureStorage.get(this.MPIN_KEY);
    if (!encrypted) return null;
    return this.encryptDecryptService.decryptUsingAES256(encrypted);
  }

  async verifyMPIN(mpin: string): Promise<boolean> {
    const stored = await this.getMPIN();
    return stored === mpin;
  }

  async removeMPIN() {
    await this.secureStorage.remove(this.MPIN_KEY);
  }
}
