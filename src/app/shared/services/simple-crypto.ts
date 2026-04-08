import * as CryptoJS from "crypto-js";

export class SimpleCrypto {
  base64_rawKey = "Y5PcVOGHPbISydPudrTMasbeZKvtjGGhpPhdno2IiXU=";
  parsedBase64Key = CryptoJS.enc.Base64.parse(this.base64_rawKey);

  /**
   * Plain text is encrypted with AES algorithm.
   *
   * @param text Plain text
   * @param key Key for encryption
   * @returns Encrypted text
   */
  encrypt(text: string, key: string) {
    const encrypted = CryptoJS.AES.encrypt(text, this.parsedBase64Key, {
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.ECB,
    });

    let binaryString = encrypted.ciphertext.toString().toUpperCase();

    //  binary to Base64 encoded string
    let encryptedText = btoa(binaryString);

    return encryptedText;
  }

  /**
   * Encrypted text is decrypted with AES algorithm.
   *
   * @param encryptedText Text to decrypt
   * @returns Plain text
   */
  decrypt(encryptedText: string) {
    // Decode Base64-encoded string
    let binaryString = atob(encryptedText);

    let encrypted = this.hexToBase64(binaryString);

    const decrypted = CryptoJS.AES.decrypt(encrypted, this.parsedBase64Key, {
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.ECB,
    });

    let text = decrypted.toString(CryptoJS.enc.Utf8);

    return text;
  }

  // ----------------------------------------------------------------------------------------------

  //Convert hex string to Base64
  /**
   *
   * @param hexstring
   * @returns
   */
  hexToBase64(hexstring: any) {
    return btoa(
      hexstring
        .match(/\w{2}/g)
        .map(function (a: any) {
          return String.fromCharCode(parseInt(a, 16));
        })
        .join(""),
    );
  }
}
