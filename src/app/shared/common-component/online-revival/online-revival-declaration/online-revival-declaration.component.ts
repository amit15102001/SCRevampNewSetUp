import { Component, Input, QueryList, ViewChild, ViewChildren } from '@angular/core';
import moment from 'moment';
import { OnlineRevivalDeclarationService } from './online-revival-declaration.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { FileUploadService } from '../../../services/file-upload-Service/file-upload.service';
import { NavigationExtras, Router } from '@angular/router';
import { ProductCodeService } from '../../../services/product-code/product-code.service';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DghData } from "./dgh-data";
import { DghFormComponent } from "./dgh-form/dgh-form.component";
@Component({
  selector: 'app-online-revival-declaration',
  standalone: false,
  templateUrl: './online-revival-declaration.component.html',
  styleUrl: './online-revival-declaration.component.scss',
})
export class OnlineRevivalDeclarationComponent {
  @Input() loginType: any;
  @Input() policyNo: any;
   @Input() requiredDGH: boolean = false;
   
   @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(DghFormComponent)
  formComponent: DghFormComponent;

  @ViewChildren(DghFormComponent)
  lifeAssuredForm: QueryList<DghFormComponent>;

    @ViewChild(DghFormComponent)
  dghFormComponent: DghFormComponent;
  policyNumber:any
  selectedPolicy: any;
  humsafurDGHOne: any;
  proposalNo: any;
  productCode: string;
  humsafurDGHTwo: any;
   showHumsfurForm = false;
  dghData: DghData = new DghData();
  mobileDOB: any;
  NavigatePolicyNumber: any;
   constructor(
    private declarationService: OnlineRevivalDeclarationService,
   
    private apiService: ApiServiceService,
    private pdfService: PdfServiceService,
    private stringsService: StringConstantService,
    public encryptionService: EncryptionService,
    private fileUploadService: FileUploadService,
    private router: Router,
    private productCodeService: ProductCodeService,
    public routeParamService: RouteParamsService,
  ) {}
   ngOnInit() {
 
  const state = history.state;
  console.log('NAV STATE:', state);
  this.mobileDOB = state.mobileDOB
  this.NavigatePolicyNumber = state.policyNo
  if (state?.selectedPolicy) {
    console.log('Selected Policy is',state.selectedPolicy)
    this.initializePolicyContext(state.selectedPolicy);
    return;
  }

  // 2️ Try policy number only
  if (state?.policyNo) {
    this.initializePolicyContext({ policyNumber: state.policyNo });
    return;
  }

  // 3️ Fallback to sessionStorage
  const storedPolicyNo = sessionStorage.getItem('policyNumber');
  if (storedPolicyNo) {
    this.initializePolicyContext({ policyNumber: storedPolicyNo });
    return;
  }

  // 4️ LAST RESORT (old behavior)
  const loginBy = sessionStorage.getItem('loginBy');
  if (loginBy) {
    this.initializePolicyContext({ policyNumber: loginBy });
  }
  
  }



  onPolicySelect(policy: any) {
  this.selectedPolicy = policy;
  this.policyNumber = policy.policyNumber;

  // THIS WAS MISSING
  this.productCode = this.productCodeService.getProductCode(this.policyNumber);

  // SAME AS OLD BEHAVIOR
  this.showHumsfurForm = this.productCode === '1W';
}



onDghSubmit(result:any , isLifeAssured: boolean) {
  
 
  if (isLifeAssured) {
    this.humsafurDGHOne = result;
    this.proposalNo = result.proposalNo;
    
  } else {
    this.humsafurDGHTwo = result;
  }

  // SINGLE LIFE
  if (this.productCode !== '1W') {
    
    this.createPDFGeneralMethod(this.humsafurDGHOne.data);
    return;
  }

  // HUMSAFAR – WAIT FOR BOTH
  if (this.humsafurDGHOne && this.humsafurDGHTwo) {
    this.createPDFGeneralMethod(this.humsafurDGHOne.data);
  }


}


 createPDFGeneralMethod = (formInputByUser: any) => {
    return new Promise((pdfCreatedAndServed, someErrorHappenedAndRejected) => {
      this.createDGHPDF(formInputByUser).then(
        (pdfCreatedAndServedTrue) => {
          pdfCreatedAndServed(pdfCreatedAndServedTrue);
        },
        (pdfCreatedAndServedFalse) => {
          someErrorHappenedAndRejected(pdfCreatedAndServedFalse);
        },
      );
    });
  };

   createDGHPDF = (formInputByUser: any) => {
    return new Promise((resolve, reject) => {
      var formcontent = [];
      if (this.productCode == "1W") {
        formcontent = [
          this.getContent(this.humsafurDGHOne.data, "Life Assured 1"),
          this.getContent(this.humsafurDGHTwo.data, "Life Assured 2"),
        ];
      } else {
        formcontent = this.getContent(formInputByUser, "");
      }
      var content: any = [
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
              x2: 570,
              y2: 5,
              lineWidth: 1,
              lineCap: "round",
            },
          ],
        },
        formcontent,
      ];

