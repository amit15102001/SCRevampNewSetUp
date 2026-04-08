import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CampaignGroupCisSbService {
   constructor() {}
  private readonly pass = environment.eKey;
  decrypt(encryptedData: any): string {
    try {
      const encryptedDataBytes = CryptoJS.enc.Base64.parse(encryptedData);

      const salt = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(0, 4),
      );
      const iv = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(4, 8),
      );
      const ciphertext = CryptoJS.lib.WordArray.create(
        encryptedDataBytes.words.slice(8),
      );

      const key = CryptoJS.PBKDF2(this.pass, salt, {
        keySize: 256 / 32,
        iterations: 100,
      });

      const cipherParams = CryptoJS.lib.CipherParams.create({ ciphertext });

      const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
        iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC,
      });

      return decrypted.toString(CryptoJS.enc.Utf8).replace(/^\?/, "");
    } catch (err) {
      console.error("Decryption failed:", err);
      return "";
    }
  }
}
