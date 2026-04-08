import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { WebcamInitError, WebcamImage, WebcamUtil } from 'ngx-webcam';
import { Subject, Observable } from 'rxjs';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { AadharMaskingService } from '../../../services/aadhar_masking/aadhar-masking.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { FileProcessingService } from '../../../services/file-processing/file-processing.service';
import { FileUploadService } from '../../../services/file-upload-Service/file-upload.service';
import { GlobalService } from '../../../services/global.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { ProposalService } from '../proposal.service';
import { DocumentDataModel } from './document-data-model/document-data.model';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';

@Component({
  selector: 'SHARED-PROPOSAL-DOCUMENT-UPLOAD',
  standalone: false,
  templateUrl: './proposal-document-upload.component.html',
  styleUrl: './proposal-document-upload.component.scss',
})
export class ProposalDocumentUploadComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  @Input() loginType: string;
  @Input() proposalTrackerData: any;
  proposalData: any = {};
  productCode: any;
  productImageHeight: any = '';

  showlivePhotoDiv = false;
  docMode = false;

  videoStream: any;
  showTakeBtn = false;
  showImage = false;
  showWebcamImage = false;
  showDoneBtn = false;
  showAadhaarDiv = false;
  ageDocList = [
    'Age Proof Document',
    'Birth Certificate',
    'School/College Certificate',
    'Passport',
    'Service Extract (PSU)',
    'Identity Card (Defence)',
    'Driving License',
    'Pancard',
    'Voter s Identity Card',
    'Aadhaar Card With Complete DOB',
    'Aadhaar Card With Incomplete DOB',
  ];

  addressDocList = [
    'Address Proof Document',
    'Passport',
    'Driving License',
    'Voter s Identity Card',
    'Aadhaar Card No',
    'Aadhaar VID No',
    'Aadhaar eKYC ref. No',
    'Job Card Issued by NREGA',
    'Letter issued by National Population Register',
  ];

  idDocList = [
    'Identity Proof Document',
    'Passport',
    'Driving License',
    'Pancard',
    'Aadhaar Card No',
    'Aadhaar VID No',
    'Aadhaar eKYC ref. No',
    'Voter s Identity Card',
    'NREGA Job Card',
    'Letter issued by National Population Register',
  ];

  incomeDocList = [
    'Income Proof Document',
    'Not Applicable',
    'Income Tax returns',
    'Employer Certificate',
    'Simultaneous proposal',
    "Chartered Accountant's certificate",
    'Agriculture Income Certificate',
    'Agricultural land details Assessments',
    'Bank pass book',
    'Audited Company accounts -KM/PF',
    'Audited firm accounts and Partnership Deed-KM/PF',
    'Assessment Order',
    'Income proof',
    'Salary Slip',
    'Form 16/ 16A',
    'Audited balance sheet and Profit & loss account',
    'Investment documents',
    'Appointment letter',
  ];

  age_doc_data = new DocumentDataModel('age', 'Age Proof', '1', this.ageDocList);
  address_doc_data = new DocumentDataModel(
    'address',
    'Address Proof',
    '2',
    this.addressDocList
  );
  id_doc_data = new DocumentDataModel(
    'id',
    'ID Proof',
    '3',
    this.idDocList
  );
  income_doc_data = new DocumentDataModel(
    'income',
    'Income Proof',
    '4',
    this.incomeDocList
  );
  // other_doc_data: any = new DocumentDataModel("other", "Other", "6");
  photo_doc_data: any = new DocumentDataModel('photo', 'Live Photo', '5');

  documentList = [
    this.age_doc_data,
    this.address_doc_data,
    this.id_doc_data,
    this.income_doc_data,
    // this.other_doc_data,
    this.photo_doc_data,
  ];

  constructor(
    private stringServ: StringConstantService,
    private dVerify: DeviceVerificationService,
    private fileProcessService: FileProcessingService,
    private fileUploadService: FileUploadService,
    private sessionStorageService: SessionStorageService,
    public proposalService: ProposalService,
    private aadharMaskingService: AadharMaskingService,
    private globalService: GlobalService,
    private pdfService:PdfServiceService
  ) {}

  // toggle webcam on/off
  public showWebcam = false;
  public allowCameraSwitch = true;
  public multipleWebcamsAvailable = false;
  public deviceId: string;
  public errors: WebcamInitError[] = [];
  public facingMode: string = 'user';
  // latest snapshot
  public webcamImage: WebcamImage;

  // webcam snapshot trigger
  public trigger: Subject<void> = new Subject<void>();
  // switch to next / previous / specific webcam; true/false: forward/backwards, string: deviceId
  private nextWebcam: Subject<boolean | string> = new Subject<
    boolean | string
  >();

  //*Camera Code Start
  public get videoOptions(): MediaTrackConstraints {
    const result: MediaTrackConstraints = {};
    if (this.facingMode && this.facingMode !== '') {
      result.facingMode = { ideal: this.facingMode };
    }
    return result;
  }
  public get triggerObservable(): Observable<void> {
    return this.trigger.asObservable();
  }

  public handleImage(webcamImage: WebcamImage): void {
    console.info('received webcam image', webcamImage);
    this.webcamImage = webcamImage;
  }

  public get nextWebcamObservable(): Observable<boolean | string> {
    return this.nextWebcam.asObservable();
  }

  public handleInitError(error: WebcamInitError): void {
    this.errors.push(error);
  }

  closeLivePhotoStream() {
    this.videoStream.getTracks().forEach((track: any) => {
      track.stop();
    });
    this.showlivePhotoDiv = false;
  }

  ngOnInit(): void {
    this.proposalData = this.sessionStorageService.getProposalData(
      this.loginType
    );
    this.productCode = this.proposalData?.PL_PROP_NUM.slice(0, 2);
    WebcamUtil.getAvailableVideoInputs().then(
      (mediaDevices: MediaDeviceInfo[]) => {
        this.multipleWebcamsAvailable = mediaDevices && mediaDevices.length > 1;
      }
    );
    this.nextWebcam.next(true);
  }

  // adjust height of product name & image div
  adjustHeight(productImgHeight: any, productNameHeight: any) {
    const maxHeight = Math.max(productImgHeight, productNameHeight);
    this.productImageHeight = maxHeight + 'px';
  }

  compressFile(docType: string, event: any) {
    if (docType == 'photo') event.preventDefault();
    var file = event.dataTransfer
      ? event.dataTransfer.files[0]
      : event.target.files[0];

    const fileName = file.name;

    if (file) {
      if (
        this.fileProcessService.isImageFileByFileType(file) ||
        this.fileProcessService.isPDFFile(file)
      ) {
        this.fileProcessService
          .getFileExtension(fileName)
          .then((fileExtension: any) => {
            if (this.fileProcessService.isImageFileByFileType(file)) {
              //Image
              this.fileProcessService
                .compressFile(file)
                .then((compressedBase64: any) => {
                  this.onDOCSelection(
                    docType,
                    compressedBase64,
                    fileName,
                    fileExtension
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
                        fileExtension
                      );
                    });
                });
            } else {
              //PDF
              if (this.fileProcessService.validateFileSize(document)) {
                this.fileProcessService.getBase64(file).then((base64: any) => {
                  this.onDOCSelection(docType, base64, fileName, fileExtension);
                });
              } else {
                this.displayPopUp.showPopUp(
                  this.stringServ.fileSizeExceededErr
                );
                return;
              }
            }
          });
      } else {
        this.displayPopUp.showPopUp(this.stringServ.fileTypeAllowedMsg);
      }
    } else {
      this.displayPopUp.showPopUp(this.stringServ.selctDoc);
    }
  }

  onDOCSelection(
    docType: string,
    base64: string,
    fileName: string,
    fileExtension: string
  ) {
    const docDataName = `${docType}_doc_data`;
    const docData: any = (this as any)?.[docDataName];

    docData.base64 = base64;
    docData.fileName = fileName;
    docData.ext = fileExtension;
    docData.newFileName =
      this.proposalData.PL_PROP_NUM + `_R0${docData.notation}.${fileExtension}`;
    docData.isUploaded = false;
    // if (docType == 'other') this.isToUploadOtherDoc = true;
    // this.uploadDoc(docData);
  }
  onDocTypeChange(docType: any) {
    console.log(docType.value);
    if (!docType?.value) {
      this.showAadhaarDiv = false;
      return;
    }
     this.showAadhaarDiv = false;
    this.documentList.forEach((element) => {
      if (element.value.toLowerCase().includes('aadhaar'))
        this.showAadhaarDiv = true;
    });
    console.log(this.showAadhaarDiv);
  }

  // -----------------  On Click Events -----------------

  uploadDoc(docData: any) {
    if (docData.type !== 'photo') {
      if (
        docData.value == undefined ||
        docData.value == null ||
        docData.value?.trim() == ''
      ) {
        this.displayPopUp.showPopUp(
          `Plese Select/Enter ${docData.name} Document Name`
        );
        return;
      } else if (docData.base64 == '') {
        this.displayPopUp.showPopUp(`Plese Browse ${docData.name} first`);
        return;
      }
    } else if (docData.type == 'photo') {
      if (docData.base64 == '') {
        this.displayPopUp.showPopUp(`Plese capture ${docData.name} first`);
        return;
      }
    }
    return new Promise((resolve, reject) => {
      var isAadhar = docData.value.toLowerCase().includes('aadhar')
        ? true
        : false;

      if (isAadhar) {
        this.aadharMaskingService
          .getMaskedAdhar(docData.base64, this.proposalData.PL_PROP_NUM)
          .then((maskedResponse: any) => {
            if (maskedResponse) maskedResponse = JSON.parse(maskedResponse);
            else
              this.displayPopUp.showPopUp(this.stringServ.technicalFailureMsg);

            var docType = maskedResponse.DocumentType;
            maskedResponse = maskedResponse.Output;

            if (maskedResponse != 0 && docType == 'Aadhaar Card') {
              docData.base64 = maskedResponse;
              this.uploadDocumentToserver(docData);
            } else {
              this.displayPopUp.showPopUp(
                this.globalService.uploadValidAadharDoc
              );
            }
          });
      } else this.uploadDocumentToserver(docData);
    });
  }

  uploadDocumentToserver(docData: any) {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        .uploadFileSMRT(
          docData.base64,
          docData.newFileName,
          '',
          this.proposalTrackerData.customerId
        )
        .then((data: any) => {
          if (data == '1') {
            docData.isUploaded = true;
            // if (docData.type == 'other')
            //     this.isToUploadOtherDoc = false;
            resolve(1);
          } else {
            this.displayPopUp.showPopUp(this.stringServ.serviceFailureMsg);
            reject();
          }
        });
    });
  }

  onClickViewButton(docData:any) {
    this.pdfService.openPDFInIframe(docData.base64.replace("data:application/pdf;base64,",""))
  }

  displayCameraLiveStream(docType: string) {
    if (docType !== 'photo') return false;
    this.showWebcam = true; // display live streaming
    this.showTakeBtn = true; // display capture photo btn
    return true;
  }

  onPhotoCapture() {
    this.showWebcamImage = true; // display captured image
    this.showWebcam = false; // hide live streaming
    this.showDoneBtn = true; // display done button
    this.showTakeBtn = false; // hide capture photo button
    this.trigger.next();
  }

  onCloseWebcam() {
    // if captured photo is displayed then hide photo & display live streaming again
    if (this.showWebcamImage) {
      this.showWebcamImage = false; // hide captured photo
      this.showWebcam = true; // display live streaming
      this.showTakeBtn = true;
    } else if (this.showWebcam) this.showWebcam = false; // if live streaming is visible then hide streaming
    this.showDoneBtn = false; // hide done button
  }

  onConfirmImg() {
    // hide all, user has confirmed the photo
    this.showWebcam = false;
    this.showWebcamImage = false;
    this.showDoneBtn = false;

    // save captured photo data
    const photoBase64 = this.webcamImage.imageAsDataUrl!.replace(
      /^data:(.*;base64,)?/,
      ''
    );
    this.onDOCSelection('photo', photoBase64, 'LIVE_PHOTO.jpeg', 'jpeg');
  }

  isBrowseFile(docType: string) {
    return docType !== 'photo' ? true : false;
  }
}
