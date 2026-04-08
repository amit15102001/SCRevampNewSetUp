export class NomineeAppointeeModel {
  ADDRESS: string;
  DOB: string;
  MOBILE_NUMBER: string;
  NOMINEE_APPOINTEE_NAME: string;
  POLICYNUMBER: string;
  RELATIONSHIP: string;
  SHAREPERCENT: string;
  EMAILID: string;
  dateMethodsService: any;

  constructor(
    ADDRESS = "",
    DOB = "",
    MOBILE_NUMBER = "",
    NOMINEE_APPOINTEE_NAME = "",
    RELATIONSHIP = "",
    SHAREPERCENT = "",
    EMAILID = "",
    dateMethodsService: any,
  ) {
    this.dateMethodsService = dateMethodsService ? dateMethodsService : {};
    this.ADDRESS = ADDRESS ? this.getFormattedData(ADDRESS) : "";
    this.DOB = DOB ? this.getFormattedData(this.formatDOB(DOB)) : "-";
    this.MOBILE_NUMBER = MOBILE_NUMBER
      ? this.getFormattedData(MOBILE_NUMBER)
      : "";
    this.NOMINEE_APPOINTEE_NAME = NOMINEE_APPOINTEE_NAME
      ? this.getFormattedData(this.formatName(NOMINEE_APPOINTEE_NAME))
      : "";
    this.RELATIONSHIP = RELATIONSHIP ? this.getFormattedData(RELATIONSHIP) : "";
    this.SHAREPERCENT = SHAREPERCENT ? this.getFormattedData(SHAREPERCENT) : "";
    this.EMAILID = EMAILID ? this.getFormattedData(EMAILID) : "";
  }

  formatName(name: string) {
    const words = name.trim().replace(/\s+/g, " ").split(" ");
    let nomineeName: any = "";
    for (let i = 0; i < words.length; i++) {
      nomineeName +=
        words[i][0]?.toUpperCase() + words[i]?.substr(1)?.toLowerCase() + " ";
    }
    return nomineeName;
  }

  formatDOB(dob: string) {
    return this.dateMethodsService.convert_YYYYMMDD_DDMMYYYY(
      this.dateMethodsService.getFormatedDate(dob),
    );
  }

  getFormattedData(data: any) {
    let temp = data ? data : "";
    return JSON.stringify(temp) != "{}" ? temp : "";
  }
}
