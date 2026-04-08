export class BankBranchDetails {
  isIFSCValid: boolean = false;
  bn_NAME: string = "";
  br_NAME: string = "";
  MICR_CD: string = "";

  constructor(
    isIFSCValid: boolean = false,
    bn_NAME: string = "",
    br_NAME: string = "",
    MICR_CD: string = "",
  ) {
    this.isIFSCValid = isIFSCValid;
    this.bn_NAME = bn_NAME;
    this.br_NAME = br_NAME;
    this.MICR_CD = MICR_CD;
  }
}
