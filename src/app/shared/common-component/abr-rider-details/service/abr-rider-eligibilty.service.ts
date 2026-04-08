import { Injectable } from '@angular/core';
import { AbrRiderDetailsService } from './abr-rider-details.service';
import { FundSwitchServiceService } from '../../fund-switch/fund-switch-service.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class AbrRiderEligibiltyService {
 constructor(
    private abrriderService: AbrRiderDetailsService,
    private fundSwitchServices: FundSwitchServiceService,
    private apiservice: ApiServiceService
  ) {}

  async getexisitingRider(): Promise<boolean> {
    try {
      const response: any = await this.abrriderService.getRiderDetails();
      const riderList = response?.Table || [];

      // Check if either rider exists
      const exists = riderList.some(
        (rider: any) =>
          rider.RIDERNAME === "Accelerated Total Permanent Disability Rider" ||
          rider.RIDERNAME === "Accidental Death Benefit"
      );

      return exists;
    } catch (error) {
      console.error("Error fetching rider details:", error);
      return false;
    }
  }

  async checkAssignee(policyNo: any, loginType: any): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        this.fundSwitchServices
          .checkAssignee(policyNo, loginType)
          .then((response:any) => {
            // check if assignee exsist
            if (response == "yes" || response == "YES") resolve(true);
            else resolve(false);
          });
      } catch (error) {
        console.error("Error fetching rider details:", error);
        resolve(false);
      }
    });
  }
  async checkSTPCondition(
    formdata: any,
    extraObject: any,
    isNstpSucFailed: boolean,
    isAbrRiderProposalValid: boolean,
    isAbrRiderProposalFailed: boolean,
    existRiderSumTotalObj: any,
    policyDetail: any,
  ): Promise<{ status: boolean; reasons: string[] }> {
    try {
      const insuranceHistory = formdata.insuranceHistory;
      const healthCondition = formdata.healthCondition;
      const hazardousActivity = formdata.hazardousActivity;
      const occupationalHazard = formdata.occupationalHazard;
      const nationality = formdata.nationality;
      const sumassuredADB = formdata.showADB ? formdata.sumAmounttext : 0;
      const sumassuredATPPD = formdata.showATPD
        ? formdata.sumAmountATPDtext
        : 0;
      const ADB = toNumber(sumassuredADB);
      const APPD = toNumber(sumassuredATPPD);
      const occupationCategory = formdata.occupationCategory;
      const isDefence = formdata.isDefence;
      const existingRider = await this.getexisitingRider();
      let holderNationChange = formdata.nationalityNew;
      let holderOccupationChange = formdata.occupationNew;
      const sumAssuredValidateAmount = 3000000;
 if (occupationCategory == policyDetail?.HOLDEROCCUPATION) {
        holderOccupationChange = true;
      }

      const Holdernationality =
        policyDetail?.HOLDERCOUNTRY == "INDIA" ? "01" : "02";
      if (nationality == Holdernationality) {
        holderNationChange = true;
      }

      let reasons: string[] = [];

      if (insuranceHistory !== false)
        reasons.push("Previous Insurance History Declared");
      if (healthCondition !== false)
        reasons.push("Adverse Health Condition Found");
      if (hazardousActivity !== false) reasons.push("Hazardous Activity Found");
      if (occupationalHazard !== false)
        reasons.push("Occupational Hazard Found");
      if (nationality !== "01") reasons.push("Nationality Indian is not found");
      if (isDefence === true) reasons.push("Applicant from Defence Background");
      if (existingRider !== false)
        reasons.push("Existing rider already present");
      if (holderNationChange !== true)
        reasons.push("Holder Nationality Change Identified");
      if (holderOccupationChange !== true)
        reasons.push("Holder occupation Change Identified");
      if (isNstpSucFailed !== false) reasons.push("Suc failed");
      if (isAbrRiderProposalValid !== false)
        reasons.push(
          "An existing proposal already associated with this client ID"
        );
      if (isAbrRiderProposalFailed !== false)
        reasons.push("Simultenous Proposal Details API request failed.");
      if (isNstpSucFailed == true) {
      } else {
        if (ADB > sumAssuredValidateAmount)
          reasons.push("ADB Amount is Greater than 30 lakhs");
        if (APPD > sumAssuredValidateAmount)
          reasons.push("APPD Amount is Greater than 30 lakhs");
      }
       if (reasons?.length === 0) {
        console.log("It is STP");
      } else {
        console.log("It is NSTP", reasons);
      }
      if (reasons.length === 0) {
        return { status: true, reasons: ["All conditions satisfied"] };
      }
      return { status: false, reasons };
    } catch (error) {
      console.error("Error fetching rider details:", error);
      return {
        status: false,
        reasons: ["Exception occurred while checking conditions"],
      };
    }
  }

  // async getIngPlanID(planId: string, getProductsCode: string) {
  //   try {
  //     const response = this.abrriderService.getIngPlanID(
  //       planId,
  //       getProductsCode,
  //     );
  //     return response;
  //   } catch (error) {}
  // }

  async checkprocessflag(
    policyDetail: any,
    premiumAmountPayale: any
  ): Promise<{ isProcessFlagTrue: boolean; mandateAmount: number }> {
    try {
      let processFlag: string = "M";
      let mandateAmount = 0;

      const resofgetMandateAmt: any = await this.abrriderService.getMandateAmt(
        policyDetail?.policyNumber
      );

      if (resofgetMandateAmt && resofgetMandateAmt.NewDataSet?.Table) {
        const mandateData = resofgetMandateAmt.NewDataSet.Table;
        mandateAmount = parseFloat(mandateData.TMD_MANDATE_PREM_AMOUNT) || 0;

        console.log(
          "Comparing premium:",
          premiumAmountPayale,
          "vs mandate amount:",
          mandateAmount
        );

        processFlag = premiumAmountPayale < mandateAmount ? "N" : "M";
      }
      // else {
      //   // Fallback check
      //   const isBaseGreater = this.isbasePremiumGreater120Emandata(policyDetail);
      //   processFlag = isBaseGreater ? "M" : "N";
      // }

      return {
        isProcessFlagTrue: processFlag === "M",
        mandateAmount,
      };
    } catch (error) {
      console.error("Error in checkprocessflag:", error);
      return {
        isProcessFlagTrue: false,
        mandateAmount: 0,
      };
    }
  }

  async updtABRPropstatus_sc(proposalNum: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "updtABRPropstatus_sc";
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiservice.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strProposalNo>${proposalNum}</strProposalNo>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      this.apiservice
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }
  async checkeligABR_sc(channelId: any, channelType: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "checkeligABR_sc";
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiservice.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strChannelID>${channelId}</strChannelID>
                                     <strChannelType>${channelType}</strChannelType>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;
      this.apiservice
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          resolve(response?.[resultTag]);
        });
    });
  }

    isbasePremiumGreater120Emandata(policyDetail: any) {
    let percentage = 20;
    let basePremiumAmount = policyDetail?.premiumAmount;
    let result = basePremiumAmount * (percentage / 100);
    console.log("tt177", `20% of ${basePremiumAmount} is ${result}`);
    let checkingAmount = parseFloat(basePremiumAmount) + result;
    console.log("tt179", policyDetail?.premiumAmount, checkingAmount);
    if (policyDetail?.premiumAmountPayale > checkingAmount) {
      return true;
    } else {
      return false;
    }
  }
}
function toNumber(value: string | number): number {
  if (!value) return 0;
  return parseInt(String(value).replace(/,/g, ""), 10);
}