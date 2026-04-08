export class ClaimStatusModel {
  policyNumber: string = "";
  customerName: string = "";
  claimStatus: string = "";

  constructor(
    policyNumber: string = "",
    customerName: string = "",
    claimStatus: string = "",
  ) {
    this.policyNumber = policyNumber ? policyNumber : "";
    this.customerName = customerName ? customerName : "";
    this.claimStatus = claimStatus ? claimStatus : "";
  }
}
