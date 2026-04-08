import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class GlobalService {
  serviceFailureMsg =
    "Unable to process now. Please try again later or call Toll free number 1800 267 9090 for further assistance.";

  // uploadValidAadharDoc = "Please upload valid Aadhar Document";
  uploadValidAadharDoc =
    "Please re-upload / capture clear copy of Aadhar document call Toll free number 1800 267 9090 for further assistance";

  constructor() {}

  escapeInputHTML(unEscapeHTML: any) {
    return unEscapeHTML
      .replace(/&/g, "&amp;")
      .replace(/>/g, "&gt;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  getFileAbbreviation(docType: any) {
    var docName = docType.toLowerCase();
    if (docName.includes("aadhar")) {
      return "AADHAR";
    } else if (docName.includes("driving")) {
      return "DL";
    } else if (docName.includes("voter")) {
      return "VID";
    } else if (docName.includes("passport")) {
      return "PASSPORT";
    } else if (docName.includes("nrega")) {
      return "NJC";
    } else {
      return "XADD";
    }
  }

  hideElementCommon(elementId: any) {
    elementId.style.display = "none";
  }

  showElementCommon(elementId: any) {
    elementId.style.display = "block";
  }

  isEmpty(obj: any) {
    return Object.keys(obj).length === 0;
  }
}