      var footer: any = {
        table: {
          widths: ["*"],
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
                text: `SBI Life Insurance Company Limited,Registered & Corporate Office: Natraj, M.V. Road, & Western Express Highway Junction, Andheri
                    (East), Mumbai – 400 069. IRDAI Registration No 111, Toll Free: 1800 267 9090 | Email: info@sbilife.co.in | Website: www.sbilife.co.in | CIN: L99999MH2000PLC129113`,
                alignment: "center",
                fontSize: 7,
                color: "grey",
              },
            ],
          ],
        },
        layout: "noBorders",
      };

      var styles: any = {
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

      this.pdfService.generatePDF(content, footer, styles).then((base64pdf) => {
        this.SaveeDGHData(base64pdf);
      });
    });
  };

    async SaveeDGHData(byteArray: any) {
    let fileName1 = `${this.proposalNo + (this.requiredDGH ? "_DGH_01" : "_DGH_NEW_01")}.pdf`;
    if (!this.requiredDGH)
      this.apiService.callServiceHits("saveeDGH_smrt_sc", this.proposalNo, "");
    const formArray = [this.humsafurDGHOne.data];
    if (this.showHumsfurForm) formArray.push(this.humsafurDGHTwo.data); //if policy is smart humsafar

    const responses = await Promise.all(
      formArray.map(async (id) => {
        var xmlString = this.generateXmlString(id);
        return await this.declarationService
          .SaveDGHDataAsyncTask(xmlString, this.requiredDGH)
          // 4. hit save data async api
          .then((response) => {
            response = this.encryptionService.decryptUsingAES256(response);
            console.log("Response:", response);
            return response;
          });
      }),
    );
    // if (
    //   responses[0] == "1" &&
    //   (this.showHumsfurForm ? responses[1] == "1" : true)
    // )
    if (responses[0] == "1") {
      sessionStorage.setItem(this.proposalNo + "_isDGH", "1");

      // 5. hit Upload pdf api
      this.fileUploadService
        .uploadFileSMRT(byteArray, fileName1, this.policyNumber, "")
        .then((response) => {
          
          if (response == "1") {
           
            this.displayPopUpComponent.showPopUp(
                 this.stringsService.RequestSavedMsg,
                 this.navigateToPayRenewal,
                )
            
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to upload Declaration of Good Health",
              this.routeParamService.redirectToPostLoginHome,
            );
          }
        });
    }
    // (this.showHumsfurForm ? responses[1] == "2" : true)
    else if (responses[0] == "2") {
      console.log("respose of dgh:", responses);
      this.navigateToPayRenewal();
    } else {
      this.displayPopUpComponent.showPopUp(
        "Data Saving Failed",
        this.routeParamService.redirectToPostLoginHome,
      );
    }
  }

    navigateToPayRenewal = () => {
      
    if (this.requiredDGH) {
      this.router.navigate(["/pre"]);
      return;
    }
    if (this.loginType == "post") {
      const navigationExtras: NavigationExtras = {
        state: { policy: this.policyNo, isFormOr: true },
      };
      this.router.navigate(["/post/pay-renewal"], navigationExtras);
    } else {
      const navigationExtras: NavigationExtras = {
        state: {
          policy: this.NavigatePolicyNumber,
          dob: moment(this.humsafurDGHOne.data.dob).format("DD/MM/YYYY"),
        },
      };
      this.router.navigate(["/"], navigationExtras);
    }
  };


   getContent(formInputByUser: any, lifeAssured: string) {
    var content = [
      {
        style: "benefitIllustratorHeading",
        pageBreak: `${lifeAssured == "Life Assured 2" ? "before" : ""}`,
        table: {
          widths: ["80%", "*"],
          alignment: "center",
          body: [
            [
              {
                text: `Request for Revival of Policy & Declaration of Good Health `,
                // width: 100,
                alignment: "center",
                border: [false, false, false, false],
                colSpan: 2,
              },
              {},
            ],
          ],
        },
      },
      {
        style: "benefitIllustratorHeading",
        table: {
          widths: ["80%", "*"],
          alignment: "center",
          body: [
            [
              {
                text: `${lifeAssured}`,
                // width: 100,
                alignment: "left",
                border: [false, false, false, false],
                colSpan: 2,
              },
              {},
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        border: [false, false, false, false],
        table: {
          widths: ["20%", "80%"],
          alignment: "center",
          body: [
            [
              {
                image: `${
                  lifeAssured == "Life Assured 2"
                    ? this.humsafurDGHTwo.lifeAssuredPhoto != ""
                      ? this.humsafurDGHTwo.lifeAssuredPhoto
                      : this.dghData.defaultImag
                    : this.humsafurDGHOne.lifeAssuredPhoto != ""
                      ? this.humsafurDGHOne.lifeAssuredPhoto
                      : this.dghData.defaultImag
                }`,
                width: 105,
                height: 120,
                margin: [0, -10, 0, 0],
                alignment: "left",
                border: [false, false, false, false],
              },
              {
                style: "smallFontSize",
                alignment: "right",
                height: 120,
                border: [false, false, false, false],
                table: {
                  widths: ["*", "*", "*", "*"],
                  alignment: "left",
                  body: [
                    [
                      {
                        text: "Policy Number",
                      },
                      {
                        text: `${formInputByUser.inputProposalNumber}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Life Assured Name",
                      },
                      {
                        text: `${formInputByUser.name}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Date of Birth",
                      },
                      {
                        text: `${moment(formInputByUser.dob).format(
                          "DD-MM-YYYY",
                        )}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Gender",
                      },
                      {
                        text: `${formInputByUser.gender}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Age",
                      },
                      {
                        text: `${formInputByUser.age}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Occupation",
                      },
                      {
                        text: `${
                          this.dghData.occupationList.filter((x) => {
                            return x.value == formInputByUser.occupation;
                          })[0]?.title
                        }`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Residence Status",
                      },
                      {
                        text: `${
                          this.dghData.residenceList.filter((x) => {
                            return x.value == formInputByUser.residenceStatus;
                          })[0]?.title
                        }`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Country of Residence",
                      },
                      {
                        text: `${
                          this.dghData.countryList.filter((x) => {
                            return x.value == formInputByUser.residenceCountry;
                          })[0].title
                        }`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Mobile Number",
                      },
                      {
                        text: `${
                          formInputByUser.countryCode +
                          " " +
                          formInputByUser.mobileNo
                        }`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Email- Id",
                      },
                      {
                        text: `${formInputByUser.emailId.length < 19 ? formInputByUser.emailId : formInputByUser.emailId.replace("@", " @")}`,
                        alignment: "center",
                        style: { overflow: "break-word" },
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Height (in Cms)",
                      },
                      {
                        text: `${formInputByUser.height}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "Weight (in Kgs)",
                      },
                      {
                        text: `${formInputByUser.weight}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                    [
                      {
                        text: "Bank Account No:",
                      },
                      {
                        text: `${formInputByUser.bankAccountNo}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                      {
                        text: "IFSC Code",
                      },
                      {
                        text: `${formInputByUser.ifscCode}`,
                        alignment: "center",
                        bold: true,
                        fontSize: 9,
                      },
                    ],
                  ],
                },
              },
            ],
          ],
        },
      },

     
      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ["*", "*", "*", "*"],
          alignment: "center",
          body: [
            [
              {
                text: "1) Are you at present in GOOD health?",
                colSpan: 3,
                fontSize: 9,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Good_health == "Yes"
                    ? "Yes"
                    : formInputByUser.cb_Good_health == "No"
                      ? "No\n\n Details:" + formInputByUser.healthStatus
                      : ""
                }`,
                alignment: "center",
              },
            ],
            [
              {
                text: "2) During the last one year, has there been any increase/decrease in your weight over 5 Kilograms.",
                colSpan: 3,
                fontSize: 9,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Weight_Increase == "No"
                    ? "No"
                    : formInputByUser.cb_Weight_Increase == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.weightLossDetails
                      : ""
                }`,
                alignment: "center",
              },
            ],
            [
              {
                text: "3) Since the Date of Proposal of this policy ?",
                colSpan: 4,
              },
              {},
              {},
              {},
            ],
            [
              {
                text: "a) Have you suffered from any illness / disease requiring treatment for 3 or more days?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Suffer_Illness == "No"
                    ? "No"
                    : formInputByUser.cb_Suffer_Illness == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.illnessDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "b) Do you plan or have been advised to undergo any surgery or hospitalization or visit to doctor or practitioner for any physical, mental or emotional condition, injury, or sickness in near future.",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Undergo_Surgery == "No"
                    ? "No"
                    : formInputByUser.cb_Undergo_Surgery == "Yes"
                      ? "Yes\n\n Details:" +
                        formInputByUser.undergoSurgeryDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "c) In the last 5 year, apart from minor ailments like cough/cold etc, have you received any treatment under doctor’s consultation and /or undergone any major surgery and/or been hospitalized and/or undergone major investigations like CT/MRI scan, Angiogram, Endoscopy, Biopsy etc?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Major_Investigation == "No"
                    ? "No"
                    : formInputByUser.cb_Major_Investigation == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.examinationDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "4)Do you suffer from or have ever suffered from: Raised Blood sugar, Diabetes mellitus, high blood pressure, Disease of heart, lung, kidney, Liver, thyroid, brain/nervous system, bone/joint/spine, Genitourinary tract, any part of the body or blood disorder, digestive disorder, Gynaecological disorder, Psychiatric disorder, HIV/AIDS and/or cancer/tumour of any part of the body.",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Multiple_Disease == "No"
                    ? "No"
                    : formInputByUser.cb_Multiple_Disease == "Yes"
                      ? "Yes\n\n Details:" +
                        formInputByUser.multipleDiseaseDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "5) Has any of your proposals for life insurance, critical illness or health insurance, ever been denied, declined, rejected, postponed or accepted with extra premium due to health or lifestyle reason.",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question5 == "No"
                    ? "No"
                    : formInputByUser.cb_Question5 == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question5Details
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "6) Are you exposed to any special hazard associated with your occupation (e.g. chemical factory, mines, explosives, corrosives, combative duties, oil exploration, high sea voyage etc.) which may render you susceptible to injuries or illnesses?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question6 == "No"
                    ? "No"
                    : formInputByUser.cb_Question6 == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question6Details
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: `7) Are you a “Politically Exposed Person” (PEP) or a close relative of PEP?
              In case of change in your PEP status in future, you shall inform SBI Life of such changePEPs are individuals
              who are or have been entrusted with prominent public functions, i.e. heads / ministers of central / state govt.,
               senior politicians, senior govt, judicial or military officials, senior executives of govt.
              companies, important political party officials, immediate family member of above persons (would include
              spouse, parents, siblings, children, spouses parents or siblings and close associates of PEPs)`,
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question7 == "No"
                    ? "No"
                    : formInputByUser.cb_Question7 == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question7Details
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "8) History of criminal proceedings, FIR or conviction",
                colSpan: 4,
              },
              {},
              {},
              {},
            ],
            [
              {
                text: "a) Has any FIR or Criminal Complaint ever been registered or lodged against you?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question8A == "No"
                    ? "No"
                    : formInputByUser.cb_Question8A == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question8ADetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "b) Have there been any Criminal proceedings initiated against you either in the past or in the present?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question8B == "No"
                    ? "No"
                    : formInputByUser.cb_Question8B == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question8BDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "c) Do you have any history of conviction under any criminal proceedings in India or abroad?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question8C == "No"
                    ? "No"
                    : formInputByUser.cb_Question8C == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question8CDetails
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: `9) Do you take part in or have you any intention of taking part in any hazardous sports, hobbies, activities
              or pursuits, for example mountaineering, Diving, racing or aviation other than as a fare paying passenger,
              that could be dangerous in any way?`,
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.cb_Question9 == "No"
                    ? "No"
                    : formInputByUser.cb_Question9 == "Yes"
                      ? "Yes\n\n Details:" + formInputByUser.question9Details
                      : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "10)",
                colSpan: 4,
              },
              {},
              {},
              {},
            ],
            [
              {
                text: "a) Do you consume any of the following?",
                colSpan: 4,
              },
              {},
              {},
              {},
            ],
            [
              {
                text: "Substance consumed",
                colSpan: 1,
                bold: true,
              },
              {
                text: "YES/NO",
                colSpan: 1,
                bold: true,
              },
              {
                text: "If YES, please give below details",
                colSpan: 2,
                bold: true,
              },
              {},
            ],
            [
              {
                text: "",
              },
              {},
              {
                text: "Quantity",
                colSpan: 1,
                bold: true,
              },
              {
                text: `No of years used`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "Tobacco (cigs, cigar, gutkha, etc)",
                colSpan: 1,
              },
              {
                text: `${formInputByUser.cb_Tobacco}`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Tobacco == "Yes"
                    ? "Sticks/packets Per day : " +
                      formInputByUser.tobaccoPerDay
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Tobacco == "Yes"
                    ? formInputByUser.tobaccoYearsUsed
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "Alcohol",
                colSpan: 1,
              },
              {
                text: `${formInputByUser.cb_Alcohol}`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Alcohol == "Yes"
                    ? "Kind of alcohol : " +
                      formInputByUser.alcoholKind +
                      "\n" +
                      "Quantity per week: " +
                      formInputByUser.alcoholQuantity
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Alcohol == "Yes"
                    ? formInputByUser.alcoholYearsUsed
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "Any Narcotics",
                colSpan: 1,
              },
              {
                text: `${formInputByUser.cb_Narcotics}`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Narcotics == "Yes"
                    ? "Type of Drug  : " + formInputByUser.drugType
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
              {
                text: `${
                  formInputByUser.cb_Narcotics == "Yes"
                    ? formInputByUser.drugsUsedYears
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: "b) Quitting details in last 1 year",
                colSpan: 2,
              },
              {},
              {
                text: `Details: ${formInputByUser.cb_Quit_Consumption}`,
                alignment: "center",
                colSpan: 2,
                bold: true,
                fontSize: 9,
              },
              {},
            ],
            [
              {
                text: "11) For Female Lives Only:",
                colSpan: 4,
              },
              {},
              {},
              {},
            ],
            [
              {
                text: "a) Are you presently pregnant?",
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.gender == "female"
                    ? formInputByUser.cb_pregnant == "Yes"
                      ? formInputByUser.cb_pregnant +
                        "\n Details: " +
                        formInputByUser.pregnancyMonth
                      : formInputByUser.cb_pregnant
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: `b) Have you ever suffered from or have undergone any investigations or treatment for any gynecological
              problems related to cervix, uterus, ovaries, breast, breast lump/cyst etc or undergone surgical procedure
              like hysterectomy.`,
                colSpan: 3,
              },
              {},
              {},
              {
                text: `${
                  formInputByUser.gender == "female"
                    ? formInputByUser.cb_GynacProblem == "Yes"
                      ? formInputByUser.cb_GynacProblem +
                        "\n Details: " +
                        formInputByUser.gynacProblemDetails
                      : formInputByUser.cb_GynacProblem
                    : ""
                }`,
                alignment: "center",
                bold: true,
                fontSize: 9,
              },
            ],
            [
              {
                text: `12) Have you ever tested positive for novel coronavirus (SARS-CoV-2/COVID-19)?`,
                colSpan: 2,
              },
              {},
              {
                text: `${formInputByUser.tested_positive}`,
                alignment: "center",
                colSpan: 2,
                bold: true,
                fontSize: 9,
              },
              {},
            ],

            [
              {
                text: `If yes, Provide the date of positive diagnosis. And also details of subsequent tests`,
                colSpan: 2,
              },
              {},
              {
                text: `${
                  formInputByUser.tested_positive == "Yes"
                    ? formInputByUser.test_details
                    : "-"
                }`,
                alignment: "center",
                colSpan: 2,
                bold: true,
                fontSize: 9,
              },
              {},
            ],

            [
              {
                text: `a) If yes, then whether you were hospitalized`,
                colSpan: 2,
              },
              {},
              {
                text: `${
                  formInputByUser.tested_positive == "Yes"
                    ? formInputByUser.is_hospitalised
                    : "-"
                }`,
                alignment: "center",
                colSpan: 2,
                bold: true,
                fontSize: 9,
              },
              {},
            ],

            [
              {
                text: `b) If yes, then whether you suffered from any COVID-19 related complications?`,
                colSpan: 2,
              },
              {},
              {
                text: `${
                  formInputByUser.tested_positive == "Yes"
                    ? formInputByUser.did_suffered
                    : "-"
                }`,
                alignment: "center",
                colSpan: 2,
                bold: true,
                fontSize: 9,
              },
              {},
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ["*"],
          alignment: "center",
          body: [
            [
              {
                text: `I hereby declare that the above statements, answers and/or particulars given by me are true and complete in all respects to the best of my knowledge. I
              understand that the information provided by me will form the basis for the revival of the insurance policy and that the statements in this declaration
              constitute warranties. If there is any mis-statement or suppression of material information or if any untrue statements are contained therein or in case of
              fraud, the said contract shall be treated as per the provisions of section 45 of the Insurance Act, 1938, as amended from time to time. For complete details
              of the section and the definition of ‘date of policy’, please refer to section 45 of the Insurance Act, 1938, as amended from time to time.`,
              },
            ],
            [
              {
                text: `I understand that, the REVIVAL WILL NOT BE CONSIDERED UNTIL THE FULL PREMIUM INCLUDING TAXES AND LATE FEE, IFANY, IS
              PAID BY ME. I agree that the amount held in policy deposit shall not earn any interest except as may be provided in the relevant regulations.`,
              },
            ],
            [
              {
                text: `I understand and agree that risk cover and other benefits will not recommence until a written acceptance of this revival request is issued by the company
              and THAT THE BENEFITS UNDER THE POLICY shall be strictly as per the terms and conditions of the policy.`,
              },
            ],
            [
              {
                text: `I understand that the insurance contract will be governed by the provisions of all the applicable Statutes, as amended from time to time.`,
              },
            ],
            [
              {
                text: `I undertake to undergo all medical tests as may be required by the Company for the revival of the policy at my cost.`,
              },
            ],
            [
              {
                text: `I agree that by submitting this request and declaration, I will be bound by all the statements/disclosures of material facts made through the electronic
              process in the same manner and to the same extent, as if I have signed and submitted the written request and declaration for revival of my insurance
              policy to the Company. I accept and agree to affix my signature (in electronic mode/tablet/mobile) here`,
              },
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        table: {
          widths: ["*", "*"],
          alignment: "center",
          margin: [0, 15, 0, 0],
          body: this.getNRIQuestionnair(formInputByUser),
        },
      },
      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ["*", "*"],
          alignment: "center",
          body: [
            [
              {
                text: `I declare that the answers given above are true and to the best of my knowledge and that I have not withheld any materialinformation that may
              influence the assessment or acceptance of this application. I agree that this form will constitute part of my application for life assurance and that failure to disclose any material factknown to me may
              invalidate the contract.`,
                colSpan: 2,
              },
              {},
            ],
          ],
        },
      },
      {
        style: "smallFontSize",
        margin: [0, 15, 0, 0],
        table: {
          widths: ["*", "*"],
          alignment: "center",
          body: [
            [
              {
                text: `E-signed with OTP received on ${
                  formInputByUser.mobileNo
                }   Date: ${moment().format("DD-MM-YYYY hh:mm:ss")}`,
                fontSize: 9,
                colSpan: 2,
              },
              {},
            ],
            [
              {
                text: `Place : `,
                fontSize: 9,
              },
              {
                text: `Date : ${moment().format("DD-MM-YYYY hh:mm:ss")}`,
                fontSize: 9,
              },
            ],
          ],
        },
      },
    ];
    return content;
  }

    getNRIQuestionnair(formInputByUser: any) {
    var nriContent = [];
    if (formInputByUser.residenceStatus !== "RI") {
      nriContent = [
        [
          {
            text: "NRI Questionnaire",
            colSpan: 2,
            alignment: "center",
            bold: true,
          },
          {},
        ],
        [
          {
            text: `1) Please state your nationality`,
          },
          {
            text: `${formInputByUser.nri_nationality}`,
          },
        ],

        [
          {
            text: `2) Please state the country of current Residence`,
          },
          {
            text: `${formInputByUser.nri_currentResidence}`,
          },
        ],

        [
          {
            text: `3) Date from which you became a permanent residence of country mentioned above(Point 2)`,
          },
          {
            text: `${
              formInputByUser.nri_residence_country_duration == "Yes"
                ? formInputByUser.nri_residence_country_year +
                  " Year " +
                  formInputByUser.nri_residence_country_month +
                  " Month"
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `4) Please provide Residential address of your current residence located abroad`,
          },
          {
            text: `${formInputByUser.nri_currentResidence_addrss}`,
          },
        ],

        [
          {
            text: `5) Please provide the duration of your stay abroad`,
          },
          {
            text: `From ${formInputByUser.dob1} To ${formInputByUser.dob4}`,
          },
        ],

        [
          {
            text: `6) Please provide the purpose of your stay abroad`,
          },
          {
            text: `${formInputByUser.nri_abroad_purpose}`,
          },
        ],

        [
          {
            text: `7) Are you gainfully emplyoed abroad`,
          },
          {
            text: `${formInputByUser.nri_Question7}`,
          },
        ],

        [
          {
            text: `8) Full postal address of your employer in the country of residence abroad`,
          },
          {
            text: `${formInputByUser.nri_employer_addrss}`,
          },
        ],

        [
          {
            text: `9) Your employement details including your designation and exact nature of duties`,
          },
          {
            text: `${formInputByUser.nri_employment_details}`,
          },
        ],

        [
          {
            text: `10) Are/have you been entrusted with prominent public functions in a foreign country?`,
          },
          {
            text: `${formInputByUser.nri_Question10}`,
          },
        ],

        [
          {
            text: `If YES, please state in which capacity?`,
          },
          {
            text: `${
              formInputByUser.nri_Question10 == "Yes"
                ? formInputByUser.prominentPublicFunctions
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `11) If engaged in Business, kindly provide details of the same with supporting documents`,
          },
          {
            text: `${formInputByUser.nri_business_details}`,
          },
        ],

        [
          {
            text: `12) Your monthly income from employment in foreign country. Point 12 as mentioned above also including scholarship, assistantship etc .`,
          },
          {
            text: `Rs. ${formInputByUser.nri_mmonthly_income}`,
          },
        ],

        [
          {
            text: `13) If you are a student, state the nature and full details of studies`,
          },
          {
            text: `${formInputByUser.nri_Question13}`,
          },
        ],

        [
          {
            text: `Nature and full details of studies`,
          },
          {
            text: `${
              formInputByUser.nri_Question13 == "Yes"
                ? formInputByUser.nri_studyDetails
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `14) When did you arrive in India?`,
          },
          {
            text: `${
              formInputByUser.nri_Question14 == "Yes"
                ? formInputByUser.dob2
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `15) How long do you intend to stay in India`,
          },
          {
            text: `${
              formInputByUser.nri_Question15 == "Yes"
                ? formInputByUser.dob3
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `16) When are you leaving India?`,
          },
          {
            text: `${
              formInputByUser.nri_Question14 == "Yes"
                ? formInputByUser.proposer_dob
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `17) Please provide Passport details`,
            colSpan: 2,
          },
          {},
        ],

        [
          {
            text: `a) Passport No`,
          },
          {
            text: `${formInputByUser.nri_passport_no}`,
          },
        ],

        [
          {
            text: `b) Date of Issue`,
          },
          {
            text: `${formInputByUser.txtdateDDMMYY}`,
          },
        ],

        [
          {
            text: `c) Place of Issue`,
          },
          {
            text: `${formInputByUser.nri_placeOfIssue}`,
          },
        ],

        [
          {
            text: `d) Date of Expiry`,
          },
          {
            text: `${formInputByUser.propDOBId}`,
          },
        ],

        [
          {
            text: `18) Do you hold a bank account in India?`,
          },
          {
            text: `${formInputByUser.nri_Question18}`,
          },
        ],

        [
          {
            text: `if YES please provide details`,
          },
          {
            text: `${
              formInputByUser.nri_Question18 == "Yes"
                ? formInputByUser.bankAccType
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `a) Name of the Bank`,
          },
          {
            text: `${
              formInputByUser.nri_Question18 == "Yes"
                ? formInputByUser.nri_bankName
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `b) Name of the Bank Branch`,
          },
          {
            text: `${
              formInputByUser.nri_Question18 == "Yes"
                ? formInputByUser.nri_bankBranchName
                : "NA"
            }`,
          },
        ],

        [
          {
            text: `19) Please indicate the manner in which you propose to remit premium to SBI Life <span>Please tick() relevant options`,
          },
          {
            text: formInputByUser.premiumPayingType,
          },
        ],

        [
          {
            text: `i. The basic rile for settlement of claims on rupee life insurance policies in favor of claimants resident outside india is that payments in foreign currency will be permitted only in proportion in which the amount of premia paid in foreign currency in relation to the total premia payable.`,
            colSpan: 2,
          },
          {},
        ],

        [
          {
            text: `ii. Non-resident beneficiaries of insurance claims/maturity/surrender value settled in foreign currency be permitted to credit the sameto NRE/FCNR account, if they so desire.`,
            colSpan: 2,
          },
          {},
        ],

        [
          {
            text: `iii. Resident beneficiaries of insurance claims/maturity/surrender values settled in foreign currency may be permitted to credit the same to RFC accounts, if they so desire.`,
            colSpan: 2,
          },
          {},
        ],

        [
          {
            text: `iv. Claims/ maturity proceeds/surrender value in respect of rupee life insurance policies issued to non-resident Indians for which premia have been collected in non repatriable rupees may be paid only rupees by credit to NRO account of the beneficiary. This would also apply in cases of death claims being settled in favor of non-resident assignees/nominees.`,
            colSpan: 2,
          },
          {},
        ],
      ];
    } else {
      nriContent.push([]);
    }
    return nriContent;
  }


   generateXmlString(formInputByUser: any) {
    var xmlTags = `<?xml version='1.0' encoding='utf-8' ?><DGH>
