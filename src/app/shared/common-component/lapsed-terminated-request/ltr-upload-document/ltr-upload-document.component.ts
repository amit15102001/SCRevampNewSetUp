import {
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { WebcamInitError, WebcamImage, WebcamUtil } from 'ngx-webcam';
import { Subject, Observable } from 'rxjs';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { FileProcessingService } from '../../../services/file-processing/file-processing.service';
import { FileUploadService } from '../../../services/file-upload-Service/file-upload.service';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { DocumentDataModel } from '../../proposal-tracker/proposal-document-upload/document-data-model/document-data.model';
import { LtrService } from '../ltr.service';
import { BasePostComponent } from '../../../../post/pages/base-post/base-post.component';

@Component({
  selector: 'app-ltr-upload-document',
  standalone: false,
  templateUrl: './ltr-upload-document.component.html',
  styleUrl: './ltr-upload-document.component.scss',
})
export class LtrUploadDocumentComponent
  extends BasePostComponent
  implements OnInit
{
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;

  serviceRequest: any;
  documentsSubmittedList: any = '';
  isToUploadPAN: any = false;
  showlivePhotoDiv = false;
  docMode = false;

  videoStream: any;
  showTakeBtn = false;
  showImage = false;
  showWebcamImage = false;
  showDoneBtn = false;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;

  opd_doc_data: any = new DocumentDataModel(
    'opd',
    'Original Policy Document',
    'OPD',
  );
  id_doc_data: any = new DocumentDataModel('id', 'ID Proof', 'XID');
  bank_doc_data: any = new DocumentDataModel(
    'bank',
    'Bank Account Proof',
    'BKST',
  );
  pan_doc_data: any = new DocumentDataModel('pan', 'PAN', 'PAN');
  photo_doc_data: any = new DocumentDataModel('photo', 'Live Photo', 'PHOTO');

  documentList = [
    this.opd_doc_data,
    this.id_doc_data,
    this.bank_doc_data,
    this.pan_doc_data,
    this.photo_doc_data,
  ];

  constructor(
    private stringServ: StringConstantService,
    private dVerify: DeviceVerificationService,
    private fileProcessService: FileProcessingService,
    private fileUploadService: FileUploadService,
    private ltrService: LtrService,
    private sessionStorageService: SessionStorageService,
    private routeParamsService: RouteParamsService,
  ) {
    super();
  }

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

  override ngOnInit() {
    // ------ call this service if this page is being called in module other than post login module -----
    // ------ to get the required holder data
    // this.ltrService
    //     .getServiceRequestPersonalDetailsGlobal(
    //         this.policyData.policyNumber
    //     )
    //     .then((result: any) => {
    //         this.showLTRAllDiv = result == 1 ? true : false;
    //     });
    // ------- END ---------

    WebcamUtil.getAvailableVideoInputs().then(
      (mediaDevices: MediaDeviceInfo[]) => {
        this.multipleWebcamsAvailable = mediaDevices && mediaDevices.length > 1;
      },
    );
    this.nextWebcam.next(true);
    this.serviceRequest = this.sessionStorageService.getLTRData();
  }

  // -----------------  On Change Events -----------------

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
                  console.log(compressedBase64);
                  this.onDOCSelection(
                    docType,
                    compressedBase64,
                    fileName,
                    fileExtension,
                    true,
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
                        true,
                      );
                    });
                });
            } else {
              //PDF
              if (this.fileProcessService.validateFileSize(document)) {
                this.fileProcessService.getBase64(file).then((base64: any) => {
                  this.onDOCSelection(
                    docType,
                    base64,
                    fileName,
                    fileExtension,
                    false,
                  );
                });
              } else {
                this.displayPopUp.showPopUp(
                  this.stringServ.fileSizeExceededErr,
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
    fileExtension: string,
    isImage: boolean,
  ) {
    const docDataName = `${docType}_doc_data`;
    const docData: any = (this as any)?.[docDataName];

    docData.base64 = base64;
    docData.fileName = fileName;
    docData.ext = fileExtension;
    docData.newFileName =
      this.serviceRequest.policyNumber +
      `_${docData.notation}_01.${fileExtension}`;
    docData.isImage = isImage;
    docData.isUploaded = false;
    if (docType == 'pan') this.isToUploadPAN = true;
    this.uploadDoc(docData); //AUTO UPLOAD
  }

  // -----------------  On Click Events -----------------

  uploadDocumentBtnClicked(docDataObjName: any) {
    const docData = docDataObjName;
    this.uploadDoc(docData);
  }

  uploadDoc(docData: any) {
    return new Promise((resolve, reject) => {
      this.fileUploadService
        // .uploadFilePayoutService(
        //   docData.base64,
        //   docData.newFileName,
        //   this.serviceRequest.policyNumber,
        //   docData.ext,
        //   this.loginType,
        // )
        .uploadFilePayoutService(
          docData.base64,
          docData.newFileName,
          this.serviceRequest.policyNumber,
          this.sessionStorageService.getCustomerId(),
          "",
          docData.ext,
          this.loginType,
          ""
        )
        .then((data: any) => {
          if (data == '1') {
            docData.isUploaded = true;
            if (docData.type == 'pan') this.isToUploadPAN = false;
            this.documentsSubmittedList += docData.name + ',';

            resolve(1);
          } else {
            this.displayPopUp.showPopUp(this.stringServ.serviceFailureMsg);
            reject();
          }
        });
    });
  }

  onClickViewButton(docData: any) {
    console.log(docData);
    var fileExt = docData.ext;
    var fileType = docData.isImage ? 'image' : 'application';

    var openPdf = window.open('', this.dVerify.getAnchorTarget());
    if (openPdf != null) {
      openPdf.document.open();
      openPdf.document.write(
        `<iframe width='100%' height='100%' src='data:${fileType}/${fileExt};base64, ${encodeURI(
          docData.base64,
        )}'></iframe>`,
      );
    }
  }

  displayCameraLiveStream(docType: string) {
    console.log(docType);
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
      '',
    );
    this.onDOCSelection('photo', photoBase64, 'LIVE_PHOTO.jpeg', 'jpeg', true);
  }

  async onSubmitClick() {
    console.log(this.serviceRequest);
    let isValidated = true;
    for (let index = 0; index < this.documentList.length; index++) {
      const docData = this.documentList[index];
      const base64 = docData.base64;
      const fileName = docData.fileName;
      if (docData.type == 'pan' && !this.isToUploadPAN) continue;

      if (
        base64 == undefined ||
        base64 == null ||
        base64?.trim() == '' ||
        fileName == undefined ||
        fileName == null ||
        fileName?.trim() == ''
      ) {
        this.displayPopUp.showPopUp(`Please upload ${docData.name}`);

        isValidated = false;
        break;
      }
    }

    if (!isValidated) {
      return false;
    }

    for (let index = 0; index < this.documentList.length; index++) {
      const docData = this.documentList[index];

      if (!docData.isUploaded) {
        if (docData.type == 'pan' && !this.isToUploadPAN) {
        } else {
          await this.uploadDoc(docData)
            .then((response) => {
              if (response != 1) {
                this.displayPopUp.showPopUp(`Please upload ${docData.name}`);
                isValidated = false;
              }
            })
            .catch((err) => {
              this.displayPopUp.showPopUp(`Please upload ${docData.name}`);
              isValidated = false;
            });
        }
      }
    }

    if (!isValidated) {
      return false;
    }

    //  this.syncData();
    // onOtpResult()
    this.generateOTP();
    return true;
  }

  //save LTR request
  syncData() {
    console.log(this.serviceRequest);
    this.ltrService
      .saveLTRRequest(
        this.serviceRequest,
        this.photo_doc_data.base64,
        this.documentsSubmittedList,
      )
      .then((response: any) => {
        this.routeParamsService.loginType = this.loginType;
        this.displayPopUp.showPopUp(
          response.msg,
          this.routeParamsService.redirectToPostLoginHome,
        );
      });
  }

  isBrowseFile(docType: string) {
    return docType !== 'photo' ? true : false;
  }

  generateOTP() {
    this.otpPopup.openModal({
      logintype: 'post',
      otptype: 'global',
      policynumber: this.serviceRequest.policyNumber,
      // dob: inputs.dob
    });
  }
  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      //  this.router.navigate(['/post/LTR-document-upload']);
      // window.location.href = '/post/LTR-document-upload';
      // this.router.navigate(['/post/LTR-document-upload']).then(() => {
      //   // Force a full page reload after navigation
      //   window.location.reload();
      // });
      this.syncData();
    } else {
      console.log('OTP validation failed');
    }
  }
}
