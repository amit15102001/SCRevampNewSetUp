import { Injectable } from '@angular/core';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { PdfServiceService } from '../../services/pdf-service/pdf-service.service';

@Injectable({
  providedIn: 'root',
})
export class PayoutPdfService {
  constructor(
     private pdfService: PdfServiceService,
    private dateService: DateMethodsService,
  ){

  }
  
  createServiceRequestPDF = (
    serviceRequestObject: any,
    custImage: string,
    DOCSUBMITTED: string,
  ) => {
    return new Promise((resolve, reject) => {
      const customerPhoto = `data:image/jpeg;base64,${custImage}`;

      const content = [
        {
          image: this.pdfService.sbiLogoBase64,
          width: 100,
        },
        {
          canvas: [
            {
              type: "line",
              x1: 0,
              y1: 5,
              x2: 570,
              y2: 5,
              lineWidth: 1,
              lineCap: "round",
            },
          ],
        },
        {
          text: `Digital Request for ${serviceRequestObject.PAYOUT_TYPE}`,
          style: "benefitIllustratorHeading",
          alignment: "center",
        },
        {
          style: "smallFontSize",
          table: {
            widths: ["*", "*", "*"],
            alignment: "center",
            body: [
              [
                {
                  text: "Policy Number ",
                },
                {
                  text: `${serviceRequestObject.POLICY_NUMBER}`,
                  alignment: "center",
                },
                {
                  rowSpan: 4,
                  image: customerPhoto,
                  width: 100,
                  margin: [0, 20, 0, 20],
                },
              ],
              [
                {
                  text: "Name of the Life Assured",
                },
                {
                  text: `${serviceRequestObject.POLICYHOLDER_NAME}`,
                  alignment: "center",
                },
                {},
              ],
              [
                {
                  text: "Mobile Number ",
                },
                {
                  text: `${serviceRequestObject.MOBILE_NO}`,
                  alignment: "center",
                },
                {},
              ],
              [
                {
                  text: "Email ID ",
                },
                {
                  text: `${serviceRequestObject.EMAIL_ID == "" ? "" : serviceRequestObject.EMAIL_ID}`,
                  alignment: "center",
                },
                {},
              ],
            ],
          },
        },
        {
          margin: [0, 15, 0, 0],
          text: [
            `I request for ${serviceRequestObject.PAYOUT_TYPE} under my SBI Life policy.`,
            {
              text: "",
              style: "benefitIllustratorHeading",
            },
          ],
        },
        {
          style: "smallFontSize",
          margin: [0, 15, 0, 0],
          table: {
            widths: ["*", "*"],
            body: this.returnAccountDetailsTable(serviceRequestObject),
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
                  text: "I hereby declare that the Policy is not assigned by me, the policy is not issued under the provisions of MWP Act, the policy has not been attached by any Authority / Court and that there are no encumbrances whatsoever against the policy.",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: "Further, I also declare that the policy details, bank account details and other documents provided by me herein above are true and correct.",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: `I hereby authorize SBI Life Insurance co Ltd to credit the benefits payable under my policy to the bank account given above at my risk. I also agree
                                that SBI Life Insurance co Ltd reserves the right to pay the amount to the bank account provided by me in the proposal form or from where premium payments were
                                made or through cheque where an electronic transfer cannot be processed to this account for any reasons whatsoever and that SBI Life Insurance co Ltd reserves
                                the right to reverse any payment made erroneously into my account and to exercise alien to recover such excess amount credited to my account.`,
                  alignment: "justify",
                },
              ],
              [
                {
                  text: "I agree that by submitting this request and declaration, I will be bound by all the statements/disclosures of material facts made through the electronic process in the same manner and to the same extent, as if I have signed and submitted the written request to the Company.",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: "I agree that SBI Life shall seek further information as may be required to facilitate the processing of my request and will have the right to reject my request in case it cannot be processed as per the terms and conditions of the policy or due to non submission of the requirements raised. ",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: "The date of receipt of a fresh and complete request, in case of rejection of a previous request, or the date of submission of the necessary information / documents, in case of any requirements raised by SBI Life, will be considered for the purpose of determining the benefits and / or applicability of NAV etc.",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: "I accept and agree to affix my signature via OTP sent on my mobile number",
                  alignment: "justify",
                },
              ],
              [
                {
                  text: `Documents Submitted : ${DOCSUBMITTED}`,
                  alignment: "justify",
                },
              ],
              [
                {
                  text: `Signed at GPS coordinates  with verification code sent on Mobile Number ${serviceRequestObject.MOBILE_NO} at ${new Date().toLocaleTimeString()} on ${this.dateService.getTodayInDDMMYYYY1()}.`,
                  alignment: "justify",
                },
              ],
              [
                {
                  text: `Address as per GPS coordinates :`,
                  alignment: "justify",
                },
              ],
              [
                {
                  text: `For Any query or assistance please reach out to us on 18002679090 or info@sbilife.co.in`,
                  alignment: "justify",
                  style: "benefitIllustratorHeading",
                },
              ],
            ],
          },
        },
      ];