<policyNumber>${formInputByUser.inputProposalNumber}</policyNumber>
<lifeAssuredName>${formInputByUser.name}</lifeAssuredName>
<DOB>${
      formInputByUser.dob == undefined || formInputByUser.dob == ""
        ? ""
        : moment(formInputByUser.dob).format("MM/DD/YYYY")
    }</DOB>
<age>${formInputByUser.age}</age>
<gender>${formInputByUser.gender}</gender>
<occupation>${formInputByUser.occupation}</occupation>
<residenceStatus>${formInputByUser.residenceStatus}</residenceStatus>
<countryOfResidence>${formInputByUser.residenceCountry}</countryOfResidence>
<countryCode>${formInputByUser.countryCode}</countryCode>
<mobileNumber>${formInputByUser.mobileNo}</mobileNumber>
<emailId>${formInputByUser.emailId}</emailId>
<height>${formInputByUser.height}</height>
<weight>${formInputByUser.weight}</weight>

<healthQ1YesNo>${
      formInputByUser.cb_Good_health == "Yes" ? "Y" : "N"
    }</healthQ1YesNo>
<healthQ1NoAnswer>${formInputByUser.healthStatus}</healthQ1NoAnswer>
<weightLossGainQ2YesNo>${
      formInputByUser.cb_Weight_Increase == "Yes" ? "Y" : "N"
    }</weightLossGainQ2YesNo>
