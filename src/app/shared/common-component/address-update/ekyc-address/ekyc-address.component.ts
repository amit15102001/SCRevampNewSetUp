import { ChangeDetectorRef, Component, QueryList, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { EKycService } from './e-kyc.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { AddressUpdateService } from '../address-update.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { DocumentListService } from '../../documents-list/document-list.service';
import { Modal } from 'bootstrap';
import { signal } from '@angular/core';
import { finalize, switchMap, tap } from 'rxjs/operators';
import { ENDPOINTS } from '../../../utils/endpoints';
import { CryptoService } from '../../../services/cypto-service/crypto.service';
import { environment } from '../../../../../environments/environment';
import { FormControl, FormGroup } from '@angular/forms';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { Subscription, interval, take } from 'rxjs';
import moment from 'moment';
import { UpdatePanService } from '../../pan-update/update-pan.service';
@Component({
  selector: 'app-ekyc-address',
  standalone: false,
  templateUrl: './ekyc-address.component.html',
  styleUrl: './ekyc-address.component.scss',
})
export class EkycAddressComponent implements OnInit {
  @ViewChild('otpModalekyc') otpModalekyc!: ElementRef;
  @ViewChild('otpModalMobile') otpModalMobile!: ElementRef;
  @ViewChildren('otpInputekyc') otpInputekyc!: QueryList<ElementRef>;
  @ViewChildren('otpInputMobile') otpInputMobile!: QueryList<ElementRef>;
  otpArray = new Array(6);
  otpErrorMsg: string = "";
  private bsModalekyc!: Modal;
  private bsModalMobile!: Modal;
  @Output() showResidenceAddress = new EventEmitter<boolean>();
  otpvalidationMsg = '';
  intervalId: any;
  // isResendDisabled = true;
  time = signal(30);
  isResendDisabled = signal(true);

  onClick() {
    this.showResidenceAddress.emit(true);
    // this.router.navigate(['/postLogin/residence-address']);
  }
  ngAfterViewInit() {
    // this.bsModalekyc = new Modal(this.otpModalekyc.nativeElement);
    this.bsModalekyc = new Modal(this.otpModalekyc.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });
    // this.bsModalMobile = new Modal(this.otpModalMobile.nativeElement);
    this.bsModalMobile = new Modal(this.otpModalMobile.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });
  }
  @ViewChild("timer") timer: ElementRef;

  addressUpdateForm = new FormGroup({
    mobileNumber: new FormControl({ value: "", disabled: true }),
    addressOne: new FormControl(""),
    addressTwo: new FormControl(""),
    addressThree: new FormControl(""),
    kycMode: new FormControl(),
    PIN: new FormControl(""),
    city: new FormControl(),
    state: new FormControl(),
    country: new FormControl(),
    NRIPIN: new FormControl(""),
    addressProofType: new FormControl("Select Address Proof Document"),
    addressDocument: new FormControl(),
    OTP: new FormControl(""),
  });
  constructor(
    private sessionStorageService: SessionStorageService,
    private stringConstantService: StringConstantService,
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private addressUpdateService: AddressUpdateService,
    public validationService: ValidationService,
    private eKycService: EKycService,
    private documentService: DocumentListService,
    public deviceVerificationService: DeviceVerificationService,
    private cs: CryptoService,
    private routeParamsService: RouteParamsService,
    private errMsgServiceList: StringConstantService,
    private updatePanService: UpdatePanService,
  ) { }

  @Output() ekycData = new EventEmitter<string>();
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  aadhaarConsentValue: boolean = false;
  edtAadharNumber: any;
  cb_delaration: any;
  show = false;
  otpErrMsg = "";
  otpLength = 6;
  holderName: any;
  errMsg: any;
  otp: any;
  declarationTxt1 =
    "hereby give my voluntary consent to SBI Life Insurance Company Limited (SBI Life) and authorize ";
  declarationTxt2 =
    "the Company to obtain necessary details like Name, DOB, Address, Mobile Number, Email, Photograph through the copy of Aadhar card/QR code available on my Aadhar/XML file shared using the offline verification process of UIDAI or Aadhar Number/Virtual ID, Name, Date of Birth, Fingerprint/Iris and my Aadhar details used for authentication either through Yes/No authentication facility or e-KYC facility in accordance with the Aadhar (Target Delivery of Financial and other Subsidies, Benefits and Services) Act, 2016 and all other applicable laws/ regulations. I understand that this information shall be used by SBI Life only for KYC purpose. I have duly been made aware that I can also use alternative KYC documents like Passport, Voter's Identity Card, Driving License, Identity Card with Applicant photograph issued by State/Central Govt. Dept./Statutory/Regulatory Authorities, Public Sector Undertakings, Scheduled Commercial Banks and Public Financial Institutions and other similar documents in lieu of Aadhar for the purpose of completing my KYC formalities. I understand and agree that the details so obtained shall be stored with SBI Life and shared solely for the purpose of carrying out necessary due diligence for appointment as an Insurance Agent and to meet regulatory requirement. Further I understand, my biometrics will not be stored/shared by SBI Life. I will not hold SBI Life or any of its authorized officials responsible in case any incorrect information is provided by me.";
  declarationTxt = this.declarationTxt1 + this.declarationTxt2;
  mobileNumber: any;
  // NEW Declaration
  declarationTxt3 =
    'I hereby give my consent to the Company to consider the data furnished  ';
  declarationTxt4 =
    'specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.';
  isShowDeclaration: boolean = false;
  cb_ckycDeclaration: boolean = true;
  isShowCKYCDeclaration: boolean = false;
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

  @Input() holderPersonalDetails: any;
  @Input() loginType: any;
  @Input() addressObjUser: any;
  @Input() personalData: any
  addharRestApiData: any = {}
  addharRestApiDataValidate: any = {}
  otpMobile: any;
  personalDetailsAdd: any;
  // otpValue:any;
  commonGetOTPData: any;
  customerMobileEmailObj: any = {
    mobile: '',
    email: ''
  }
  aadhaarMobHash: any;
  aadhaarEmailHash: any;
  contactObj: any = {
    mobile: '',
    email: ''
  };
  singlePolicy: any;
  customerId: any;
  loginBy: any;
  customerName: any;
  customerDob: any;
  checkINGINIUMandhAdvisor: boolean = false;
  ngOnInit(): void {
    console.log(this.addressObjUser)
    console.log(this.loginType, 'this.loginType')
    console.log(this.loginType)
    console.log(this.holderPersonalDetails)
    console.log(this.personalData)
    this.personalDetailsAdd = this.sessionStorageService.getAddressToUpdate();
    this.personalDetailsAdd = JSON.parse(this.personalDetailsAdd);
    const deviceType = this.deviceVerificationService.getDeviceType();
    this.isMobile = deviceType == "mobile" ? true : false;

    if (this.loginType !== "post") {
      this.customerDob = this.holderPersonalDetails?.HOLDERPERSONDOB;
      this.customerName = this.holderPersonalDetails?.HOLDER_FIRSTNAME +
        " " +
        this.holderPersonalDetails?.HOLDER_LASTNAME;
      this.holderName =
        this.holderPersonalDetails.HOLDER_FIRSTNAME +
        " " +
        this.holderPersonalDetails.HOLDER_LASTNAME;
      this.mobileNumber = this.holderPersonalDetails.HOLDER_MOBILE;
      this.loginBy = this.personalData.loginBy;
      this.singlePolicy = this.holderPersonalDetails.POLICYNUMBER;
      this.customerId = this.holderPersonalDetails.CUSTOMER_ID
      this.customerMobileEmailObj.mobile = this.personalData.customerMobile;
      this.customerMobileEmailObj.email = this.personalData.customerEmail;
      this.contactObj.mobile = this.personalData.customerMobile;
      this.contactObj.email = this.personalData.customerEmail;
      console.log('open ekyc');
      console.log(this.loginBy);
      console.log(this.singlePolicy);
      console.log(this.customerId);
      console.log(this.customerMobileEmailObj.mobile);
      console.log(this.customerDob, 'customerDOB');
      console.log(this.customerName, 'customerName');
    } else {
      this.customerName = this.sessionStorageService.getHolderName();
      this.holderName = this.sessionStorageService.getHolderName();
      this.mobileNumber = this.sessionStorageService.getCustomerMobile();
      this.customerDob = this.sessionStorageService.getCustomerDOB();

      this.loginBy = sessionStorage.getItem('loginBy');
      this.singlePolicy = this.sessionStorageService.getSinglePolicyNo();
      this.customerId = this.sessionStorageService.getCustomerId() == "" ? this.holderPersonalDetails.CUSTOMER_ID : this.sessionStorageService.getCustomerId()
      this.customerMobileEmailObj.mobile = this.sessionStorageService.getCustomerMobile();
      this.customerMobileEmailObj.email = this.sessionStorageService.getCustomerEmail();
      this.contactObj.mobile = this.sessionStorageService.getCustomerMobile();
      this.contactObj.email = this.sessionStorageService.getCustomerEmail();
      console.log('post ekyc');
      console.log(this.loginBy);
      console.log(this.singlePolicy);
      console.log(this.customerId);
      console.log(this.customerMobileEmailObj.mobile);
      console.log(this.customerMobileEmailObj.email);
      console.log(this.customerDob, 'customerDOB');
      console.log(this.customerName, 'customerName');
    }
    // this.customerMobileEmailObj.mobile = this.sessionStorageService.getCustomerMobile();
    // this.customerMobileEmailObj.email = this.sessionStorageService.getCustomerEmail();
    // this.contactObj.mobile = this.sessionStorageService.getCustomerMobile();
    // this.contactObj.email = this.sessionStorageService.getCustomerEmail();

    console.log('session deta')
    console.log(this.customerMobileEmailObj.mobile)
    console.log(this.customerMobileEmailObj.email)
    console.log(this.contactObj.mobile)
    console.log(this.contactObj.email)
  }

  // regx(e : any){
  regx() {
    return this.edtAadharNumber.replace(/[^0-9]/g, "");
  }

  onAadhaarConsent(value: boolean) {
    this.aadhaarConsentValue = value;
    console.log('Aadhaar Consent:', value);
  }

  generateVID() {
    let url = "https://resident.uidai.gov.in/web/resident/vidgeneration";
    this.documentService.openStatement(url);
  }

  showDeclaration() {
    this.isShowDeclaration = !this.isShowDeclaration;
  }

  ekycSubmit() {
    this.errMsg = "";
    if (!this.edtAadharNumber) {
      this.errMsg = "Please enter Aadhar Number/VID Number";
    } else if (!this.aadhaarConsentValue) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.pleaseAcceptDisclaimer,
      );
    } else if (this.edtAadharNumber.length != 12) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.AadharDigits,
      );
    } else {
      this.eKycService
        .AsyncDemographicAuthentication(
          this.declarationTxt,
          this.edtAadharNumber,
          this.mobileNumber,
          this.loginType,
        )
        .then((response) => {
          // this.bsModal.show();// hardcode
          // this.ontimer(30, this.timer?.nativeElement); //hardcode
          this.resetOtp();
          if (response) {
            if (this.showError(response)) {
              return;
            }
            this.eKycService
              .GenerateOTP(
                this.edtAadharNumber,
                this.declarationTxt,
                this.loginType,
              )
              .then((response) => {
                let serviceName = (
                  this.serviceList.apiNameList.generateOTPeKYC as any
                )?.[this.loginType];
                let resultTag = serviceName + "Result";
                console.log(resultTag, 'resultTag')
                if (response) {
                  let data =
                    this.addressUpdateService.extractKYCResponseTagGlobal(
                      response,
                      resultTag,
                    );
                  if (this.showError(data)) {
                    return;
                  }

                  if (data.startsWith("Error")) {
                    let resGenerateOTPString =
                      this.apiService.unescapeHTML(data);
                    this.displayPopUpComponent.showPopUp(
                      this.addressUpdateService.extractKYCResponseTagGlobal(
                        resGenerateOTPString,
                        "Error",
                      ),
                    );
                  } else if (data.includes("ECSOtpResponse")) {
                    try {
                      let ores = this.apiService.unescapeHTML(data);

                      let error =
                        this.addressUpdateService.extractKYCResponseTagGlobal(
                          ores,
                          "Error",
                        );

                      let parser = new DOMParser();
                      let val = parser.parseFromString(ores, "text/xml");

                      let err = val
                        .getElementsByTagName("ECSOtpResponse")[0]
                        .getAttribute("err")!;

                      if (
                        this.addressUpdateService.equalsIgnoreCase(
                          error,
                          "true",
                        ) ||
                        this.addressUpdateService.equalsIgnoreCase(err, "true")
                      ) {
                        if (
                          this.addressUpdateService
                            .extractKYCResponseTagGlobal(
                              ores,
                              "StatusDescription",
                            )
                            .trim()
                        ) {
                          this.displayPopUpComponent.showPopUp(
                            this.addressUpdateService.extractKYCResponseTagGlobal(
                              ores,
                              "StatusDescription",
                            ),
                          );
                        } else {
                          let errMsg = val
                            .getElementsByTagName("ECSOtpResponse")[0]
                            .getAttribute("errMsg")!;

                          if (errMsg) {
                            if (
                              errMsg.includes(
                                "Invalid Aadhaar Number - Checksum failed",
                              )
                            )
                              errMsg = "Invalid Aadhaar Number";
                            this.displayPopUpComponent.showPopUp(errMsg);
                          }
                        }
                      } else {
                        let parser = new DOMParser();
                        let data = parser.parseFromString(ores, "text/xml");

                        let res =
                          data.getElementsByTagName("ECSOtpResponse")[0];
                        this.str_otp_txn = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("txn")!;
                        let MaskedEmail = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("maskedEmail");
                        let MaskedMobile = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("maskedMobile");

                        if (!MaskedEmail && !MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   "OTP Generated successfully",
                          // );
                          this.otpvalidationMsg = '';
                        } else if (!MaskedEmail && MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Mobile Number ${MaskedMobile}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Mobile Number ${MaskedMobile}`;
                        } else if (MaskedEmail && !MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Email Id ${MaskedEmail}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Email Id ${MaskedEmail}`;

                        } else if (MaskedEmail && MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Mobile Number ${MaskedMobile} & Aadhar Register Email Id ${MaskedEmail}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Mobile Number ${MaskedMobile} & Aadhar Register Email Id ${MaskedEmail}`
                        }
                        this.bsModalekyc.show();
                        this.isOTPInputShow = true;
                        this.isGenerateOtpDisabled = true;
                        this.ontimer(30, this.timer?.nativeElement);
                        setTimeout(() => {
                          this.isGenerateOtpDisabled = false;
                        }, 30000);
                      }
                    } catch (error) { }
                  }
                } else {
                  this.displayPopUpComponent.showPopUp(
                    "Server not responding,Please try again",
                  );
                }
              });
          } else {
            this.displayPopUpComponent.showPopUp("Service error");
          }
        });
    }
  }

  validateOTP() {
    if (
      this.otp == undefined ||
      this.otp == null ||
      this.otp.trim()?.length !== this.otpLength
    ) {
      this.otpErrMsg = this.stringConstantService.noOTPErr;
      return false;
    } else {
      this.otpErrMsg = "";
      return true;
    }
  }

  checkOTPInput(e: any) {
    let otp = e.target.value;
    if (otp?.length <= this.otpLength)
      return this.validationService.numberOnly(e);
    else return otp.slice(0, this.otpLength);
  }

  showError(data: any) {
    if (data == "0") {
      this.displayPopUpComponent.showPopUp(this.stringConstantService.TryAgain);
      return false;
    } else if (this.addressUpdateService.verifyAuthKey(data) == "0") {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.detailsNotFound,
      );
      return false;
    } else if (
      this.addressUpdateService.verifyAuthKey(data) == "2" ||
      this.addressUpdateService.verifyAuthKey(data) == "3"
    ) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.sessionExpired,
      );
      return false;
    } else {
      return false;
    }
  }

  validateAndProcced(): void {
    // if (this.otp == "" || this.otp == undefined || this.otp.length > 6) {
    //   this.displayPopUpComponent.showPopUp(this.stringConstantService.enterOTP);
    //   // return false;
    // } else {
    let serviceName = (this.serviceList.apiNameList.generateOTPeKYC as any)?.[
      this.loginType
    ];
    let resultTag = serviceName + "Result";
    this.eKycService
      .onOTPSuccess(
        this.otp,
        this.edtAadharNumber,
        this.declarationTxt,
        this.str_otp_txn,
        this.loginType,
      )
      .then((response) => {
        // this.addressObj = {
        //   mobile: this.mobileNumber,
        //   addr1: 'add1',
        //   addr2: 'add2',
        //   addr3: 'add3',
        //   pinCode: '400708',
        //   dob: '28/07/1977',
        //   gender: 'F',
        //   name: 'Rama',
        //   country: 'India',
        //   state: 'Maharashtra',
        //   dist:'Thane',
        //   responseCode: 'verify_otp',
        //   Type: "Adhar Card",
        //   edtIDNumber: this.edtAadharNumber,
        //   photo: '123',
        //   aadharBase64: 'aadharBase64',
        // };
        // this.isDataNotShow = false;
        // this.ekycData.emit(this.addressObj);//hardcodel
        if (response) {
          let data = this.addressUpdateService.extractKYCResponseTagGlobal(
            response,
            resultTag,
          );
          if (this.showError(data)) {
            return;
          }

          data = this.apiService.unescapeHTML(data);
          if (data.startsWith("Error")) {
            let resGenerateOTPString = this.apiService.unescapeHTML(data);

            this.displayPopUpComponent.showPopUp(
              this.addressUpdateService.extractKYCResponseTagGlobal(
                resGenerateOTPString,
                "Error",
              ),
            );
          } else if (data.includes("ECSKycResponse")) {
            let res = this.apiService.unescapeHTML(data);

            let parser = new DOMParser();
            let xmlData = parser.parseFromString(res, "text/xml");

            let error = xmlData
              .getElementsByTagName("ECSKycResponse")[0]
              .getAttribute("err")!;

            if (this.addressUpdateService.equalsIgnoreCase(error, "true")) {
              this.displayPopUpComponent.showPopUp(
                xmlData
                  .getElementsByTagName("ECSKycResponse")[0]
                  .getAttribute("errMsg")!,
              );
            } else {
              try {
                let resp =
                  this.addressUpdateService.extractKYCResponseTagGlobal(
                    res,
                    "Resp",
                  );
                let kycB64 = window.atob(resp);

                let b64Resp =
                  this.addressUpdateService.extractKYCResponseTagGlobal(
                    kycB64,
                    "kycRes",
                  );
                this.responseCode =
                  this.addressUpdateService.extractKYCResponseTagGlobal(
                    res,
                    "ResCode",
                  );

                this.kycXml = window.atob(b64Resp);

                let parser = new DOMParser();
                let data = parser.parseFromString(this.kycXml, "text/xml");

                let response = data.getElementsByTagName("UidData")[0];
                let aadharBase64 =
                  data.getElementsByTagName("Prn")[0].textContent;

                if (response) {
                  this.poa = data.getElementsByTagName("Poa")[0];
                  this.poi = data.getElementsByTagName("Poi")[0];
                }

                this.addressObj = {
                  mobile: this.mobileNumber,
                  addr1: this.poa.getAttribute("house"),
                  addr2: this.poa.getAttribute("street"),
                  addr3: this.poa.getAttribute("loc"),
                  pinCode: this.poa.getAttribute("pc"),
                  dob: this.poi.getAttribute("dob"),
                  gender: this.poi.getAttribute("gender"),
                  name: this.poi.getAttribute("name"),
                  country: this.poa.getAttribute("country"),
                  state: this.poa.getAttribute("state"),
                  dist: this.poa.getAttribute("dist"),
                  responseCode: this.responseCode,
                  Type: "Adhar Card",
                  edtIDNumber: this.edtAadharNumber,
                  photo: data.getElementsByTagName("Pht")[0].innerHTML,
                  aadharBase64: aadharBase64,
                };

                if (this.addressObj) {
                  this.isDataNotShow = false;
                }
                this.ekycData.emit(this.addressObj);
              } catch (error) { }
            }
          }
        }
      });

    // }
  }

  ontimer(x: number, timerElement: any) {
    if (x == 0) {
      return;
    }
    timerElement.innerHTML = `00:${x}`;
    return setTimeout(() => {
      this.ontimer(--x, timerElement);
    }, 1000);
  }

  validateOTPAndProceedPost() {

    const otpArray = this.otpInputekyc.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');
    console.log(otp, 'otp')
    if (otp.length < 6 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    } else {
      this.otpErrorMsg = '';
      // this.closeModalManually()
      // this.bsModalekyc.hide();
      // this.validateOTP();
      this.otp = otp;
      // this.validateAndProcced()
      this.validateOTPRestApi()
      // let checkValidateOtp = this.validateOTP();
      // console.log(checkValidateOtp, "checkValidateOtp")
      // this.displayPopUpComponent.showPopUp(
      //   'Successfully saved'
      // );
      // this.addressUpdateForm.reset()
      // this.resetOtp();
      // Need to add here api call to validate otp

      // let policyData: any = this.PolicyInputWithDob.getData();
      // if (policyData.policyNumber) {
      //   this.isOTPSent = false;
      //   this.isOTPVerified = true;
      //   this.inputData = this.PolicyInputWithDob.getData();
      //   this.inputData.loginType = "pre";
      //   this.isShow = true;
      //   // this.showAutoPayDetails = false;
      //   // this.showAutoDebitSuccess = false;
      // }
    }
  }
  moveToNext(event: any, index: number) {
    const val = event.target.value;
    if (!/^\d$/.test(val)) {
      event.target.value = '';
      return;
    }
    const input = event.target;
    const value = input.value;

    if (value && index < this.otpInputekyc.length - 1) {
      const nextInput = this.otpInputekyc.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    if (!value && index > 0) {
      const previousInput = this.otpInputekyc.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  resetOtp() {
    this.otpInputekyc.forEach(input => {
      input.nativeElement.value = '';
    });
    this.otpArray = new Array(6);
    setTimeout(() => {
      // this.otpInputekyc.first?.nativeElement.focus();
    });
  }



  closeModalManually() {
    const modal = document.getElementById("otpModal");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName("modal-backdrop");
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }

  closeModalManuallyotpModalMobile() {
    const modal = document.getElementById("otpModalMobile");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName("modal-backdrop");
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }

  resendOtp() {
    if (this.isResendDisabled()) return;
    console.log('Resending OTP');
    this.startOtpTimer();
  }
  startOtpTimer() {
    this.time.set(30);
    this.isResendDisabled.set(true);

    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      this.time.update(v => v - 1);

      if (this.time() === 0) {
        clearInterval(this.intervalId);
        this.isResendDisabled.set(false);
      }
    }, 1000);
  }

  resendOTPekycSubmit() {
    // if (this.isResendDisabled()) return;
    this.isResendDisabled.set(true);
    this.errMsg = "";
    if (!this.edtAadharNumber) {
      this.errMsg = "Please enter Aadhar Number/VID Number";
    } else if (!this.cb_delaration) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.pleaseAcceptDisclaimer,
      );
    } else if (this.edtAadharNumber.length != 12) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.AadharDigits,
      );
    } else {
      this.eKycService
        .AsyncDemographicAuthentication(
          this.declarationTxt,
          this.edtAadharNumber,
          this.mobileNumber,
          this.loginType,
        )
        .then((response) => {
          // this.bsModal.show();// hardcode
          // this.ontimer(30, this.timer?.nativeElement); //hardcode
          this.resetOtp();
          if (response) {
            if (this.showError(response)) {
              return;
            }
            this.eKycService
              .GenerateOTP(
                this.edtAadharNumber,
                this.declarationTxt,
                this.loginType,
              )
              .then((response) => {
                let serviceName = (
                  this.serviceList.apiNameList.generateOTPeKYC as any
                )?.[this.loginType];
                let resultTag = serviceName + "Result";

                if (response) {
                  let data =
                    this.addressUpdateService.extractKYCResponseTagGlobal(
                      response,
                      resultTag,
                    );
                  if (this.showError(data)) {
                    return;
                  }

                  if (data.startsWith("Error")) {
                    let resGenerateOTPString =
                      this.apiService.unescapeHTML(data);
                    this.displayPopUpComponent.showPopUp(
                      this.addressUpdateService.extractKYCResponseTagGlobal(
                        resGenerateOTPString,
                        "Error",
                      ),
                    );
                  } else if (data.includes("ECSOtpResponse")) {
                    try {
                      let ores = this.apiService.unescapeHTML(data);

                      let error =
                        this.addressUpdateService.extractKYCResponseTagGlobal(
                          ores,
                          "Error",
                        );

                      let parser = new DOMParser();
                      let val = parser.parseFromString(ores, "text/xml");

                      let err = val
                        .getElementsByTagName("ECSOtpResponse")[0]
                        .getAttribute("err")!;

                      if (
                        this.addressUpdateService.equalsIgnoreCase(
                          error,
                          "true",
                        ) ||
                        this.addressUpdateService.equalsIgnoreCase(err, "true")
                      ) {
                        if (
                          this.addressUpdateService
                            .extractKYCResponseTagGlobal(
                              ores,
                              "StatusDescription",
                            )
                            .trim()
                        ) {
                          this.displayPopUpComponent.showPopUp(
                            this.addressUpdateService.extractKYCResponseTagGlobal(
                              ores,
                              "StatusDescription",
                            ),
                          );
                        } else {
                          let errMsg = val
                            .getElementsByTagName("ECSOtpResponse")[0]
                            .getAttribute("errMsg")!;

                          if (errMsg) {
                            if (
                              errMsg.includes(
                                "Invalid Aadhaar Number - Checksum failed",
                              )
                            )
                              errMsg = "Invalid Aadhaar Number";
                            this.displayPopUpComponent.showPopUp(errMsg);
                          }
                        }
                      } else {
                        let parser = new DOMParser();
                        let data = parser.parseFromString(ores, "text/xml");

                        let res =
                          data.getElementsByTagName("ECSOtpResponse")[0];
                        this.str_otp_txn = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("txn")!;
                        let MaskedEmail = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("maskedEmail");
                        let MaskedMobile = data
                          .getElementsByTagName("ECSOtpResponse")[0]
                          .getAttribute("maskedMobile");

                        if (!MaskedEmail && !MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   "OTP Generated successfully",
                          // );
                          this.otpvalidationMsg = '';
                        } else if (!MaskedEmail && MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Mobile Number ${MaskedMobile}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Mobile Number ${MaskedMobile}`;
                        } else if (MaskedEmail && !MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Email Id ${MaskedEmail}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Email Id ${MaskedEmail}`;

                        } else if (MaskedEmail && MaskedMobile) {
                          // this.displayPopUpComponent.showPopUp(
                          //   `OTP sent to Aadhar Register Mobile Number ${MaskedMobile} & Aadhar Register Email Id ${MaskedEmail}`,
                          // );
                          this.otpvalidationMsg = `OTP sent to Aadhar Register Mobile Number ${MaskedMobile} & Aadhar Register Email Id ${MaskedEmail}`
                        }
                        this.startOtpTimer();
                        this.isOTPInputShow = true;
                        this.isGenerateOtpDisabled = true;
                        this.ontimer(30, this.timer?.nativeElement);
                        setTimeout(() => {
                          this.isGenerateOtpDisabled = false;
                        }, 30000);
                      }
                    } catch (error) { this.isResendDisabled.set(false); }
                  }
                } else {
                  this.displayPopUpComponent.showPopUp(
                    "Server not responding,Please try again",
                  );
                }
              });
          } else {
            this.displayPopUpComponent.showPopUp("Service error");
          }
        });
    }
  }


  // New code with Rest API

  closeModalekyc() {
    this.bsModalekyc.hide();
    this.resetOtp();
  }
  getTokenAndGenerateOtp() {
    if (!this.cb_ckycDeclaration) {
      return this.displayPopUpComponent.showPopUp(
        'Please select the declaration to proceed further'
      );
    }
    // this.bsModal.show();
    this.otp = '';
    this.errMsg = "";
    if (!this.edtAadharNumber) {
      this.errMsg = "Please enter Aadhar Number/VID Number";
      return
    } else if (!this.aadhaarConsentValue) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.pleaseAcceptDisclaimer,
      );
      return
    } else if (this.edtAadharNumber.length != 12) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.AadharDigits,
      );
      return
    }
    this.checkAddressStatus();

  }

  generateAadhaarOTP() {
    this.resetOtp();
    let strRequest: any = {
      'userverificationid': this.edtAadharNumber,
      'consent': this.declarationTxt
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Generate_EKYC_OTP_For_AddressUpdate, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {

          if (originalResponse.USER_VERIFICATION_Err_Status == "False") {
            if ((originalResponse.USER_VERIFICATION_ErrCode == ""
              || originalResponse.USER_VERIFICATION_ErrCode == null
              || originalResponse.USER_VERIFICATION_ErrCode == undefined) && originalResponse.USER_VERIFICATION_Txn != '') {
              // this.startOtpTimer()
              this.aadhaarMobHash = originalResponse?.USER_MobileNo ? originalResponse?.USER_MobileNo : '**********';
              this.aadhaarEmailHash = originalResponse?.USER_EmailId ? originalResponse?.USER_EmailId : '***************';
              this.bsModalekyc.show();
              this.startOtpTimer();
              // this.displayPopUpComponent.showPopUp(
              //   "OTP has been sent to registered mobile no."
              // );
              this.addharRestApiData = originalResponse;
              // ref.aadhaarObj.aadhaarNo = this.aadhaarForm?.getRawValue()?.childAddhar?.toString();
              // ref.aadhaarObj.transaction = originalResponse.USER_VERIFICATION_Txn;
              // this.flagOTP = true;
              // this.verifyBtn = true;
              // this.aadhaarForm.controls['childAddhar']?.disable();

            } else {
            }
          } else {
            // this.back();
            if (originalResponse?.USER_VERIFICATION_ErrMsg == undefined || originalResponse?.USER_VERIFICATION_ErrMsg == null || originalResponse?.USER_VERIFICATION_ErrMsg == '') {
              this.displayPopUpComponent.showPopUp(
                "Please try after some time"
              );
              // this.bsModal.show();
            } else {
              this.displayPopUpComponent.showPopUp(
                originalResponse.USER_VERIFICATION_ErrMsg
              );
            }

            // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
          }
        } else {
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  //  generateAadhaarOTP() {
  //   this.resetOtp();
  //   let strRequest: any = {
  //     'userverificationid': this.edtAadharNumber,
  //     'consent': this.declarationTxt
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Generate_EKYC_OTP_For_AddressUpdate, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {

  //         if (originalResponse.USER_VERIFICATION_Err_Status == "False") {
  //           if ((originalResponse.USER_VERIFICATION_ErrCode == ""
  //             || originalResponse.USER_VERIFICATION_ErrCode == null
  //             || originalResponse.USER_VERIFICATION_ErrCode == undefined) && originalResponse.USER_VERIFICATION_Txn != '') {
  //             // this.startOtpTimer()
  //             this.aadhaarMobHash = originalResponse?.USER_MobileNo ? originalResponse?.USER_MobileNo : '**********';
  //             this.aadhaarEmailHash = originalResponse?.USER_EmailId ? originalResponse?.USER_EmailId : '***************';
  //             this.bsModalekyc.show();
  //             this.startOtpTimer();
  //             // this.displayPopUpComponent.showPopUp(
  //             //   "OTP has been sent to registered mobile no."
  //             // );
  //             this.addharRestApiData = originalResponse;
  //             // ref.aadhaarObj.aadhaarNo = this.aadhaarForm?.getRawValue()?.childAddhar?.toString();
  //             // ref.aadhaarObj.transaction = originalResponse.USER_VERIFICATION_Txn;
  //             // this.flagOTP = true;
  //             // this.verifyBtn = true;
  //             // this.aadhaarForm.controls['childAddhar']?.disable();

  //           } else {
  //           }
  //         } else {
  //           // this.back();
  //           if (originalResponse?.USER_VERIFICATION_ErrMsg == undefined || originalResponse?.USER_VERIFICATION_ErrMsg == null || originalResponse?.USER_VERIFICATION_ErrMsg == '') {
  //             this.displayPopUpComponent.showPopUp(
  //               "Please try after some time"
  //             );
  //             // this.bsModal.show();
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               originalResponse.USER_VERIFICATION_ErrMsg
  //             );
  //           }

  //           // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
  //         }
  //       } else {
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }
  resendGetTokenAndGenerateOtp() {
    let strRequest: any = {
      'userverificationid': this.edtAadharNumber,
      'consent': this.declarationTxt
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Generate_EKYC_OTP_For_AddressUpdate, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {
          if (originalResponse.USER_VERIFICATION_Err_Status == "False") {
            if ((originalResponse.USER_VERIFICATION_ErrCode == ""
              || originalResponse.USER_VERIFICATION_ErrCode == null
              || originalResponse.USER_VERIFICATION_ErrCode == undefined) && originalResponse.USER_VERIFICATION_Txn != '') {
              // this.startOtpTimer()
              // this.bsModalekyc.show();
              this.resetOtp();
              this.startOtpTimer();
              // this.displayPopUpComponent.showPopUp(
              //   "OTP has been sent to registered mobile no."
              // );
              this.addharRestApiData = originalResponse;
              // this.aadhaarMobHash = originalResponse?.USER_MobileNo ? originalResponse?.USER_MobileNo:'**********';
              // this.aadhaarEmailHash = originalResponse?.USER_EmailId ? originalResponse?.USER_EmailId:'***************';
              // // ref.aadhaarObj.aadhaarNo = this.aadhaarForm?.getRawValue()?.childAddhar?.toString();
              // ref.aadhaarObj.transaction = originalResponse.USER_VERIFICATION_Txn;
              // this.flagOTP = true;
              // this.verifyBtn = true;
              // this.aadhaarForm.controls['childAddhar']?.disable();

            } else {
            }
          } else {
            // this.back();
            if (originalResponse?.USER_VERIFICATION_ErrMsg == undefined || originalResponse?.USER_VERIFICATION_ErrMsg == null || originalResponse?.USER_VERIFICATION_ErrMsg == '') {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.serviceFailureMsg,
              );
              this.bsModalekyc.hide();
              // this.bsModal.show();
            } else {
              this.displayPopUpComponent.showPopUp(
                originalResponse.USER_VERIFICATION_ErrMsg
              );
              this.bsModalekyc.hide();
            }

            // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
          }
        } else {
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  //  resendGetTokenAndGenerateOtp() {

  //   let strRequest: any = {
  //     'userverificationid': this.edtAadharNumber,
  //     'consent': this.declarationTxt
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Generate_EKYC_OTP_For_AddressUpdate, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {
  //         if (originalResponse.USER_VERIFICATION_Err_Status == "False") {
  //           if ((originalResponse.USER_VERIFICATION_ErrCode == ""
  //             || originalResponse.USER_VERIFICATION_ErrCode == null
  //             || originalResponse.USER_VERIFICATION_ErrCode == undefined) && originalResponse.USER_VERIFICATION_Txn != '') {
  //             // this.startOtpTimer()
  //             // this.bsModalekyc.show();
  //             this.resetOtp();
  //             this.startOtpTimer();
  //             // this.displayPopUpComponent.showPopUp(
  //             //   "OTP has been sent to registered mobile no."
  //             // );
  //             
  //             this.addharRestApiData = originalResponse;
  //             // this.aadhaarMobHash = originalResponse?.USER_MobileNo ? originalResponse?.USER_MobileNo:'**********';
  //             // this.aadhaarEmailHash = originalResponse?.USER_EmailId ? originalResponse?.USER_EmailId:'***************';
  //             // // ref.aadhaarObj.aadhaarNo = this.aadhaarForm?.getRawValue()?.childAddhar?.toString();
  //             // ref.aadhaarObj.transaction = originalResponse.USER_VERIFICATION_Txn;
  //             // this.flagOTP = true;
  //             // this.verifyBtn = true;
  //             // this.aadhaarForm.controls['childAddhar']?.disable();

  //           } else {
  //           }
  //         } else {
  //           // this.back();
  //           if (originalResponse?.USER_VERIFICATION_ErrMsg == undefined || originalResponse?.USER_VERIFICATION_ErrMsg == null || originalResponse?.USER_VERIFICATION_ErrMsg == '') {
  //             this.displayPopUpComponent.showPopUp(
  //               this.stringConstantService.serviceFailureMsg,
  //             );
  //             this.bsModalekyc.hide();
  //             // this.bsModal.show();
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               originalResponse.USER_VERIFICATION_ErrMsg
  //             );
  //             this.bsModalekyc.hide();
  //           }

  //           // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
  //         }
  //       } else {
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }

  validateOTPRestApi() {
    let generateOTPData = this.addharRestApiData
    let strRequest: any = {
      'userverificationid': this.edtAadharNumber,
      'consent': this.declarationTxt,
      'otp': this.otp,
      'transcation': generateOTPData.USER_VERIFICATION_Txn,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj?.mobile,
      'Action': 'Verify OTP EKYC Called',
      'Module': 'Address EKYC',
    }

    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Validate_EKYC_OTP_AddressUpdate, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })

    ).subscribe({

      next: (res: any) => {


        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        this.addharRestApiDataValidate = originalResponse
        if (originalResponse) {
          if (originalResponse.Status == "False") {
            this.closeModalManually()
            this.bsModalekyc.hide();
            // const tempAddress = originalResponse.AddressDetails;
            // const { addressOne, addressTwo } = this.splitAddressByLength(tempAddress, 70);
            // this.addressObj = {
            //   mobile: this.mobileNumber,
            //   addr1: addressOne,
            //   addr2: addressTwo,
            //   addr3: this.poa?.getAttribute("loc"),
            //   pinCode: originalResponse.Pincode,
            //   dob: originalResponse.DOB,
            //   gender: this.poi?.getAttribute("gender"),
            //   name: originalResponse.Name,
            //   country: this.poa?.getAttribute("country"),
            //   state: this.poa?.getAttribute("state"),
            //   dist: originalResponse.District,
            //   responseCode: this.responseCode,
            //   Type: "Adhar Card",
            //   edtIDNumber: this.edtAadharNumber,
            //   photo: '',
            //   aadharBase64: '',
            // };

            this.addressObj = {
              mobile: this.mobileNumber,
              addr1: originalResponse?.House_Number ? originalResponse?.House_Number : '',
              // addr2: originalResponse?.Street ? originalResponse?.Street + '' + originalResponse?.Landmark : '',
              addr2: originalResponse?.Street || originalResponse?.Landmark
                ? `${originalResponse.Street ?? ''}${originalResponse?.Landmark ? ' ' + originalResponse.Landmark : ''}`.trim()
                : '',
              addr3: originalResponse?.Locality ? originalResponse?.Locality : '',
              pinCode: originalResponse.Pincode,
              dob: originalResponse.DOB,
              gender: originalResponse?.Gender ? originalResponse?.Gender : '',
              name: originalResponse.Name,
              country: originalResponse?.Country ? originalResponse?.Country : '',
              state: originalResponse?.State ? originalResponse?.State : '',
              dist: originalResponse?.District,
              responseCode: this.responseCode,
              Type: "Adhar Card",
              edtIDNumber: this.edtAadharNumber,
              photo: '',
              aadharBase64: '',
            };

            this.addressUpdateForm.patchValue({
              mobileNumber: this.addressObj?.mobile,
              addressOne: this.addressObj?.addr1,
              addressTwo: this.addressObj?.addr2,
              addressThree: this.addressObj?.addr3,
              PIN: this.addressObj?.pinCode,
              city: this.addressObj?.dist,
              state: this.addressObj?.state,
              country: this.addressObj?.country,
              addressProofType: this.addressObj?.Type
            });
            this.getStateCity();
            this.nameMatchingAPI();
            console.log(this.addressObj)
            if (this.addressObj) {
              this.isDataNotShow = false;
            }
            // this.ekycData.emit(this.addressObj);
            this.bsModalekyc.hide();

          } else {

            if (originalResponse.ErrorDesc == 'Invalid OTP value') {
              this.displayPopUpComponent.showPopUp(originalResponse.ErrorDesc)
            } else {
              this.displayPopUpComponent.showPopUp(originalResponse.ErrorDesc)
              this.bsModalekyc.hide();
            }

          }
        } else {
          // this.createFirstForm()
        }
      },

      error: (err: any) => {
        setTimeout(() => {
          this.hideLoader(uniqueLoaderId)
        }, 2000)
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
          this.bsModalekyc.hide();
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  //  validateOTPRestApi() {

  //   console.log(this.addharRestApiData)
  //   // let generateOTPData = this.addharRestApiData
  //   // let strRequest: any = {
  //   //   'userverificationid': this.edtAadharNumber,
  //   //   'consent': this.declarationTxt,
  //   //   'otp': this.otp,
  //   //   'transcation': generateOTPData.USER_VERIFICATION_Txn
  //   // }
  //   let generateOTPData = this.addharRestApiData
  //   let strRequest: any = {
  //     'userverificationid': this.edtAadharNumber,
  //     'consent': this.declarationTxt,
  //     'otp': this.otp,
  //     'transcation': generateOTPData.USER_VERIFICATION_Txn,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj?.mobile,
  //     'Action': 'Verify OTP EKYC Called',
  //     'Module': 'Address EKYC',
  //   }

  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //       setTimeout(() => {

  //       }, 2000)
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Validate_EKYC_OTP_AddressUpdate, strRequest)
  //     ),
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })

  //   ).subscribe({

  //     next: (res: any) => {


  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       this.addharRestApiDataValidate = originalResponse
  //       if (originalResponse) {
  //         if (originalResponse.Status == "False") {
  //           this.closeModalManually()
  //           this.bsModalekyc.hide();
  //           // const tempAddress = originalResponse.AddressDetails;
  //           // const { addressOne, addressTwo } = this.splitAddressByLength(tempAddress, 70);
  //           // this.addressObj = {
  //           //   mobile: this.mobileNumber,
  //           //   addr1: addressOne,
  //           //   addr2: addressTwo,
  //           //   addr3: this.poa?.getAttribute("loc"),
  //           //   pinCode: originalResponse.Pincode,
  //           //   dob: originalResponse.DOB,
  //           //   gender: this.poi?.getAttribute("gender"),
  //           //   name: originalResponse.Name,
  //           //   country: this.poa?.getAttribute("country"),
  //           //   state: this.poa?.getAttribute("state"),
  //           //   dist: originalResponse.District,
  //           //   responseCode: this.responseCode,
  //           //   Type: "Adhar Card",
  //           //   edtIDNumber: this.edtAadharNumber,
  //           //   photo: '',
  //           //   aadharBase64: '',
  //           // };

  //           this.addressObj = {
  //             mobile: this.mobileNumber,
  //             addr1: originalResponse?.House_Number ? originalResponse?.House_Number : '',
  //             // addr2: originalResponse?.Street ? originalResponse?.Street + '' + originalResponse?.Landmark : '',
  //             addr2: originalResponse?.Street || originalResponse?.Landmark
  //               ? `${originalResponse.Street ?? ''}${originalResponse?.Landmark ? ' ' + originalResponse.Landmark : ''}`.trim()
  //               : '',
  //             addr3: originalResponse?.Locality ? originalResponse?.Locality : '',
  //             pinCode: originalResponse.Pincode,
  //             dob: originalResponse.DOB,
  //             gender: originalResponse?.Gender ? originalResponse?.Gender : '',
  //             name: originalResponse.Name,
  //             country: originalResponse?.Country ? originalResponse?.Country : '',
  //             state: originalResponse?.State ? originalResponse?.State : '',
  //             dist: originalResponse?.District,
  //             responseCode: this.responseCode,
  //             Type: "Adhar Card",
  //             edtIDNumber: this.edtAadharNumber,
  //             photo: '',
  //             aadharBase64: '',
  //           };

  //           this.addressUpdateForm.patchValue({
  //             mobileNumber: this.addressObj?.mobile,
  //             addressOne: this.addressObj?.addr1,
  //             addressTwo: this.addressObj?.addr2,
  //             addressThree: this.addressObj?.addr3,
  //             PIN: this.addressObj?.pinCode,
  //             city: this.addressObj?.dist,
  //             state: this.addressObj?.state,
  //             country: this.addressObj?.country,
  //             addressProofType: this.addressObj?.Type
  //           });
  //           this.getStateCity();
  //           this.nameMatchingAPI();
  //           console.log(this.addressObj)
  //           if (this.addressObj) {
  //             this.isDataNotShow = false;
  //           }
  //           // this.ekycData.emit(this.addressObj);
  //           this.bsModalekyc.hide();

  //         } else {

  //           if (originalResponse.ErrorDesc == 'Invalid OTP value') {
  //             this.displayPopUpComponent.showPopUp(originalResponse.ErrorDesc)
  //           } else {
  //             this.displayPopUpComponent.showPopUp(originalResponse.ErrorDesc)
  //             this.bsModalekyc.hide();
  //           }

  //         }
  //       } else {
  //         // this.createFirstForm()
  //       }
  //     },

  //     error: (err: any) => {
  //       setTimeout(() => {
  //         this.hideLoader(uniqueLoaderId)
  //       }, 2000)
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.serviceFailureMsg,
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //         this.bsModalekyc.hide();
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }

  showLoader(id: string, show: boolean = true) {
    return new Promise((resolve) => {
      const domBody = document.getElementsByTagName("body");

      // MAIN DIV
      const loaderDiv = document.createElement("div");
      loaderDiv.className = "loader";
      loaderDiv.id = id;
      loaderDiv.style.display = show ? "flex" : "none";

      // Make loader responsive (added styles)
      loaderDiv.style.position = "fixed";
      loaderDiv.style.top = "0";
      loaderDiv.style.left = "0";
      loaderDiv.style.width = "100vw";
      loaderDiv.style.height = "100vh";
      loaderDiv.style.background = "rgba(0,0,0,0.4)";
      loaderDiv.style.zIndex = "99999";
      loaderDiv.style.flexDirection = "column";
      loaderDiv.style.justifyContent = "center";
      loaderDiv.style.alignItems = "center";

      // ADD SPINNER WRAPPER DIV
      const spinnerWrapper = document.createElement("div");
      spinnerWrapper.style.marginBottom = "15px";

      // Spinner element
      const spinner = document.createElement("div");
      spinner.style.width = "60px";
      spinner.style.height = "60px";
      spinner.style.border = "6px solid #ccc";
      spinner.style.borderTop = "6px solid #2a2076";
      spinner.style.borderRadius = "50%";
      spinner.style.animation = "spinLoader 1s linear infinite";

      spinnerWrapper.appendChild(spinner);
      loaderDiv.appendChild(spinnerWrapper);

      // Add keyframes only once
      if (!document.getElementById("spinLoaderCSS")) {
        const style = document.createElement("style");
        style.id = "spinLoaderCSS";
        style.innerHTML = `
        @keyframes spinLoader {
          to { transform: rotate(360deg); }
        }
      `;
        document.head.appendChild(style);
      }

      // TEXT WRAPPER DIV
      const textWrapper = document.createElement("div");
      textWrapper.style.textAlign = "center";
      textWrapper.style.maxWidth = "90vw";

      const loaderText = document.createElement("p");
      loaderText.textContent =
        "Request is in process please don't exit or press back";
      loaderText.style.margin = "0";
      loaderText.style.color = "#fff";
      loaderText.style.fontSize = "16px";
      loaderText.style.fontWeight = "500";

      textWrapper.appendChild(loaderText);
      loaderDiv.appendChild(textWrapper);

      domBody[0]?.prepend(loaderDiv);

      resolve(loaderDiv);
    });
  }

  hideLoader(id: string) {
    const loaderElement = document.getElementById(id);
    loaderElement?.remove();
  }

  getStateCity = (): void => {
    if (this.addressUpdateForm.getRawValue().PIN?.length != 6) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.enterSixDigitPIN,
      );
      // return false;
    }
    var form = this.addressUpdateForm.controls;
    this.addressUpdateService
      .getStateCity(form.PIN.value)
      .subscribe((response: any) => {
        response = response.getCityState_scrResult;
        if (response == 0) {
          this.displayPopUpComponent.showPopUp(
            "The given pin code is invalid. Kindly approach nearest SBI Life branch executive to submit offline request",
          );
          this.addressUpdateForm.controls.PIN.patchValue("");
        } else {
          response = response?.NewDataSet?.Table[0]
            ? response?.NewDataSet?.Table[0]
            : response?.NewDataSet?.Table;
          if (typeof response) form.city.patchValue(response.CI_NAME);
          form.state.patchValue(response.ST_NAME);
          form.city.disable();
          form.state.disable();
        }
      });
  };

  generateOTPMobile() {
    // this.bsModalMobile.show();

    let strRequest: any = {
      'MOBILE_NO': this.mobileNumber,
      'Action': 'EKYC',
      'REQUESTID': this.addharRestApiDataValidate.REQUESTID
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.GenerateOTP_UpdtAddress, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        // originalResponse = aresponse;
        if (originalResponse) {

          let checkStatus = originalResponse?.Table[0]?.Message
          if (checkStatus == 'OTP Send') {
            this.bsModalMobile.show();
            this.startOtpTimer();
            //add timer
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
          }
        } else {
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  // generateOTPMobile() {
  //   // this.bsModalMobile.show();

  //   let strRequest: any = {
  //     'MOBILE_NO': this.mobileNumber,
  //     'Action': 'EKYC',
  //     'REQUESTID': this.addharRestApiDataValidate.REQUESTID
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.GenerateOTP_UpdtAddress, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       // originalResponse = aresponse;
  //       if (originalResponse) {

  //         let checkStatus = originalResponse?.Table[0]?.Message
  //         if (checkStatus == 'OTP Send') {
  //           this.bsModalMobile.show();
  //           this.startOtpTimer();
  //           //add timer
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //         }
  //       } else {
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }

  resendOtpMobile() {

  }

  validateOTPMobile() {
    let strRequest: any = {
      'MOBILE_NO': this.mobileNumber,
      'otp': this.otpMobile,
      'REQUESTID': this.addharRestApiDataValidate.REQUESTID
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.ValidateOTP_UpdtAddress, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        // originalResponse = aresponse;
        if (originalResponse) {
          let checkStatus = originalResponse?.Table[0]?.Message
          if (checkStatus == 'Success') {
            this.bsModalMobile.hide();
            //navigate to dashboard
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.requestSubmitedtoAdvisor,
              this.routeParamsService.redirectToPostLoginHome,
            );
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
          }

        } else {
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  //  validateOTPMobile() {

  //   let strRequest: any = {
  //     'MOBILE_NO': this.mobileNumber,
  //     'otp': this.otpMobile,
  //     'REQUESTID': this.addharRestApiDataValidate.REQUESTID
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.ValidateOTP_UpdtAddress, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       // originalResponse = aresponse;
  //       if (originalResponse) {
  //         let checkStatus = originalResponse?.Table[0]?.Message
  //         if (checkStatus == 'Success') {
  //           this.bsModalMobile.hide();
  //           //navigate to dashboard
  //           this.displayPopUpComponent.showPopUp(
  //             this.stringConstantService.requestSubmitedtoAdvisor,
  //             this.routeParamsService.redirectToPostLoginHome,
  //           );
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //         }

  //       } else {
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }



  validateOTPAndProceedPostMobile() {
    const otpArray = this.otpInputMobile.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');
    console.log(otp, 'otp')
    if (otp.length < 6 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    } else {
      this.otpErrorMsg = '';
      // this.closeModalManually()
      // this.bsModalMobile.hide();
      // this.validateOTP();
      this.otpMobile = otp;
      // this.validateAndProcced()
      // this.validateOTPMobile()
      this.validateOtpRestApiManual();
      // let checkValidateOtp = this.validateOTP();
      // console.log(checkValidateOtp, "checkValidateOtp")
      // this.displayPopUpComponent.showPopUp(
      //   'Successfully saved'
      // );
      // this.addressUpdateForm.reset()
      // this.resetOtp();
      // Need to add here api call to validate otp

      // let policyData: any = this.PolicyInputWithDob.getData();
      // if (policyData.policyNumber) {
      //   this.isOTPSent = false;
      //   this.isOTPVerified = true;
      //   this.inputData = this.PolicyInputWithDob.getData();
      //   this.inputData.loginType = "pre";
      //   this.isShow = true;
      //   // this.showAutoPayDetails = false;
      //   // this.showAutoDebitSuccess = false;
      // }
    }
  }
  moveToNextMobile(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    if (value && index < this.otpInputMobile.length - 1) {
      const nextInput = this.otpInputMobile.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    if (!value && index > 0) {
      const previousInput = this.otpInputMobile.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  resetOtpMobile() {
    this.otpInputMobile.forEach(input => {
      input.nativeElement.value = '';
    });
    this.otpArray = new Array(6);
    setTimeout(() => {
      // this.otpInputMobile.first?.nativeElement.focus();
    });
  }

  splitAddressByLength(address: string, limit: number = 70): {
    addressOne: string;
    addressTwo: string;
  } {
    if (!address) {
      return { addressOne: '', addressTwo: '' };
    }

    return {
      addressOne: address.substring(0, limit).trim(),
      addressTwo: address.length > limit
        ? address.substring(limit).trim()
        : ''
    };
  }


  onOtpInput(event: any, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input if digit entered
    if (index < this.otpInputekyc.length - 1) {
      this.otpInputekyc.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace → clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace → move to previous box
        const prevInput = this.otpInputekyc.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
    }

    // Prevent non-numeric keys except Backspace, Tab, Arrow keys
    if (
      !/^\d$/.test(event.key) &&
      !['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)
    ) {
      event.preventDefault();
    }
  }

  // Mobile OTP

  onOtpInputMobile(event: any, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits only
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputMobile.length - 1) {
      this.otpInputMobile.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDownMobile(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // Clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Move to previous box
        const prevInput = this.otpInputMobile.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
    }

    // Block non-numeric keys except allowed ones
    if (
      !/^\d$/.test(event.key) &&
      !['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)
    ) {
      event.preventDefault();
    }
  }


  //common generate OTP
  generateOtpRestApiValidation() {

    this.otpMobile = '';
    this.generateOtpRestApi();
  }

  closeModalMobile() {
    this.bsModalMobile.hide();
    this.resetOtpMobile();

  }

  generateOtpRestApi() {
    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj?.mobile,
      'Action': 'Generate OTP Called',
      'Module': 'Address EKYC'
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Common_GenerateOTP, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {

          let checkStatus = originalResponse?.Table[0]?.Message
          if (checkStatus == 'OTP Send') {
            this.commonGetOTPData = originalResponse;
            this.bsModalMobile.show();
            this.startOtpTimer();
            //add timer
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
          }

        } else {
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            err.error.Message
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  //  generateOtpRestApi() {
  //   let strRequest: any = {
  //     'type': this.personalDetailsAdd.type,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj?.mobile,
  //     'Action': 'Generate OTP Called',
  //     'Module': 'Address EKYC'
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Common_GenerateOTP, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {

  //         let checkStatus = originalResponse?.Table[0]?.Message
  //         if (checkStatus == 'OTP Send') {
  //           this.commonGetOTPData = originalResponse;
  //           this.bsModalMobile.show();
  //           this.startOtpTimer();
  //           //add timer
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //         }

  //       } else {
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           err.error.Message
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }

  resendGenerateOtpRestApi() {
    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj?.mobile,
      'Action': 'Generate OTP Called',
      'Module': 'Address EKYC'
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Common_GenerateOTP, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {

          let checkStatus = originalResponse?.Table[0]?.Message
          if (checkStatus == 'OTP Send') {
            this.commonGetOTPData = originalResponse;
            // this.bsModal.show();
            this.resetOtpMobile();
            this.startOtpTimer();
            //add timer
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
            this.closeModalMobile()
          }

        } else {
          this.displayPopUpComponent.showPopUp(
            "Failed to send OTP,Please try again later"
          );
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined || err?.error?.Message == null || err?.error?.Message == '') {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
        }
      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  // resendGenerateOtpRestApi() {
  //   let strRequest: any = {
  //     'type': this.personalDetailsAdd.type,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj?.mobile,
  //     'Action': 'Generate OTP Called',
  //     'Module': 'Address EKYC'
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Common_GenerateOTP, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {

  //         let checkStatus = originalResponse?.Table[0]?.Message
  //         if (checkStatus == 'OTP Send') {
  //           this.commonGetOTPData = originalResponse;
  //           // this.bsModal.show();
  //           this.resetOtpMobile();
  //           this.startOtpTimer();
  //           //add timer
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //           this.closeModalMobile()
  //         }

  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           "Failed to send OTP,Please try again later"
  //         );
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined || err?.error?.Message == null || err?.error?.Message == '') {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //       }
  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }

  validateOtpRestApiManual() {
    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj?.mobile,
      'Action': 'Verify OTP Called',
      'Module': 'Address EKYC',
      'otp': this.otpMobile,
      'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID,
      'ProcessType': this.personalDetailsAdd.type,
      'AddressType': this.personalDetailsAdd.type,

      'Address1': this.addressObj.addr1?.trim(),
      'Address2': this.addressObj.addr2?.trim(),
      'Address3': this.addressObj.addr3?.trim(),
      'pincode': this.addressObj?.pinCode,
      'duration': '',
      'city': this.addressObj?.pinCode,
      'stateCode': this.addressObj?.state ? this.addressObj?.state?.trim() : "",
      'district': this.addressObj?.dist,
      'Country': 'India',
      'source': this.checkINGINIUMandhAdvisor ? 'Ingenium' : 'SmartAdvisor'
    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.Common_ValidateOTP, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {

          let checkStatus = originalResponse?.Table[0]?.Message
          if (checkStatus == 'Success') {
            this.otpErrorMsg = '';
            this.isDataNotShow = true;
            // this.closeModalManually();
            this.closeModalMobile();
            // this.ManualRestApiCall();

            if (this.loginType !== "post") {
              if (this.checkINGINIUMandhAdvisor) {
                // Inginium
                this.displayPopUpComponent.showPopUp(
                  "Request submitted Successfully",
                  this.routeParamsService.redirectToPreLoginHome,
                  false
                );
              } else {
                // Advisor
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.requestSubmitedtoAdvisor,
                  this.routeParamsService.redirectToPreLoginHome,
                  false
                );
              }

            } else {
              if (this.checkINGINIUMandhAdvisor) {
                // Inginium
                this.displayPopUpComponent.showPopUp(
                  "Request submitted Successfully",
                  this.routeParamsService.redirectToPostLoginHome,
                  false
                );
              } else {
                // Advisor
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.requestSubmitedtoAdvisor,
                  this.routeParamsService.redirectToPostLoginHome,
                  false
                );
              }

            }
          } else if (checkStatus.includes('Invalid OTP Enter')) {
            let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
            if (attempt >= 4) {
              this.displayPopUpComponent.showPopUp(
                'Invalid OTP - you have reached maximum attempts.'
              );
              this.otpErrorMsg = '';
              this.closeModalManually();
              this.closeModalMobile();

            } else if (attempt >= 0 && attempt < 4) {
              this.displayPopUpComponent.showPopUp(
                `Invalid OTP.`
              );
            }
          }
          else if (checkStatus.includes('Fail')) {
            this.displayPopUpComponent.showPopUp(
              'Failed to send OTP,Please try after some time'
            );
            this.otpErrorMsg = '';
            this.closeModalManually();
            this.closeModalMobile();
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
            this.otpErrorMsg = '';
            this.closeModalManually()
            this.closeModalMobile()
          }

        } else {
          this.displayPopUpComponent.showPopUp(
            "Failed to send OTP,Please try again later"
          );
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            "Please try after some time"
          );
          this.otpErrorMsg = '';
          this.closeModalManually()
          this.closeModalMobile()
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
          this.otpErrorMsg = '';
          this.closeModalManually()
          this.closeModalMobile()
        }


      },

      complete: () => {
        console.log('complete')
      }
    });

  }
  // validateOtpRestApiManual() {
  //   let strRequest: any = {
  //     'type': this.personalDetailsAdd.type,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj?.mobile,
  //     'Action': 'Verify OTP Called',
  //     'Module': 'Address EKYC',
  //     'otp': this.otpMobile,
  //     'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID,
  //     'ProcessType': this.personalDetailsAdd.type,
  //     'AddressType': this.personalDetailsAdd.type,

  //     'Address1': this.addressObj.addr1?.trim(),
  //     'Address2': this.addressObj.addr2?.trim(),
  //     'Address3': '',
  //     'pincode': this.addressObj?.pinCode,
  //     'duration': '',
  //     'city': this.addressObj?.pinCode,
  //     'stateCode': this.addressObj?.state ? this.addressObj?.state?.trim() : "",
  //     'district': this.addressObj?.dist
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.Common_ValidateOTP, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {

  //         let checkStatus = originalResponse?.Table[0]?.Message
  //         if (checkStatus == 'Success') {
  //           this.otpErrorMsg = '';
  //           this.isDataNotShow = true;
  //           // this.closeModalManually();
  //           this.closeModalMobile();
  //           // this.ManualRestApiCall();

  //           if (this.loginType !== "post") {
  //             if (this.checkINGINIUMandhAdvisor) {
  //               // Advisor
  //               this.displayPopUpComponent.showPopUp(
  //                 this.stringConstantService.requestSubmitedtoAdvisor,
  //                 this.routeParamsService.redirectToPreLoginHome,
  //               );
  //             } else {
  //               // Inginium
  //               this.displayPopUpComponent.showPopUp(
  //                 "Request submitted Successfully",
  //                 this.routeParamsService.redirectToPreLoginHome,
  //               );
  //             }

  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               "Request submitted Successfully",
  //               this.routeParamsService.redirectToPostLoginHome,
  //             );
  //           }
  //         } else if (checkStatus.includes('Invalid OTP Enter')) {
  //           let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
  //           if (attempt >= 4) {
  //             this.displayPopUpComponent.showPopUp(
  //               'Invalid OTP - you have reached maximum attempts.'
  //             );
  //             this.otpErrorMsg = '';
  //             this.closeModalManually();
  //             this.closeModalMobile();

  //           } else if (attempt >= 0 && attempt < 4) {
  //             this.displayPopUpComponent.showPopUp(
  //               `Invalid OTP.`
  //             );
  //           }
  //         }
  //         else if (checkStatus.includes('Fail')) {
  //           this.displayPopUpComponent.showPopUp(
  //             'Failed to send OTP,Please try after some time'
  //           );
  //           this.otpErrorMsg = '';
  //           this.closeModalManually();
  //           this.closeModalMobile();
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //           this.otpErrorMsg = '';
  //           this.closeModalManually()
  //           this.closeModalMobile()
  //         }

  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           "Failed to send OTP,Please try again later"
  //         );
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           "Please try after some time"
  //         );
  //         this.otpErrorMsg = '';
  //         this.closeModalManually()
  //         this.closeModalMobile()
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //         this.otpErrorMsg = '';
  //         this.closeModalManually()
  //         this.closeModalMobile()
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });

  // }

  checkAddressStatus() {
    let strRequest: any = {
      // 'loginby': sessionStorage.getItem('loginBy'),
      'policynumber': this.singlePolicy,
      'customerid': this.customerId,
      'action': 'Address',

    }
    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.CheckAddressBankUpdateStatus, strRequest).pipe(
      finalize(() => {
        this.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateaddharData = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        // let generateaddharData = res.response
        console.log(generateaddharData)
        var aresponse = generateaddharData;
        var originalResponse: any = '';
        originalResponse = JSON.parse(aresponse);
        if (originalResponse) {
          if (originalResponse == 0 || originalResponse == '0') {
            // if (originalResponse) {
            // this.generateOtpRestApi()
            this.generateAadhaarOTP();
          } else {
            if (this.loginType !== "post") {
              this.displayPopUpComponent.showPopUp(
                this.errMsgServiceList.requAlredyPlaced,
                this.routeParamsService.redirectToPreLoginHome,
              );
            } else {
              this.displayPopUpComponent.showPopUp(
                this.errMsgServiceList.requAlredyPlaced,
                this.routeParamsService.redirectToPostLoginHome,
              );
            }

          }

        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
        }
      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });

  }
  // checkAddressStatus() {
  //   let strRequest: any = {
  //     // 'loginby': sessionStorage.getItem('loginBy'),
  //     'policynumber': this.singlePolicy,
  //     'customerid': this.customerId,
  //     'action': 'Address',

  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),

  //     // 👉 Call OTP API AFTER token API succeeds
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.CheckAddressBankUpdateStatus, strRequest)
  //     )
  //     ,
  //     finalize(() => {
  //       this.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateaddharData = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       // let generateaddharData = res.response
  //       console.log(generateaddharData)
  //       var aresponse = generateaddharData;
  //       var originalResponse: any = '';
  //       originalResponse = JSON.parse(aresponse);
  //       if (originalResponse) {
  //         if (originalResponse == 0 || originalResponse == '0') {
  //           // if (originalResponse) {
  //           // this.generateOtpRestApi()
  //           this.generateAadhaarOTP();
  //         } else {
  //           if (this.loginType !== "post") {
  //             this.displayPopUpComponent.showPopUp(
  //               this.errMsgServiceList.requAlredyPlaced,
  //               this.routeParamsService.redirectToPreLoginHome,
  //             );
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               this.errMsgServiceList.requAlredyPlaced,
  //               this.routeParamsService.redirectToPostLoginHome,
  //             );
  //           }

  //         }
  //         // let checkStatus = originalResponse?.Table[0]?.Message
  //         // if (checkStatus == 'Success') {
  //         //   this.otpErrorMsg = '';
  //         //   this.closeModalManually();
  //         //   this.closeModal();
  //         //   this.ManualRestApiCall();
  //         // } else if (checkStatus.includes('Invalid OTP Enter')) {
  //         //   let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
  //         //   if (attempt >= 4) {
  //         //     this.displayPopUpComponent.showPopUp(
  //         //       'Invalid OTP - you have reached maximum attempts.'
  //         //     );
  //         //     this.otpErrorMsg = '';
  //         //     this.closeModalManually();
  //         //     this.closeModal();

  //         //   } else if (attempt >= 0 && attempt < 4) {
  //         //     this.displayPopUpComponent.showPopUp(
  //         //       `Invalid OTP.`
  //         //     );
  //         //   }
  //         // }
  //         // else if (checkStatus.includes('Fail')) {
  //         //   this.displayPopUpComponent.showPopUp(
  //         //     'Failed to send OTP,Please try after some time'
  //         //   );
  //         //   this.otpErrorMsg = '';
  //         //   this.closeModalManually();
  //         //   this.closeModal();
  //         // } else {
  //         //   this.displayPopUpComponent.showPopUp(
  //         //     "Failed to send OTP,Please try again later"
  //         //   );
  //         //   this.otpErrorMsg = '';
  //         //   this.closeModalManually()
  //         //   this.closeModal()
  //         // }

  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //       }
  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });

  // }

  getMaskedMobile(mobile: any) {
    mobile = String(mobile);
    var last4 = mobile.substring(mobile.length - 4);
    var mask = mobile.substring(0, mobile.length - 4).replace(/\d/g, "*");
    return mask + last4;
  }

  getMaskedEmail(email: any) {
    var emailStr = email.split("");
    let finalArr: any[] = [];
    let len = emailStr.indexOf("@");
    emailStr.forEach((item: any, pos: any) => {
      pos >= 1 && pos <= len - 2
        ? finalArr.push("*")
        : finalArr.push(emailStr[pos]);
    });

    return finalArr.join("");
  }

  nameMatchingAPI() {
    let mydate = moment(this.addressObj.dob, "DD-MM-YYYY");
    let dob = moment(mydate).format("MM-DD-YYYY");
    this.updatePanService
      .nameMatching(this.customerName, this.addressObj.name)
      .then((matchingResponse: any) => {
        matchingResponse = JSON.parse(matchingResponse);
        console.log(matchingResponse, 'matchingResponse')
        if (
          (parseInt(matchingResponse.Output) >= 40 &&
            this.customerDob == dob) ||
          parseInt(matchingResponse.Output) >= 90
        ) {
          this.checkINGINIUMandhAdvisor = true;
          //addressUpdateThroughINGINIUM

        } else {
          this.checkINGINIUMandhAdvisor = false;
          //addressUpdateThroughAdvisor

        }
      });
  }
}
