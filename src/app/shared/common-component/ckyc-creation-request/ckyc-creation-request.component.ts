import {
  Component,
  Input,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
} from "@angular/core";
import { FileProcessingService } from "../../services/file-processing/file-processing.service";
import { StringConstantService } from "../../app-string/string-constant.service";
import { FileUploadService } from "../../services/file-upload-Service/file-upload.service";
import { PdfServiceService } from "../../services/pdf-service/pdf-service.service";
import { DoubleActionPopupComponent } from "../../global-component/double-action-popup/double-action-popup.component";
import { CkycCreationRequestService } from "./ckyc-creation-request.service";
import { DocumentDataModel } from "../proposal-tracker/proposal-document-upload/document-data-model/document-data.model";
import { EiaServiceService } from "../../services/eia-service/eia-service.service";
import moment from "moment";

@Component({
  selector: 'app-ckyc-creation-request',
  standalone: false,
  templateUrl: './ckyc-creation-request.component.html',
  styleUrl: './ckyc-creation-request.component.scss',
})
export class CkycCreationRequestComponent {
  @Output() doublePopUpEmitter = new EventEmitter();
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  @Input() policyDetails: any;
  @Input() loginType: string;
  @Input() showSecondUploads: boolean[] = [false, false];
  @Output() errorEmitter = new EventEmitter();
  ckycNo: any;
  idProofSelected: any = "Select Type";
  idProofList = [
    { name: "Select Type", value: "Select Type" },
    { name: "Aadhar Card", value: "Aadhar Card", fileName: "_Aadhaar_CKYC_01" },
    { name: "Voter s Identity Card", value: "Voter Id Card", fileName: "_VID_CKYC_01" },
    { name: "Passport", value: "Passport", fileName: "_Passport_CKYC_01" },
    { name: "Driving License", value: "Driving License", fileName: "_DL_CKYC_01" },
    { name: "NREGA Job Card", value: "NREGA Job Card", fileName: "_OTHERS_CKYC_01" },
  ];
  idProofNumber: any;
  psp_doc_data = new DocumentDataModel(
    "psp",
    "Upload recent Passport size photo",
    "PSP",
  );
  id_doc_data = new DocumentDataModel("id", "Upload Identity document", "XID");
  id_doc_data2 = new DocumentDataModel("id", "Upload Identity document", "XID");
  documentList = [this.id_doc_data, this.psp_doc_data];
  documentList2 = [this.id_doc_data2];
  proofsBase64s: string[] = [];
  isLandscape: Array<boolean> = [false, false];

  constructor(
    private ckycService: CkycCreationRequestService,
    private fileProcessService: FileProcessingService,
    private stringConstantService: StringConstantService,
    private fileUploadSerivce: FileUploadService,
    private eiaService: EiaServiceService,
    private pdfService: PdfServiceService,
  ) {}

  ngOnInit(){
    this.displayCkycNumber();
  }

  displayCkycNumber() {
    this.eiaService
      .geteIA_CKYC_detail_sc(this.policyDetails?.policyProposalNumber, this.loginType)
      .then((response: any) => {
        //added by rK && HP
        if (response.CKYCNUMBER) {
          //added by rK & HP
          this.ckycNo = response.CKYCNUMBER; //added by rK && HP
        } else {
          this.errorEmitter.emit({
            text: "Your CKYC Number is not available .To create CKYC Number please submit the required document.",
          });
        }
      });
  }

  checkIdNumber(e: any) {
    let number = e.target.value;
    if (this.idProofSelected == "Select Type") {
      this.errorEmitter.emit({ text: "Please select ID proof." });
      return "";
    } else if (
      this.idProofSelected == "Pan Card" ||
      this.idProofSelected == "Voter Id Card" ||
      this.idProofSelected == "P"
    ) {
      number = number.toUpperCase();
      number = number.slice(0, 10);
      return number;
    } else if (this.idProofSelected == "Aadhar Card" && number.length >= 4) {
      return number.slice(0, 4);
    }

    return number;
  }

