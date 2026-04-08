import { arch } from "os";
import { StringConstantService } from "src/app/app-string/string-constant.service";

const pdfMakeX = require("pdfmake/build/pdfmake.js");
const pdfFontsX = require("pdfmake-unicode/dist/pdfmake-unicode.js");
pdfMakeX.vfs = pdfFontsX.pdfMake.vfs;
export class QuotationNumberP01 {
  constructor(public stringConstantService: StringConstantService) {}

  pdfString: any;
  DownloadP01Pdf(
    filename: any,
    formInputByUser: any,
    calculationJSONDataReceivedFromServer: any,
  ) {
    return new Promise<string>((resolve, rejects) => {
      let doc = {
        // a string or { width: number, height: number }
        pageSize: "A4",

        // by default we use portrait, you can change it to landscape if you wish
        pageOrientation: "potrait",

        // [left, top, right, bottom] or [horizontal, vertical] or just a number for equal margins
        pageMargins: [10, 30, 10, 30],

        content: [
          {
            image: `sbiLogo`,
            width: 100,
          },
          {
            canvas: [
              {
                type: "line",
                x1: 0,
                y1: 5,
                x2: 555,
                y2: 5,
                lineWidth: 1,
                lineCap: "round",
              },
            ],
          },
          {
            margin: [0, 15, 0, 10],
            text: [
              "SBI Life Insurance Co. Ltd\nRegistered & Corporate Office: SBI Life Insurance Co. Ltd, “Natraj”, M.V. Road & Western Express Highway Junction, Andheri (East),",
              {
                text: `\nMumbai - 400 069. IRDAI Registration No. 111 Website: www.sbilife.co.in | Email: info@sbilife.co.in | CIN: L99999MH2000PLC129113\nToll Free: 1800 267 9090 (${this.stringConstantService.TollNumberTiming})\n Benefit Illustration for "SBI Life - Saral Pension(UNI: 111N130V03)" \nA Single Premium ,  Individual, Non-Linked, Non-Participating,Immediate Annuity Product`,
                style: "addressFontStyle",
                alignment: "center",
              },
            ],
            style: "addressFontStyle",
            alignment: "center",
          },

          // {
          //     style: 'smallFontSize',
          //     margin: [0, 5, 0, 0],
          //     table: {
          //         widths: ['*'],
          //         alignment: 'center',
          //         body: [
          //             [{
          //                 text: 'Introduction',
          //                 bold: true,
          //                 border: [false, false, false, false]
          //             }],
          //             [{
          //                 text: 'The main objective of the illustration is that the client is able to appreciate the features of the product and the flow of benefits in different circumstances with some level of quantification. For further information on the product and its benefits, please refer to the sales brochure and/or policy document.',
          //                 border: [false, false, false, false]
          //             }],

          //         ]
          //     }
          // },
          // {
          //     style: 'smallFontSize',
          //     margin: [0, 10, 0, 10],
          //     table: {
          //         widths: ['20%', '30%', '20%', '30%'],
          //         alignment: 'center',
          //         body: [
          //             [{
          //                 text: 'Quotation Number'
          //             }, {
          //                 text: `${formInputByUser.quotationNumber}`,
          //                 bold: true,
          //                 alignment: 'center'
          //             }, {
          //                 text: 'Channel / Intermediary'
          //             }, {
          //                 text: `${formInputByUser.str_usertype}`,
          //                 bold: true,
          //                 alignment: 'center'
          //             }]
          //         ]
          //     }
          // },
          {
            style: "smallFontSize",
            table: {
              widths: ["20%", "30%", "20%", "30%"],
              alignment: "center",
              body: [
                [
                  {
                    text: "Name of the Prospect/ Policyholder:",
                  },
                  {
                    text: `${formInputByUser.name_of_proposer}`,
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Quotation Number: ",
                  },
                  {
                    text: `${formInputByUser.quotationNumber}`,
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Age: (in Years) of the Prospect/ Policyholder ",
                  },
                  {
                    text: `${formInputByUser.ageAtEntry + " Years"}`,
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Name of the Product: ",
                  },
                  {
                    text: "SBI Life - Saral Pension",
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Name of the First Annuitant:",
                  },
                  {
                    text: `${formInputByUser.name_of_life_assured}`,
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Name of Second Annuitant:",
                  },
                  {
                    text: `${formInputByUser.secondAnnutantName}`,
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  //     {
                  //     text: 'Name of the First Annuitant:'
                  // }, {
                  //     text: `${formInputByUser.nameOfFirstAnnuitant}`,
                  //     alignment: 'center',
                  //     bold: true
                  // },
                  {
                    text: "Tag line: ",
                  },
                  {
                    text: "Single Premium, Individual, Non linked, Non Participating, Immediate Annuity Product",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "First Annuitant Age: (in Years)",
                  },
                  {
                    text: `${formInputByUser.lifeAssuredAge}`,
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Unique Identification No.: ",
                  },
                  {
                    text: "111N130V03",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "GST Rate: ",
                  },
                  {
                    text: `${formInputByUser.KFC == "Y" ? "1.9 %" : "1.8 %"}`,
                    alignment: "center",
                    bold: true,
                  },
                ],
                // [{
                //     text: 'Name of Second Annuitant:'
                // }, {
                //     text: `${formInputByUser.nameOfSecondAnnuitant}`,
                //     alignment: 'center',
                //     bold: true
                // }],
                [
                  {
                    text: "Second Annuitant Age: (in Years)",
                  },
                  {
                    text: `${
                      formInputByUser.secondAnnutantAge == ""
                        ? ""
                        : formInputByUser.secondAnnutantAge + " Years"
                    }`,
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Vesting Age: ",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Policy Term:",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Premium Payment Term: ",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Amount of Instalment Premium",
                  },
                  {
                    text: `${formInputByUser.sumAssured}`,
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Mode of Premium Payment: ",
                  },
                  {
                    text: "Single",
                    alignment: "center",
                    bold: true,
                  },
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 0],
            table: {
              widths: ["*"],
              body: [
                [
                  {
                    text: "This benefit illustration is intended to show year-wise premiums payable and benefits under the policy.",
                    alignment: "left",
                    bold: true,
                  },
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 0],
            alignment: "center",
            table: {
              widths: ["*", "*", "*", "*"],
              body: [
                [
                  {
                    text: "Policy Details",
                    //alignment: 'center',
                    fontSize: 10,
                    bold: true,
                    colSpan: 4,
                    fillColor: "#CCCCCC",
                    border: [true, true, true, true],
                  },
                  {},
                  {},
                  {},
                ],
                [
                  {
                    text: "Policy Option ",
                    alignment: "justify",
                  },
                  {
                    text: `${
                      formInputByUser.annuity_option == "Option2"
                        ? formInputByUser.annuity_option +
                          "\n" +
                          "(Joint Life Last Survivor Annuity with Return of 100% of  Purchase Price (ROP))"
                        : formInputByUser.annuity_option +
                          "\n" +
                          "(Life Annuity with Return of 100% of Purchase price (ROP))"
                    }`,
                    bold: true,
                  },
                  {
                    text: "Sum Assured Rs.",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.sumAssured} `,
                    bold: true, //alignment: 'justify'
                  },
                ],
                [
                  {
                    text: "Sum Assured on Death (at inception of the policy) Rs.",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.SumAssuredOnDeath}`,
                    bold: true, //alignment: 'justify'
                  },
                  {
                    text: "Source of Funds",
                    alignment: "justify",
                  },
                  {
                    text: `${"New Proposal "}`,
                    bold: false, //alignment: 'justify'
                  },
                ],
                [
                  {
                    text: "Annuity Payout frequency",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.ModeOfAnnuityOption}`,
                    bold: true, //alignment: 'justify'
                  },
                  {
                    text: "Annuity Payable Amount",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.date1}`,
                    bold: true, //alignment: 'justify'
                  },
                ],

                [
                  {
                    text: "Annuity Payout Start Date ",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.isBackDate}`,
                    alignment: "justify",
                  },
                  {},
                  {},
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 0],
            alignment: "center",
            table: {
              widths: ["*", "*", "*", "*"],
              body: [
                [
                  {
                    text: "Premium Summary",
                    //alignment: 'center',
                    fontSize: 10,
                    bold: true,
                    colSpan: 4,
                    fillColor: "#CCCCCC",
                    border: [true, true, true, true],
                  },
                  {},
                  {},
                  {},
                ],
                [
                  {
                    text: "",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Base Plan",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Riders",
                    alignment: "center",
                    bold: true,
                  },
                  {
                    text: "Total Installment premium",
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Instalment Premium without applicable taxes",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.BasicPrem}`,
                    alignment: "center",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                  },
                  {
                    text: `${formInputByUser.TotalInstallmentPrem}`,
                    alignment: "center",
                  },
                ],
                [
                  {
                    text: "Instalment Premium with First year applicable taxes",
                    alignment: "justify",
                  },
                  {
                    text: `${formInputByUser.fyPremium}`,
                    alignment: "center",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                  },
                  {
                    text: `${formInputByUser.fyPremium1}`,
                    alignment: "center",
                  },
                ],
                [
                  {
                    text: "Instalment Premium with applicable taxes 2nd Year onwards",
                    alignment: "justify",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                  },
                ],
              ],
            },
          },
          // {
          //     style: 'smallestFontSize',
          //     margin: [0, 15, 0, 0],
          //     table: {
          //         widths: ['*'],
          //         body: [
          //             [{
          //                 text: '(Amount in Rs.)',
          //                 alignment: 'right',
          //                 bold: true
          //             }]
          //         ]
          //     }
          // },
          {
            style: "theSmallestFontSizePossible",
            margin: [0, 15, 0, 0],
            alignment: "center",
            table: {
              widths: ["*", "*", "*", "*", "*", "*", "*"],
              body: this.getSaralPensionTable7Cols(
                calculationJSONDataReceivedFromServer,
                formInputByUser,
              ),
            },
            layout: {
              paddingRight: function (i: any, node: any) {
                return 0;
              },
              paddingLeft: function (i: any, node: any) {
                return 0;
              },
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 0],
            table: {
              widths: ["*", "*"],
              body: [
                [
                  {
                    text: "Annuity payable p.a. based on prevailing annuity rates (Rs)",
                    alignment: "left",
                  },
                  {
                    text: `${formInputByUser.Annuitypayable}`,
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "Annuity Option Selected (the Option can be changed any time before vesting)",
                    alignment: "left",
                  },
                  {
                    text: "Not Applicable",
                    alignment: "center",
                    bold: true,
                  },
                ],
              ],
            },
          },

          {
            style: "smallestFontSize",
            margin: [0, 15, 0, 0],
            table: {
              widths: ["*"],
              body: [
                [
                  {
                    text: "Notes",
                    alignment: "center",
                    bold: true,
                  },
                ],
                [
                  {
                    text: "1. The values shown above are for illustration purpose only. The actual annuity amount receivable depends on the prevailing annuity rates at the time of purchase of annuity. ",
                    alignment: "justify",
                  },
                ],
                [
                  {
                    text: "2. Annualized premium excludes underwriting extra premium, the premiums paid towards the riders, if any, and Goods & Services Tax. ",
                    alignment: "justify",
                  },
                ],
                [
                  {
                    text: "3. Refer sales literature for explanation of terms used in this illustration.",
                    alignment: "justify",
                  },
                ],
                [
                  {
                    text: "4. The surrender value shall be applicable only after six months from the date of commencement, subject to terms and conditions as stated in the policy document.",
                    alignment: "justify",
                  },
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 0],
            table: {
              widths: ["*"],
              body: [
                [
                  {
                    text: "You may receive a Welcome Call from our representative to confirm your proposal details like Date of Birth, Nominee Name, Address, Email ID, Premium Amount, Payout frequency, etc.",
                    alignment: "center",
                    bold: true,
                  },
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 20, 0, 0],
            table: {
              widths: ["*"],
              alignment: "center",
              body: [
                [
                  {
                    text: `I,${formInputByUser.proposerName}, have received the information with respect to the above, have understood the above statement before entering into the contract.`,
                    alignment: "left",
                    // fillColor: '#CCCCCC',
                    bold: true,
                  },
                ],
                [
                  {
                    text: "This document is eSigned by",
                    alignment: "left",
                    // fillColor: '#CCCCCC',
                    bold: true,
                  },
                ],
                [
                  {
                    text: `Place:${formInputByUser.place2}`,
                    alignment: "left",
                    bold: true,
                  },
                ],
                [
                  {
                    text: `Date: ${formInputByUser.date2}`,
                    alignment: "left",
                    bold: true,
                  },
                ],
              ],
            },
          },
          {
            style: "smallFontSize",
            margin: [0, 15, 0, 15],
            table: {
              widths: ["*", "*", "*"],
              alignment: "center",
              body: [
                [
                  {
                    text: "Marketing official's Signature & Company Seal",
                    alignment: "center",
                    fillColor: "#CCCCCC",
                    bold: true,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    text: `I ${formInputByUser.proposerName},have explained the premiums and benefits under the policy fully to the prospect/policyholder.`,
                    alignment: "left",
                    bold: true,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    text: `Place:${formInputByUser.place2} `,
                    alignment: "left",
                  },
                  {
                    text: `Date :  ${formInputByUser.date2}`,
                    alignment: "left",
                  },
                  {
                    text: this.Signature(formInputByUser),
                    alignment: "left",
                  },
                ],
              ],
            },
          },

          // {
          //     margin: [0, 15, 0, 0],
          //     style: 'smallFontSize',
          //     bold: true,
          //     // text: `I, ${formInputByUser.proposerName} having received the information with respect to the above, have understood the above statement before entering into the contract.`
          //     text: `I, have received the information with respect to the above, have understood the above statement before entering into the contract.`
          // },
          // {
          //     style: 'smallFontSize',
          //     margin: [0, 15, 0, 0],
          //     table: {
          //         widths: ['*', 'auto', '*'],
          //         alignment: 'left',
          //         body: [
          //             [{
          //                 alignment: 'center',
          //                 text: 'PolicyHolder\'s Signature',
          //                 fillColor: '#CCCCCC',
          //                 colSpan: 3
          //             }, {}, {}],
          //             [{
          //                 text: 'Place : _______________'
          //             }, {
          //                 text: `Date : ${today} `
          //             }, {
          //                 // text: 'IA/CIF/SP/Marketing Official\'s Signature : _______________________ '
          //                 text: ''
          //             }]
          //         ]
          //     }
          // },
          // {
          //     style: 'smallFontSize',
          //     margin: [0, 15, 0, 0],
          //     table: {
          //         widths: ['*', 'auto', '*'],
          //         alignment: 'left',
          //         body: [
          //             [{
          //                 alignment: 'center',
          //                 text: 'Marketing official\'s Signature & Company Seal',
          //                 fillColor: '#CCCCCC',
          //                 colSpan: 3
          //             }, {}, {}],
          //             [{
          //                 text: 'Place : _______________'
          //             }, {
          //                 text: `Date : ${today} `
          //             }, {
          //                 text: 'IA/CIF/SP/Marketing Official\'s Signature : _______________________ '
          //             }]
          //         ]
          //     }
          // }
        ],
        images: {
          sbiLogo:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJwAAABLCAIAAAAK4XmNAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QjMxQzM4Njc1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QjMxQzM4Njg1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCMzFDMzg2NTVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCMzFDMzg2NjVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PjkANBwAABSnSURBVHja7FwHXFPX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",
        },
        styles: {
          tableSingleRow: {
            fontSize: 15,
            bold: true,
            margin: [0, 5, 0, 15],
          },
          tableLastRow: {
            fontSize: 15,
            bold: true,
            margin: [0, 0, 0, 0],
          },
          unorderedList: {
            margin: [0, 0, 0, 15],
          },
          boldText: {
            bold: true,
          },
          smallFontSize: {
            fontSize: 8,
          },
          noBorderCellStyle: {
            border: [false, false, false, false],
          },
          addressFontStyle: {
            fontSize: 8,
            bold: true,
            alignment: "right",
          },
          benefitIllustratorHeading: {
            fontSize: 12,
            bold: true,
            margin: [0, 5, 0, 15],
          },
          benefitIllustratorHeading1: {
            fontSize: 10,
            bold: true,
            margin: [0, 5, 0, 15],
          },
          smallestFontSize: {
            fontSize: 6,
          },
          theSmallestFontSizePossible: {
            fontSize: 4,
          },
        },
      };

      // pdfMakeX.createPdf(doc).download(filename);
      pdfMakeX.createPdf(doc).open();
      // getBase64
      const pdfDocGenerator = pdfMakeX.createPdf(doc);
      pdfDocGenerator.getBase64((data: any) => {
        this.pdfString = data;
        resolve(this.pdfString);
      });
    });
  }

  Signature(formInputByUser: any) {
    let str_sign_header;
    if (formInputByUser.str_usertype === "AGENT") {
      str_sign_header =
        "(IA code- " +
        formInputByUser.code +
        ")" +
        "\n" +
        "Name of IA- " +
        formInputByUser.agentName +
        "\n" +
        "Authenticated by Id & Password";
    } else if (formInputByUser.str_usertype === "CIF") {
      str_sign_header =
        "(CIF code- " +
        formInputByUser.code +
        ")" +
        "\n" +
        "Name of CIF- " +
        formInputByUser.agentName +
        "\n" +
        "Authenticated by Id & Password";
    } else if (formInputByUser.str_usertype === "BAP") {
      str_sign_header =
        "(BAP code- " +
        formInputByUser.code +
        ")" +
        "\n" +
        "Name of Broker- " +
        formInputByUser.agentName +
        "\n" +
        "Authenticated by Id & Password";
    } else if (formInputByUser.str_usertype === "CAG") {
      str_sign_header =
        "(CAG code- " +
        formInputByUser.code +
        ")" +
        "\n" +
        "Name of Corporate Agent- " +
        formInputByUser.agentName +
        "\n" +
        "Authenticated by Id & Password";
    }
    return str_sign_header;
  }

  getSaralPensionTable7Cols(
    calculationJSONDataReceivedFromServer: any,
    formInputByUser: any,
  ) {
    let multipleRowArray = []; //Number of Rows depends on Policy Term Selected

    var pushgridRowOne = [
      {
        text: "Policy Year",
        alignment: "center",
        rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Single / Annualized premium",
        alignment: "center",
        rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Guaranteed",
        alignment: "center",
        colSpan: 5,
        noWrap: false,
      },
      {},
      {},
      {},
      {},
    ];

    var pushgridRowTwo = [
      {},
      {},
      {
        text: "Survival Benefits / Loyalty Additions",
        alignment: "center",
        // rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Other Benefits, if any",
        alignment: "center",
        // rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Maturity/Vesting Benefit",
        alignment: "center",
        // rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Death Benefit",
        alignment: "center",
        // rowSpan: 2,
        noWrap: false,
      },
      {
        text: "Min. Guaranteed Surrender Value",
        alignment: "center",
        // rowSpan: 2,
        noWrap: false,
      },
    ];

    multipleRowArray.push(pushgridRowOne);
    multipleRowArray.push(pushgridRowTwo);

    for (let i = 0; i < 11; i++) {
      alignment: "right";

      let colDataArray = [];
      colDataArray.push(
        {
          // text: `${calculationJSONDataReceivedFromServer[i].policyYr}`
          text: `${calculationJSONDataReceivedFromServer[i].PolicyYear}`,
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].SingleOrAnnualizedPrem}`,
          // text:  "sgsg"
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].SurvivalBenefit}`,
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].OtherBenefits}`,
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].MaturityVestingBenefit}`,
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].DeathBenefit}`,
        },
        {
          text: `${calculationJSONDataReceivedFromServer[i].MinGuaranteedSurrenderValue}`,
        },
      );
      multipleRowArray.push(colDataArray);
    }
    return multipleRowArray;
  }
}
function formatAmount(arg0: number) {
  Intl.NumberFormat("en-IN").format(Math.round(arg0));
}