<weightLossGainQ2YesAnswer>${
      formInputByUser.weightLossDetails
    }</weightLossGainQ2YesAnswer>

<postPolicyQ3AYesNo>${
      formInputByUser.cb_Suffer_Illness == "Yes" ? "Y" : "N"
    }</postPolicyQ3AYesNo>
<postPolicyQ3AYesAnswer>${
      formInputByUser.illnessDetails
    }</postPolicyQ3AYesAnswer>
<postPolicyQ3BYesNo>${
      formInputByUser.cb_Undergo_Surgery == "Yes" ? "Y" : "N"
    }</postPolicyQ3BYesNo>
<postPolicyQ3BYesAnswer>${
      formInputByUser.undergoSurgeryDetails
    }</postPolicyQ3BYesAnswer>
<postPolicyQ3CYesNo>${
      formInputByUser.cb_Major_Investigation == "Yes" ? "Y" : "N"
    }</postPolicyQ3CYesNo>
<postPolicyQ3CYesAnswer>${
      formInputByUser.examinationDetails
    }</postPolicyQ3CYesAnswer>

<multipleDiseaseQ4YesNo>${
      formInputByUser.cb_Multiple_Disease == "Yes" ? "Y" : "N"
    }</multipleDiseaseQ4YesNo>
<multipleDiseaseQ4YesAnswer>${
      formInputByUser.multipleDiseaseDetails
    }</multipleDiseaseQ4YesAnswer>