  async onBrowseFile(
    docType: string,
    event: any,
    isAdditionalFile: boolean = false,
  ) {
    let imageHeight, imageWidth;

    if (!isAdditionalFile && docType == "id") {
      this.removeDoc(docType);
    }
    if (this.idProofSelected != "Select Type") {
      var file = event.dataTransfer
        ? event.dataTransfer.files[0]
        : event.target.files[0];

      const fileName = file.name;

      if (file) {
        if (
          this.fileProcessService.isImageFileByFileType(file) ||
          this.fileProcessService.isPDFFile(file)
        ) {
          const reader = new FileReader();

          reader.onload = (e: any) => {
            const img = new Image();
            img.onload = () => {
              if (img.width > img.height) {
                this.isLandscape[isAdditionalFile ? 1 : 0] = true;
              } else {
                this.isLandscape[isAdditionalFile ? 1 : 0] = false;
              }
            };
            img.src = e.target.result as string;
          };

          docType == "id" ? reader.readAsDataURL(file) : null;

          this.fileProcessService
            .getFileExtension(fileName)
            .then((fileExtension: any) => {
              if (this.fileProcessService.isImageFileByFileType(file)) {
                //Image
                this.fileProcessService
                  .compressFile(file)
                  .then((compressedBase64: any) => {
                    compressedBase64 = compressedBase64.replace(
                      /^data:image\/(png|jpeg|jpg);base64,/,
                      "",
                    );
                    this.onDOCSelection(
                      docType,
                      compressedBase64,
                      fileName,
                      fileExtension,
                      isAdditionalFile,
                    );
                  })
                  .catch((err) => {
                    this.fileProcessService
                      .getBase64(file)
                      .then((base64: any) => {
                        this.onDOCSelection(
                          docType,
                          base64,
                          fileName,
                          fileExtension,
                          isAdditionalFile,
                        );
                      });
                  });
              } else {
                //PDF
                this.errorEmitter.emit({
                  text: this.stringConstantService.fileTypeImageAllowedMsg,
                  action: this.removeDoc.bind(docType),
                });
              }
            });
        } else {
          this.errorEmitter.emit({
            text: this.stringConstantService.fileTypeAllowedMsg,
          });
        }
      } else {
        this.errorEmitter.emit({ text: this.stringConstantService.selctDoc });
      }
    } else this.errorEmitter.emit({ text: "Please select ID proof." });
  }

  onDOCSelection(
    docType: string,
    base64: string,
    fileName: string,
    fileExtension: string,
    isAdditionalFile: boolean,
  ) {
    const docDataName = `${docType}_doc_data${isAdditionalFile ? "2" : ""}`;
    const docData: any = (this as any)?.[docDataName];
    let idType;
    this.idProofList.forEach((id: any) => {
      if (id.value == this.idProofSelected) idType = id.fileName;
    });
    idType = docType == "psp" ? "_PHOTO_01" : idType;

    docData.base64 = base64;
    docData.fileName = fileName;
    docData.ext = fileExtension;
    docData.newFileName =
      this.policyDetails.policyNumber + idType + "." + fileExtension;
    docData.isUploaded = false;
    if (!isAdditionalFile && docType == "id") {
      if (
        this.idProofSelected == "Aadhar Card" ||
        this.idProofSelected == "Passport"
      ) {
        this.errorEmitter.emit({
          text: "Please upload the second page of the document.",
        });
        this.showSecondUploads[docType == "id" ? 0 : 1] = true;
      } else {
        this.doublePopUpEmitter.emit({
          text: "Do you want to upload second page of the document?",
          docType: docType,
        });
      }
    }
  }

  removeDoc(docType: string) {
    const i = docType == "id" ? 0 : 1;

    if (docType == "id") {
      this.id_doc_data = new DocumentDataModel(
        "id",
        "Upload Identity document",
        "XID",
      );
      this.id_doc_data2 = new DocumentDataModel(
        "id",
        "Upload Identity document",
        "XID",
      );
      this.documentList[0] = this.id_doc_data;
      this.documentList2[0] = this.id_doc_data2;
    } else {
      this.psp_doc_data = new DocumentDataModel(
        "psp",
        "Upload recent Passport size photo",
        "PSP",
      );
      this.documentList[1] = this.psp_doc_data;
    }
    this.showSecondUploads[i] = false;
  }

  validateInputs() {
    if (
      this.idProofNumber == null ||
      this.idProofNumber == undefined ||
      this.idProofNumber == ""
    ) {
      this.errorEmitter.emit({
        text: this.stringConstantService.returnValidErrMsg("Id proof Number"),
      });
      return false;
    } else if (
      this.idProofSelected == null ||
      this.idProofSelected == undefined ||
      this.idProofSelected == "" ||
      this.idProofSelected == "Select Type"
    ) {
      this.errorEmitter.emit({
        text: this.stringConstantService.returnValidErrMsg("Id proof Number"),
      });
      return false;
    } else return true;
  }

