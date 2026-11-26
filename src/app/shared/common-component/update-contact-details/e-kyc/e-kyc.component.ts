import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { WhatsappCheckBoxComponent } from '../../../global-component/whatsapp-check-box/whatsapp-check-box.component';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { EKycService } from './e-kyc.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { FileUploadService } from '../../../services/file-upload-Service/file-upload.service';
import { Router } from '@angular/router';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { declarationMap, languageCode } from '../../../utils/language';

@Component({
  selector: 'app-e-UCkyc',
  standalone: false,
  templateUrl: './e-kyc.component.html',
  styleUrl: './e-kyc.component.scss',
})
export class EKycUCComponent implements OnInit {
  @Output() ekycData = new EventEmitter<string>();

  // @ViewChild("generateOTPBtn") generateOTPBtn: HTMLElement;
  // @ViewChild(OtpTimerComponent) otpTimerComponent: OtpTimerComponent;
  // @ViewChild(OtpInputComponent) otpInputComponent: OtpInputComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
    @ViewChild('otpPopup') otpPopup!: any;

  @ViewChild(WhatsappCheckBoxComponent)
  whatsappCheckBoxComponent: WhatsappCheckBoxComponent;
  // @ViewChild("timer") timer: ElementRef;
  declarationMap = declarationMap;
  isOptIn: boolean = false;
  // OTP verification
  isOTPSent = false;
  @Input() isOTPVerified = false;
  constructor(
    private sessionStorageService: SessionStorageService,
    private stringConstantService: StringConstantService,
    // private apiService: ApiServiceService,
    // private serviceList: ServiceListService,
    // private addressUpdateService: AddressUpdateService,
    // private validationService: ValidationService,
    private eKycService: EKycService,
    // private documentService: DocumentsListService,
    public deviceVerificationService: DeviceVerificationService,
    public fileUploadService: FileUploadService,
    private router: Router,
    private otpService: OtpVerificationService,
  ) { }



  edtAadharNumber: any;
  show = false;
  otpErrMsg = "";
  otpLength = 6;
  errMsg: any;
  otp: any;
 isAudioPlayed = false;
  @ViewChild("audioPlayer") audioPlayer!: ElementRef<HTMLAudioElement>;
  languages = languageCode;
  mobileNumber: any;
  poa: any;
  poi: any;
  addressObj: any;
  kycXml: any;
  responseCode = "";
  isOTPInputShow = false;
  str_otp_txn = "";
  isDataNotShow = true;
  isMobile: any;
  isGenerateOtpDisabled = false;
  selectedLanguage = "EN";
  declarationTxt1 =
    "I hereby give my consent to the Company to consider the ";
  declarationTxt2 =
    "data furnished specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.";
  cb_delaration: boolean = true;
  isShowDeclaration = false;
  @Input() holderPersonalDetails: any;
  // @Input() loginType: any;
  @Input() newMobileNo: any;
  @Input() oldmobileNo:any;
  audioSrc: string = "";



  ngOnInit(): void {
    const deviceType = this.deviceVerificationService.getDeviceType();
    this.isMobile = deviceType == "mobile" ? true : false;

    this.mobileNumber =
      this.sessionStorageService.getCustomerMobile() ??
      this.holderPersonalDetails?.custMobile;
    console.log("the mobile number is", this.mobileNumber);
  }

  regx() {
    return this.edtAadharNumber.replace(/[^0-9]/g, "");
  }


  showDeclaration() {
    this.isShowDeclaration = !this.isShowDeclaration;
  }

