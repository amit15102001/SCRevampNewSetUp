import { Injectable } from "@angular/core";
import * as CryptoJS from "crypto-js";

@Injectable({
  providedIn: "root",
})
export class EncryptionService {
  constructor() { }

  Chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  private passphrase = "Sbilife@1234";

  decryptCIS(encryptedData: any) {
    var encryptedDataBytes = CryptoJS.enc.Base64.parse(encryptedData);
    var salt = CryptoJS.lib.WordArray.create(
      encryptedDataBytes.words.slice(0, 4),
    );
    var iv = CryptoJS.lib.WordArray.create(
      encryptedDataBytes.words.slice(4, 8),
    );
    var ciphertext = CryptoJS.lib.WordArray.create(
      encryptedDataBytes.words.slice(8),
    );
    var pass = "Sbilife@1234";
    var key = CryptoJS.PBKDF2(pass, salt, {
      keySize: 256 / 32,
      iterations: 100,
    });
    var cipherParams = CryptoJS.lib.CipherParams.create({
      ciphertext: ciphertext,
    });
    var decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC,
    });
    var decryptedMessage = decrypted
      .toString(CryptoJS.enc.Utf8)
      .replace(/^\?/, "");
    console.log("decryptedMessage", decryptedMessage);
    return decryptedMessage;
  }

  private key = "9nS7oR2p".split("")
    .map((c) => {
      const code = c.charCodeAt(0);
      if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        const base = code >= 97 ? 97 : 65;
        return String.fromCharCode(base + ((code - base + 13) % 26));
      }
      return c;
    })
    .join("");
  private iv = this.rot47("sc8wP;zg");

  encrypt4PinPassword(pin: string[]) {
    var result = "",
      resultPost = "";

    for (var i = 12; i > 0; --i) {
      if (i == 10) {
        resultPost += pin[2];
        result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
      } else if (i == 8) {
        result += pin[0];
        resultPost += this.Chars[Math.floor(Math.random() * this.Chars.length)];
      } else if (i == 5) {
        resultPost += pin[3];
        result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
      } else if (i == 3) {
        result += pin[1];
        resultPost += this.Chars[Math.floor(Math.random() * this.Chars.length)];
      } else {
        result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        resultPost += this.Chars[Math.floor(Math.random() * this.Chars.length)];
      }
    }
    result += resultPost;
    return result;
  }

  encrypt6PinPassword(pin: string | any[]) {
    var result = "",
      resultPost = "";
    if (pin.length == 4) {
      for (var i = 12; i > 0; --i) {
        if (i == 10) {
          resultPost += pin[2];
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 8) {
          result += pin[0];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 5) {
          resultPost += pin[3];
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 3) {
          result += pin[1];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else {
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        }
      }
      result += resultPost;
    } else {
      for (var i = 17; i > 0; --i) {
        if (i == 15) {
          resultPost += pin[3];
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 13) {
          result += pin[0];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 10) {
          resultPost += pin[4];
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 8) {
          result += pin[1];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 5) {
          resultPost += pin[5];
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else if (i == 3) {
          result += pin[2];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        } else {
          result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
          resultPost +=
            this.Chars[Math.floor(Math.random() * this.Chars.length)];
        }
      }
      result += resultPost;
    }
    return result;
  }

  encryptData(data: string, key: string) {
    return CryptoJS.AES.encrypt(data, key);
  }

  // decryptData(
  //   data: string | CryptoJS.lib.CipherParams,
  //   key: string | CryptoJS.lib.WordArray,
  // ): string {
  //   try {
  //     if (!data || !key) return '';

  //     const bytes = CryptoJS.AES.decrypt(data, key);
  //     return bytes.toString(CryptoJS.enc.Utf8) || '';
  //   } catch (error) {
  //     console.error('Decryption error:', error);
  //     return '';
  //   }
  // }

  decryptData(
    data: string | CryptoJS.lib.CipherParams,
    key: string | CryptoJS.lib.WordArray,
  ) {
    return CryptoJS.AES.decrypt(data, key).toString(CryptoJS.enc.Utf8);
  }

  encryptUsingAES256(text: any) {
    var encrypted = CryptoJS.AES.encrypt(
      CryptoJS.enc.Utf8.parse(text),
      CryptoJS.enc.Utf8.parse(this.key + this.iv),
      {
        keySize: 128 / 8,
        iv: CryptoJS.enc.Utf8.parse(this.key + this.iv),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      },
    );
    return encrypted.toString();
  }

  decryptUsingAES256(decString: any) {
    var decrypted = CryptoJS.AES.decrypt(
      decString,
      CryptoJS.enc.Utf8.parse(this.key + this.iv),
      {
        keySize: 128 / 8,
        iv: CryptoJS.enc.Utf8.parse(this.key + this.iv),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      },
    );
    return decrypted.toString(CryptoJS.enc.Utf8);
  }

  rot47(str: string) {
    return str
      .split("")
      .map((char) => {
        let charCode = char.charCodeAt(0);

        if (charCode >= 33 && charCode <= 126) {
          charCode = 33 + ((charCode - 33 + 47) % 94);
        }
        return String.fromCharCode(charCode);
      })
      .join("");
  }
}