<proposalRejAcceptQ5YesNo>${
      formInputByUser.cb_Question5 == "Yes" ? "Y" : "N"
    }</proposalRejAcceptQ5YesNo>
<proposalRejAcceptQ5YesAnswer>${
      formInputByUser.question5Details
    }</proposalRejAcceptQ5YesAnswer>

<hazardousOccupationQ6YesNO>${
      formInputByUser.cb_Question6 == "Yes" ? "Y" : "N"
    }</hazardousOccupationQ6YesNO>
<hazardousOccupationQ6YesAnswer>${
      formInputByUser.question6Details
    }</hazardousOccupationQ6YesAnswer>

<PEPDetailsQ7YesNo>${
      formInputByUser.cb_Question7 == "Yes" ? "Y" : "N"
    }</PEPDetailsQ7YesNo>
<PEPDetailsQ7YesAnswer>${
      formInputByUser.question7Details
    }</PEPDetailsQ7YesAnswer>

<crimeDetailsQ8AYesNO>${
      formInputByUser.cb_Question8A == "Yes" ? "Y" : "N"
    }</crimeDetailsQ8AYesNO>
<crimeDetailsQ8AYesAnswer>${
      formInputByUser.question8ADetails
    }</crimeDetailsQ8AYesAnswer>
<crimeDetailsQ8BYesNO>${
      formInputByUser.cb_Question8B == "Yes" ? "Y" : "N"
    }</crimeDetailsQ8BYesNO>
