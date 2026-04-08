import { Component, Input, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { RinnCustInfoSheetService } from '../rinnraksha-regional-cis/rinn-cust-info-sheet.service';
import { FileUploadService } from '../../../shared/services/file-upload-Service/file-upload.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { DocumentsListServiceService } from '../../../shared/common-component/download-and-statement/shared-acknowledgement/documents-list-service.service';
import { FormNumInputComponent } from '../../../shared/global-component/form-num-input/form-num-input.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { FormControl } from '@angular/forms';
import moment from 'moment';
import { PDFDocument, rgb } from 'pdf-lib';

@Component({
  selector: 'app-campaign-rinraksha-customer-information-sheet',
  standalone: false,
  templateUrl: './campaign-rinraksha-customer-information-sheet.component.html',
  styleUrl: './campaign-rinraksha-customer-information-sheet.component.scss',
})
export class CampaignRinrakshaCustomerInformationSheetComponent {
  constructor(
    private router: Router,
    public strConst: StringConstantService,
    private apiService: ApiServiceService,
    private documentListService: DocumentsListServiceService,
    private customerInformationSheetService: RinnCustInfoSheetService,
    private fileUploadService: FileUploadService,
    private pdfservice: PdfServiceService,
    private route: ActivatedRoute,
  ) {
  }

  @Input() isRegional: boolean = false;
  @Input() isDownloadable: boolean = false;
  @ViewChild(FormNumInputComponent)
  formNumInputComponent: FormNumInputComponent;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @Input() formNumber: string;
  isChecked = false;
  buttonDisabled = true;
  policyObj: {
    policyNumber: any;
    dob: any;
    loginType: string;
    policypipe: any;
  };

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
    "Assamese",
  ];
  selectedLang: string = "Select Language";
  inputObj: any = {};
   DOB!: string;
  dob = new FormControl("");
  isFormDisabled: boolean = false;
  dobErrMsg: string = "";
  consent = false;
  policyDocBase64: any;

  ngOnInit(): void {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        if (
          params.policy != "" &&
          params.policy != undefined &&
          params.policy !== null
        ) {
          this.formNumber = params.policy;
        }
      }
    });
  }

  // onInputDOB() {
  //   if (
  //     this.dob == undefined ||
  //     this.dob == null ||
  //     this.dob?.value!.trim() == "" ||
  //     moment().isSameOrBefore(this.dob.value)
  //   ) {
  //     this.dobErrMsg = moment().isSameOrBefore(this.dob.value)
  //       ? this.strConst.validDate
  //       : this.strConst.noDOBErr;
  //   } else {
  //     this.dobErrMsg = "";
  //   }
  // }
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

  onCheckboxChange() {
    this.isChecked = true;
    if (this.isChecked) {
      this.buttonDisabled = !this.buttonDisabled;
    }
  }

  onclickDownloadButton(isFromLanguage = false) {
    var type = "RinnRaksha";
    //this.openLoginType
    if (this.formNumInputComponent.validateInputs()) {
      var inputs = this.formNumInputComponent.getData();
      this.apiService
        .getUserEmail(
          "RinnRaksha",
          inputs.formNumber,
          "open",
          inputs.dob,
        )
        .then((result: any) => {
          if (result != undefined || result != null) {
            this.policyObj = {
              policyNumber: inputs.formNumber,
              dob: inputs.dob,
              loginType: "campaign",
              policypipe:
                inputs.formNumber + "_CIS" + (this.isDownloadable ? "_R" : ""),
            };
            this.documentListService
              .getPolicyDocDownload(this.policyObj, "open", true)
              .then((result: any) => {
                if (result.pdf64 && !this.isDownloadable) {
                  this.policyDocBase64 = result.pdf64;
                  if (!isFromLanguage) {
                    this.customerInformationSheetService
                      .saveCIS(this.policyObj.policyNumber)
                      .then((response: any) => {
                        if (response == 1) {
                          this.pdfservice.downloadPDF(
                            result.pdf64,
                            `${this.policyObj.policyNumber}`,
                          );
                          this.reFresh();
                          this.consent = true;
                        } else if (response == 2) {
                          this.displayPopUpComponent.showPopUp(
                            "Consent Already Exist.",
                            this.reFresh,
                          );
                        } else {
                          this.displayPopUpComponent.showPopUp(
                            this.strConst.serviceFailureMsg,
                            this.reFresh,
                          );
                        }
                      });
                  } else {
                    this.pdfservice.downloadPDF(
                      result.pdf64,
                      `${this.policyObj.policyNumber}`,
                    );
                    this.displayPopUpComponent.showPopUp(
                      `Your Rinn-Raksha Customer Information Sheet in the preferred ${this.selectedLang} language has been downloaded successfully.`,
                      this.reFresh,
                    );
                  }
                } else {
                  this.pdfservice.downloadPDF(
                    result.pdf64,
                    `${this.policyObj.policyNumber}`,
                  );
                  this.reFresh();
                }
              })
              .catch((err: any) => {
                this.displayPopUpComponent.showPopUp(
                  "Customer Information Sheet has not been generated yet!",
                  this.reFresh,
                );
              });
          } else {
            this.displayPopUpComponent.showPopUp(
              "Please enter valid details.",
              this.reFresh,
            );
          }
        });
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
      this.onclickDownloadButton();
    }
    return;
  }

  async ModifyPDF(pdfstr: string) {
    return new Promise<string>(async (resolve, reject) => {
      const pdfDoc = await PDFDocument.load(pdfstr);
      const pages = pdfDoc.getPageCount();

      if (pages) {
        const page = pdfDoc.getPage(pages - 1);
        const form = pdfDoc.getForm();

        let str = `I acknowledge the CIS and confirm of having it read and noted the details mentioned in Customer Information Sheet (CIS).`;
        let str2 = `Authenticated on ` + new Date().toLocaleString("en-IN"),
          alignment: "right";
        page.drawText(str, {
          size: 10,
          x: 30,
          y: 50,
          color: rgb(0, 0, 0),
          lineHeight: 24,
        });
        page.drawText(str2, {
          size: 10,
          x: 200,
          y: 35,
          color: rgb(0, 0, 0),
          lineHeight: 24,
        });
      }
      let modifyBase64 = await pdfDoc.saveAsBase64();
      resolve(modifyBase64);
    });
  }

  submit() {
    if (this.selectedLang == "Select Language" && this.showLanguageDrpdwn) {
      this.displayPopUpComponent.showPopUp(
        "Please Select Language and then Submit.",
      );
      return;
    }
    let policyNumber = this.showLanguageDrpdwn
      ? this.policyObj.policyNumber + "|" + this.selectedLang
      : this.policyObj.policyNumber;
    this.customerInformationSheetService
      .saveCisConcern(policyNumber)
      .then((result) => {
        if (result == 1) {
          this.ModifyPDF(this.policyDocBase64).then((res) => {
            // this.pdfservice.downloadPDF(res, "pdfchanged")
            if (res) {
              let fileName = `${this?.policyObj?.policyNumber}_ACKGIS.pdf`;
              this.uploadfile(res, fileName);
            }
          });
        } else if (result == 2) {
          this.displayPopUpComponent.showPopUp(
            "Consent Already Exist.",
            this.reFresh,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.strConst.serviceFailureMsg,
            this.reFresh,
          );
        }
      });
  }

  uploadfile = (res: any, fileName: any) => {
    this.fileUploadService
      .uploadFileSMRT(res, fileName, "", "")
      .then((response) => {
        if (response == 1)
          this.displayPopUpComponent.showPopUp(
            "We appreciate your time and Thank you for the acknowledgement",
            this.reFresh,
          );
        else
          this.displayPopUpComponent.showPopUp(
            "Failed to Upload, try again",
            () => this.uploadfile(res, fileName),
          );
      });
  };

  reFresh = () => {
    this.inputObj = {};
    this.isFormDisabled = false;
    this.dobErrMsg = "";
    this.consent = false;
    this.policyDocBase64 = "";
    this.formNumInputComponent.clearData();
  };
}

