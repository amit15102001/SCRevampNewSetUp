import { Injectable } from "@angular/core";
import moment from "moment";

@Injectable({
  providedIn: "root",
})
export class NomineePdfServiceService {

  dateTime: any;
  formattedDate: any;
  moment = moment();

  constructor() { }

  OnInit() { }

  eSignForm(
    parentForm: any,
    minor: boolean,
    policyHolderDetails: any,
    policyNumber: any
  ) {
    this.formattedDate = this.moment.format("D MMMM YYYY");
    this.dateTime = this.moment.format("D MMMM YYYY, HH:mm:ss");
    return {
      content: [
        {
          style: "smallestFontSize",
          margin: [0, 10, 0, 10],
          table: {
            widths: ["*", "*"],
            margin: [0, 0, 0, 10],
            body: [
              [
                {
                  text: "Form for Change of Nomination ",
                  alignment: "center",
                  colSpan: 2,
                  fontSize: 12,
                  bold: true,
                },
              ],
            ],
          },
        },
        {
          style: "smallFontSize",
          margin: [0, 10, 0, 0],
          table: {
            widths: ["*"],
            body: [
              [
                {
                  text: "Terms and Conditions.",
                  fontSize: 12,
                  bold: true,
                  border: [true, true, true, false],
                  margin: [10, 10, 0, 10],
                },
              ],
              [
                {
                  text: [
                    {
                      text:
                        "-	The registration of nomination is subject to the receipt of this notice and the form by SBI\n " +
                        "\u00A0\u00A0\u00A0\u00A0\u00A0Life Insurance Co. Ltd\n",
                    },
                    {
                      text:
                        "-	All previous nomination and / or Appointee shall be automatically cancelled on execution\n " +
                        "\u00A0\u00A0\u00A0\u00A0\u00A0of this request.\n",
                    },
                    {
                      text: "-	If nomination is in favour of a minor, an appointee who is a major must be named.\n",
                    },
                    {
                      text: "-	On assignment of the policy the existing nomination automatically stands cancelled.\n",
                    },
                    {
                      text:
                        "-   The company expresses no opinion as to the validity of the nomination.\n" +
                        "\n",
                    },
                  ],
                  fontSize: 10,
                  margin: [20, 0, 10, 0],
                  border: [true, false, true, true],
                },
              ],
            ],
          },
        },
        {
          style: "smallestFontSize",
          margin: [0, 10, 0, 0],
          fontSize: 10,
          table: {
            widths: ["*", "*", "*", "*"],
            margin: [0, 0, 0, 10],
            body: [
              [
                {
                  text: "Date",
                  bold: true,
                  alignment: "left",
                  border: [true, true, true, true],
                  margin: [5, 5, 0, 5],
                },
                {
                  text: `${this.formattedDate}`,

                  alignment: "left",
                  margin: [5, 5, 0, 5],
                },
                {
                  text: "Policy Number",
                  bold: true,
                  margin: [5, 5, 0, 5],
                },
                {
                  text: `${policyNumber}`,

                  margin: [5, 5, 0, 5],
                },
              ],
              [
                {
                  text: "Policy Holder Name",
                  bold: true,
                  margin: [5, 5, 0, 5],
                },
                {
                  text: `${policyHolderDetails.HOLDER_FIRSTNAME +
                    " " +
                    policyHolderDetails.HOLDER_LASTNAME
                    }`,
                  colSpan: 3,
                },
              ],
              [
                {
                  text: "Address",
                  bold: true,
                  margin: [5, 5, 0, 5],
                },
                {
                  text: `${policyHolderDetails.HOLDER_PERMANENT_ADDRESS1 +
                    " " +
                    policyHolderDetails.HOLDER_PERMANENT_ADDRESS2 +
                    " " +
                    policyHolderDetails.HOLDER_PERMANENT_ADDRESS3 +
                    " " +
                    policyHolderDetails.HOLDER_PERMANENT_CITY +
                    " " +
                    policyHolderDetails.HOLDER_PERMANENT_PINCODE +
                    " " +
                    policyHolderDetails.HOLDER_PERMANENT_STATE
                    }`,
                  colSpan: 3,
                },
              ],
            ],
          },
        },
        {
          style: "borderCover",
          margin: [0, 20, 0, 10],
          fontSize: 10,
          stack: [
            [
              {
                text: "NOTICE OF NOMINATION\n",
                decoration: "underline",
                alignment: "center",
                bold: true,
              },
              {
                text:
                  "To SBI Life Insurance Co Ltd.\n" +
                  "\n" +
                  "Dear Sir,\n" +
                  `Re : Notice for Change in Nominee for Policy Number ${policyNumber}.\n` +
                  "\n" +
                  "I hereby give you notice that I have now nominated the following as the person to whom the moneys secured by the above Policy shall be paid in the event of my death. I also confirm that this nomination shall automatically cancel all previous nominations made by me and named in the text / vide endorsements to the above Policy.\n",
                margin: [5, 10, 0, 0],
              },
            ],
          ],
        },
        {
          style: "smallestFontSize",
          margin: [0, 10, 0, 0],
          fontSize: 6,
          table: {
            style: { overflow: "break-word" },
            widths: ["*", "*", "*", "*", "*", "*"],
            margin: [0, 0, 0, 10],
            body: [
              [
                {
                  text: "Nominee Name",
                  alignment: "center",
                  bold: true,

                  border: [true, true, true, true],
                  // margin: [0, 5, 0, 3],
                },
                {
                  text: "Date of Birth",
                  alignment: "center",
                  bold: true,
                  border: [true, true, true, true],
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: "Relationship",
                  alignment: "center",
                  bold: true,
                  border: [true, true, true, true],
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: "Share %",
                  alignment: "center",
                  bold: true,
                  border: [true, true, true, true],
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: "Nominee Mobile",
                  alignment: "center",
                  bold: true,
                  border: [true, true, true, true],
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: "Nominee Email",
                  alignment: "center",
                  bold: true,
                  border: [true, true, true, true],
                  // margin: [3, 5, 0, 3],
                },
              ],
              [
                {
                  text: `${parentForm.updateNomineeForm.firstName + " " + parentForm.updateNomineeForm.middleName + " " + parentForm.updateNomineeForm.lastName}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: `${parentForm.updateNomineeForm.nomineeDOB}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: `${parentForm.updateNomineeForm.relationship}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: `${parentForm.updateNomineeForm.allocation}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: `${parentForm.updateNomineeForm.nomineePhone}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
                {
                  text: `${parentForm.updateNomineeForm.nomineeEmail}`,
                  alignment: "center",
                  // margin: [3, 5, 0, 3],
                },
              ],
            ],
          },
        },
        {
          style: "borderCover",
          margin: [0, 20, 0, 10],
          fontSize: 10,
          stack: [
            [
              {
                text: "* In case the NOMINEE is MINOR, “APPOINTEE DETAILS” form is also to be MANDATORILY filled "
              },
              {
                text: `**Nomination made to any person other than parent, spouse or children will be considered as a "collector nominee". A collector nominee can merely collect the policy moneys from the company and give a valid discharge. No beneficial rights are conferred on him/her. `
              },
              {
                text: `I have read and understood all terms and conditions given at the top of this form. `
              },
            ],
          ],
        },

        {
          style: "borderCover",
          margin: [0, 0, 0, 90],
          fontSize: 12,
          stack: [
            [
              {
                text: "Yours faithfully "
              },

            ],
          ],
        },

        // {
        //   style: "borderCover",
        //   margin: [0, 10, 0, 10],
        //   fontSize: 10,
        //   stack: [
        //     [
        //       {
        //         text: "_________________________________"
        //       },
        //       {
        //         text: "Signature of the Policyholder"
        //       },

        //     ],
        //   ],
        // },
        {
          table: {
            widths: ["*"],
            margin: [0, 100, 0, 10],
            body: [
              [
                {
                  canvas: [
                    {
                      type: "line",
                      x1: 0,
                      y1: -5,
                      x2: 600,
                      y2: -5,
                      lineWidth: 1,
                      lineCap: "round",
                    },
                  ],
                },
              ],
              [
                {
                  text: `SBI Life Insurance Company Limited: Registered and Corporate Office: Natraj, M.V. Road & Western Express Highway Junction, Andheri(East), Mumbai- 400 069. Tel.: (022) 61910000.   Central Processing Center: 7th Level (D-Wing) & 8th Level, 
                  Seawoods Grand Central, Tower 2, Plot No. R-1, Sector-40, Seawoods, Nerul Node, Navi Mumbai- 400 706. Tel.: (022) 66456000. 
                  IRDAI Registration No. 111. CIN: L99999MH2000PLC129113. Toll Free No. 1800 267 9090 (Customer Service timing: 24X7). 
                  Visit: www.sbilife.co.in E-mail: info@sbilife.co.in`,
                  alignment: "left",
                  fontSize: 10,
                  color: "grey",
                },
              ],
            ],
          },
          layout: "noBorders",


        },

        minor ?
          {
            stack: this.getAppointee(parentForm, minor, policyNumber)
          } : null,

        // {
        //   margin: [0, 20, 0, 0],
        //   widths: ["*"],
        //   table: {
        //     widths: ["*"],
        //     body: [
        //       [
        //         {
        //           text: `This request is signed in through Company OTP on ${this.dateTime}`,
        //           bold: true,
        //         },
        //       ],
        //     ],
        //   },
        // },
      ],


      styles: {
        borderCover: {
          margin: [5, 0, 5, 0],
          border: true, // Assuming you want a solid border
          fontSize: 12,
        },
        header: {
          fontSize: 18,
          bold: true,
          margin: [0, 0, 0, 10],
        },
      },
    };
  }

  getAppointee(parentForm: any, minor: boolean, policyNo: any) {
    if (minor) {
      return [
        {
          style: "smallestFontSize",
          margin: [0, 10, 0, 10],
          table: {
            widths: ["*", "*"],
            margin: [0, 0, 0, 10],
            body: [
              [
                {
                  text: "Form for Change of Appointee ",
                  alignment: "center",
                  colSpan: 2,
                  fontSize: 12,
                  bold: true,
                },
              ],
            ],
          },
        },
        {
          style: "smallFontSize",
          margin: [0, 10, 0, 0],
          table: {
            widths: ["*"],
            body: [
              [
                {
                  text: "Terms and Conditions.",
                  fontSize: 12,
                  bold: true,
                  border: [true, true, true, false],
                  margin: [10, 10, 0, 10],
                },
              ],
              [
                {
                  text: [
                    {
                      text:
                        "-	Appointee MUST be named in all cases where the nominee is a minor \n",
                    },
                    {
                      text:
                        "-	Appointee must be major and competent to contract.\n ",
                    },
                    {
                      text:
                        "-	The registration of this appointment of appointee is subject to the receipt of this notice by Life Insurance Co. Ltd\n",
                    },
                    {
                      text: "-	All previous Appointments shall be automatically cancelled on execution of this form and the Appointment details" + " last received by the company shall prevail over all previous appointments.\n",
                    },
                    {
                      text: "-	On Assignment of a policy the existing nomination and appointment, if any, shall automatically stand cancelled.\n",
                    },
                    {
                      text:
                        "-   The company expresses no opinion as to the validity of the appointment.\n" +
                        "\n",
                    },
                  ],
                  fontSize: 10,
                  margin: [20, 0, 10, 0],
                  border: [true, false, true, true],
                },
              ],
            ],
          },
        },
        {
          text: "NOTICE OF APPOINTEE\n",
          bold: true,
          decoration: "underline",
          alignment: "center",
          margin: [0, 10, 0, 0],
        },
        {
          text:
            "\n" +
            "\n" +
            " To SBI Life Insuance Co Ltd.\n" +
            "\n" +
            "Dear Sir,\n" +
            `Re : Notice for update of Appointee for Policy Number ${policyNo}\n` +
            "\n" +
            "The nominee being a minor, I herby give you notice that I herby appoint below as the Appointee under the policy to whom the moneys secured by the above Policy shall be paid in the event of my death during the minority of the nominee. I also confirm that this shall automatically cancel any previous Appointee made by me and named in the text / vide endorsements to the above policy." +
            "\n",
          margin: [0, 0, 0, 20],
          fontSize: 10,
        },
        {
          fontSize: 10,
          table: {
            widths: ["*", "*", "*", "*"],
            margin: [0, 20, 0, 10],
            body: [
              [
                {
                  text: "Appointee Name",
                  bold: true,
                  alignment: "center",
                },
                {
                  text: "Date of Birth",
                  bold: true,
                  alignment: "center",
                },
                {
                  text: "Relationship with Nominee",
                  bold: true,
                  alignment: "center",
                },
                {
                  text: "Relationship with Life Assured",
                  bold: true,
                  alignment: "center",
                },
              ],
              [
                {
                  text: `${parentForm.apointeeForm.firstName + " " + parentForm.apointeeForm.middleName + " " + parentForm.apointeeForm.lastName}`,
                  alignment: "center",
                  margin: [0, 10, 0, 10],
                },
                {
                  text: `${parentForm.apointeeForm.dob}`,
                  alignment: "center",
                  margin: [0, 10, 0, 10],
                },
                {
                  text: `${parentForm.apointeeForm.relationWithNominee}`,
                  alignment: "center",
                  margin: [0, 10, 0, 10],
                },
                {
                  text: `${parentForm.apointeeForm.relationWithLifeAssured}`,
                  alignment: "center",
                  margin: [0, 10, 0, 10],
                },
              ],
            ],
          },
        },
        {
          style: "borderCover",
          margin: [0, 10, 0, 10],
          fontSize: 10,
          stack: [
            [
              {
                text: "This shall automatically cancel any previous Appointee made by me and named in the text / vide endorsements to the above Policy."
              },

            ],
          ],
        },

        {
          style: "borderCover",
          margin: [0, 100, 0, 130],
          fontSize: 10,
          stack: [
            [
              {
                text: "Yours faithfully "
              },

            ],
          ],
        },

        // {
        //   style: "borderCover",
        //   margin: [0, 10, 0, 10],
        //   fontSize: 10,
        //   stack: [
        //     [
        //       {
        //         text: "_________________________________"
        //       },
        //       {
        //         text: "Signature of the Policyholder"
        //       },

        //     ],
        //   ],
        // },
        {
          table: {
            widths: ["*"],
            margin: [0, 20, 0, 0],
            body: [
              [
                {
                  canvas: [
                    {
                      type: "line",
                      x1: 0,
                      y1: -5,
                      x2: 600,
                      y2: -5,
                      lineWidth: 1,
                      lineCap: "round",
                    },
                  ],
                },
              ],
              [
                {
                  text: `SBI Life Insurance Company Limited: Registered and Corporate Office: Natraj, M.V. Road & Western Express Highway Junction, Andheri(East), Mumbai- 400 069. Tel.: (022) 61910000.   Central Processing Center: 7th Level (D-Wing) & 8th Level, 
                  Seawoods Grand Central, Tower 2, Plot No. R-1, Sector-40, Seawoods, Nerul Node, Navi Mumbai- 400 706. Tel.: (022) 66456000. 
                  IRDAI Registration No. 111. CIN: L99999MH2000PLC129113. Toll Free No. 1800 267 9090 (Customer Service timing: 24X7). 
                  Visit: www.sbilife.co.in E-mail: info@sbilife.co.in`,
                  alignment: "left",
                  fontSize: 10,
                  color: "grey",
                },
              ],
            ],
          },
          layout: "noBorders",


        },
      ];
    } else {
      return null;
    }
  }

  // pdf content for confirmation letter v
  confirmationLetter(parentForm: any, policyHolderDetails: any, policyNumber: any) {
    this.formattedDate = this.moment.format("D MMMM YYYY");
    this.dateTime = this.moment.format("D MMMM YYYY, HH:mm:ss");
    let appointeeFullName =
      parentForm.apointeeForm.firstName +
      " " +
      parentForm.apointeeForm.middleName +
      " " +
      parentForm.apointeeForm.lastName;
    return {
      content: [
        {
          text: "\n" + "Nomination Change Confirmation Letter",
          style: "header",
        },
        {
          text: `Date: ${this.formattedDate}.`,
          alignment: "right",
          margin: [0, 0, 20, 0],
        },
        {
          text: `${`${policyHolderDetails.HOLDER_FIRSTNAME + " " + policyHolderDetails.HOLDER_LASTNAME},` +
            "\n" +
            "\n" +
            `${policyHolderDetails.HOLDER_PERMANENT_ADDRESS1 +
            " " +
            policyHolderDetails.HOLDER_PERMANENT_ADDRESS2 +
            " " +
            policyHolderDetails.HOLDER_PERMANENT_ADDRESS3 +
            "\n" +
            policyHolderDetails.HOLDER_PERMANENT_CITY +
            " " +
            policyHolderDetails.HOLDER_PERMANENT_PINCODE +
            " " +
            policyHolderDetails.HOLDER_PERMANENT_STATE
            }.` +
            "\n" +
            "\n"
            }`,
          // policyHolderDetails.HOLDERPERSONGENDER == 'Male' ? 'Mr.' : 'Mrs.' + " "  +
          fontSize: 11,
        },
        {
          text:
            `Change of Nomination in your SBI Life policy no ${policyNumber} ` +
            "\n" +
            "\n",
          decoration: "underline",
          bold: true,
          fontSize: 11,
        },
        {
          text:
            "Dear Sir/Madam" +
            "\n" +
            "\n" +
            "Greetings from SBI Life!" +
            "\n" +
            "\n" +
            "We are pleased to confirm that your request to modify the nominee details in your policy has been accepted and processed. " +
            "\n" +
            "\n" +
            "By updating your nomination details, you have ensured that the interest of the loved ones are secure and well protected." +
            "\n" +
            "\n" +
            "Your revised nominee details are given below for your reference:" +
            "\n" +
            "\n",
          fontSize: 11,
        },
        {
          table: {
            widths: [80, 80, 70, 50, 120, 90],
            body: [
              [
                {
                  text: "Name of the Nominee",
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: "Relationship with Insured",
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: "Date of\n  Birth",
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: "Share of Benefits",
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: "Name of the Appointee",
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: "Appointee’s Relationship to Nominee",
                  alignment: "center",
                  fontSize: 11,
                },
              ],
              [
                {
                  text: `${parentForm.updateNomineeForm.firstName + " " + parentForm.updateNomineeForm.middleName + " " + parentForm.updateNomineeForm.lastName}`,
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: `${parentForm.updateNomineeForm.relationship}`,
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: `${parentForm.updateNomineeForm.nomineeDOB}`,
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: `${parentForm.updateNomineeForm.allocation}`,
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: `${appointeeFullName != "" ? appointeeFullName : "-"}`,
                  alignment: "center",
                  fontSize: 11,
                },
                {
                  text: `${parentForm.apointeeForm.relationWithNominee != "" ? parentForm.apointeeForm.relationWithNominee : "-"}`,
                  alignment: "center",
                  fontSize: 11,
                },
              ],
            ],
          },
        },
        {
          text: [
            {
              text:
                "\n" +
                "We request you to note that with the new nominee added, all previous nomination(s) present in the policy prior to this request stands cancelled." +
                "\n" +
                "\n" +
                "Please note that in registering the nomination the company makes no admission and express no opinion whatsoever as to its validity or effect, the policyholder and the nominee should satisfy themselves on these points with their own legal advisers.\n" +
                "\n" +
                "Please call us toll free on 1800 267 9090 or email us info@sbilife.co.in for any assistance or further information in this regard.\n" +
                "\n" +
                "Assuring you of our best services.\n" +
                "Thanking you,\n" +
                "\n" +
                "Yours truly,\n",
              fontSize: 11,
            },
          ],
        },
        {
          stack: this.returnSBIInfo(),
        },
      ],
      styles: {
        borderCover: {
          margin: [5, 0, 5, 0],
          border: true, // Assuming you want a solid border
          fontSize: 12,
        },
        header: {
          fontSize: 12,
          bold: true,
          alignment: "center",
          decoration: "underline",
        },
      },
    };
  }

  returnSBIInfo() {
    var row = [];
    row.push(
      [
        {
          text:
            "\n" +
            "\n" +
            "\n" +
            "This is a system generated communication and does not need signature.",
          alignment: "center",
          style: "addressFontStyle",
          border: [false, false, false, false],
        },
      ],
      [
        {
          text: "\n" + "SBI Life Insurance Co. Ltd",
          alignment: "center",
          style: "addressFontStyle",
          border: [false, false, false, false],
        },
      ],
      [
        {
          text: "Registered & Corporate Office: 'Natraj', M.V.Road and Western Express Highway Junction, Andheri (East), Mumbai - 400069",
          alignment: "center",
          style: "addressFontStyle",
          border: [false, false, false, false],
        },
      ],
      [
        {
          text:
            "IRDAI Registration No. 111 | Website: www.sbilife.co.in | Email: info@sbilife.co.in " +
            "\n " +
            " CIN: L99999MH2000PLC129113",
          alignment: "center",
          style: "addressFontStyle",
          border: [false, false, false, false],
        },
      ],
      [
        {
          text: `Toll Free: 1800 267 9090 (Customer Service Timing 24*7)`,
          alignment: "center",
          style: "addressFontStyle",
          border: [false, false, false, false],
        },
      ],
    );
    return row;
  }

  generateEmailBody(parentForm: any, policyHolderDetails: any) {
    this.formattedDate = this.moment.format("D MMMM YYYY");
    this.dateTime = this.moment.format("D MMMM YYYY, HH:mm:ss");
    let appointeeFullName =
      parentForm.apointeeForm.firstName +
      " " +
      parentForm.apointeeForm.middleName +
      " " +
      parentForm.apointeeForm.lastName;

    var body;

    body = `<p>Dear Sir/Madam,</p>
  <p>Greetings from SBI Life!</p>
  <p>We are pleased to confirm that your request to modify the nominee details in your policy has been accepted and processed.</p>
  <p>By updating your nomination details, you have ensured that the interest of the loved ones are secure and well protected.</p>
  <p>Your revised nominee details are given below for your reference:</p>
  <table>
  <tr>
  <th>Name of the Nominee</th>
  <th>Relationship with Insured</th>
  <th>Date of Birth</th>
  <th>Share of Benefits</th>
  <th>Name of the Appointee</th>
  <th>Appointee’s Relationship to Nominee</th>
  
 </tr>

 <tr>
 <th>${parentForm.updateNomineeForm.firstName + " " + parentForm.updateNomineeForm.middleName + " " + parentForm.updateNomineeForm.lastName}</th>
 <th>${parentForm.updateNomineeForm.relationship}</th>
<th>${parentForm.updateNomineeForm.nomineeDOB}</th>
<th>${parentForm.updateNomineeForm.allocation}</th>
<th>${appointeeFullName == "" ? "-" : appointeeFullName}</th>
<th>${parentForm.apointeeForm.relationWithNominee != "" ? parentForm.apointeeForm.relationWithNominee : "-"}</th>
 </tr>
  </table>
     
  <p>We request you to note that with the new nominee added, all previous nomination(s) present in the policy prior to this request stands cancelled.</p>
  <p>Please note that in registering the nomination the company makes no admission and express no opinion whatsoever as to its validity or effect, the policyholder and the nominee should satisfy themselves on these points with their own legal advisers.</p>
 <p>Please call us toll free on 1800 267 9090 or email us at info@sbilife.co.in for any assistance or further information in this regard.</p> 
  <p>Assuring you of our best services.</p>
  <p>Thanking you,</p>
  <p>Yours truly,<br />For SBI Life insurance Co. Ltd.</p>
  <p>This is a system generated communication and does not need signature.</p>
  <p>SBI Life Insurance Company Limited – IRDA Registration No. 111 – CIN: L99999MH2000PLC129113</p> 
 <p>Servicing Branch: SBI LIFE INSURANCE CO LTD, 2nd FLOOR, P M COMPLEX,, SAHIJNA CHINIYA ROAD,, PALAMAU, JHARKHAND, India</p> 
  <p>SBI Life Insurance Co. Ltd, 8th Level, Seawoods Grand Central, Tower 2, Plot No : R-1, Sector 40, Seawoods, Nerul Node, Navi Mumbai400706</p>
`;
    return body;
  }
}
