import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";
import { ProductCodeService } from "../../services/product-code/product-code.service";

@Injectable({
  providedIn: "root",
})
export class PremiumHolidayService {
  productAllowedForPremiumHoliday = "56";

  constructor(
    private apiserv: ApiServiceService,
    private servList: ServiceListService,
    private productCodeService: ProductCodeService,
  ) { }

  isPolicyEligibleForPremiumHoliday(policyNumber: string) {
    const productCode = this.productCodeService.getProductCode(policyNumber);
    if (productCode !== this.productAllowedForPremiumHoliday) return false;
    else return true;
  }

  premiumHolidayServiceCall(proposalNumber: any, year: any) {
    return new Promise((resolve, reject) => {
      var authkey = this.apiserv.get104AuthKey();
      let serviceName = this.servList.apiNameList.premiumHoliday;
      const resultTag = serviceName + "Result";

      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <ProposalNo>${proposalNumber}</ProposalNo>
                                    <NoofYears>${year}</NoofYears>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;

      this.apiserv.callServiceHits(serviceName, proposalNumber, "");
      // .then((logService: any) => {

      this.apiserv
        .makePostRequest(serviceName, requestBody) //PremiumHolidayResult
        .subscribe((resp: any) => {
          resolve(resp?.[resultTag]);
        });
      // });
    });
  }
}
