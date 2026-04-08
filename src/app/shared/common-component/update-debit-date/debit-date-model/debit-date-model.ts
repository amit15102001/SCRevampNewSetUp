export class DebitDateModel {
  policyNumber: string;
  proposalNumber: string;
  fup: string;
  currentDebitDate: number;

  constructor(
    policyNumber: string = "",
    proposalNumber: string = "",
    fup: string = "",
    currentDebitDate: number = 0,
  ) {
    this.policyNumber = policyNumber ? policyNumber : "";
    this.proposalNumber = proposalNumber ? proposalNumber : "";
    this.fup = fup ? fup : "";
    this.currentDebitDate = currentDebitDate ? currentDebitDate : 0;
  }
}
