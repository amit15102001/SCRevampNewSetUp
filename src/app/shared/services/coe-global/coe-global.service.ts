import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class CoeGlobalService {
  constructor(
    private apiService: ApiServiceService,
    private serviceNameList: ServiceListService,
  ) {}

  checkIsGroupProduct(productCode: any) {
    if (
      productCode === "65" ||
      productCode === "91" ||
      productCode?.toLowerCase() === "2s"
    ) {
      return true;
    } else {
      return false;
    }
  }

  validateFormInputs(inputData: any) {
    let isValid = true;
    let err = "";

    if (
      (inputData?.productCode === "65" ||
        inputData?.productCode == "91" ||
        inputData?.productCode == "2s") &&
      inputData?.annutiyNumber == ""
    ) {
      isValid = false;
      err = "Please Enter Annuity Number.";
    } else if (
      (inputData?.productCode === "65" ||
        inputData?.productCode == "91" ||
        inputData?.productCode == "2s") &&
      (inputData?.annutiyNumber?.length < 13 ||
        inputData?.annutiyNumber?.length > 14)
    ) {
      isValid = false;
      err = "Please Enter Correct Annuity Number.";
    } else if (
      (inputData?.productCode === "65" ||
        inputData?.productCode == "91" ||
        inputData?.productCode == "2s") &&
      inputData?.annutiyNumber?.[0].toLowerCase() !== "a" &&
      inputData?.annutiyNumber?.substr(0, 2).toLowerCase() !== "a-"
    ) {
      isValid = false;
      err = "Please Enter Correct Annuity Number.";
    }
    return {
      isValid,
      err,
      inputData,
    };
  }
}
