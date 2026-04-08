export class FundSwitchPolicyModel {
  policyNumber: string;
  status: string;
  fup: string;
  fundValue: string;
  policySubType: string;
  policyType: string;
  productName: string;

  constructor(
    policyNumber: string = "",
    status: string = "",
    fup: string = "",
    fundValue: string = "",
    policySubType: string = "", 
    policyType: string = "",
    productName: string = "",
  ) {
    this.policyNumber = policyNumber ? policyNumber : "";
    this.status = status ? status : "";
    this.fup = fup ? fup : "";
    this.fundValue = fundValue ? fundValue : "";
    this.policySubType = policySubType ? policySubType : "";
    this.policyType = policyType ? policyType : "";
    this.productName = productName ? productName : "";
  }
}