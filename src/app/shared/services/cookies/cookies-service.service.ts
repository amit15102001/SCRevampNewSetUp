import { Injectable } from "@angular/core";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class CookiesServiceService {
  constructor(
    private serviceListService: ServiceListService,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
  ) {}

  saveGTMCode(): Promise<string> {
    return new Promise((resolve) => {
      const getCookie = (cookieName: string) => {
        const cookie: { [key: string]: string } = {};
        document.cookie.split(";").forEach((el) => {
          const [key, value] = el.split("=");
          cookie[key.trim()] = value;
        });
        return cookie[cookieName];
      };

      const serviceName = this.serviceListService.apiNameList.GTMCode;
      const resultTag = serviceName + "Result";

      let custId = this.sessionStorageService.getCustomerId();
      let gaid = getCookie("lsGAID_v3") || "";
      let nvId = getCookie("_nv_uid");

      nvId = nvId?.split(".")?.[2] || "";

      if (nvId) {
        custId = `${custId}|${nvId}`;
      }

      // ✅ ALWAYS resolve on this path
      if (!gaid && !nvId) {
        resolve("1");
        return;
      }

      const requestBody = `
      <${serviceName} xmlns="http://tempuri.org/">
        <strGTMCode>${gaid}</strGTMCode>
        <strCustID>${custId}</strCustID>
        <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
      </${serviceName}>
    `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe({
          next: (response: any) => {
            resolve(response?.[resultTag] ?? "0");
          },
          error: () => {
            resolve("0"); // or reject(error) if you prefer
          }
        });
    });
  }
}
