import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { AbrRiderDetailsService } from './abr-rider-details.service';
import { FundSwitchGlobalService } from '../../../services/fund-switch-global/fund-switch-global.service';
import { FundSwitchServiceService } from '../../fund-switch/fund-switch-service.service';
import moment from 'moment';
import { PDFDocument, rgb } from 'pdf-lib';
import pdfMake from 'pdfmake/build/pdfmake';
import { nationalities, residentStatuses } from './abr-properties';

@Injectable({
  providedIn: 'root',
})
export class AbrRiderPdfService {
 constructor() {}
  sbiLogoBase64: string =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJwAAABLCAIAAAAK4XmNAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QjMxQzM4Njc1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QjMxQzM4Njg1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCMzFDMzg2NTVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCMzFDMzg2NjVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PjkANBwAABSnSURBVHja7FwHXFPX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";

  //GeneratePdf
  generatePdf(
    formdata: any,
    policyTerm: any,
    premiumdata: any,
    policyNumber: any,
    policyDetails: any,
    isStp: any
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      const docDefination = this.generateAccidentRiderPDF(
        formdata,
        policyTerm,
        premiumdata,
        policyDetails,
        isStp
      );

      this.generatePDFViewer(
        docDefination.content,
        this.footer,
        docDefination.styles
      )
        .then((val: any) => {
          let obj = {
            policy: formdata.policyNumber,
            pdf: val,
            isRider: true,
          };
          resolve(obj); // return the final result
        })
        .catch((err) => reject(err));
    });
  }
  footer: any = (currentPage: number, pageCount: number) => {
    return {
      margin: [0, 0, 0, 0],
      fontSize: 5,
      layout: "noBorders",
      table: {
        widths: ["*"],
        body: [[{ text: "" }]],
      },
    };
  };

  async ModifyPDF(pdfstr: string, mobileNo: any, proposalNo: any) {
    return new Promise<string>(async (resolve, reject) => {
      try {
        const pdfDoc = await PDFDocument.load(pdfstr);
        const pages = pdfDoc.getPages(); // get all pages
        const formatted = moment().format("DD-MMM-YY hh:mma");
        console.log(formatted); // 👉 "12 Oct25 04:59pm"
        // Mask the mobile number (XXXXXX1234)
        let masked = "X".repeat(6) + mobileNo.slice(6);
        let str2 = `Authenticated via otp shared on mobile number ${masked} for Rider Proposal no.${proposalNo} on ${formatted}`;

        // Loop through every page and draw text
        for (const page of pages) {
          const { width } = page.getSize();

          page.drawText(str2, {
            size: 10,
            x: width - 580, // adjust for right alignment
            y: 40, // adjust for bottom margin
            color: rgb(0, 0, 0),
            lineHeight: 24,
          });
        }

        // Save and download the modified PDF
        const modifyBase64 = await pdfDoc.saveAsBase64();
        // this.downloadBase64Pdf(modifyBase64, `ABR-${proposalNo}.pdf`);

        resolve(modifyBase64);
      } catch (error) {
        console.error("Error modifying PDF:", error);
        reject(error);
      }
    });
  }

  //Download Base 64
  downloadBase64Pdf(base64Data: string, filename: string = "Document.pdf") {
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
  //generateAccident
  generateAccidentRiderPDF(
    inputObj: any,
    benifitTerm: any,
    premiumData: any,
    policyDetails: any,
    isStp: any
  ) {
        const currentdate = moment(new Date()).format("DD-MMM-YYYY");

    console.log("inputObjjjjjjj", inputObj);
    console.log("inputObjjjjjjj", premiumData);
    console.log("inputObjjjjjjj", policyDetails);
    const DOB = moment(
      policyDetails.LIFEASSUREDDOB || policyDetails.HOLDERPERSONDOB,
      "MM-DD-YYYY"
    ).format("DD/MM/YYYY");
    const nationalityLabel =
      nationalities.find((res) => res.value == inputObj.nationality)?.label ||
      "";
    const residentStatusLabel =
      residentStatuses.find((res) => res.value == inputObj.residentStatus)
        ?.label || "";
    return {
      content: [
        {
          text: "SBI Life Insurance Company Ltd",
          style: "header",
          alignment: "center",
          margin: [0, 30, 0, 0],
        },
        {
          text: "Registered & Corporate Office: Natraj, M.V. Road, & Western Express Highway Junction, Andheri (East), Mumbai – 400 069.",
          style: "smallTable",
          alignment: "center",
        },
        {
          text: "IRDAI Registration No 111 | Toll Free: 1800 267 9090 (Customer Service Timing :24 X 7) | Email: info@sbilife.co.in | Website: www.sbilife.co.in | CIN: L99999MH2000PLC129113",
          style: "smallTable",
          alignment: "center",
          margin: [0, 0, 0, 10],
        },
        {
          text: "SBI Life Insurance Company Limited and SBI are separate legal entities",
          style: "smallTable",
          alignment: "center",
        },
        {
          text: "SBI Life Insurance Co. Ltd. referred to as “SBI Life” or “The Company”",
          style: "smallTable",
          alignment: "center",
          margin: [0, 0, 0, 10],
        },
        {
          text: "Rider Addition Request Form",
          style: "header",
          alignment: "center",
          margin: [0, 0, 0, 10],
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: "Instruction for filling-up this Form:",
                      bold: true,
                    },
                    {
                      text: `(1).This form is to be filled by the Proposer/Life to be Assured in BLOCK LETTERS in BLACK INK. In case the Proposer/Life to be Assured is unable to fill this form, the person filling this form must complete the declaration in vernacular section of this form. (2)Please tick a Box ☐ where appropriate & all Questions should be answered. (3)The Proposer/Life to be Assured must authenticate any cancellation or alterations in this form. (4) Insurance is contract of utmost good faith, which required Insurer, Proposer/Life to be Assured to disclose all material facts. In case of any doubt as to whether a fact is material or not, the fact should be disclosed. (5) All documents submitted with this Form must be Self Attested by the Proposer/Life to be Assured. (6) Please attach an extra sheet, wherever additional information is to be given.`,
                    },
                  ],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
            hLineColor: () => "black",
            vLineColor: () => "black",
          },
          margin: [0, 0, 0, 10],
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  table: {
                    widths: ["50%", "50%"],
                    body: [
                      [
                        {
                          text: "Policy Number:",
                          border: [true, true, true, true],
                        },
                        {
                          text: inputObj.policyNumber,
                          border: [true, true, true, true],
                        },
                      ],
                      [
                        {
                          text: `Name of the Proposer/Life assured ${(policyDetails?.LIFEASSUREDGENDER || policyDetails?.HOLDERPERSONGENDER).toLowerCase() === "male" ? "Mr" : "Ms"}:`,
                          border: [true, true, true, true],
                        },
                        {
                          text: policyDetails?.LIFEASSUREDNAME || inputObj.name,
                          border: [true, true, true, true],
                        },
                      ],
                      [
                        {
                          text: "Date of Birth:",
                          border: [true, true, true, true],
                        },
                        { text: DOB, border: [true, true, true, true] },
                      ],
                      [
                        {
                          text: "Details of Proposer/Life Assured:",
                          colSpan: 2,
                          bold: true,
                          border: [true, true, true, true],
                        },
                        {},
                      ],
                      [
                        {
                          text: "Communication Address: ",
                          bold: true,
                          border: [true, true, true, true],
                        },
                        {
                          text: "Is there any change in your address: NO",
                          border: [true, true, true, true],
                        },
                      ],
                      [
                        {
                          text: policyDetails.ADDRESS,
                          colSpan: 2,
                          border: [true, true, true, true],
                        },
                        {},
                      ],

                      [
                        {
                          text: "Mobile No:",
                          border: [true, true, true, true],
                        },
                        {
                          text: policyDetails.HOLDER_MOBILE,
                          border: [true, true, true, true],
                        },
                      ],
                      [
                        { text: "Email ID:", border: [true, true, true, true] },
                        {
                          text: policyDetails.HOLDER_EMAILID,
                          border: [true, true, true, true],
                        },
                      ],
                      [
                        {
                          text: `I hereby authorize SBI LIFE to send any information/communication relating to this proposal/or the resulting policy through SMS /Email /Phone /Letter /WhatsApp /any other electronic mode of communication to my registered email id/mobile number.`,
                          colSpan: 2,
                          border: [true, true, true, true],
                        },
                        {},
                      ],
                      [
                        {
                          text: `Current Occupation: ${inputObj.occupationCategory == "Others" ? inputObj.otherOccupationDetails : inputObj.occupationCategory}`,
                          bold: true,
                          border: [true, true, true, true],
                        },
                        {
                          text: `Nature of Duties: ${inputObj?.natureOfDuties || ""}`,
                          bold: true,
                          border: [true, true, true, true],
                        },
                      ],
                      ...(inputObj.isDefence
                        ? [
                            [
                              {
                                text: [
                                  {
                                    text: `Defence:${inputObj.occupationCategory} Forces Force Name : `,
                                  },
                                  {
                                    text: inputObj.defenceDetails.forceName,
                                    bold: true,
                                  },
                                  { text: " Designation: " },
                                  {
                                    text: `${inputObj.defenceDetails.designation} \n\n`,
                                    bold: true,
                                  },
                                  { text: `Employee/Force No: ` },
                                  {
                                    text: inputObj.defenceDetails.employeeNo,
                                    bold: true,
                                  },
                                  { text: " Current place of posting City: " },
                                  {
                                    text: inputObj.defenceDetails.postingCity,
                                    bold: true,
                                  },
                                  { text: " Current place of posting State: " },
                                  {
                                    text: inputObj.defenceDetails.postingState,
                                    bold: true,
                                  },
                                ],
                                colSpan: 2,
                                border: [true, false, true, true],
                                margin: [0, 5, 0, 5],
                              },
                              {},
                            ],
                          ]
                        : []),
                    ],
                  },
                  layout: {
                    hLineWidth: function () {
                      return 1;
                    },
                    vLineWidth: function () {
                      return 1;
                    },
                  },
                },
              ],
            ],
          },
          layout: "noBorders",
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  table: {
                    widths: ["50%", "50%"],
                    body: [
                      [
                        {
                          // text: [
                          //   { text: 'Resident Status: ', bold: true },
                          //   residentStatusLabel
                          // ],
                          text: [
                            { text: "Resident Status: ", bold: true },
                            `${
                              nationalityLabel.includes("India")
                                ? "Resident Indian"
                                : nationalityLabel.includes("NRI")
                                  ? "Non Resident Indian"
                                  : ""
                            }`,         
                          ],
                          colSpan: 2,
                          border: [true, true, true, true],
                        },
                        {},
                      ],
                      [
                        {
                          text: `Nationality: ${nationalityLabel}`,
                          bold: true,
                          border: [true, true, true, true],
                        },
                        {
                          text: `Current Country of Residence: ${
                            nationalityLabel?.includes("India")
                              ? "India"
                              : (nationalityLabel ?? "")
                          }`,
                          bold: true,
                          border: [true, true, true, true],
                        },
                      ],
                    ],
                  },
                  layout: {
                    hLineWidth: function () {
                      return 1;
                    },
                    vLineWidth: function () {
                      return 1;
                    },
                  },
                },
              ],
            ],
          },
          layout: "noBorders",
          margin: [0, 20, 0, 0],
          pageBreak: "after",
        },
        {
          table: {
            widths: ["*", "auto"],
            body: [
              [
                {
                  text: "HEALTH & OTHER DETAILS OF LIFE ASSURED:",
                  bold: true,
                  colSpan: 2,
                  alignment: "left",
                  border: [true, true, true, true],
                },
                {},
              ],
              [
                {
                  stack: [
                    "Have any of your applications or reinstatements for life, accident, health, critical illness, or disability insurance ever been declined, postponed, accepted with extra premium, or issued with modified terms?",
                    ...(inputObj.insuranceHistory == true
                      ? [
                          {
                            text: `If Yes, Details: ${inputObj.insuranceHistoryDetails}`,
                          },
                        ]
                      : []),
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
                {
                  text: inputObj.insuranceHistory === true ? "YES" : "No",
                  alignment: "center",
                  border: [true, true, true, true],
                },
              ],
              [
                {
                  stack: [
                    "Are you exposed to any special hazard associated with your occupation (e.g. mines, chemical factory, explosives, corrosives, etc) which may render you susceptible to injuries or illnesses?",
                    ...(inputObj.occupationalHazard == true
                      ? [
                          {
                            text: `If Yes, Details: ${inputObj.occupationalHazardDetails}`,
                          },
                        ]
                      : []),
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
                {
                  text: inputObj.occupationalHazard === true ? "YES" : "NO",
                  alignment: "center",
                  border: [true, true, true, true],
                },
              ],
              [
                {
                  stack: [
                    "Do you take part in or do you have any intention of taking part in any hazardous sports, hobbies, activities or pursuits (e.g. mountaineering, diving, racing or aviation other than as a fare paying passenger) that could be dangerous in any way?",
                    ...(inputObj.hazardousActivity == true
                      ? [
                          {
                            text: `If Yes, Details: ${inputObj.hazardousActivityDetails}`,
                          },
                        ]
                      : []),
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
                {
                  text: inputObj.hazardousActivity === true ? "YES" : "NO",
                  alignment: "center",
                  border: [true, true, true, true],
                },
              ],
              [
                {
                  stack: [
                    "Do you have, or have you ever had, any condition affecting mobility, vision, or mental/physical health—including congenital issues, stroke, epilepsy, paralysis, psychiatric disorders, or any condition requiring ongoing medical care?",
                    ...(inputObj.healthCondition == true
                      ? [
                          {
                            text: `If Yes, Details: ${inputObj.healthConditionDetails}`,
                          },
                        ]
                      : []),
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
                {
                  text: inputObj.healthCondition === true ? "YES" : "NO",
                  alignment: "center",
                  border: [true, true, true, true],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 30, 0, 10],
        },
        {
          table: {
            headerRows: 1,
            widths: ["20%", "15%", "15%", "15%", "15%", "20%"],
            body: [
              [
                {
                  text: "Rider Cover Details:",
                  bold: true,
                  colSpan: 6,
                  fillColor: "#d3eaf8",
                  alignment: "left",
                },
                {},
                {},
                {},
                {},
                {},
              ],
              [
                {
                  text: "Rider*",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
                {
                  text: "Rider Term\n(Yrs)",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
                {
                  text: "Rider Premium\nPayment Term\n(Yrs)",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
                {
                  text: "Rider Premium\nFrequency",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
                {
                  text: "Rider Sum\nAssured (Rs.)",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
                {
                  text: "Rider Premium\nPayable (Rs.)",
                  bold: true,
                  fillColor: "#d3eaf8",
                  alignment: "center",
                },
              ],
              [
                {
                  text: "Accidental Death Benefit (ADB)",
                  color: "#888",
                  alignment: "left",
                },
                { text: premiumData.AdbTerm, alignment: "center" },
                {
                  text: `${inputObj.showADB ? policyDetails?.OutstandingPPT : 0}`,
                  alignment: "center",
                },
                {
                  text: `${inputObj.showADB ? policyDetails?.FREQUENCY : "N/A"}`,
                  alignment: "center",
                }, // You can replace with actual frequency if available
                { text: premiumData.AdbSumassured, alignment: "center" },
 {
                  text: `${this.formatIndianNumberWithZero(premiumData.AdbPremium)}`,
                  alignment: "center",
                },
              ],
              [
                {
                  text: "Accidental Partial Permanent Disability Benefit (APPD)",
                  color: "#888",
                  alignment: "left",
                },
                { text: premiumData.AppdTerm, alignment: "center" },
                {
                  text: `${inputObj.showATPD ? policyDetails?.OutstandingPPT : 0}`,
                  alignment: "center",
                },
                {
                  text: `${inputObj.showATPD ? policyDetails?.FREQUENCY : "N/A"}`,
                  alignment: "center",
                }, // same here
                { text: premiumData.AppdSumassured, alignment: "center" },
{
                  text: `${this.formatIndianNumberWithZero(premiumData.AppdPremium)}`,
                  alignment: "center",
                },              ],
              [
                {
                  text: `Applicable Tax Amount** (Rs) : `,
                  colSpan: 4,
                  alignment: "left",
                },
                {},
                {},
                {},
                {
                  text: premiumData.RiderSumTax,
                  bold: true,
                  colSpan: 2,
                  alignment: "center",
                },
                {},
              ],
              [
                {
                  text: `Total Rider Instalment Premium Payable (Rs) :`,
                  colSpan: 4,
                  alignment: "left",
                },
                {},
                {},
                {},
                {
                  text: premiumData.ToatalRiderPremium,
                  bold: true,
                  colSpan: 2,
                  alignment: "center",
                },
                {},
              ],
              [
                {
                  text: "*For addition of different riders, separate Rider Addition Request Form to be used.\n**Taxes shall be applicable as mandated by Government of India from time to time.",
                  colSpan: 6,
                  alignment: "left",
                  fontSize: 9,
                },
                {},
                {},
                {},
                {},
                {},
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 0, 0, 10],
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: "Acknowledgement of consent notice by the Proposer / Life Assured:",
                      bold: true,
                      margin: [0, 0, 0, 5],
                    },
                    {
                      text: "I acknowledge that the Company needs my explicit consent to process my personal information/data as necessary to conduct/continue business with me, in the manner given hereunder. I confirm to have read and understood the same.",
                      margin: [0, 0, 0, 10],
                    },
                    {
                      text: "Declarations and Authorisations by the Proposer / Life Assured:",
                      bold: true,
                      margin: [0, 0, 0, 5],
                    },
                    {
                      text: [
                        "1. I hereby agree and declare that:\n\n",
                        "(a) I am aware that ",
                        {
                          text:
                            (inputObj.showADB
                              ? "Accidental Death Benefit (ADB), "
                              : "") +
                            (inputObj.showATPD
                              ? "Accidental Partial Permanent Disability Benefit (APPD)"
                              : ""),
                          color: "#888",
                        },

                        " is a ",
                        {
                          text:
                            policyDetails?.BENEFIT_TERM ==
                            policyDetails?.PAYMENT_TERM
                              ? "Regular"
                              : policyDetails?.PAYMENT_TERM == "1"
                                ? "Single"
                                : "Limited",
                          color: "#888",
                        },
                        " Premium Rider and I would need to pay Rider Premium for ",
                        { text: policyDetails?.OutstandingPPT, color: "#888" },
                        " years (Premium Payment Term) and have selected the Rider and the options applicable/available for me.",
                      ],
                      margin: [0, 0, 0, 5],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          pageBreak: "after",
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: [
                        {
                          text: "(b)	I have received and fully understood the terms and benefits of the Rider which I have applied for.\n\n",
                        },
                        {
                          text: "(c)	I have answered the questions in the Rider Request Form after having fully understood the nature of the questions and the importance of disclosing all requested information in true, accurate and complete manner. I understand that the information provided by me will form the basis of the Rider cover, to be issued upon acceptance of this proposal/Rider Request Form.\n\n",
                        },
                        {
                          text: '(d)	To the best of my knowledge, the statements, answers, particulars and/or any supporting documents given by me are true and complete in all respects, and I have not concealed any material information which may affect the decision of SBI Life Insurance Company Ltd. (the "Company") to assess the risk to be underwritten under this proposal/ Rider Request Form.\n\n',
                        },
                        {
                          text: "(e)	Documents (if any) submitted by me along with this Rider Request Form are the relevant true copies of the originals which are authentic and valid.\n\n",
                        },
                        {
                          text: "(f)	I understand that the statements in this Rider Request Form constitute warranties. If there is any mis-statement or suppression of material information or if any untrue statements are contained therein or in case of fraud, the Rider cover  issued, basis  this Rider Request Form shall be treated as void subject to the provisions of Section 45 of the Insurance Act, 1938, as amended from time to time.\n\n",
                        },
                        {
                          text: "(g)	After submission of this Rider Request Form, but before the acceptance of risk or issuance of the rider policy document by the Company, (i) if there are any adverse circumstances connected with my/our occupation, financial condition, health condition, or (ii) if a proposal for assurance on my life or on the life to be assured or any other insurance company has been withdrawn or dropped, or accepted at an increased Premium or on terms other than as proposed by me or Life to be Assured, I shall forthwith intimate the same to the Company, in writing to reconsider the terms of acceptance of this Proposal/Rider Request Form. Any omission on my/our part to do so shall render the Rider cover invalid and void. The Company reserves the right to accept, decline or offer alternate terms on my/our proposal for life/ health insurance.\n\n",
                        },
                        {
                          text: "(h)	I undertake to inform the Company of any changes in KYC related data therein, immediately. In case any of the information is found to be false or untrue or misleading or misrepresenting, I am aware that I may be held liable for it.\n\n",
                        },
                        {
                          text: "2.	Further, I understand and agree that: \n\n",
                        },
                        {
                          text: "(a)	coverage of risks by the Company, pursuant to this Rider Request Form, shall only commence after (i) acceptance of the proposal/Rider Request Form by the Company and such acceptance is communicated to me in writing; and (ii) payment of Rider Premium including applicable taxes, for the resulting policy, in full to the Company in accordance with applicable law.\n\n",
                        },
                        {
                          text: "(b)	all Rider Premiums under resultant Rider policy/ies to be issued, pursuant to this Rider Request Form, shall be paid from bonafide sources and in accordance with the provisions of the Prevention of Money Laundering Act, 2002 (as amended from time to time) or any other applicable laws.\n\n",
                        },
                        {
                          text: "(c)	the payer of Rider Premium is liable to pay all the applicable taxes and/or any other statutory levy/duty/ surcharge, at the rate notified by the State Government or Central Government of India, from time to time, as per the applicable tax laws on Rider Premium and/or other charges (if any) as per the product features.",
                        },
                      ],
                      margin: [0, 0, 0, 0],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 30, 0, 0],
          pageBreak: "after",
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: [
                        {
                          text: "(d)	any resulting Rider policy, issued basis this Rider Request form, will be governed by the provisions of the Insurance Act, 1938 and the Indian Contract Act, 1872, as amended from time to time, and all other applicable statutes and prevailing laws in India.\n\n",
                        },
                        {
                          text: "(e)	the information pertaining to my proposal or policy will be sent to the mobile number given in the Rider Request Form or to the number subsequently changed by me.\n\n",
                        },
                        {
                          text: "3.	I hereby voluntarily give my specific, informed, unconditional and unambiguous consent and authorization:\n\n",
                        },
                        {
                          text: "(a)	to my past and present employers / business associates, any doctor/medical examiner / hospital / laboratory / clinic / insurance company (notwithstanding any usage or custom or rules/ regulations of such hospital or laboratory or clinic) to disclose and furnish such documents regarding my employment/business, my health and habits or health and habits of the life to be assured (without taking the prior consent of my family or of any member thereof) to the Company, as it may require either for the purpose of processing my proposal for insurance/Rider cover or at any time thereafter, for any other purpose in relation to the Rider cover/cover that may be issued in pursuance of this proposal/Rider Request Form.\n\n",
                        },
                        {
                          text: "(b)	to the Company to furnish, without any reference to me or my family or any member thereof, any details/ information furnished in this Rider Request Form to any judicial or statutory or other authority, or to any insurer or reinsurer in connection with the processing of this proposal for insurance/Rider Cover, or to use for the purpose of servicing (including renewals) and settlement of claims under the resultant Rider cover/policy, as well as for profiling purposes.\n\n",
                        },
                        {
                          text: "(c)	to the Company to assess the health status and conduct screening / confirmation / telephonic verification/reconfirmation of the life/ lives to be assured, including the health status through medical examinations which may include laboratory tests, cardiology, radiological investigations and other medical tests, including blood tests to detect bacterial/viral/fungal infections, if required by the Company, including without limitation to undergo HIV1/2 tests - I understand that this test is only for screening purpose and not confirmatory for HIV/AIDS or any other sickness or ailment.\n\n",
                        },
                        {
                          text: "(d)	to the Company to provide and receive my data to/from banks, financial institutions, credit bureaus, insurance repository, third party service providers that the Company may have tie-ups with and insurance agent/ insurance intermediary (if any) for this proposal/ resulting policy for verification of the details of this proposal/Rider Request Form, servicing my Rider cover/policy or settlement of claims.\n\n",
                        },
                        {
                          text: "(e)	to the bank, financial institution, insurance agent or insurance intermediary concerned to provide a copy of my/ our KYC documents available with them to the Company.\n\n",
                        },
                        {
                          text: "(f)	the Company to consider data furnished above in the Rider Request Form and in this declaration for the purpose of retrieving KYC identifier (if the KYC identifier has not been provided by me) from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. Such information shall include (a) personal information such as name, parent’s name, date of birth, gender, PAN details, etc.; (b) proof of address; (c) proof of identification; (d) contact details; and (e) documents such as certificates to verify the above information.\n\n",
                        },
                      ],
                      margin: [0, 0, 0, 5],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 30, 0, 0],
          pageBreak: "after",
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: [
                        {
                          text: "(g)	to receiving information from CKYCR through sms / email on the above registered number/email address. Further, I hereby provide my consent to the Company to download and retrieve my KYC details and records from CKYCR, for the purpose of verification of my identity and address from the database of CKYCR. \n\n",
                        },
                        {
                          text: "(h)	to the Company to receive, collect, process, use, store, disclose, transfer, share, or handle my/our sensitive personal data or information, as defined in the Information Technology (Reasonable security practices and procedures and sensitive personal data or information) Rules 2011 and ‘personal data’ as defined under the Digital Personal Data Protection Act, 2023 (as amended from time to time), solely for the purpose of evaluation of the proposal/ issuance and servicing of Rider cover/policy,  including sharing it with contracted third parties, reinsurers, appointed representatives, or vendors associated with the Company for various purposes and outsourced activities exclusively related to the evaluation of the proposal, issuance and servicing of the policy, investigation/settlement of claims, fraud prevention, and monitoring. I understand that, following the conclusion of the business relationship with the Company, my data (including my sensitive personal data or information) shall be retained for the requisite period as prescribed under the applicable laws for the time being in force.\n\n",
                        },
                        {
                          text: "4.	Notwithstanding the provision of any law, usage, custom or convention for the time being in force prohibiting any doctor, hospital and/or employer from divulging any knowledge or information about me/Life Assured concerning my health or employment, I, my heirs, executors, administrator or any other person or persons having interest of any kind whatsoever in the life insurance cover provided to me, hereby agree that such authority, having such knowledge or information, shall be at any time at liberty to divulge any such knowledge or information to the Company.\n\n",
                        },
                        {
                          text: "5.	I understand that I am voluntarily giving my authorization for sharing of the above data to the specified third parties and for the specified purposes only, as described herein. This consent shall hold good even if I register my number with the National Customer Preference Register (NCPR). I understand that I have the right to: (a) withdraw my consent at any time where my personal data is processed by the Company with my consent; and (b) file a complaint with the Company and/or the relevant data protection authority in respect of performance of the Company’s obligations in relation to my personal data.\n\n",
                        },
                        {
                          text: `6.	I have read and understood in detail, SBI Life Insurance Company's Privacy Policy available at https://www.sbilife.co.in/en/privacy-policy \n\n`,
                        },
                        {
                          text: "<<I agree that by submitting this application, I will be bound by all the statements/disclosures of material facts made through the electronic process in the same manner and to the same extent, as if I have signed and submitted the written proposal for insurance to the Company. I accept and agree to affix my signature (in electronic mode/tablet/mobile) here>>\n\n",
                        },
                        { text: " I agree to the above declaration. \n\n" },
                      ],
                      margin: [0, 0, 0, 5],
                    },
                    {
                      columns: [
                        {
                          width: "50%",
                          table: {
                            widths: ["*"],
                            body: [
                              [
                                {
                                  text: `Signature of the Proposer This document is eSigned by\n${policyDetails?.LIFEASSUREDNAME}`,
                                  alignment: "center",
                                  margin: [5, 5, 5, 5],
                                  border: [true, true, true, true],
                                },
                              ],
                            ],
                          },
                          layout: {
                            hLineWidth: () => 1,
                            vLineWidth: () => 1,
                          },
                        },
                      ],
                      columnGap: 20,
                    },
                    {
                      columns: [
                        {
                          width: "20%",
                          text: [
                            { text: "Place: ", bold: true },
                            `${policyDetails?.HOLDER_PERMANENT_CITY || "-"}`,
                          ],
                          margin: [0, 10, 0, 0],
                        },
                        {
                          width: "30%",
                          text: [
                            {
                              text: "Date: ",
                              bold: true,
                              decoration: "underline",
                            },
                            `${currentdate}`,
                          ],
                          margin: [0, 10, 0, 0],
                        },
                        {
                          width: "50%",
                          text: "",
                          margin: [0, 10, 0, 0],
                        },
                      ],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 30, 0, 10],
          pageBreak: "after",
        },

        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: [
                        {
                          text: "DECLARATION WHEN THE RIDER REQUEST FORM IS FILLED BY A PERSON OTHER THAN THE PROPOSER/LIFE INSURED ",
                          bold: true,
                          fontSize: 10,
                        },
                        { text: "OR ", bold: true },
                        {
                          text: "ON BEHALF OF A DISABLED PROPOSER/LIFE INSURED ",
                          bold: true,
                          fontSize: 10,
                        },
                        { text: "OR ", bold: true },
                        {
                          text: "PROPOSER/LIFE INSURED SIGNS IN A VERNACULAR LANGUAGE ",
                          bold: true,
                          fontSize: 10,
                        },
                        { text: "OR ", bold: true },
                        {
                          text: "PROPOSER/LIFE INSURED IS ILLITERATE ",
                          bold: true,
                          fontSize: 10,
                        },
                        {
                          text: "<<For physical printing/assisted sales>>",
                          fontSize: 9,
                        },
                      ],
                      margin: [0, 0, 0, 8],
                    },
                    {
                      text: "I hereby declare that I have read out and explained the contents of this Rider Request Form and all other documents incidental to availing the Rider cover/ policy from SBI Life Insurance Company Ltd. to the Proposer/Life Insured and that he/she said that he/she has understood the same and that he / she agrees to abide by all the terms and conditions of the same.",
                      margin: [0, 0, 0, 8],
                    },
                    {
                      text: [
                        {
                          text: "I hereby declare that I have fully explained to the Life Insured / Proposer the answers to the questions that form the basis ",
                        },
                        {
                          text: "of the contract of assurance, Rider cover/policy features, terms and conditions and about eIA and the Proposer / Life Assured ",
                        },
                        {
                          text: "has understood that if there is any mis-statement or suppression of material information or if any untrue statements, ",
                        },
                        {
                          text: "or in case of fraud, the said contract shall be treated as per the provisions of Section 45 of the Insurance Act 1938 ",
                        },
                        {
                          text: "as amended from time to time and the Proposer /Life Insured has completely understood the ",
                        },
                        {
                          text: "importance of giving complete and accurate information to every question in the Rider Request Form and the  ",
                        },
                        {
                          text: "importance of each declaration in the Rider Request Form.\n\n",
                        },
                        {
                          text: "I hereby declare that I have explained the contents of this form to the Proposer/Life Insured ",
                        },
                        {
                          text: "in___________________ Language, that I have truly and correctly recorded the answers given by the Proposer/Life ",
                        },
                        {
                          text: "Insured and that the Life Insured has affixed his/her thumb impression (if applicable) on the Rider Request Form ",
                        },
                        {
                          text: "in my presence, after fully understanding the contents thereof.\n\n",
                        },
                      ],
                      margin: [0, 0, 0, 0],
                    },
                    {
                      columns: [
                        {
                          width: "50%",
                          table: {
                            widths: ["*"],
                            body: [
                              [
                                {
                                  text: `Signature of the Person making the Declaration\n${policyDetails?.LIFEASSUREDNAME || inputObj.name}`,
                                  alignment: "center",
                                  margin: [5, 5, 5, 5],
                                  border: [true, true, true, true],
                                },
                              ],
                            ],
                          },
                          layout: {
                            hLineWidth: () => 1,
                            vLineWidth: () => 1,
                          },
                        },
                      ],
                      margin: [0, 10, 0, 0],
                    },
                    {
                      columns: [
                        {
                          width: "50%",
                          text: [
                            { text: "Name and Address: ", bold: true },
                            "______________________",
                          ],
                          margin: [0, 10, 0, 0],
                        },
                        {
                          width: "20%",
                          text: [
                            { text: "Place: ", bold: true },
                        `${policyDetails?.HOLDER_PERMANENT_CITY || "-"}`,
                         ],
                          margin: [0, 10, 0, 0],
                        },
                        {
                          width: "30%",
                          text: [
                            {
                              text: "Date: ",
                              bold: true,
                              decoration: "underline",
                            },
                             `${currentdate}`,
                          ],
                          margin: [0, 10, 0, 0],
                        },
                      ],
                    },
                    {
                      text: "I hereby state that the contents of the form and documents have been fully explained to me in the language I understand and that I have fully understood the significance of the same.",
                      margin: [0, 10, 0, 10],
                    },
                    {
                      columns: [
                        {
                          width: "50%",
                          table: {
                            widths: ["*"],
                            body: [
                              [
                                {
                                  text: `Signature of the Proposer This document is eSigned by\n${policyDetails?.LIFEASSUREDNAME || inputObj.name}`,
                                  alignment: "center",
                                  margin: [5, 5, 5, 5],
                                  border: [true, true, true, true],
                                },
                              ],
                            ],
                          },
                          layout: {
                            hLineWidth: () => 1,
                            vLineWidth: () => 1,
                          },
                        },
                      ],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 30, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
        },
        {
          table: {
            widths: ["*"],
            body: [
              [
                {
                  stack: [
                    {
                      text: [
                        { text: "Disclaimer \n\n", bold: true },
                        {
                          text: "(A) Post acceptance of rider please ensure payment is completed through successful mandate registration or online payment. Rider request will be cancelled if premium is not paid or new mandate registered.\n\n",
                        },
                        {
                          text: "(B) Once rider is accepted, partial payment of rider premium or renewal premium is not allowed. Policyholder to ensure total premium including rider premium is paid.\n\n",
                        },
                        {
                          text: `(C) Rider acceptance offer will terminate if premium is not paid within policy due date\n\n`,
                        },
                        {
                          text: "(D) If renewal premium is debited from your bank account based on your existing mandate while rider request is under process, same will be refunded”. This is for cases where auto debit request is already sent to Bank\n\n",
                        },
                      ],
                      margin: [0, 0, 0, 5],
                    },
                  ],
                  border: [true, true, true, true],
                  margin: [5, 5, 5, 5],
                },
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
          },
          margin: [0, 30, 0, 0],
          pageBreak: "before",
        },
      ],
      styles: {
        smallTable: {
          fontSize: 10,
          header: {
            fontSize: 16,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
        },
      },
    };
  }
  async saveBase64PDF(pdfDocument: any) {
    return new Promise((resolve, reject) => {
      try {
        const pdfDocGenerator = pdfMake.createPdf(
          pdfDocument,
          undefined,
          undefined,
          pdfMake.vfs
        );
        pdfDocGenerator.getBase64((data: any) => {
          var pdfstring = data;
          // pdfDocGenerator.open();
          resolve(pdfstring);
        });
      } catch (error) {}
    });
  }
  generatePreAbrmailPDF(
    inputObj: any,
    benifitTerm: any,
    premiumData: any,
    policyDetails: any
  ) {
    console.log("inputObjjjjjjj", inputObj);
    console.log("inputObjjjjjjjpremiumData", premiumData);
    console.log("inputObjjjjjjjpolicyDetails", policyDetails);
    const age = moment().diff(
      moment(policyDetails?.HOLDERPERSONDOB, "MM-DD-YYYY"),
      "years"
    );
    // const Lage  = moment(policyDetails.LIFEASSUREDDOB || policyDetails.HOLDERPERSONDOB, "MM-DD-YYYY").format("DD/MM/YYYY")
    var returnRiderTableData = () => {
      let riderTable = [];
      {
        riderTable.push(
          [
            {
              text: "Accident Benefit Rider Details",
              bold: true,
              fontSize: 8,
              colSpan: 8,
              alignment: "center",
              fillColor: "#CCCCCC",
            },
            {},
            {},
            {},
            {},
            {},
            {},
            {},
          ],
          [
            {
              text: "Benefit Option",
              alignment: "center",
              fontSize: 8,
              bold: true,
            },
            {
              text: "Rider Policy Term (Years)",
              alignment: "center",
              fontSize: 8,
              bold: true,
            },
            {
              alignment: "center",
              text: "Rider Premium Payment Term (Years)",
              fontSize: 8,
              bold: true,
            },
            {
              text: "Mode / Frequency of Premium Payment",
              alignment: "center",
              fontSize: 8,
              bold: true,
            },
            {
              alignment: "center",
              text: "Rider Sum Assured (Rs)",
              fontSize: 8,
              bold: true,
            },
            {
              alignment: "center",
              text: "Rider Installment Premium without GST (Rs)",
              fontSize: 8,
              bold: true,
            },
            {
              alignment: "center",
              text: "GST Amount(Rs)",
              fontSize: 8,
              bold: true,
            },
            {
              alignment: "center",
              text: "Rider Installment Premium with GST (Rs)",
              fontSize: 8,
              bold: true,
            },
          ],
        );
      }
      riderTable.push([
        {
          text: "Option A:Accidental Death Benefit(ADB)",
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          text: `${premiumData.AdbTerm} `,
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${inputObj.showADB ? policyDetails?.OutstandingPPT : 0} `,
          fontSize: 8,
          bold: true,
        },
        {
          text: `${inputObj.showADB ? policyDetails?.FREQUENCY : "N/A"}`,
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AdbSumassured}`,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AdbPremium}`,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AdbRiderTax} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AdbPremWithGst} `,
          fontSize: 8,
          bold: true,
        },
      ]);

      riderTable.push([
        {
          text: "Option B:Accidental Partial Permanent Disability Benefit (APPD)",
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          text: `${inputObj.AppdTerm} `,
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${inputObj.showATPD ? policyDetails?.OutstandingPPT : 0} `,
          fontSize: 8,
          bold: true,
        },
        {
          text: `${inputObj.showATPD ? policyDetails?.FREQUENCY : "N/A"}`,
          alignment: "center",
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AppdSumassured} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AppdPremium} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AppdRiderTax} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.AppdPremWithGst} `,
          fontSize: 8,
          bold: true,
        },
      ]);

      riderTable.push([
        {
          text: "",
          fontSize: 8,
        },
        {
          text: "",
          fontSize: 8,
        },
        {
          text: "",
          fontSize: 8,
        },
        {
          text: "",
          fontSize: 8,
        },
        {
          alignment: "center",
          text: `Total`,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.RiderSum} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.RiderSumTax} `,
          fontSize: 8,
          bold: true,
        },
        {
          alignment: "center",
          text: `${premiumData.ToatalRiderPremium} `,
          fontSize: 8,
          bold: true,
        },
      ]);
      return riderTable;
    };
    return {
      content: [
        {
          text: "SBI Life Insurance Company Ltd",
          style: "smallFontSize",
          alignment: "center",
          margin: [0, 30, 0, 0],
        },
        {
          text: "Registered & Corporate Office: Natraj, M.V. Road, & Western Express Highway Junction, Andheri (East), Mumbai – 400 069.",
          style: "smallFontSize",
          alignment: "center",
        },
        {
          text: "IRDAI Registration No 111",
          style: "smallFontSize",
          alignment: "center",
        },
        {
          text: "Website: www.sbilife.co.in | Email: info@sbilife.co.in | CIN: L99999MH2000PLC129113",
          style: "smallFontSize",
          alignment: "center",
        },
        {
          text: " Toll Free: 1800 267 9090 (Customer Service Timing : 24X7)",
          style: "smallFontSize",
          alignment: "center",
          margin: [0, 0, 0, 10],
        },
        {
          text: "Rider Premium Quotation",
          style: "smallFontSize",
          alignment: "center",
        },
        {
          text: "SBI Life - Accident Benefit Rider (111B041V01) | An Individual Non-Linked Health Insurance Pure Risk Rider",
          style: "smallFontSize",
          alignment: "center",
          margin: [0, 0, 0, 20],
        },
        {
          text: "Quotation No. :______________________________ ",
          style: "smallFontSize",
          bold: true,
        },
        {
          style: "smallFontSize",
          margin: [0, 10, 0, 0],
          table: {
            widths: ["*", "*", 10, "*", "*"], // 👈 added 3rd narrow spacer column
            body: [
              [
                {
                  alignment: "center",
                  text: "Proposer and Life Assured Details",
                  bold: true,
                  colSpan: 2,
                  fillColor: "#CCCCCC",
                },
                {},
                { text: "", border: [true, false, true, false] }, // 👈 only vertical lines
                {
                  alignment: "center",
                  text: "Base Policy Details",
                  bold: true,
                  colSpan: 2,
                  fillColor: "#CCCCCC",
                },
                {},
              ],
              [
                {
                  text: "Name of the Prospect/Policyholder",
                  alignment: "center",
                },
                { text: inputObj.name, alignment: "center", bold: true },
                { text: "", border: [true, false, true, false] }, // 👈 only vertical lines
                { text: "Base Policy No.", alignment: "center" },
                {
                  text: `${policyDetails.policyNumber}`,
                  alignment: "center",
                  bold: true,
                },
              ],
              [
                {
                  text: "Current Age of the Prospect / Policyholder (Years)",
                  alignment: "center",
                },
                { text: `${age}`, alignment: "center", bold: true },
                { text: "", border: [true, false, true, false] },
                { text: "Plan Name", alignment: "center" },
                {
                  text: `${policyDetails.productName}`,
                  alignment: "center",
                  bold: true,
                },
              ],
              [
                { text: "Name of the Life Assured", alignment: "center" },
                {
                  text: policyDetails?.LIFEASSUREDNAME,
                  alignment: "center",
                  bold: true,
                },
                { text: "", border: [true, false, true, false] },
                {
                  text: "Outstanding Policy Term (Years)",
                  alignment: "center",
                },
                {
                  text: `${policyDetails.OutstandingPT}`,
                  alignment: "center",
                  bold: true,
                },
              ],
              [
                {
                  text: "Current Age of the Life Assured (Years)",
                  alignment: "center",
                },
                { text: `${age}`, alignment: "center", bold: true },
                { text: "", border: [true, false, true, false] },
                { text: "UIN", alignment: "center" },
                {
                  text: `${policyDetails.UIN}`,
                  alignment: "center",
                  bold: true,
                },
              ],
              [
                { text: "Gender of the Life Assured", alignment: "center" },
                {
                  text:
                    policyDetails?.LIFEASSUREDGENDER ||
                    policyDetails?.HOLDERPERSONGENDER,
                  alignment: "center",
                  bold: true,
                },
                { text: "", border: [true, false, true, false] },
                {
                  text: "Outstanding Premium Payment Term (Years)",
                  alignment: "center",
                },
                {
                  text: `${policyDetails.OutstandingPPT}`,
                  alignment: "center",
                  bold: true,
                },
              ],
            ],
          },
        },
        {
          style: "smallestFontSize",
          margin: [0, 10, 0, 0],
          table: {
            widths: ["*", "*", "*", "*", "*", "*", "*", "*"],
            body: returnRiderTableData(),
          },
        },
        {
          text: "GST Rate (Rate of Applicable Tax) for Rider: NIL",
          style: "smallFontSize",
          alignment: "left",
          margin: [0, 10, 0, 0],
        },
        {
          style: "smallFontSize",

          margin: [0, 10, 0, 0],

          table: {
            widths: ["*"],

            alignment: "center",

            body: [
              [
                {
                  text: "Notes :",

                  bold: true,

                  border: [false, false, false, false],
                },
              ],

              [
                {
                  text: `1. Annualized premium shall be the premium amount payable in a year, excluding taxes, rider premiums, underwriting extra premiums and loadings for modal premiums.`,
                  border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `2. All Benefit amounts are derived on the assumption that the policies are "inforce” and for a healthy individual. The exact premium will be determined only at the time of acceptance of risk cover on life to be assured.`,
                  border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `3. For more details on risk factor, terms and conditions, please read sales brochure of the particular plan carefully before concluding a sale.`,
                  border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `4. The premium payment frequency of rider cannot be different from the premium frequency of the base policy`,
                  border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `5. Tax laws are subject to change from time to time. Please consult your tax advisor for further details.`,
                  border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `6. Goods and Service Tax (GST)/ Cess and / or any other statutory levy/duty/surcharge at the rate notified by the Central Government / State Government / Union territory of India from time to time, shall be levied on premium / charges (as applicable) as per the provisions of the prevalent tax law.               `,
                  border: [false, false, false, false],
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
                  text: "Important:",
                  bold: true,
                  fillColor: "#CCCCCC",
                  // border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `You may receive a Welcome Call from our representative to confirm your proposal details like Date of Birth, Nominee Name, Address, Email ID, Sum Assured, Premium amount, Premium Payment Term etc.`,
                  // border: [false, false, false, false],
                },
              ],
              [
                {
                  text: `You may have to undergo Medical tests based on our underwriting requirements.`,
                  // border: [false, false, false, false],
                },
              ],
            ],
          },
        },
        {
          margin: [0, 30, 0, 0],
          pageBreak: "before",
          table: {
            widths: ["*", "*", "*", "*"],
            alignment: "center",
            body: this.returnOfficialSignaturesforname(),
          },
        },
      ],
      styles: {
        smallTable: {
          fontSize: 10,
          header: {
            fontSize: 16,
            bold: true,
            alignment: "center",
            margin: [0, 0, 0, 10],
          },
        },
        smallFontSize: {
          fontSize: 8,
        },
      },
    };
  }
  returnOfficialSignaturesforname() {
    let row = [];

    row.push(
      [
        {
          text: `I, ________________________(name), have explained the premiums and benefits under the product fully to the prospect/policyholder`,
          alignment: "left",
          colSpan: 2,
          fontSize: 8,
        },
        {},
        {
          text: "I, ________________________(name), having received the information with respect to the above, have understood the above statement before entering into the contract.",
          alignment: "left",
          colSpan: 2,
          fontSize: 8,
        },
        {},
      ],
      [
        {
          text: "Place :",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "Place :",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
      ],
      [
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
      ],
      [
        {
          text: "",
          alignment: "left",
          border: [true, false, true, true],
          fontSize: 8,
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
        {
          text: "",
          alignment: "left",
          border: [true, false, true, true],
          fontSize: 8,
        },
        {
          text: "",
          alignment: "left",
          fontSize: 8,
          border: [true, false, true, false],
        },
      ],
      [
        {
          text: "Date :",
          alignment: "left",
          fontSize: 8,
        },

        {
          text: "Signature of Agent/Intermediary/Official of the Insurer",
          alignment: "left",
          border: [true, false, true, true],
          fontSize: 8,
        },
        {
          text: "Date :",
          alignment: "left",
          fontSize: 8,
        },
        {
          text: "Signature of Prospect/Policyholder",
          alignment: "left",
          border: [true, false, true, true],
          fontSize: 8,
        },
      ],
    );
    return row;
  }

  generatePDFViewer = (content: any, footer: any, styles: any) => {
    return new Promise((resolve) => {
      var options = {
        year: "numeric",
        month: "long",
        day: "numeric",
      };

      let doc = {
        // a string or { width: number, height: number }
        pageSize: "A4",

        // by default we use portrait, you can change it to landscape if you wish
        pageOrientation: "potrait",

        // [left, top, right, bottom] or [horizontal, vertical] or just a number for equal margins
        pageMargins: [20, 30, 20, 30],
        header: function () {
          return {
            image:
              "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJwAAABLCAIAAAAK4XmNAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QjMxQzM4Njc1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QjMxQzM4Njg1RTZBMTFFQ0FDMTZCRUQ2NDFCNzJDQzQiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCMzFDMzg2NTVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCMzFDMzg2NjVFNkExMUVDQUMxNkJFRDY0MUI3MkNDNCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PjkANBwAABSnSURBVHja7FwHXFPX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",
            width: 100,
            alignment: "left",
            margin: [0, 10, 0, 20],
          };
        },

        content: [content],

        footer: function (currentPage: any, pageCount: any) {
          return footer(currentPage, pageCount);
        },
        images: {
          sbiLogo: this.sbiLogoBase64,
        },
        styles: styles,
      };

      this.saveBase64PDF(doc).then((base64pdf) => {
        // this.openPDFInIframe(base64pdf);
        resolve(base64pdf);
        // this.coePdfBase64 = base64pdf;

        // this.uploadDocs(this.coePdfBase64, 'pdf');
      });
    });
  };

   formatIndianNumberWithZero(value: any) {
    // Handle null, undefined, or empty string
    if (value === null || value === undefined || value === "") return "0.00";

    // Convert to string and remove commas & trim spaces
    const cleanedValue = String(value).replace(/,/g, "").trim();

    // Convert to number
    const num = Number(cleanedValue);

    // If not a valid number, return "0.00"
    if (isNaN(num)) return "0.00";

    // Format number in Indian style with exactly 2 decimal places
    return num.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
}