  validateFiles = () => {
    if (this.id_doc_data.fileName == "") {
      this.errorEmitter.emit({ text: "Please upload all id proof document" });
      return false;
    } else if (this.showSecondUploads[0] && this.id_doc_data2.fileName == "") {
      this.errorEmitter.emit({ text: "Please upload all id proof document" });
      return false;
    } else if (this.psp_doc_data.fileName == "") {
      this.errorEmitter.emit({
        text: "Please upload passport size photo",
      });
      return false;
    }
    return true;
  };

  onSubmitClick() {
    if (this.validateInputs() && this.validateFiles()) {
      this.createPDF().then((response: any) => {
        let idType;
        this.idProofList.forEach((id: any) => {
          if (id.value == this.idProofSelected) idType = id.fileName;
        });
        this.id_doc_data.base64 = response.base64;
        this.id_doc_data.ext = response.ext;
        this.id_doc_data.newFileName =
          this.policyDetails.policyNumber + idType + "." + response.ext;
        this.ckycService
          .ckycCreateCrequest(
            this.policyDetails.policyNumber,
            this.policyDetails.policyProposalNumber,
            this.idProofSelected,
            this.idProofNumber,
            this.loginType,
          )
          .then(async (reqID: any) => {
            if (
              reqID != undefined &&
              reqID != null &&
              reqID != "" &&
              reqID != "0" &&
              reqID != "|"
            ) {
              reqID = reqID.split("|");

              const responses = await Promise.all(
                this.documentList.map(async (id) => {
                  return await this.fileUploadSerivce
                    // .uploadFilePayoutService(
                    //   id.base64,
                    //   id.newFileName,
                    //   this.policyDetails.policyNumber,
                    //   id.ext,
                    //   this.loginType,
                    // )
                    .uploadFilePayoutService(
                      id.base64,
                      id.newFileName,
                      this.policyDetails.policyNumber,
                      this.policyDetails.custId,
                      this.policyDetails.mobileNo,
                      id.ext,
                      this.loginType,
                      moment(this.policyDetails.dob, 'MM-DD-YYYY').format(
                        'DD-MMM-YYYY',
                      ),)
                    // 4. hit save data async api
                    .then((response: any) => {
                      return response;
                    });
                }),
              );
              if (responses[0] == "1" && responses[1] == "1") {
                if (reqID[1].toLowerCase().includes("successfully")) {
                  this.errorEmitter.emit({
                    text: `Documents submitted Successfully and you CKYC Request ID is ${reqID[0]}`,
                  });
                } else if (
                  reqID[1].toLowerCase().includes("already been raised")
                ) {
                  this.errorEmitter.emit({
                    text: `Your Request has been already raised. Your CKYC Request ID is ${reqID[0]}`,
                  });
                }
              }
            } else {
              this.errorEmitter.emit({
                text: this.stringConstantService.serviceFailureMsg,
              });
            }
          })
          .catch(() => {
            this.errorEmitter.emit({
              text: this.stringConstantService.serviceFailureMsg,
            });
          });
      });
    }
  }

  createPDF = () => {
    return new Promise((resolve) => {
      if (this.id_doc_data2.base64 != "") {
        let pageWidth = 500;
        let pageHeight = 841 / 2;
        let content = [
          {
            image: `data:image/png;base64,${this.id_doc_data.base64}`,
            width: this.isLandscape[0] ? pageWidth : pageWidth / 2,
            height: !this.isLandscape[0] ? pageHeight : null,
            pageBreak: "after",
          },
          {
            image: `data:image/png;base64,${this.id_doc_data2.base64}`,
            width: this.isLandscape[1] ? pageWidth : pageWidth / 2,
            height: !this.isLandscape[1] ? pageHeight : null,
          },
        ];
        this.pdfService
          .generatePDF(content, "", "")
          .then((pdfBase64: string | unknown) => {
            this.pdfService.openPDF(pdfBase64);
            resolve({ base64: pdfBase64, ext: "pdf" });
          });
      } else {
        resolve({
          base64: this.id_doc_data.base64,
          ext: this.id_doc_data.ext,
        });
      }
    });
  };
}
