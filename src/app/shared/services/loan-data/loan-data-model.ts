import moment from "moment";

export interface LoanDataModel {
  policy?: {
    policyNumber?: number,
    policyHolderName?: string,
    strproposalNumber?: number,
    custId?: string,
    mobileNo?: string,
    email?: string,
    isValid?: boolean,
    productName?:string,
    policyType?:any,
    policySubType?:any,
    status?:string
  };
  exsistingLoanDetails?: {
    isExsistingLoan?: boolean,
    loanDate?: string,
    accruedInterest?: string,
    capitalizedInterest?: string,
    principalAmount?: number | string,
    interest?: string,
    isValid?: boolean
  };
  loanDetails?: {
    loanAmount?: string,
    maximumLoanAmount?: string,
    interestRate?: string,
    isValid?: boolean,
  };
  bankDetails?: {
    formValues: {
      bankAccNo: string | null;
      bankAccNoRe: string | null;
      bankAccType: string | null;
      bankIFSCCode: string | null;
      bankDocType: string | null;
    };
    impsDetails: {
      bene_name?: string;
      paymt_amt?: string,
      paymt_err_code?: string,
      paymt_err_desc?: string,
      paymt_status?: string,
      bank_acct_name?: string,
      paymt_date?: string,
    }
    bankName?: string,
    isBAckAccountConfirmed?: boolean,
    isImps?: boolean
    isBankDocUpload?: boolean,
    branchName?: string,
    stage?: string,
    micrNo?: string,
    nameMismatchedPercent?: string,
    isValid?: boolean


  };
  witnessDetails?: {
    formValues?: {
      name?: string | null;
      mobile?: string | null;
      email?: string | null;
    }
    isValid?: boolean
  };
  isRedirectedToEsign?: boolean,
  isPolicyHolderSignied?: {
    isPHSigned?: boolean,
    esignPHDocId?: string,
    pHEsignURL?:string,
    isValid?: boolean,
    signedTimestamp?:string
  },
  isWitnessSigned?: boolean,
  isAppliationInProgress?: boolean,
  isDisbursed?: boolean
  digipayLoanRequestXML?: string,
  ruleDecision?:{
    isStp:boolean,
    nstpRemark?:string
  }
  loanFormPDF?:
  {
    // pdfBase64?: any,
    fileName?: string
  }
  digiPayObjPush?:{
digipayLoanRequestXML?: string;
  }
}