  async submitAadhar() {
    const isekyc_UpdateMobileAadharlinked =
      await this.eKycService.isekyc_UpdateMobileAadharlinked(
        `I hereby give my voluntary consent to SBI Life Insurance Company Limited (SBI Life) and authorize the Company to obtain necessary details like Name, DOB, Address, Mobile Number, Email, Photograph through the copy of Aadhaar card/QR code available on my Aadhaar Card/XML file shared using the offline verification process of UIDAI or Aadhar Number/Virtual ID, Name, Date of Birth, Fingerprint/Iris and my Aadhar details used for authentication either through Yes/No authentication facility or e-KYC facility in accordance with the Aadhaar (Target Delivery of Financial and other Subsidies, Benefits and Services) Act, 2016 and all other applicable laws/regulations.I understand and agree that this information will be exclusively used by SBI Life only for KYC purpose and for all service aspects related to my policy/ies,wherever KYC requirements have to be compiled with, right from issues of policies after acceptance of risk under my proposals for life insurance, various payments that many have to be made under the  policies`,
        this.edtAadharNumber,
        this.oldmobileNo,
        this.newMobileNo,
        this.holderPersonalDetails?.loginType,
        this.holderPersonalDetails?.customerId
      );

    console.log(
      "isekyc_UpdateMobileAadharlinked",
      isekyc_UpdateMobileAadharlinked,
    );

    if (isekyc_UpdateMobileAadharlinked) {
      const showThankYouPopupAndReload = () => {
        this.displayPopUpComponent.showPopUp(
          "Thank you for keeping your policy updated. We have updated the mobile number in your policy.",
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
    } else {
      this.displayPopUpComponent.showPopUp(
        "Mobile not validated. Please choose another option to update.",
        () => this.reloadpage(),
      );
    }
  }

  reloadpage() {
    const currentUrl = this.router.url;

    this.router.navigateByUrl("/", { skipLocationChange: true }).then(() => {
      this.router.navigateByUrl(currentUrl);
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
          // this.displayPopUpComponent.showPopUp(
          //   this.stringConstantService.failedtoSubWhatsapp,
          // );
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

  // send OTP
  generateOTP = () => {
    if (!this.cb_delaration) {
      return this.displayPopUpComponent.showPopUp(
        "Please select the declaration to proceed further"
      );
    }
    console.log("newMobileNo", this.newMobileNo);

    // if (this.newMobileNo == "") {
    //   this.isGenerateOtpDisabled = true;
    //   return;
    // }

    if (!this.edtAadharNumber) {
      this.errMsg = "Please enter Aadhar Number/VID Number";
    } else if (this.edtAadharNumber.length != 12) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.AadharDigits
      );
    } else {
   this.otpPopup.openModal({
      logintype: "post",
      otptype: 'global',
      newmobile : this.newMobileNo,
      email : this.sessionStorageService.getCustomerEmail() || this.holderPersonalDetails?.custEmail,
      newMobileNo :true
    });
  }
    //   this.isOTPSent = false;
    //   this.otpService
    //     .generateOTPGlobal(
    //       this.newMobileNo,
    //       this.sessionStorageService.getCustomerEmail() ? this.sessionStorageService.getCustomerEmail() : this.holderPersonalDetails?.custEmail,
    //     )
    //     .then((result: any) => {
    //       if (result == 1) {
    //         this.isOTPSent = true;
    //         this.isOTPVerified = false;
    //         this.otpService.disableOTPBtn(
    //           this.generateOTPBtn,
    //           this.otpTimerComponent,
    //           "anchor",
    //           this.generateOTP,
    //         );
    //         this.displayPopUpComponent.showPopUp(
    //           "OTP has been sent to new mobile number",
    //         );
    //         this.isDataNotShow = false;
    //       }
    //     })
    //     .catch(function (err) {
    //       alert(err);
    //     });
    // }
  };

  // 1. Validate OTP
  // 2. submit update debit date request
  // validateOTP() {
  //   if (this.isOTPSent && !this.otpInputComponent.validateOTP()) {
  //     return false;
  //   }
  //   this.otpService
  //     .validateOTPGlobal(this.newMobileNo, this.otpInputComponent.otp.value!)
  //     .then(async (result) => {
  //       if (result == 1) {
  //         this.isOTPSent = false;
  //         this.isOTPVerified = true;
  //         await this.submitAadhar();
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

     async onOtpResult(event: { success: boolean; otp?: string ; userdata?:any}) {
    if (event.success) {
     console.log("userdata",event.userdata);
      this.isOTPSent = false;
          this.isOTPVerified = true;
          await this.submitAadhar();
    } else {
      console.log('OTP validation failed');
    }
  }


  gotohome() {
    this.router.navigate(["/post/home"]);
  }

}
