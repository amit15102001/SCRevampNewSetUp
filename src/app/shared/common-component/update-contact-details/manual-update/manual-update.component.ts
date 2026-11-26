import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { Router } from '@angular/router';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { PersonalUpdateService } from '../../../services/personal-update/personal-update.service';
import { WhatsappCheckBoxComponent } from '../../../global-component/whatsapp-check-box/whatsapp-check-box.component';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-manual-update-uc',
  standalone: false,
  templateUrl: './manual-update.component.html',
  styleUrl: './manual-update.component.scss',
})
export class ManualUpdateComponent {

    // @Input() loginType: any;
  @Input() newMobileNo: any;
  @Input() oldmobileNo:any;
    @Input() holderPersonalDetails: any;


    OTPDivId = false;
  OTPInputId: any;
  isSubmit = false;
  isOTPSent = false;
  @Input() isOTPVerified = false;
    @ViewChild("generateOTPBtn") generateOTPBtn: HTMLElement;
  // @ViewChild(OtpTimerComponent) otpTimerComponent: OtpTimerComponent;
  // @ViewChild(OtpInputComponent) otpInputComponent: OtpInputComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  opencameraandvideodiv: boolean = false;
  isrecorded = false;

   timer: number = 15;
  recordStartText: string = "Recording Started :";
  recordEndText: string = "Recording Ended";
  recordEndTextTime: boolean = false;
  recordAgain: boolean = false;
  timerDisplay: boolean = false;
  reRecodingText: string = "Record Again";
   @ViewChild(WhatsappCheckBoxComponent)
    whatsappCheckBoxComponent: WhatsappCheckBoxComponent;
    isOptIn: boolean = false;

   //------------------ video recording ----------------//

  @ViewChild("recordedVideo") recordVideoElementRef: ElementRef;

  @ViewChild("videoCoe") videoElementRef: ElementRef;

  @ViewChild("canvas") public canvas: ElementRef;

  @ViewChild("video", { static: true }) video: ElementRef<HTMLVideoElement>;

  videoElement: HTMLVideoElement;

  recordVideoElement: HTMLVideoElement;

  mediaRecorder: any;

  recordedBlobs: Blob[];

  isRecording: boolean = false;

  downloadUrl: string;

  stream: MediaStream;

  user_video_base64: any;

  canvasVar: any;

  canvasEl: any;

  displaySize: any;

  resizedDetections: any;

  isDisabled = true;

  showPhotoError: boolean = false;

  expressionsChanged: any;

  expressions: number[] = [];

  faceDetectionInterval: any;

  isRecordBtn: boolean = true;

  //--------------------  end   ---------------------

  interval: NodeJS.Timeout;
  retake: boolean = false;

    fileNames: any = {};
    @ViewChild('otpPopup') otpPopup!: any;



    constructor(
    private stringConstantService: StringConstantService,
    private otpService: OtpVerificationService,
    private router: Router,
    private routeParamsService: RouteParamsService,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
    private serviceListName: ServiceListService,
    private personalUpdateService: PersonalUpdateService,
  ) {}

  ngOnInit(){

    console.log("ManualUpdateComponent");
    this.generateOTP();
  }


    // send OTP
 generateOTP = () => {

   this.otpPopup.openModal({
      logintype: "post",
      otptype: 'global',
      newmobile : this.newMobileNo,
      email : this.sessionStorageService.getCustomerEmail() || this.holderPersonalDetails?.custEmail,
      newMobileNo :true
    });

    //   this.isOTPSent = false;
    // this.otpService
    //   .generateOTPGlobal(
    //   this.newMobileNo,
    //   this.sessionStorageService.getCustomerEmail() || this.holderPersonalDetails?.custEmail,
    //   )
    //   .then((result: any) => {
    //     if (result == 1) {
    //       this.isOTPSent = true;
    //       this.isOTPVerified = false;
    //       // this.otpService.disableOTPBtn(
    //       //   this.generateOTPBtn,
    //       //   this.otpTimerComponent,
    //       //   "anchor",
    //       //   this.generateOTP,
    //       // );
    //    this.displayPopUpComponent.showPopUp(
    //         "OTP has been sent to new mobile number",
    //       );
    //     }
    //   })
    //   .catch(function (err) {
    //     alert(err);
    //   });
  };

