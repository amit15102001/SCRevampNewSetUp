import { Injectable } from '@angular/core';
import  {AES, enc, mode, pad, lib } from "crypto-js"
@Injectable({
  providedIn: 'root',
})
export class CryptoService {
  
  // Encrypt plain text using AES
  encryptKey(plainText: any, key: string, iv: string): any {
    const keyUtf8 = enc.Utf8.parse(key);
    const ivUtf8 = enc.Utf8.parse(iv);
    let jsonString;
    if(typeof plainText == 'object') {
     jsonString = JSON.stringify(plainText);
    }else {
      jsonString = plainText;
    }
    const encrypted = AES.encrypt(jsonString, keyUtf8, {
      iv: ivUtf8,
      mode: mode.CBC,
      padding: pad.Pkcs7
    });

    return encrypted.toString(); // Base64
  }

  // Decrypt cipher text using AES
  decryptKey(cipherText: any, key: string, iv: string): string {
    const keyUtf8 = enc.Utf8.parse(key);
    const ivUtf8 = enc.Utf8.parse(iv);

    const decrypted = AES.decrypt(cipherText, keyUtf8, {
      iv: ivUtf8,
      mode: mode.CBC,
      padding: pad.Pkcs7
    });

    return decrypted.toString(enc.Utf8);
  }

  // Optional: helper function for zero IV (16-byte array of zeros)
  getZeroIV(): string {
    const zeroIV = lib.WordArray.create(new Array(16).fill(0));
    return enc.Utf8.stringify(zeroIV);
  }

  // Optional: quick test method
  testEncrypt(): void {
    const key = 'b14ca5898a4e4133bbce2ea2315a1916'; // Must be 16 bytes
    const iv = String.fromCharCode(...new Array(16).fill(0)); // 16 zero bytes

    const plainText = 'Hello From Angular';

    const encrypted = this.encryptKey(plainText, key, iv);
    console.log('Encrypted (Base64):', encrypted);

    const decrypted = this.decryptKey(encrypted, key, iv);
    console.log('Decrypted:', decrypted);
  }
  
}
