export class PolicyDetailsModel {
  ADDRESS: string;
  BENEFIT_TERM: string;
  CHANNEL: string;
  COMMENTS: string;
  DOC: string;
  FREQUENCY: string;
  FUP_DATE: string;
  INST_PREM: string;
  NOMINEE: string;
  NUMERO: string;
  PAYMENT_TERM: string;
  POLICYHOLDER: string;
  PRODUCT: string;
  PROPOSAL_NO: string;
  STATUS: string;
  SUM_ASSURED: string;
  dateMethodsService: any;
  isInforcePolicy: boolean;

  constructor(
    ADDRESS: "",
    BENEFIT_TERM: "",
    CHANNEL: "",
    COMMENTS: "",
    DOC: "",
    FREQUENCY: "",
    FUP_DATE: "",
    INST_PREM: "",
    NOMINEE: "",
    NUMERO: "",
    PAYMENT_TERM: "",
    POLICYHOLDER: "",
    PRODUCT: "",
    PROPOSAL_NO: "",
    STATUS: "",
    SUM_ASSURED: "",
    dateMethodsService: any,
  ) {
    this.dateMethodsService = dateMethodsService ? dateMethodsService : {};
    (this.ADDRESS = ADDRESS ? ADDRESS : ""),
      (this.BENEFIT_TERM = BENEFIT_TERM ? BENEFIT_TERM : ""),
      (this.CHANNEL = CHANNEL ? CHANNEL : ""),
      (this.COMMENTS = COMMENTS ? COMMENTS : ""),
      (this.DOC = DOC ? this.formatDate(DOC) : "-"),
      (this.FREQUENCY = FREQUENCY
        ? this.FREQUENCY == "NA"
          ? FREQUENCY
          : "-"
        : "-"),
      (this.FUP_DATE = FUP_DATE ? this.formatDate(FUP_DATE) : ""),
      (this.INST_PREM = INST_PREM ? INST_PREM : ""),
      (this.NOMINEE = NOMINEE ? NOMINEE : ""),
      (this.NUMERO = NUMERO ? NUMERO : ""),
      (this.PAYMENT_TERM = PAYMENT_TERM ? PAYMENT_TERM : "");
    this.POLICYHOLDER = POLICYHOLDER ? POLICYHOLDER : "";
    this.PRODUCT = PRODUCT ? PRODUCT : "";
    this.PROPOSAL_NO = PROPOSAL_NO ? PROPOSAL_NO : "";
    this.STATUS = STATUS ? STATUS : "";
    this.SUM_ASSURED = SUM_ASSURED ? SUM_ASSURED : "";
    this.isInforcePolicy = this.isinforcePolicy(this.STATUS);
  }

  formatDate(date: any) {
    return this.dateMethodsService.getFormatedDate(date);
  }

  isinforcePolicy(status: string) {
    let lowerCaseStatus = status.toLowerCase();
    lowerCaseStatus = lowerCaseStatus.replaceAll(" ", "");
    return lowerCaseStatus == "inforce" ? true : false;
  }
}