  // 1. Validate OTP
  // 2. submit update debit date request
  // validateOTP() {
  //   if (this.isOTPSent && !this.otpInputComponent.validateOTP()) {
  //     return false;
  //   }
  //   this.otpService
  //     .validateOTPGlobal(
  //     this.newMobileNo, 
  //     this.otpInputComponent.otp.value!,
  //     )
  //     .then((result) => {
  //       if (result == 1) {
  //         this.isOTPSent = false;
  //         this.isOTPVerified = true;
  //         this.opencameraandvideo(); // 2.
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.otpVerificationFailed,
  //         );
  //       }
  //     })
  //     .catch(function (err) {
  //       alert(err);
  //     });
  // }


  opencameraandvideo(){
    console.log("insside ");
    this.opencameraandvideodiv = true; 
        this.timerDisplay = false;

  }


    //---------------   Start of Video Recording code  -----------------//

  startRecording() {

    this.isDisabled = true;

    const recordedvideo = this.recordVideoElementRef.nativeElement;
    recordedvideo.pause();
    recordedvideo.removeAttribute("src");
    recordedvideo.load();

    this.isRecordBtn = false;

    this.timerDisplay = true;

    this.timer = 15;
    this.recordEndTextTime = false;

    navigator.mediaDevices

      .getUserMedia({
        video: {
          width: 300,

          height: 150,
        },

        audio: true,
      })

      .then((stream) => {
        this.videoElement = this.videoElementRef.nativeElement;

        this.recordVideoElement = this.recordVideoElementRef.nativeElement;

        this.stream = stream;

        this.videoElement.srcObject = this.stream;

        this.recordedBlobs = [];

        let options: any = {
          mimeType: "video/webm",
        };

        try {
          this.mediaRecorder = new MediaRecorder(this.stream, options);
        } catch (err) {}

        this.mediaRecorder.onstart = () => {
          console.log("Recording started at:", new Date().toISOString());
        };

        this.mediaRecorder.start(1000);

        console.log("Requested recording start at:", new Date().toISOString());

        this.isRecording = !this.isRecording;

        this.interval = setInterval(() => {
          if (this.timer > 0) {
            this.timer--;
          }
        }, 1000);

        this.onDataAvailableEvent();

        this.isrecorded = false;
      });

    setTimeout(() => {
      if (!this.isrecorded) {
        this.stopRecording();
      }
    }, 18000);
  }

  stopRecording() {
    this.timerDisplay = !this.timerDisplay;
    this.recordEndTextTime = !this.recordEndTextTime;
    this.recordAgain = true;
    this.isRecordBtn = true;

    setTimeout(() => {
      if (this.recordEndTextTime) {
        this.recordEndTextTime = !this.recordEndTextTime;
      }
    }, 5000);

    this.isrecorded = true;
    this.displayPopUpComponent.showPopUp("Video Recorded Successfully");
    this.mediaRecorder.stop();

    this.isRecording = !this.isRecording;

    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());

