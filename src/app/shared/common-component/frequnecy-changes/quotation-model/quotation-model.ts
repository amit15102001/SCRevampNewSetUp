import { formatDate } from "@angular/common";
import moment from "moment";
export class QuotationModel {
  policyNumber: string;
  policyProposalNumber: string;
  productName: string;
  policySumAssured: string;
  premiumAmount: any;

  unpaidPremium: string;
  fup: string;
  doc: any;
  frequency!: string;
  isIndigo!: boolean;

  constructor(
    policyNumber: string = "",
    policyProposalNumber: string = "",
    productName: string = "",
    policySumAssured: string = "",
    premiumAmount: any = "",
    frequency: string = "",
    doc: any = "",
    unpaidPremium: string = "",
    isIndigo: boolean = false,
  ) {
    this.policyNumber = policyNumber ? policyNumber : "";
    this.policyProposalNumber = policyProposalNumber
      ? policyProposalNumber
      : "";
    this.productName = productName ? productName : "";
    this.policySumAssured = policySumAssured ? policySumAssured : "";
    this.premiumAmount = premiumAmount ? premiumAmount : "";
    if (isIndigo) {
      this.frequency = frequency ? frequency : "";
      this.unpaidPremium = unpaidPremium
        ? formatDate(unpaidPremium, "dd-MMM-yyyy", "en-US")
        : "";
      this.fup = unpaidPremium ? unpaidPremium : "";
      if (doc != "") {
        var currentYear = moment().get("year");
        doc = moment(doc).set("year", currentYear);
        if (moment(doc).isBefore()) {
          doc = doc = moment(doc).set("year", Number(currentYear) + 1);
          this.doc = doc ? moment(doc).format("YYYY-MM-DD") : "";
        } else this.doc = doc ? moment(doc).format("YYYY-MM-DD") : "";
      }
    } else {
      if (frequency) {
        switch (frequency) {
          case "Annually":
            this.frequency = "Yearly";
            break;
          case "Semi Annually":
            this.frequency = "Half yearly";
            break;
          case "Quarterly":
            this.frequency = "Quarterly";
            break;
          case "Monthly":
            this.frequency = "Monthly";
            break;
          case "Single Premium":
            this.frequency = "Single Premium";
            break;
          case "Yearly":
            this.frequency = "Yearly";
            break;

          default:
            this.frequency = "";
            break;
        }
      }

      this.unpaidPremium = unpaidPremium
        ? moment(unpaidPremium, "DD-MM-YYYY").format("DD-MMM-YYYY")
        : "";
      this.fup = unpaidPremium
        ? moment(unpaidPremium, "DD-MM-YYYY").format("MM/DD/YYYY")
        : "";
      // this.doc = doc ? moment(doc, "DD-MM-YYYY").format("MM/DD/YYYY") : ''
      if (doc != "") {
        var currentYear = moment().get("year");
        doc = moment(doc, "DD-MM-YYYY").set("year", currentYear);
        if (moment(doc).isBefore()) {
          doc = doc = moment(doc).set("year", Number(currentYear) + 1);
          this.doc = doc ? moment(doc).format("YYYY-MM-DD") : "";
        } else this.doc = doc ? moment(doc).format("YYYY-MM-DD") : "";
      }
    }
  }
}
