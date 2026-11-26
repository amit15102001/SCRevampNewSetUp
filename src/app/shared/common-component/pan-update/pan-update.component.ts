import { Component, ElementRef, EventEmitter, Input, NgZone, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { Capacitor } from "@capacitor/core";

import { UpdateEmailPANService } from '../../services/update-email-pan/update-email-pan.service';
import { FileProcessingService } from '../../services/file-processing/file-processing.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { AadharMaskingService } from '../../services/aadhar_masking/aadhar-masking.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { UpdatePanService } from './update-pan.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { FileUploadService } from '../../services/file-upload-Service/file-upload.service';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';
import { PersonalUpdateService } from '../../services/personal-update/personal-update.service';
import { GlobalService } from '../../services/global.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { DeviceVerificationService } from '../../services/device-verification/device-verification.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';


@Component({
  selector: 'app-pan-update',
  standalone: false,
  templateUrl: './pan-update.component.html',
  styleUrl: './pan-update.component.scss'
})
export class PanUpdateComponent {
  @Output() showPanSuccess = new EventEmitter<boolean>();
  @Output() showPanSuccessMSG = new EventEmitter<string>();
  @Input() personalData: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;
  isEditMode: boolean = false;
  compressedPANCARDBase64: any;
  fileName: any;
  captureImgApk: boolean = false;
  inValidPANMsg: any = "";


  fileExtenstion: any;
  ocrPANcardData: any;
  isOTPSent = false;
  isOTPVerified = false;
  panWillUpdateMSg: string = "";
  otp: any = '';

  constructor(private router: Router, private updateEmailPANService: UpdateEmailPANService,
    private fileProcessService: FileProcessingService,
    private stringConstantService: StringConstantService,
    private aadharMaskingService: AadharMaskingService,
    private otpVerificationService: OtpVerificationService,
    private updatePanService: UpdatePanService,
    private sessionStorageService: SessionStorageService,
    private fileUploadService: FileUploadService,
    private personalUpdateService: PersonalUpdateService,
    private globalService: GlobalService,
    private policyIndicatorService: PolicyIndicatorService,
    private routeParamsService: RouteParamsService,
    private deviceVerification: DeviceVerificationService,
    private apiSerive: ApiServiceService,) { }

  ngOnInit(): void {
    if (Capacitor.isNativePlatform()) {
      this.captureImgApk = true;
    }
    console.log('this.personalData', this.personalData);
    if (
      (this.personalData.policyNumber !== "" &&
        this.personalData.policyNumber !== undefined &&
        this.personalData.policyNumber !== null) ||
      (this.personalData.policyNumber !== "" &&
        this.personalData.policyNumber !== undefined &&
        this.personalData.policyNumber !== null)
    ) {
      if (this.personalData.loginType == "post") {
        console.log('this.personalData', this.personalData)
        // display cached PANcard in post login
        this.displayCurrentPAN_NO();
      } else {
        const pipeCustDob =
          this.personalData.customerId + "|" +
          this.personalData.policyNumber + "|" +
          this.personalData.otp + "|" +
          this.personalData.dob;
        this.updateEmailPANService
          .getCustomerDetails_sc(pipeCustDob, this.personalData?.loginType)
          .then((data: any) => {
            if (data.PR_EMAIL !== "" || data.PR_EMAIL === undefined) {
              this.personalData.currentPAN = data.HOLDERPANNUMBER;
              this.personalData.custEmail = data.PR_EMAIL;
              this.personalData.customerName = data.PR_FULL_NM;
              this.personalData.policyNumber = data.POLICYNUMBER;
              this.personalData.panstatus = data.PANSTATUS;
              this.personalData.aadharStatus = data.AADHARSEEDING;
              this.displayCurrentPAN_NO();
            } else {
              this.displayPopUpComponent.showPopUp("No record found.");
            }
          });
      }
    } else {
      this.displayPopUpComponent.showPopUp(
        "Something went Wrong. Please Try after Sometime.",
      );
    }
  }

  displayCurrentPAN_NO() {
    if (
      this.personalData.policyNumber !== "" &&
      this.personalData.policyNumber !== undefined &&
      this.personalData.policyNumber !== null
    ) {
      if (
        this.personalData.currentPAN == null ||
        this.personalData.currentPAN == undefined ||
        this.personalData.currentPAN == ""
      )
        this.isEditMode = true
    } else {
      //Display Popup
      this.displayPopUpComponent.showPopUp("Please Try Again Later.");
    }
  }

  onBrowsePANcard = (input: any) => {
    var file = input.dataTransfer
      ? input.dataTransfer.files[0]
      : input.target.files[0];

    if (file) {

      if (this.fileProcessService.isImageFileByFileType(file)) {
        //Image
        // this.fileProcessService.getFileExtension(file.name).then((response) => {

        this.fileExtenstion = file.name.split(".")[1];
        this.fileName = file.name;
        this.fileProcessService
          .compressFile(file)
          .then((compressedBase64: any) => {
            this.compressedPANCARDBase64 = compressedBase64;
            this.panCareOCR();
          })
          .catch((err: any) => {
            this.fileProcessService.getBase64(file).then((base64: any) => {
              this.compressedPANCARDBase64 = base64;
            });
          });

        // });
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.fileTypeImageAllowedMsg,
        );
      }
    } else {
      this.displayPopUpComponent.showPopUp(this.stringConstantService.selctDoc);
      this.compressedPANCARDBase64 = null;
      this.fileName = "";
    }
  };

  panCareOCR() {
    let panCardDATA = {
      task: "OCR",
      txnId: this.fileName.split(".")[0],
      docType: "." + this.fileExtenstion,
      channel: "1",
      type: "sync",
      documentId: "doc001",
      source: "SMART_CARE",
      cluster: "",
      node: "42",
      documentName: this.fileName,
      caseNo: "case001",
      documentBlob: this.compressedPANCARDBase64,
    };

    let panCardObject = {
      SERVICENAME: "XBIZ",
      OCRRequest: JSON.stringify(panCardDATA),
    };

    this.aadharMaskingService
      .getMaskedAdhar(
        JSON.stringify(panCardObject),
        this.personalData.policyNumber,
      )
      .then((maskedResponse: any) => {

        this.ocrPANcardData = false;
        if (maskedResponse) {

          maskedResponse = JSON.parse(maskedResponse);
          maskedResponse = JSON.parse(maskedResponse.Output);

          if (
            maskedResponse?.statusCode === 204 ||
            maskedResponse?.message?.toLowerCase().includes('exception')
          ) {
            this.ocrPANcardData = false;

            this.displayPopUpComponent.showPopUp(
              "Please Upload a Valid PAN-card."
            );
          }

          var nameOnNewPAN = maskedResponse?.results[0]?.name?.value
            ? maskedResponse?.results[0]?.name?.value
            : "";
          this.ocrPANcardData = maskedResponse?.results[0];

          if (nameOnNewPAN == undefined || nameOnNewPAN == "") {

            this.ocrPANcardData = false;

            this.displayPopUpComponent.showPopUp(
              "Please Upload a Valid PAN-card.",
              this.reloadState,
            );
          }
          if (
            this.ocrPANcardData?.dob.value == "" ||
            this.ocrPANcardData?.name == "" ||
            this.ocrPANcardData?.documentType?.value == "" ||
            this.ocrPANcardData?.panNumber?.value == ""
          ) {
            this.ocrPANcardData = false;

            this.displayPopUpComponent.showPopUp(
              "Please upload a clear image of the PAN",
              this.reloadState,
            );
          }
          if (
            this.ocrPANcardData?.name?.value == undefined ||
            this.ocrPANcardData?.dob?.value == undefined ||
            this.ocrPANcardData?.documentType?.value != "PAN CARD" ||
            this.ocrPANcardData?.panNumber?.value == undefined
          ) {
            this.ocrPANcardData = false;

            this.displayPopUpComponent.showPopUp(
              "Please Upload a Valid PAN-card.",
              this.reloadState,
            );
          }
          if (
            this.personalData.currentPAN ==
            this.ocrPANcardData?.panNumber?.value
          ) {
            this.ocrPANcardData = false;

            this.displayPopUpComponent.showPopUp(
              "New PAN-card must not be same as old PAN-card.",
              this.reloadState,
            );
          }
        } else {
          this.ocrPANcardData = false;

          this.displayPopUpComponent.showPopUp(
            "Please upload a clear image of the PAN",
            this.reloadState,
          );
        }
      });
  }

  reloadState = () => {
    (this.isEditMode = false),
      (this.compressedPANCARDBase64 = ""),
      (this.ocrPANcardData = "");
    (this.fileName = ""), (this.fileExtenstion = "");
  };

  // generateOTP = () => {

  //   this.otpVerificationService
  //     .generateOTPGlobal(
  //       this.personalData.custMobile,
  //       this.personalData.custEmail
  //     )
  //     .then((response) => {
  //       console.log(response, 'response')
  //       if (response == 1) {
  //         this.isOTPSent = true;
  //         // this.displayPopUpComponent.showPopUp(
  //         //   this.errMsgServiceList.getOTPSentMsg(
  //         //     this.inputData.custMobile,
  //         //     this.inputData.custEmail
  //         //   )
  //         // );
  //         this.isOTPVerified = false;
  //         // setTimeout(() => {
  //         //   this.otpVerificationService.disableOTPBtn(
  //         //     this.generateOTPBtn,
  //         //     this.otpTimerComponent,
  //         //     "anchor",
  //         //     this.onClickGenerateOTP
  //         //   );
  //         // }, 1000);
  //       } else {
  //         this.isOTPSent = false;
  //         this.isOTPVerified = false;
  //         // this.displayPopUpComponent.showPopUp(
  //         //   this.errMsgServiceList.serviceFailureMsg,
  //         //   // this.reloadstate
  //         //   this.routerParamsService.redirectToPreLoginHome,
  //         // );
  //       }
  //     });
  // };

  validateInputs() {
    if (
      this.compressedPANCARDBase64 == "" ||
      this.compressedPANCARDBase64 == undefined ||
      this.compressedPANCARDBase64 == null
    ) {
      this.displayPopUpComponent.showPopUp("Please Upload the PAN Card.");
      return false;
    }
    this.inValidPANMsg = "";
    return true;
  }
  generateOTP = () => {

    if (this.validateInputs()) {
      this.otpPopup.openModal({
        logintype: 'post',
        otptype: 'global',
        policynumber: this.personalData.policyNumber,
        // dob: inputs.dob
      });
    }
  }
  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.otp = event.otp;
      this.checkPanCardDetail(this.ocrPANcardData);

    } else {
      console.log('OTP validation failed');
    }
  }


  // validateOTPAndProceed() {

  //   const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
  //   const otp = otpArray.join('');

  //   if (otp.length < 5 || otpArray.some(val => val === '')) {
  //     this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
  //   }
  //   this.otpErrorMsg = '';
  //   this.isOTPSent = false;
  //   this.isOTPVerified = true;
  //   this.checkPanCardDetail(this.ocrPANcardData);
  // }

  checkPanCardDetail(ocrData: any) {

    this.updatePanService
      .uploadPanForAuthentication(ocrData)
      .then((response: any) => {

        try {
          response = JSON.parse(response);
          if (response == undefined || response == "") {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.ePanNotExist,
            );

          } else if (
            response == "Service Not Availiable Please try after some time" ||
            response == "anyType{}"
          ) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.serviceNotAvailable,
            );
          } else {
            var strOut = response?.NsdlPanVerifyResponse?.xml?.PANOUT;

            if (strOut === "") {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.ePanNotExist,
              );

            } else {
              var str_ReturnCode = strOut.RETURNCODE;
              var str_pan_status = strOut.PANSTATUS;
              let data = {
                panNo: strOut.PANNO,
                custId: "",
                loginType: this.personalData.loginType,
              };
              data.custId = this.sessionStorageService.getCustomerId();
              //If pan exist with other cusotmerId then place request in smart advisor
              this.updatePanService
                .checkPanExistWithOtherPolicy(data)
                .then((res) => {

                  console.log("resres", res)

                  if (res == 1) {
                    var uploadFileName =
                      this.personalData.policyNumber +
                      "_PAN_01." +
                      this.fileExtenstion;
                    this.fileUploadService
                      .uploadFilePayoutService(
                        this.compressedPANCARDBase64,
                        uploadFileName,
                        this.personalData.policyNumber,
                        this.fileExtenstion,
                        this.personalData.loginType,
                      )

                      .then((response: any) => {
                        if (response == "1") {
                          this.uploadSmartAdvisor(strOut, true);
                        } else {
                          this.displayPopUpComponent.showPopUp(
                            this.stringConstantService.PANUploadFailed,
                            this.reloadState,
                          );
                        }
                      });
                  } else {
                    //if pan doesnt exist with any other customer id
                    if (str_ReturnCode === "1" && str_pan_status === "E") {
                      // New PAN exists & valid
                      //check name matching if true then upload otherwise in smart advisor
                      this.nameMatch(this.ocrPANcardData, strOut);
                    } else {
                      this.displayPopUpComponent.showPopUp(
                        "Provided PAN is not Valid as per the PAN authority.Please get your PAN validated through the PAN authority.",
                        this.reloadState,
                      );

                    }
                  }
                });
            }
          }
        } catch (error) { }
      });
  }

  nameMatch(ocrData: any, strOut: any) {
    var uploadFileName =
      this.personalData.policyNumber + "_PAN_01." + this.fileExtenstion;
    this.fileUploadService
      .uploadFilePayoutService(
        this.compressedPANCARDBase64,
        uploadFileName,
        this.personalData.policyNumber,
        this.fileExtenstion,
        this.personalData.loginType,
      )
      .then((response: any) => {
        if (response == "1") {
          if (
            strOut.DOB.toUpperCase() == "Y" &&
            strOut.FIRSTNAME.toUpperCase() == "Y"
          ) {
            //name match
            //if name match is greater than 90 than upload otherwise go to smartadvisor
            this.updatePanService
              .nameMatching(
                this.sessionStorageService.getHolderName(),
                ocrData.name.value,
              )
              .then((res: any) => {
                let result = JSON.parse(res);
                if (result.Output > 90) {
                  this.policyIndicatorService
                    .isIndigoPolicy(
                      this.personalData.policyNumber,
                      this.personalData.loginType,
                    )
                    .then((response: any) => {

                      // if policy is indigo hit saverequest api
                      if (response) {
                        var policyPipe =
                          this.personalData.policyNumber +
                          "|" +
                          this.personalData.dob +
                          "|" +
                          this.otp;
                        console.log("personalData", this.personalData)
                        this.updateEmailPANService
                          .saveUpdateRequest(policyPipe, "PAN", strOut.PANNO)
                          .then((response: any) => {

                            if (response == "1") {
                              // success
                              this.isOTPSent = false;
                              this.isOTPVerified = true;
                              this.displayPopUpComponent.showPopUp("Your request for PAN change has been accepted,the updation will reflect after 24 hours");
                              // this.showPanSuccessMSG.emit("Your request for PAN change has been accepted,the updation will reflect after 24 hours");
                              // this.showPanSuccess.emit(true);
                            } else {
                              // 5. failure
                              this.displayPopUpComponent.showPopUp(
                                this.stringConstantService.failedToSaveChanges,
                                this.reloadState,
                              );
                            }
                          })
                          .catch((error) => {
                            // code crashed
                            this.displayPopUpComponent.showPopUp(
                              this.stringConstantService.serviceErrorOccured,
                              this.reloadState,
                            );

                          });
                      }
                      // if policy is inginem hit gogreenservice
                      // else {
                      //   this.updateEmailPANService
                      //     .goGreenService(
                      //       this.personalData.customerId,
                      //       strOut.PANNO,
                      //       strOut.PANSTATUS,
                      //       this.personalData.policyNumber,
                      //       strOut.AADHARSEEDINGSTATUS,
                      //       "PAN",
                      //       this.otp,
                      //     )
                      //     .then((response: any) => {
                      //       response = JSON.parse(response);
                      //       console.log(response);
                      //       if (
                      //         response?.PanEmailGreenUpdateResponse?.xml
                      //           ?.Messages?.Message?.Content == "" ||
                      //         response?.PanEmailGreenUpdateResponse?.xml
                      //           ?.Messages?.Message?.Content == undefined
                      //       ) {
                      //         // 5. failure
                      //         this.displayPopUpComponent.showPopUp(
                      //           response.PanEmailGreenUpdateResponse.xml
                      //             .Messages.Message.Content,
                      //           this.reloadState,
                      //         );
                      //       } else {
                      //         //Sucess
                      //         this.isOTPSent = false;
                      //         this.isOTPVerified = true;
                      //         this.showPanSuccessMSG.emit("Your PAN has been updated in the policy and shall reflect in 24 Hrs");
                      //         this.showPanSuccess.emit(true);
                      //       }
                      //     })
                      //     .catch(() => {
                      //       // code crashed
                      //       this.displayPopUpComponent.showPopUp(
                      //         this.stringConstantService.serviceErrorOccured,
                      //         this.reloadState,
                      //       );
                      //     });
                      // }
                      else {
                        this.updateEmailPANService
                          .goGreenService(
                            this.personalData.customerId,
                            strOut.PANNO,
                            strOut.str_pan_status,
                            this.personalData.policyNumber,
                            strOut.AADHARSEEDINGSTATUS,
                            this.otp,
                            // this.personalData.customerId,
                            // strOut.PANNO,
                            // strOut.PANSTATUS,
                            // this.personalData.policyNumber,
                            // strOut.AADHARSEEDINGSTATUS,
                            // "PAN",
                            // this.otp,
                          )
                          .then((response: any) => {
                            
                            response = JSON.parse(response);
                            console.log(response);
                            var message = response?.PanEmailGreenUpdateResponse?.xml['LSIR-RETURN-CD']
                            if (message == undefined || message == null) {
                              this.displayPopUpComponent.showPopUp("Failed to save your changes.",
                                this.reloadState,
                              );
                            }
                            if (message == 0 || message == '00') {
                              this.isOTPSent = false;
                              this.isOTPVerified = true;
                              this.displayPopUpComponent.showPopUp("Your PAN has been updated in the policy and shall reflect in 24 Hrs", this.routeParamsService.redirectToPostLoginHome
                              )

                              //   this.panWillUpdateMSg =
                              //     "Your PAN has been updated in the policy and shall reflect in 24 Hrs";
                              //  this.showPanSuccess.emit(true);
                            }
                            else {
                              this.displayPopUpComponent.showPopUp("Failed to save your changes.",
                                this.reloadState,
                              );
                            }
                            // if ( 
                            //   response?.PanEmailGreenUpdateResponse?.xml
                            //     ?.Messages?.Message?.Content == "" ||
                            //   response?.PanEmailGreenUpdateResponse?.xml
                            //     ?.Messages?.Message?.Content == undefined
                            // ) {
                            //   // 5. failure
                            //   this.displayPopUpComponent.showPopUp(
                            //     response.PanEmailGreenUpdateResponse.xml
                            //       .Messages.Message.Content,
                            //     this.reloadState,
                            //   );
                            // } else {
                            //   //Sucess
                            //   this.isOTPSent = false;
                            //   this.isOTPVerified = true;
                            //   this.panWillUpdateMSg =
                            //     "Your PAN has been updated in the policy and shall reflect in 24 Hrs";
                            //   this.isUpdateRequestPlaced = true;
                            // }
                          })
                          .catch(() => {
                            // code crashed
                            this.displayPopUpComponent.showPopUp(
                              this.stringConstantService.serviceErrorOccured,
                              this.reloadState,
                            );
                          });
                      }

                    });
                } else {
                  //If Namematching is less than go to smartadvisor
                  this.uploadSmartAdvisor(strOut);
                }
              });
          } else {
            //If NSDLS DOB Or FIRSTName status not equal to "Y"
            this.uploadSmartAdvisor(strOut);
          }
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.PANUploadFailed,
            this.reloadState,
          );
        }
      });
  }

  uploadSmartAdvisor(strOut: any, panAlreadyExist: boolean = false) {

    // send update request to Smart advisor for verification v
    let reasonForK2 =
      (strOut.DOB != "Y" || strOut.FIRSTNAME != "Y") && panAlreadyExist
        ? "Multiple Client Id,Name/DOB mismatch"
        : strOut.DOB != "Y" || strOut.FIRSTNAME != "Y"
          ? "Name/DOB Mismatch"
          : panAlreadyExist
            ? "Multiple Client Id"
            : "Name Matching is Less than 90%";
    let dobErr = strOut.DOB != "Y" ? "DOB Mismatch" : strOut.DOB;
    let nameErr = strOut.FIRSTNAME != "Y" ? "Name Mismatch" : strOut.FIRSTNAME;

    var xmlStr = this.personalUpdateService.generateBankServiceXML(
      this.personalData.policyNumber,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      strOut.PANNO,
      "",
      "",
      "",
      "",
      "PAN Update",
      "",
      "Open",

      this.personalData.policyNumber,
      this.ocrPANcardData?.name?.value,
      moment(this.ocrPANcardData?.dob?.value, "DD/MM/YYYY").format(
        "MM-DD-YYYY",
      ),
      strOut.PANSTATUS,
      nameErr,
      dobErr,
      strOut.AADHARSEEDINGSTATUS,
      this.personalData.customerName,
      this.personalData.currentPAN,
      this.personalData.customerId,
      "",
      "",
      "",
      "",
      "",
      "",
      reasonForK2,
    );

    // send update request for verification in Smart Advisor
    this.personalUpdateService
      .saveRequest_scCommon(
        this.globalService.escapeInputHTML(xmlStr),
        "PAN_Update",
        this.personalData.customerId,
      )
      .then((result: any) => {


        // self.hideLoader();
        if (result == 1 && panAlreadyExist) {




          //success and Pan exists with other client id.  
          this.displayPopUpComponent.showPopUp("Request submitted successfully, Your request will be processed in 2 working days.",
            () => {
              this.routeParamsService.redirectToPostLoginHome()
            })
          // this.showPanSuccessMSG.emit("Request submitted successfully, Your request will be processed in 2 working days,")
          // this.showPanSuccess.emit(true);
        } else if (result == 1) {
          this.displayPopUpComponent.showPopUp("Request submitted successfully, Pan holder data mismatch with our records, Request will be reviewed & processed in 2 working days",
            this.reloadState,
          );
          // success and Pan doesn't exist with other client id and DOB or Name mismatch
          // this.showPanSuccessMSG.emit("Request submitted successfully, Pan holder data mismatch with our records, Request will be reviewed & processed in 2 working days");
          // this.showPanSuccess.emit(true);
        } else if (result == 2) {
          // this.showPanSuccessMSG.emit("Request already placed");
          // this.showPanSuccess.emit(true);
          // request already present
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.requAlredyPlaced,
            this.reloadState,
          );
        } else {
          // failure
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg,
            this.reloadState,
          );
        }
      });
  }

  onClick() {
    this.isEditMode = true
  }

  isPanDataComplete(): boolean {
    if (!this.ocrPANcardData) return false;
    return !!(
      this.ocrPANcardData?.panNumber?.value?.trim() &&
      this.ocrPANcardData?.name?.value?.trim() &&
      this.ocrPANcardData?.dob?.value?.trim()
    );
  }

}