<crimeDetailsQ8BYesAnswer>${
      formInputByUser.question8BDetails
    }</crimeDetailsQ8BYesAnswer>
<crimeDetailsQ8CYesNO>${
      formInputByUser.cb_Question8C == "Yes" ? "Y" : "N"
    }</crimeDetailsQ8CYesNO>
<crimeDetailsQ8CYesAnswer>${
      formInputByUser.question8CDetails
    }</crimeDetailsQ8CYesAnswer>

<hazardousSportsQ9YesNO>${
      formInputByUser.cb_Question9 == "Yes" ? "Y" : "N"
    }</hazardousSportsQ9YesNO>
<hazardousSportsQ9YesAnswer>${
      formInputByUser.question9Details
    }</hazardousSportsQ9YesAnswer>

<CDQ10ATobaccoYesNO>${
      formInputByUser.cb_Tobacco == "Yes" ? "Y" : "N"
    }</CDQ10ATobaccoYesNO>
<CDQ10ATobaccoSticksPacketsPerDay>${
      formInputByUser.tobaccoPerDay
    }</CDQ10ATobaccoSticksPacketsPerDay>
<CDQ10ATobaccoNoYears>${formInputByUser.tobaccoYearsUsed}</CDQ10ATobaccoNoYears>

<CDQ10AAlcoholYesNO>${
      formInputByUser.cb_Alcohol == "Yes" ? "Y" : "N"
    }</CDQ10AAlcoholYesNO>
