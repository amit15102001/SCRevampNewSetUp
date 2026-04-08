import moment from "moment";

export class ServiceRequestModel {
  isDataAvailable: boolean;
  SRNumber: string;
  RELATEDTONAME: string;
  STATUSCODE: string;
  SUBJECT: string;
  CREATEDON: string;
  CLOSEDATE: string;
  RELATEDTOID: string;
  RELATEDTOTYPEID: string;
  STATUSCODEID: string;
  ROWNUMBER: string;
  Key: string;

  constructor(
    isDataAvailable: boolean = false,
    SRNumber: string = "",
    RELATEDTONAME: string = "",
    STATUSCODE: string = "",
    SUBJECT: string = "",
    CREATEDON: string = "",
    CLOSEDATE: string = "",
    RELATEDTOID: string = "",
    RELATEDTOTYPEID: string = "",
    STATUSCODEID: string = "",
    ROWNUMBER: string = "",
    Key: string = "",
  ) {
    (this.isDataAvailable = isDataAvailable ? isDataAvailable : false),
      (this.SRNumber = SRNumber ? SRNumber : "-");
    this.RELATEDTONAME = RELATEDTONAME ? RELATEDTONAME : "";
    this.STATUSCODE = STATUSCODE ? STATUSCODE : "";
    this.SUBJECT = SUBJECT ? SUBJECT : "";
    this.CREATEDON = CREATEDON ? moment(CREATEDON).format("D-MMM-YYYY") : "-";
    this.CLOSEDATE = CLOSEDATE ? moment(CLOSEDATE).format("D-MMM-YYYY") : "-";
    this.RELATEDTOID = RELATEDTOID ? RELATEDTOID : "";
    this.RELATEDTOTYPEID = RELATEDTOTYPEID ? RELATEDTOTYPEID : "";
    this.STATUSCODEID = STATUSCODEID ? STATUSCODEID : "";
    this.ROWNUMBER = ROWNUMBER ? ROWNUMBER : "";
    this.Key = Key ? Key : "";
  }
}