      clearInterval(this.interval);
    }

    this.onStopRecordingEvent();
    this.isDisabled = false;
  }

  playRecording() {
    if (!this.recordedBlobs || !this.recordedBlobs.length) {
      this.displayPopUpComponent.showPopUp("Cannot Play");
      return;
    }

    this.recordVideoElement.play();
  }

  onDataAvailableEvent() {
    try {
      this.mediaRecorder.ondataavailable = (event: any) => {
        if (event.data && event.data.size > 0) {
          this.recordedBlobs.push(event.data);
        }
      };
    } catch (error) {}
  }

  onStopRecordingEvent() {
    try {
      this.mediaRecorder.onstop = (event: Event) => {
        const videoBuffer = new Blob(this.recordedBlobs, {
          type: "video/webm",
        });

        this.downloadUrl = window.URL.createObjectURL(videoBuffer); // you can download with <a> tag

        this.recordVideoElement.src = this.downloadUrl;

        var reader = new FileReader();

        reader.readAsDataURL(videoBuffer);

        reader.onloadend = () => {
          this.user_video_base64 = reader.result

            ?.toString()

            .replace(/^data:.+;base64,/, "");
        };
      };
    } catch (error) {}
  }

  //------------------end of video Recording code  ------------------//

  
  uploadVideoKyc(){
    console.log("user_video_base64",this.user_video_base64);
    if(this.user_video_base64 == undefined || 
      this.user_video_base64 == "" || 
      this.user_video_base64 == null ){
        this.displayPopUpComponent.showPopUp("No video was captured. Kindly capture a video and try again.")
    }else{
    this.uploadDocs(this.user_video_base64);
    }

  }

   uploadDocs(base64Data: any) {
    var csrfTokenValue = this.apiService.get104AuthKey();
    var customerID = this.sessionStorageService.getCustomerId() || this.holderPersonalDetails?.customerId;
        var fileName = customerID + '.mp4';

    var serviceName = "UploadFileMobile_sc";
    var resultTag = serviceName + "Result";
     this.apiService.callServiceHits(
        `${serviceName}_Update_Contact_Detail`,
        customerID,
        "",
      );

    var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                              <f>${base64Data}</f>
                              <fileName>${fileName}</fileName>
                              <custid>${customerID}</custid>
                              <mobileno>${this.oldmobileNo}</mobileno>
                              <newmobileno>${this.newMobileNo}</newmobileno>
                              <strAuthKey>${csrfTokenValue}</strAuthKey>
                          </${serviceName}>`;

    console.log("uploadVideoKycrequestBody",requestBody);
    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((response: any) => {
        console.log("uploadVideoKycresponse",response);
        
        var result = response[resultTag];
        
        if (result == "1") {

          this.placeUpdateRequest(customerID,fileName,this.newMobileNo)
        } else if (result == "2") {
          this.displayPopUpComponent.showPopUp("File upload failed");
        } else {
          this.displayPopUpComponent.showPopUp("Something went wrong while uploading file.",);
        }
      });
  }


    placeUpdateRequest(
      customerID:any,
   fileName:any,
   newMobileNo:any
  ) {
    var xmlStr = this.personalUpdateService.generateBankServiceXML1(
      customerID,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "Update Contact Detail",
      "",
      "Open",
      this.sessionStorageService.getSinglePolicyNo() || this.holderPersonalDetails?.PolicyNumber,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      this.sessionStorageService.getHolderName() || this.holderPersonalDetails?.customerName,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      this.sessionStorageService.getCustomerMobile() ||  this.holderPersonalDetails?.custMobile,
      newMobileNo,
      fileName
    );
    console.log("xml", xmlStr);

    this.personalUpdateService
      .saveRequest_scCommon1(
        this.apiService.escapeInputHTML(xmlStr),
        "Update_Contact_Detail",
        customerID,
      )
      .then(async (result:any) => {
        result = 1;
        this.routeParamsService.loginType = this.holderPersonalDetails?.loginType;
        if (result == 1) {

          const showThankYouPopupAndReload = () => {
        this.displayPopUpComponent.showPopUp(
          "Your request for mobile number update has been recorded. We shall update in your policy records in 7 days, subject to verification.",
          () => this.gotohome(),
        );
      };


      if (this.isOptIn) {
    const data = await this.registercontactforwhatsapp();

    const message =
      data === true
        ? this.stringConstantService.succeOptedwhatsapp
        : "Something went wrong for whatsapp register";

    // FIRST POPUP (NO redirect)
    this.displayPopUpComponent.showPopUp(message, () => {

      // IMPORTANT: delay ensures popup is closed properly
      setTimeout(() => {
        showThankYouPopupAndReload();
      }, 300);

    });

  } else {
    showThankYouPopupAndReload();
  }

        } else if (result == 2) {
         this.displayPopUpComponent.showPopUp("Your previous request is under process. Please wait for processing of existing request.",() => this.routeParamsService.redirectToHome())
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg,
            () => this.routeParamsService.redirectToHome(),
          );
        }
      })
      .catch((err:any) => {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.technicalFailureMsg,
         () => {window.location.reload();}
        );
      });
  }

   onChangeWhatsappOpt() {
    console.log("ooooo", this.isOptIn);

    this.whatsappCheckBoxComponent
      .onChangeWhatsappOptUpdateMobile()
      .then((response) => {
        console.log("onChangeWhatsappOptresponse", response);

        if (response == true) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.succeOptedwhatsapp,
          );
          this.isOptIn = true;
        } else {
          this.isOptIn = false;
          this.displayPopUpComponent.showPopUp(
            "Not Opted For Whatsapp Notifications.",
          );
        }
      });
  }

  async registercontactforwhatsapp() {
    console.log("registercontactforwhatsappthis.isOptIn", this.isOptIn);

    if (!this.isOptIn) {
      return false;
    }
    console.log("registercontactforwhatsappthis.isOptIn", this.isOptIn);

    try {
      const response =
        await this.whatsappCheckBoxComponent.registerForWhatsapp();
      console.log("registercontactforwhatsappresponse", response);
      if (response == true) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  gotohome(){
    this.router.navigate(["/post/home"]);
  }

   onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
     console.log("userdata",event.userdata);
      this.isOTPSent = false;
          this.isOTPVerified = true;
               this.opencameraandvideo(); // 2.
    } else {
      console.log('OTP validation failed');
    }
  }

}
