import { Component, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { DocumentListService } from '../../../shared/common-component/documents-list/document-list.service';
import { ActivatedRoute } from '@angular/router';
import { FileUploadService } from '../../../shared/services/file-upload-Service/file-upload.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { FormControl } from '@angular/forms';
import moment from 'moment';
import { BaseCampaignComponent } from '../base-campaign/base-campaign.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PDFDocument, rgb } from 'pdf-lib';

@Component({
  selector: 'app-campaign-regional-cis',
  standalone: false,
  templateUrl: './campaign-regional-cis.component.html',
  styleUrl: './campaign-regional-cis.component.scss',
})
export class CampaignRegionalCisComponent extends BaseCampaignComponent {
  isMobile = "text";
  moment = moment;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  isChecked = false;
  buttonDisabled = true;
  DOB!: string;
  showMobileField: boolean = false;

  policyObj: {
    policyNumber: any;
    dob: any;
    loginType: string;
    policypipe: any;
  };
  onCheckboxChange() {
    this.isChecked = true;
    if (this.isChecked) {
      this.buttonDisabled = !this.buttonDisabled;
    }
  }

  inputObj: any = {};
  policynumber: any;
  dob = new FormControl("");
  isFormDisabled: boolean = false;
  policyNumber: any;
  userMobile: any;
  userEmail: any;
  isOTPSent: boolean = false;
  isOTPVerified: boolean = false;
  dobErrMsg: string = "";
  consent = false;
  policyDocBase64: any;
  proposalNumber: any;
  isLanguage: boolean = false;
  showLanguageDrpdwn: boolean = false;
  listOfLanguages: string[] = [
    "Select Language",
    "English",
    "Marathi",
    "Hindi",
    "Gujarati",
    "Oriya",
    "Tamil",
    "Telugu",
    "Malayalam",
    "Kannada",
    "Punjabi",
    "Bengali",
    "Assamese"
  ];
  selectedLang: string = "English";

  @ViewChild(PolicyInputWithDobComponent)
  policyInputDobComponent: PolicyInputWithDobComponent;

  constructor(
    public strConst: StringConstantService,
    private apiService: ApiServiceService,
    private documentListService: DocumentListService,
    private route: ActivatedRoute,
    // private customerInformationSheetService: CustomerInformationSheetServiceService,
    private fileUploadService: FileUploadService,
    private pdfservice: PdfServiceService,
    private productCodeService: ProductCodeService
  ) {
    super();
  }

  override ngOnInit(): void {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policyObj != undefined && params.policyObj != null) {
        // let policyObject = JSON.parse(params.policyObj);
        let policyNumber = params.policyObj.split("|")[0];
        let dob = params.policyObj.split("|")[1];

        if (
          policyNumber != "" &&
          policyNumber != undefined &&
          policyNumber != null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
          this.isFormDisabled = true;
          this.apiService
            .getUserEmail("PolicyNo", policyNumber, this.openLoginType, dob)
            .then((result: any) => {
              this.policyObj = {
                policyNumber: policyNumber,
                dob: dob,
                loginType: "campaign",
                policypipe:
                  policyNumber +
                  "_CIS_R|" +
                  moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY") +
                  "|" +
                  result?.data
              };
              this.documentListService.getPolicyDocDownload(
                this.policyObj,
                this.openLoginType,
                false,
                "_CIS_R",
              );
            });
        }
      }
    });
  }

  onInputDOB() {
    if (
      this.dob == undefined ||
      this.dob == null ||
      this.dob?.value!.trim() == "" ||
      moment().isSameOrBefore(this.dob.value)
    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob.value)
        ? this.strConst.validDate
        : this.strConst.noDOBErr;
    } else {
      this.dobErrMsg = "";
    }
  }

  onCheckOfLanguage(event: any) {
    var isBoxChecked = event.target.checked;
    if (isBoxChecked) {
      this.showLanguageDrpdwn = true;
    } else {
      this.showLanguageDrpdwn = false;
    }
  }

  onSelectoflanguage(event: any) {
    this.policyObj.policyNumber = this.policyObj.policyNumber;
    this.selectedLang = event.target.value;
    if (this.selectedLang == "English") {
      this.getDocDownload().then((response) => {
        if (response) {
          this.pdfservice.downloadPDF(
            this.policyDocBase64,
            `${this.policyObj.policyNumber}`
          );
          this.displayPopUpComponent.showPopUp(
            `Your Customer Information Sheet in the preferred ${this.selectedLang} language has been downloaded successfully.`
          );
        } else {
          this.displayPopUpComponent.showPopUp("Document Not Found");
        }
      });
    }
    // this.policyObj.policyNumber = this.showLanguageDrpdwn = true ? this.policyObj.policyNumber + "|" + this.selectedLang : this.policyObj.policyNumber
  }

  // get selected policy number if user has came from campaign page

  onclickDownloadButton() {
    if (this.policyInputDobComponent.validateInputs()) {
      var inputs = this.policyInputDobComponent.getData();
      this.apiService
        .getUserEmail(
          "PolicyNo",
          inputs.policyNumber,
          this.openLoginType,
          inputs.dob
        )
        .then((result: any) => {
          if (result?.data != undefined || result?.data != null) {
            this.policyObj = {
              policyNumber: inputs.policyNumber,
              dob: inputs.dob,
              loginType: "open",
              policypipe:
                inputs.policyNumber +
                "_CIS_R|" +
                moment(inputs.dob, "YYYY-MM-DD").format("MM/DD/YYYY") +
                "|" +
                result?.data
            };

            this.isOTPVerified = true;
            this.isOTPSent = false;

            this.getDocDownload().then((response) => {
              if (response) {
                this.pdfservice.downloadPDF(
                  this.policyDocBase64,
                  `${this.policyObj.policyNumber}_CIS_R`
                );
                this.policyInputDobComponent.clearData();
                // this.consent = true;
              } else {
                this.displayPopUpComponent.showPopUp("Data not found.");
              }
            });
          } else if (result?.status == 0) {
            this.displayPopUpComponent.showPopUp("Data not found.");
          }
        });
    }
  }

  getDocDownload() {
    return new Promise((resolve) => {
      this.documentListService
        .getPolicyDocDownload(this.policyObj, "open", true, "_CIS_R")
        .then((result: any) => {
          if (result.pdf64 && typeof result.pdf64 !== "undefined") {
            this.policyDocBase64 = result.pdf64;
            resolve(true);
          } else {
            resolve(false);
            throw Error("some error");
          }
        })
        .catch((err: any) => {
          this.displayPopUpComponent.showPopUp(err);
        });
    });
  }

  async ModifyPDF(pdfstr: string) {
    return new Promise<string>(async (resolve, reject) => {
      const pdfDoc = await PDFDocument.load(pdfstr);
      const pages = pdfDoc.getPageCount();

      if (pages) {
        const page = pdfDoc.getPage(pages - 1);

        let str = `I acknowledge the CIS and confirm of having it read and noted the details mentioned in Customer Information Sheet (CIS).`;
        let str2 = `Authenticated on ` + new Date().toLocaleString("en-IN")
        page.drawText(str, {
          size: 10,
          x: 30,
          y: 50,
          color: rgb(0, 0, 0),
          lineHeight: 24
        });
        page.drawText(str2, {
          size: 10,
          x: 200,
          y: 35,
          color: rgb(0, 0, 0),
          lineHeight: 24
        });
      }
      let modifyBase64 = await pdfDoc.saveAsBase64();
      resolve(modifyBase64);
    });
  }

  // submit() {
  //   if (this.selectedLang != "Select Language") {
  //     var policyNo = this.showLanguageDrpdwn
  //       ? this.policyObj.policyNumber + "|" + this.selectedLang
  //       : this.policyObj.policyNumber;
  //     this.customerInformationSheetService
  //       .saveCisConcern(policyNo)
  //       .then((result) => {
  //         if (result == 1) {
  //           this.ModifyPDF(this.policyDocBase64).then((res) => {
  //             this.apiService
  //               .getUserEmail(
  //                 "PolicyData",
  //                 this.policyObj.policyNumber,
  //                 this.preLoginType,
  //                 this.policyObj.dob
  //               )
  //               .then((data: any) => {
  //                 // this.pdfservice.downloadPDF(res, "pdfchanged")
  //                 if (res) {
  //                   var fileName = `${data?.otherData?.POLICYPROPOSALNUMBER}_OTHERS_CIS_01.pdf`;
  //                   this.fileUploadService
  //                     .uploadFileSMRT(res, fileName, "", "")
  //                     .then((response) => {
  //                       if (response == 1)
  //                         this.displayPopUpComponent.showPopUp(
  //                           "We appreciate your time and Thank you for the acknowledgement",
  //                           this.navigate
  //                         );
  //                       else
  //                         this.displayPopUpComponent.showPopUp(
  //                           this.strConst.failedUploadDoc,
  //                           this.navigate
  //                         );
  //                     });
  //                 }
  //               });
  //           });
  //         } else if (result == 2) {
  //           this.displayPopUpComponent.showPopUp(
  //             "Consent Already Exist.",
  //             this.navigate
  //           );
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             this.strConst.serviceFailureMsg,
  //             this.navigate
  //           );
  //         }
  //       });
  //   } else {
  //     this.displayPopUpComponent.showPopUp(
  //       "Please Select Language and then Submit."
  //     );
  //   }
  // }

  navigate = () => {
    this.inputObj = {};
    this.isFormDisabled = false;
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.dobErrMsg = "";
    this.consent = false;
    this.policyDocBase64 = "";
    this.policyInputDobComponent.clearData();
  };
}
