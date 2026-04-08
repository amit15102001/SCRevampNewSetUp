import moment from "moment";

export class FamilyDetails {
  relation: string;
  name: string;
  dob: string;

  constructor(relation: string = "", name: string = "", dob: string = "") {
    this.relation = relation ? relation : "";
    this.name = name ? name : "";
    this.dob = dob ? this.formatMemerDOB(dob) : "";
  }

  formatMemerDOB(dob: string) {
    let memberDOB = dob.slice(0, dob.indexOf("T"));

    try {
      var formattedDate = moment(memberDOB);

      if (formattedDate.isValid()) {
        return formattedDate.format("YYYY-MM-DD");
      } else {
        return memberDOB;
      }
    } catch (error) {
      return "";
    }
  }
}
