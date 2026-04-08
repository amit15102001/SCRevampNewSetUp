export class RevivalModel {
  age: string;
  dob: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  ci_extra: string;
  commencement_date: string;
  emr_extra: string;
  fup_dt: string;
  inst_premium: string;
  mode: string;
  physical_extra: string;
  polno_s: string;
  product_s: string;
  sumnp: string;
  term_n: string;
  policyStatus: string;

  constructor(
    age: string = "",
    dob: string = "",
    first_name: string = "",
    last_name: string = "",
    middle_name: string = "",
    ci_extra: string = "",
    commencement_date: string = "",
    emr_extra: string = "",
    fup_dt: string = "",
    inst_premium: string = "",
    mode: string = "",
    physical_extra: string = "",
    polno_s: string = "",
    product_s: string = "",
    sumnp: string = "",
    term_n: string = "",
    policyStatus: string = "",
  ) {
    (this.age = age ? age : ""),
      (this.dob = dob ? dob : ""),
      (this.first_name = first_name ? first_name : ""),
      (this.last_name = last_name ? last_name : ""),
      (this.middle_name = middle_name ? middle_name : ""),
      (this.ci_extra = ci_extra ? ci_extra : ""),
      (this.commencement_date = commencement_date ? commencement_date : ""),
      (this.emr_extra = emr_extra ? emr_extra : ""),
      (this.fup_dt = fup_dt ? fup_dt : ""),
      (this.inst_premium = inst_premium ? inst_premium : ""),
      (this.mode = mode ? mode : ""),
      (this.physical_extra = physical_extra ? physical_extra : ""),
      (this.polno_s = polno_s ? polno_s : ""),
      (this.product_s = product_s ? product_s : ""),
      (this.sumnp = sumnp ? sumnp : ""),
      (this.term_n = term_n ? term_n : ""),
      (this.policyStatus = policyStatus ? policyStatus : "");
  }
}
