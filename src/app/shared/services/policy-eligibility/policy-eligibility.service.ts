import { Injectable } from "@angular/core";
import moment from "moment";
import { DateMethodsService } from "../date-methods/date-methods.service";
@Injectable({
  providedIn: "root",
})
export class PolicyEligibilityService {
  constructor(    private dateService:DateMethodsService,
  ) {
  }
  //New
  isAllowedForUlipFeatures(policyDetails: any, forfrequency: boolean = false) {
    const allowedProducts = forfrequency
      ? ["1C", "1H", "1K", "1Q", "2B", "2H", "2J", "2Y", "49", "50", "51", "53"]
      : ["1M", "27", "28", "38", "39", "54", "1H"];
    if (
      policyDetails.policyType?.toLowerCase() == "ulip" ||
      allowedProducts.includes(policyDetails.productCode)
    )
      return true;
    else return false;
  }

  isPolicyEligibleForBonus(policyDetails: any) {
    return policyDetails.policyType?.toLowerCase() == "traditional";
  }

  isPolicyEligibleForFV(policyDetails: any) {
    return this.isAllowedForUlipFeatures(policyDetails);
  }

  isPolicyEligibleForFrequencyChange(policyDetails: any) {
    return (
      this.isInforcePolicy(policyDetails.status) ||
      this.isTechLapseEligibleForModeChange(policyDetails) 
    );
  }

  isInforcePolicy(policyStatus: string) {
    let lowerCaseStatus = policyStatus?.toLowerCase();
    return (
      lowerCaseStatus.includes("inforce") ||
      lowerCaseStatus.includes("in force")
    );
  }

  isTechLapseEligibleForModeChange(policyData: any) {
    let allowedTechLapsePolicyTypes = new Array(
      "Traditional Money Back",
      "Traditional Endowment",
      "Traditional Traditional",
      "Traditional Variable Life Insurance",
      "Endowment Endowment",
      "Traditional Endowment Plan",
      "Traditional Whole Life",
    );
    const lowerCaseStatus = policyData.status.toLowerCase();
    const policySubType = policyData.policySubType;
    const preimumfup = policyData.fup;

    const policyType = `${policyData.policyType} ${policySubType}`;
    const fupDate = moment(policyData.fup, "MM/DD/YYYY");
    var today = moment();
    var dif = Math.abs(fupDate.diff(today, "days"));
    if (
      policyData.frequency.toLowerCase() == "yearly" &&
      policySubType !== undefined &&
      policySubType !== null &&
      policySubType?.trim() !== "" &&
      allowedTechLapsePolicyTypes.includes(policyType) &&
      (lowerCaseStatus.includes("technical lapse") ||
        lowerCaseStatus.includes("tech lapse"))
    )
      return true;
    else if (
      this.isUlipPolicy(policyData) &&
      lowerCaseStatus.includes("lapse surrendered reinvested auto") &&
      dif < 180 &&
      this.isAllowedForUlipFeatures(policyData, true)
    ) {
      return true;
    } else return false;
  }

  isUlipPolicy(policyDetails: any) {
    return policyDetails.policySubType.toLowerCase() == "ulip";
  }

  isEligibleForUnitStatement(policyDetails: any) {
    return this.isUlipPolicy(policyDetails);
  }
}