<CDQ10AAlcoholKind>${formInputByUser.alcoholKind}</CDQ10AAlcoholKind>
<CDQ10AAlcoholNoYears>${formInputByUser.alcoholYearsUsed}</CDQ10AAlcoholNoYears>
<CDQ10AAlcoholQuantity>${
      formInputByUser.alcoholQuantity
    }</CDQ10AAlcoholQuantity>

<CDQ10ANarcoticsYesNO>${
      formInputByUser.cb_Narcotics == "Yes" ? "Y" : "N"
    }</CDQ10ANarcoticsYesNO>
<CDQ10ANarcoticsType>${formInputByUser.drugType}</CDQ10ANarcoticsType>
<CDQ10ANarcoticsNoYears>${
      formInputByUser.drugsUsedYears
    }</CDQ10ANarcoticsNoYears>

<CDQuitQ10BAnswer>${formInputByUser.consumptionQuitDetails}</CDQuitQ10BAnswer>

<addressProofDetails></addressProofDetails>
<idProofDetails></idProofDetails>
<otherProofDetails></otherProofDetails>

<HD_COVID_NAME_COUNTRY_VISITED></HD_COVID_NAME_COUNTRY_VISITED>
<HD_COVID_VISIT_DURA_FRm_Dt></HD_COVID_VISIT_DURA_FRm_Dt>
<HD_COVID_VISIT_DURA_TO_Dt></HD_COVID_VISIT_DURA_TO_Dt>
<HD_COVID_Dt_OF_REt_TO_INDIA></HD_COVID_Dt_OF_REt_TO_INDIA>
<HD_COVID_SCREEN_AT_AIRPORT></HD_COVID_SCREEN_AT_AIRPORT>
<HD_COVID_TEST_FOR_COVID19>${
      formInputByUser.tested_positive
    }</HD_COVID_TEST_FOR_COVID19>
<HD_COVID_KEPT_HOME_QUARTINE>${
      formInputByUser.tested_positive.toLowerCase() == "yes"
        ? formInputByUser.test_details
        : ""
    }</HD_COVID_KEPT_HOME_QUARTINE>
<HD_COVID_KEPT_UNDER_OBSERV>${
      formInputByUser.tested_positive.toLowerCase() == "yes"
        ? formInputByUser.is_hospitalised
        : ""
    }</HD_COVID_KEPT_UNDER_OBSERV>
<HD_COVID_KEPT_HOME_ISOLAT>${
      formInputByUser.tested_positive.toLowerCase() == "yes"
        ? formInputByUser.did_suffered
        : ""
    }</HD_COVID_KEPT_HOME_ISOLAT>