      const styles = {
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
        smallestFontSize: {
          fontSize: 6,
        },
        theSmallestFontSizePossible: {
          fontSize: 4,
        },
      };

      this.pdfService.generatePDF(content, {}, styles).then((base64: any) => {
        var fileName = `${serviceRequestObject.POLICY_NUMBER}-${serviceRequestObject.PAYOUT_TYPE}.pdf`;
        this.pdfService.downloadPDF(base64, fileName);
      });
    });
  };

  returnAccountDetailsTable(serviceRequestObject: any) {
    let multipleRowArray = []; //Number of Rows depends on Policy Term Selected

    if (serviceRequestObject.PAYOUT_TYPE != "Name Correction") {
      multipleRowArray.push(
        [
          {
            text: "Bank Account Number ",
            alignment: "center",
          },
          {
            text: `${serviceRequestObject.BANKACCOUNT_NUMBER}`,
            alignment: "center",
          },
        ],
        [
          {
            text: "IFSC Code ",
            alignment: "center",
          },
          {
            text: `${serviceRequestObject.IFSC_CODE}`,
            alignment: "center",
          },
        ],
        [
          {
            text: "Bank Name ",
            alignment: "center",
          },
          {
            text: `${serviceRequestObject.BANK_NAME}`,
            alignment: "center",
          },
        ],
        [
          {
            text: "Branch Name ",
            alignment: "center",
          },
          {
            text: `${serviceRequestObject.BRANCH_NAME}`,
            alignment: "center",
          },
        ],
      );
    }

    multipleRowArray.push(
      [
        {
          text: "Residential Status ",
          alignment: "center",
        },
        {
          text: `${serviceRequestObject.RESIDENTIAL_STATUS}`,
          alignment: "center",
        },
      ],
      [
        {
          text: "Country of Residence ",
          alignment: "center",
        },
        {
          text: `${serviceRequestObject.RESIDENCE_COUNTRY}`,
          alignment: "center",
        },
      ],
    );

    if (
      serviceRequestObject.PAYOUT_TYPE == "Name Correction" ||
      serviceRequestObject.PAYOUT_TYPE == "Partial withdrawal"
    ) {
      multipleRowArray.push([
        {
          text: "New Details /Change require/ Partial Withdrawal Amount",
          alignment: "center",
        },
        {
          text: `${serviceRequestObject.PAYOUT_TYPE == "Partial withdrawal" ? serviceRequestObject.PARTIAL_AMOUNT : serviceRequestObject.PAYOUT_TYPE == "Name Correction" ? "" : ""}`,
          alignment: "center",
        },
      ]);
    }

    if (serviceRequestObject.PAYOUT_TYPE == "Free look cancellation") {
      multipleRowArray.push([
        {
          text: "Free Look Cancellation Reason",
          alignment: "center",
        },
        {
          text: `${serviceRequestObject.CANCELLATION_REASON} \n\n ${serviceRequestObject.FLC_REASON}`,
          alignment: "center",
        },
      ]);
    }
    return multipleRowArray;
  }
}
