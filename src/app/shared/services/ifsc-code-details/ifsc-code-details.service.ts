import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { BankBranchDetails } from "./bankbranch-details";
import { ValidationService } from "../validation-Service/validation.service";

@Injectable({
  providedIn: "root",
})
export class IfscCodeDetailsService {
  constructor(
    private apiService: ApiServiceService,
    private validationService: ValidationService,
  ) {}

  validateIFSCCode(e: any) {
    let ifscCode = e.target.value;
    if (ifscCode?.length <= 11)
      return this.validationService.alphanumericOnly(e);
    else return ifscCode.slice(0, 11);
  }

  getIFSCCodeDetailsGlobal(IFSCCode: any) {
    let ifscDetails = new BankBranchDetails();
    return new Promise((resolve, reject) => {
      var serviceName = "getIFSCdtls_rinnraksha";
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strIFSCCode>${IFSCCode?.toUpperCase()}</strIFSCCode>
                                </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          try {
            var valError =
              response.getIFSCdtls_rinnrakshaResult.PolicyData.ScreenData;
            if (valError != undefined) {
            } else {
              var jsonArr =
                response.getIFSCdtls_rinnrakshaResult.PolicyData.Table;

              if (!Array.isArray(jsonArr)) {
                var temp = jsonArr;
                jsonArr = new Array();
                jsonArr.push(temp);
              }

              for (var i = 0; i < jsonArr.length; i++) {
                var BA_NAME = jsonArr[i].BA_NAME;
                if (BA_NAME == undefined) {
                  BA_NAME = "";
                }
                var BR_NAME = jsonArr[i].BR_NAME;
                if (BR_NAME == undefined) {
                  BR_NAME = "";
                }

                var MICR_CD = jsonArr[i].MICR_CD;
                if (MICR_CD == undefined) {
                  MICR_CD = "";
                }

                ifscDetails = new BankBranchDetails(
                  true,
                  BA_NAME,
                  BR_NAME,
                  MICR_CD,
                );
              }
            }
          } catch (error) {}
          resolve(ifscDetails);
        });
    });
  }
}