<HD_COVID_PLN_TRA_FORE_COUNRTY></HD_COVID_PLN_TRA_FORE_COUNRTY>
<HD_COVID_NM_COUN_VIS_NXT_6MON></HD_COVID_NM_COUN_VIS_NXT_6MON>
<HD_COVID_VIS_DUR_FR_DT_NX_6MN></HD_COVID_VIS_DUR_FR_DT_NX_6MN>
<HD_COVID_VIS_DUR_TO_DT_NX_6MN></HD_COVID_VIS_DUR_TO_DT_NX_6MN>
<HD_COVID_DT_RE_TO_IND_NXT_6MN></HD_COVID_DT_RE_TO_IND_NXT_6MN>
<HD_COVID_FMLY_SUFF_ANY_SYMP></HD_COVID_FMLY_SUFF_ANY_SYMP>
<HD_COVID_FMLY_UND_ANY_TEst></HD_COVID_FMLY_UND_ANY_TEst>
<HD_COVID_FMLY_CASE_CORONA></HD_COVID_FMLY_CASE_CORONA>
<HD_COVID_VISIT_ANYFORE_CNTRY></HD_COVID_VISIT_ANYFORE_CNTRY>`;

    xmlTags +=
      "<createddate>" + moment().format("MM-DD-yyyy") + "</createddate>";

    if (formInputByUser.gender == "female") {
      xmlTags += `<pregnancyStatusQ11AYesNo>${
        formInputByUser.cb_pregnant == "Yes" ? "Y" : "N"
      }</pregnancyStatusQ11AYesNo>
      <pregnancyStatusQ11AYesAnswer>${
        formInputByUser.pregnancyMonth ? formInputByUser.pregnancyMonth : ""
      }</pregnancyStatusQ11AYesAnswer>
      <gynecologicalQ11BYesNo>${
        formInputByUser.cb_GynacProblem == "Yes" ? "Y" : "N"
      }</gynecologicalQ11BYesNo>
      <gynecologicalQ11BYesAnswer>${
        formInputByUser.gynacProblemDetails
      }</gynecologicalQ11BYesAnswer>`;
    } else {
      xmlTags += `<pregnancyStatusQ11AYesNo></pregnancyStatusQ11AYesNo>
              <pregnancyStatusQ11AYesAnswer></pregnancyStatusQ11AYesAnswer>
              <gynecologicalQ11BYesNo></gynecologicalQ11BYesNo>
              <gynecologicalQ11BYesAnswer></gynecologicalQ11BYesAnswer>`;
    }
    xmlTags += `<CDQuitQ10BYesNO>${
      formInputByUser.cb_Quit_Consumption == "Yes" ? "Y" : "N"
    }</CDQuitQ10BYesNO>
          <PROPOSAL_NO>${
            formInputByUser.residenceStatus == "RI" ? "" : this.proposalNo
          }</PROPOSAL_NO>
          <C_Q_1>${formInputByUser.nri_nationality}</C_Q_1>
          <C_Q_2>${formInputByUser.nri_currentResidence}</C_Q_2>
          <C_Q_3_A>${formInputByUser.nri_residence_country_year}</C_Q_3_A>
          <C_Q_3_B>${formInputByUser.nri_residence_country_month}</C_Q_3_B>
          <C_Q_4>${formInputByUser.nri_currentResidence_addrss}</C_Q_4>
          <C_Q_5>${
            formInputByUser.dob1 == ""
              ? ""
              : moment(formInputByUser.dob1).format("MM/DD/YYYY")
          }</C_Q_5>
        <C_Q_6>${formInputByUser.nri_abroad_purpose}</C_Q_6>
          <C_Q_7>${formInputByUser.nri_Question7 == "Yes" ? "Y" : "N"}</C_Q_7>
          <C_Q_8>${formInputByUser.nri_employer_addrss}</C_Q_8>
          <C_Q_9>${formInputByUser.nri_employment_details}</C_Q_9>
          <C_Q_10>${
            formInputByUser.nri_Question10 == "Yes" ? "Y" : "N"
          }</C_Q_10>
          <C_Q_10_A>${
            formInputByUser.nri_Question10 == "Yes"
              ? formInputByUser.prominentPublicFunctions
              : ""
          }</C_Q_10_A>
          <C_Q_11>${formInputByUser.nri_business_details}</C_Q_11>
          <C_Q_12>${formInputByUser.nri_mmonthly_income}</C_Q_12>
          <C_Q_13>${
            formInputByUser.nri_Question13 == "Yes" ? "Y" : "N"
          }</C_Q_13>
          <C_Q_13_A>${
            formInputByUser.nri_Question13 == "Yes"
              ? formInputByUser.nri_studyDetails
              : ""
          }</C_Q_13_A>
          <C_Q_14>${
            formInputByUser.dob2 == ""
              ? ""
              : moment(formInputByUser.dob2).format("MM/DD/YYYY")
          }</C_Q_14>
        <C_Q_15>${
          formInputByUser.dob3 == ""
            ? ""
            : moment(formInputByUser.dob3).format("MM/DD/YYYY")
        }</C_Q_15>
        <C_Q_16>${
          formInputByUser.proposer_dob == ""
            ? ""
            : moment(formInputByUser.proposer_dob).format("MM/DD/YYYY")
        }</C_Q_16>
        <C_Q_17_A>${formInputByUser.nri_passport_no}</C_Q_17_A>
        <C_Q_17_B>${
          formInputByUser.txtdateDDMMYY == ""
            ? ""
            : moment(formInputByUser.txtdateDDMMYY).format("MM/DD/YYYY")
        }</C_Q_17_B>
        <C_Q_17_C>${formInputByUser.nri_placeOfIssue}</C_Q_17_C>
        <C_Q_17_D>${
          formInputByUser.propDOBId == ""
            ? ""
            : moment(formInputByUser.propDOBId).format("MM/DD/YYYY")
        }</C_Q_17_D>
          <C_Q_18>${
            formInputByUser.nri_Question18 == "Yes" ? "Y" : "N"
          }</C_Q_18>
          <C_Q_18_A>${
            formInputByUser.bankAccType == "RIA" ? "Y" : "N"
          }</C_Q_18_A>
          <C_Q_18_A_I>${formInputByUser.nri_bankName}</C_Q_18_A_I>
          <C_Q_18_A_II>${formInputByUser.nri_bankBranchName}</C_Q_18_A_II>
          <C_Q_19>${
            formInputByUser.premiumPayingType == "Yes" ? "Y" : "N"
          }</C_Q_19>`;
    if (!this.requiredDGH) {
      xmlTags += `<PROP_ACCOUNT_NO>${formInputByUser.bankAccountNo ?? ""}</PROP_ACCOUNT_NO><PROP_IFSC_CODE>${formInputByUser.ifscCode ?? ""}</PROP_IFSC_CODE><PROP_NAME_AS_PER_IMPS>${this.lifeAssuredForm.first.dataFromImps.bank_acct_name ?? ""}</PROP_NAME_AS_PER_IMPS>`;
    }
    xmlTags += "</DGH>";

    xmlTags = this.apiService.escapeInputHTML(xmlTags);
    return xmlTags;
  }

  private initializePolicyContext(policy: any) {
    
  console.log('the dataaaa',policy)
  this.selectedPolicy = policy;
  this.policyNumber = policy.policyNumber?? policy;

  this.productCode = this.productCodeService.getProductCode(this.policyNumber);
  this.showHumsfurForm = this.productCode === '1W';   //uncomment this line later

  //this.showHumsfurForm = true;     //comment this line later "ONLY FOR TESTING"

  // refresh safety
  sessionStorage.setItem('policyNumber', this.policyNumber);
}

}
