import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class FundSwitchGlobalService {
  constructor() {}

  isPolicyAllowedForFS(policyType: any, policyStatus: any, policyno: any) {
    policyType = policyType.toLowerCase();
    policyStatus = policyStatus.toLowerCase();
    var productCode = policyno?.slice(0, 2);

    if (
      (policyType.includes("ulip") ||
        (policyType.includes("pension") &&
          productCode !== "1E" &&
          productCode !== "07")) &&
      (policyStatus == "in force" || policyStatus == "inforce")
    ) {
      return true;
    } else return false;
  }
}
