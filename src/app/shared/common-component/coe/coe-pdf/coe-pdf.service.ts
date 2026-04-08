import { Injectable } from '@angular/core';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class CoePdfService {
  constructor(private pdfService: PdfServiceService) { }

  //-------------------PDF creation
  createCOE_PDF = (
    address: any,
    latitude: any,
    longitude: any,
    userLivePhoto_base64: any,
    coeDetails: any
  ): Promise<string> => {
    return new Promise<string>((resolve, reject) => {

      var today = moment(new Date()).format(
        'dddd, DD/MM/YYYY hh:mm:ss a'
      );

      const mainContent: any = {
        style: 'BorderCellStyle',
        border: [true, false, false, false],
        table: {
          style: 'BorderCellStyle',
          widths: ['*'],
          alignment: 'center',
          border: [true, true, true, true],
          body: [
            [
              {
                table: {
                  widths: ['*'],
                  body: [
                    [
                      {
                        image: `sbiLogo`,
                        alignment: 'center',
                        width: 100,
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                      },
                    ],
                    [
                      {
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                        table: {
                          widths: ['*'],
                          alignment: 'center',
                          body: [
                            [
                              {
                                text: 'Acknowledgement for Submitting Digital Certificate of Existence (eCOE)',
                                alignment:
                                  'center',
                                decoration:
                                  'underline',
                                fontSize: 14,
                                bold: true,
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                              },
                            ],
                          ],
                        },
                      },
                    ],
                    [
                      {
                        style: 'smallFontSize',
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                        table: {
                          widths: [
                            '20%',
                            '70%',
                          ],
                          alignment: 'center',
                          body: [
                            [
                              {
                                image:
                                  'data:image/png;base64;' +
                                  userLivePhoto_base64,
                                width: 160,
                                alignment:
                                  'left',
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                              },
                              {
                                style: 'noBorderCellStyle',
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                                table: {
                                  widths: [
                                    '*',
                                    '*',
                                    '*',
                                  ],
                                  alignment:
                                    'center',
                                  body: this.getAnnuitantDetailsTable(
                                    coeDetails
                                  ),
                                },
                              },
                            ],
                          ],
                        },
                      },
                    ],
                    [
                      {
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                        table: {
                          widths: ['*'],
                          alignment: 'center',
                          body: [
                            [
                              {
                                text: `${'Certificate Verification Date and Time : ' +
                                  today
                                  }`,
                                alignment:
                                  'left',
                                fontSize: 12,
                                bold: true,
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                              },
                            ],
                          ],
                        },
                      },
                    ],
                    [
                      {
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                        table: {
                          widths: ['*'],
                          alignment: 'center',
                          body: [
                            [
                              {
                                text: `Thank you for successfully registering your digital Life Certificate with SBI Life Insurance Company Limited.`,
                                alignment:
                                  'left',
                                fontSize: 11,
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                              },
                            ],
                          ],
                        },
                      },
                    ],
                    [
                      {
                        border: [
                          false,
                          false,
                          false,
                          false,
                        ],
                        table: {
                          widths: ['*'],
                          alignment: 'center',
                          body: [
                            [
                              {
                                text: `Your certificate will be updated in our records on successful verification.`,
                                alignment:
                                  'left',
                                fontSize: 11,
                                border: [
                                  false,
                                  false,
                                  false,
                                  false,
                                ],
                              },
                            ],
                          ],
                        },
                      },
                    ],
                    // [{
                    //     border: [false, false, false, false],
                    //     table: {
                    //         widths: ['*'],
                    //         alignment: 'center',
                    //         body: [
                    //             [{
                    //                 text: `${"Latitude/Longitude of customer presence : " + latitude + " , " + longitude}`,
                    //                 alignment: 'left',
                    //                 fontSize: 11,
                    //                 border: [false, false, false, false]
                    //             }]
                    //         ]
                    //     }
                    // }, ],
                    // [{
                    //     border: [false, false, false, false],
                    //     table: {
                    //         widths: ['*'],
                    //         alignment: 'center',
                    //         body: [
                    //             [{
                    //                 text: `${"Address as per Latitude/Longitude :  " + address}`,
                    //                 alignment: 'left',
                    //                 fontSize: 11,
                    //                 border: [false, false, false, false]
                    //             }]
                    //         ]
                    //     }
                    // }, ],
                  ],
                },
              },
            ],
          ],
        },
      }

      const footer: any = {
        table: {
          widths: ['*'],
          body: [
            [
              {
                text: `*Disclaimer: This is a computer generated certificate and does not require signature.`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, -60, 0, 0],
                bold: true,
                color: 'grey',
              },
            ],
            [
              {
                text: `SBI Life Insurance Company Limited,`,
                alignment: 'center',
                fontSize: 8,
                bold: true,
                margin: [0, -50, 0, 0],
                color: 'grey',
              },
            ],
            [
              {
                text: `Central Processing Centre : 7 level (D- Wing), 8th Level Seawoods Grand Central, Tower 2, Plot No. R-1`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, -40, 0, 0],
                color: 'grey',
              },
            ],
            [
              {
                text: `Sector 40, Seawoods, Nerul Node, Dist Thane, Navi Mumbai - 400 706.`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, -30, 0, 0],
                color: 'grey',
              },
            ],
            [
              {
                text: `Board No. : 022 6645 6000 Fax : 022 6645 6653 Toll Free Number 18002679090 (9 am - 9 pm, 7 days a week).`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, -20, 0, 0],
                color: 'grey',
              },
            ],
            [
              {
                text: `Website : www.sbilife.co.in. IRDAI Regn. No 111. CIN: L99999MH2000PLC129113`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, -10, 0, 0],
                color: 'grey',
              },
            ],
            [
              {
                text: `Regd. Office : “Natraj”, M.V. Road & Western Express Highway Junction, Andheri (East), Mumbai – 400069.`,
                alignment: 'center',
                fontSize: 8,
                margin: [0, 0, 0, 0],
                color: 'grey',
              },
            ],
          ],
        },
        layout: 'noBorders',
      };

      const styles: any = {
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
        BorderCellStyle: {
          border: [true, false, false, false],
        },
        addressFontStyle: {
          fontSize: 8,
          bold: true,
          alignment: 'right',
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
      }

      // this.pdfService.generatePDF(mainContent, footer, styles).then((base64pdf) => {
      //   resolve(base64pdf);
      // });
      this.pdfService.generatePDF(mainContent, footer, styles)
        .then((base64pdf: unknown) => {
          // Convert explicitly to string
          resolve(base64pdf as string);
        })
        .catch((err) => reject(err));
    });
  };

  getAnnuitantDetailsTable(coeDetails: any) {
    let multipleRowArray: any = [];
    multipleRowArray.push([
      { text: ``, border: [false, false, false, false] },
      {
        text: `Policy Number :`,
        alignment: 'left',
        bold: true,
        fontSize: 10,
        margin: [0, 2, 0, 4],
        border: [false, false, false, false],
      },
      {
        text: `${coeDetails.POLICY_NO}`,
        alignment: 'left',
        bold: true,
        fontSize: 10,
        margin: [0, 3, 0, 3],
        border: [false, false, false, false],
      },
    ]);

    if (
      coeDetails.POLICY_NO.substring(0, 2) === '65' ||
      coeDetails.POLICY_NO.substring(0, 2) == '91' ||
      coeDetails.POLICY_NO?.toLowerCase().substring(0, 2) == '2s'
    ) {
      multipleRowArray.push([
        {
          text: ``,
          border: [false, false, false, false],
        },
        {
          text: `Annuity Number :`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
        {
          text: `${coeDetails.ANNUITY_NO}`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
      ]);
    }

    multipleRowArray.push(
      [
        {
          text: ``,
          border: [false, false, false, false],
        },
        {
          text: `Policy Holder Name :`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
        {
          text: `${coeDetails.NAMEOFANNUITANT}`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
      ],
      [
        {
          text: ``,
          border: [false, false, false, false],
        },
        {
          text: `Mobile No :`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
        {
          text: `${coeDetails.CONTACTMOBILE}`,
          alignment: 'left',
          bold: true,
          fontSize: 10,
          margin: [0, 3, 0, 3],
          border: [false, false, false, false],
        },
      ]
    );

    return multipleRowArray;
  }

  openCOE_PDF(coePdfBase64: any, fileName: any) {
    this.pdfService.openPDF(coePdfBase64, fileName);
  }
}
