import { Injectable } from "@angular/core";
import { EncryptionService } from "../encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class LocalStorageService {
  constructor(private encryptService: EncryptionService) {}

  getProfilePhotos() {
    const stringifiedPhotos = this.getItemFromLocalStorage("profilePhotos");
    if (
      stringifiedPhotos !== undefined &&
      stringifiedPhotos !== null &&
      stringifiedPhotos !== "undefined" &&
      stringifiedPhotos !== "null" &&
      stringifiedPhotos?.trim() !== ""
    ) {
      return stringifiedPhotos ? JSON.parse(stringifiedPhotos) : {};
    } else return {};
  }

  getLastLoginTimes() {
    let lastLoginTimes: any = this.getItemFromLocalStorage("lastLoginTimes");
    if (
      lastLoginTimes !== undefined &&
      lastLoginTimes !== null &&
      lastLoginTimes !== "null" &&
      lastLoginTimes?.trim() !== ""
    ) {
      lastLoginTimes = JSON.parse(lastLoginTimes);
    } else {
      lastLoginTimes = {};
    }
    return lastLoginTimes;
  }

  setLastLoginTimes(lastLoginTimes: any) {
    this.setItemInLocalStorage(
      "lastLoginTimes",
      JSON.stringify(lastLoginTimes),
    );
  }
  setLastNomineeUpdateTime(updatedNomineeObj: any) {
    updatedNomineeObj = JSON.stringify(updatedNomineeObj);
    this.setItemInLocalStorage("lastNomineeUpdateTimes", updatedNomineeObj);
  }

  getItemFromLocalStorage(key: string) {
    return localStorage.getItem(key);
  }

  setItemInLocalStorage(key: string, value: any) {
    localStorage.setItem(key, value);
  }

  clearAllLocalStorage() {
    localStorage.clear();
  }

  setLogData(loginData: any, encryptedPassword: any, type: any, method: any) {
    localStorage.setItem(
      "lgData",
      this.encryptService.encryptData(loginData, "session").toString(),
    );
    localStorage.setItem(
      "enPas",
      this.encryptService.encryptData(encryptedPassword, "session").toString(),
    );
    localStorage.setItem(
      "type",
      this.encryptService.encryptData(type, "session").toString(),
    );
    localStorage.setItem(
      "method",
      this.encryptService.encryptData(method, "session").toString(),
    );
  }

  getlgData() {
    var lgdata: any = localStorage.getItem("lgData");
    return this.encryptService.decryptData(lgdata, "session");
  }
  getenPas() {
    var lgdata: any = localStorage.getItem("enPas");
    return this.encryptService.decryptData(lgdata, "session");
  }
  getType() {
    var lgdata: any = localStorage.getItem("type");
    return this.encryptService.decryptData(lgdata, "session");
  }
  getlgMethod() {
    var lgdata: any = localStorage.getItem("method");
    return this.encryptService.decryptData(lgdata, "session");
  }
  removeLogData() {
    localStorage.removeItem("lgData");
    localStorage.removeItem("type");
    localStorage.removeItem("method");
    localStorage.removeItem("enpas");
  }

  getLastNomineeUpdateTimestamp(): string | null {
    let lastUpdateTimestamp = localStorage.getItem("lastNomineeUpdateTimes");

    if (
      lastUpdateTimestamp !== undefined &&
      lastUpdateTimestamp !== null &&
      lastUpdateTimestamp !== "null" &&
      lastUpdateTimestamp?.trim() !== ""
    ) {
      lastUpdateTimestamp = JSON.parse(lastUpdateTimestamp);
    } else {
      lastUpdateTimestamp = "";
    }
    return lastUpdateTimestamp;

    // return lastUpdateTimestamp ? parseInt(lastUpdateTimestamp, 10) : null;
  }
}
