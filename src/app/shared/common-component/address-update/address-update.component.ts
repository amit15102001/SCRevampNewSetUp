import { ChangeDetectorRef, Component, QueryList, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { GlobalService } from '../../services/global.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { PersonalUpdateService } from '../../services/personal-update/personal-update.service';
import { FileUploadService } from '../../services/file-upload-Service/file-upload.service';
import { FormControl, FormGroup } from '@angular/forms';
import { UpdatePanService } from '../pan-update/update-pan.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { AadharMaskingService } from '../../services/aadhar_masking/aadhar-masking.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { FileProcessingService } from '../../services/file-processing/file-processing.service';
import { AddressUpdateService } from './address-update.service';
import { KycPdfService } from './PDF/kyc-pdf.service';
import { Observable, finalize, map, startWith, switchMap, tap } from 'rxjs';
import moment from 'moment';
import { AddressModal } from './address-modal';

import { ApiServiceService } from '../../services/api-service/api-service.service';
import { Modal } from 'bootstrap';
import { signal } from '@angular/core';
import { ENDPOINTS } from '../../utils/endpoints';
import { CryptoService } from '../../services/cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';
import { DoubleActionPopupComponent } from '../../global-component/double-action-popup/double-action-popup.component';
import { DghData } from '../online-revival/online-revival-declaration/dgh-data';

@Component({
  selector: 'app-address-update',
  standalone: false,
  templateUrl: './address-update.component.html',
  styleUrl: './address-update.component.scss',
})
export class AddressUpdateComponent implements OnInit, AfterViewInit {
  // @ViewChild('otpModal') otpModal!: ElementRef;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;

  @ViewChild('otpModal123') otpModal!: ElementRef;
  // @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  policyType: any = "PolicyData";
  @Output() onshowEycAddress = new EventEmitter<boolean>();
  private bsModal!: Modal;
  inputData: { custMobile: any; custEmail: any; customerId: any; customerName: string; currentPAN: string; PolicyNumber: any; loginType: string; dob: any; };
  otpArray = new Array(6);
  otpErrorMsg: string = "";
  showEkycForm: boolean = false;
  showCkcycForm: boolean = false;
  declarationTxt1 =
    "I hereby give my consent to the Company to consider the data";
  declarationTxt2 =
    "data furnished specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.";
  // cb_delaration: boolean = true;
  isShowDeclaration = false;
  //timer & disable
  // timer = 30;
  intervalId: any;
  // isResendDisabled = true;
  timer = signal(30);
  isResendDisabled = signal(true);
  onClickcr() {
    this.onshowEycAddress.emit(true);
  }
  onClickpr() {
    this.onshowEycAddress.emit(true);
  }

  @ViewChild("generateOTPBtn") generateOTPBtn: HTMLElement;
  // @ViewChild(OtpTimerComponent) otpTimerComponent: OtpTimerComponent;
  // @ViewChild(OtpInputComponent) otpInputComponent: OtpInputComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;


  @Input() addressObj: any;
  @Input() loginType: any;
  @Input() holderPersonalDetails: any;
  @Input() personalData: any
  isReadOnly = false;
  holderInfo: any;
  isShowAddDetails = false;
  kycMode = "EKYC";
  kycRecord: any;
  customerName: any;
  customerDob: any;
  isOTPSent = false;
  isOTPVerified = false;
  addressTYPE: any;
  addressTypeToUpdate = "";
  // documentsList: any[3] = [];
  // docFileName: any[3] = [];
  NoOfDur = "5";
  // displayDoc = [true, false, false];
  holderMobileNo: any;
  addressOne: any;
  addressTwo: any;
  addressThree: any;
  Pin: any;
  countryList: any;
  country_details: any;
  isOtpValidate: boolean = true;
  addressProofList = [
    "Select",
    "Passport",
    "Driving License",
    "Voter s Identity Card",
    "Aadhaar Card No",
    "Aadhaar VID No",
    "Aadhaar eKYC ref. No",
    "Job Card Issued by NREGA",
    "Letter issued by National Population Register",
  ];

  disableDropdown: boolean = true;
  sortedOptions: any;
  personalDetailsAdd: any;
  isCountryListed: boolean;
  isReuploadDoc: boolean = false;
  otpValue: any
  loginTypeBy: any;
  commonGetOTPData: any;
  // fileAddress: File
  // fileAddress: (File | null)[] = [];
  customerMobileEmailObj: any = {
    mobile: '',
    email: ''
  }

  singlePolicy: any;
  customerId: any;
  loginBy: any;
  // documentsList: any[] = [null, null, null];
  // docFileName: string[] = ["", "", ""];
  // displayDoc: boolean[] = [true, false, false];
  // fileAddress: (File | null)[] = [null, null, null];
  documentsList: any[] = [];
  docFileName: string[] = [];
  fileAddress: (File | null)[] = [];
  @ViewChildren('addressFileInput')
  addressFileInputs!: QueryList<ElementRef<HTMLInputElement>>;
  dghData: DghData = new DghData();
  // get selectedKycMode() {
  //   return this.addressUpdateForm.get('kycMode')?.value;
  // }
  trackByIndex(index: number): number {
    return index;
  }
  constructor(
    private globalService: GlobalService,
    private sessionStorageService: SessionStorageService,
    private stringConstantService: StringConstantService,
    private personalUpdateService: PersonalUpdateService,
    private fileUploadService: FileUploadService,
    public addressUpdateService: AddressUpdateService,
    private fileProcessService: FileProcessingService,
    private otpVerificationService: OtpVerificationService,
    private aadharMaskingService: AadharMaskingService,
    public validationService: ValidationService,
    private routeParamsService: RouteParamsService,
    private kycPdfService: KycPdfService,
    private updatePanService: UpdatePanService,
    private cdr: ChangeDetectorRef,
    private apiservice: ApiServiceService,
    private errMsgServiceList: StringConstantService,
    private Router: Router,
    private cs: CryptoService,
    public apiService: ApiServiceService,
  ) { }
  ngAfterViewInit() {
    // this.bsModal = new Modal(this.otpModal.nativeElement);
    this.bsModal = new Modal(this.otpModal.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });
  }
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
    addressProofType: new FormControl("Select"),
    addressDocument: new FormControl(),
    OTP: new FormControl(""),
    cb_delaration: new FormControl(true),
  });

  countries: { Country_Name: string; Country_Code: string }[] = [];
  filteredCountries: Observable<
    { Country_Name: string; Country_Code: string }[]
  >;
  isNriUser: boolean = false;
  addNewRow() {
    if (this.documentsList.length < 3) {
      setTimeout(() => {
        this.documentsList.push(null);
        this.docFileName.push("");
        this.fileAddress.push(null);
      }, 0);
    }
  }

  ngOnInit(): void {
    this.addNewRow();
    console.log(this.loginType, 'this.loginType')
    console.log(this.loginType)
    console.log(this.holderPersonalDetails)
    console.log(this.personalData)
    if (this.loginType !== "post") {
      this.loginBy = this.personalData.loginBy;
      this.singlePolicy = this.holderPersonalDetails.POLICYNUMBER;
      this.customerId = this.holderPersonalDetails.CUSTOMER_ID
      this.customerMobileEmailObj.mobile = this.personalData.customerMobile;
      this.customerMobileEmailObj.email = this.personalData.customerEmail;
      console.log('open');
      console.log(this.loginBy);
      console.log(this.singlePolicy);
      console.log(this.customerId);
      console.log(this.customerMobileEmailObj.mobile);
      console.log(this.customerMobileEmailObj.email);
    } else {
      this.loginBy = sessionStorage.getItem('loginBy');
      this.singlePolicy = this.sessionStorageService.getSinglePolicyNo();
      this.customerId = this.sessionStorageService.getCustomerId() == "" ? this.holderPersonalDetails.CUSTOMER_ID : this.sessionStorageService.getCustomerId()
      this.customerMobileEmailObj.mobile = this.sessionStorageService.getCustomerMobile();
      this.customerMobileEmailObj.email = this.sessionStorageService.getCustomerEmail();
      console.log('post');
      console.log(this.loginBy);
      console.log(this.singlePolicy);
      console.log(this.customerId);
      console.log(this.customerMobileEmailObj.mobile);
      console.log(this.customerMobileEmailObj.email);
    }
    //this.loginTypeBy = this.sessionStorageService.getItem('mode') // implemeny login ny
    // this.customerMobileEmailObj.mobile = this.sessionStorageService.getCustomerMobile();
    // this.customerMobileEmailObj.email = this.sessionStorageService.getCustomerEmail();
    this.addressUpdateForm.patchValue({ kycMode: 'EKYC' });
    this.personalDetailsAdd = this.sessionStorageService.getAddressToUpdate();
    this.personalDetailsAdd = JSON.parse(this.personalDetailsAdd);
    if (
      (this.addressObj?.nriFlag == 1 && this.addressObj?.addrType == "02") ||
      (this.personalDetailsAdd.nriFlag == 1 &&
        this.personalDetailsAdd.type == "corresponsdenceAddress")
    ) {
      this.addressUpdateForm.patchValue({ kycMode: 'Offline' });
      this.kycMode = "Offline";
      this.addressProofList = ["Upload Address Proof Document"];
      this.addressUpdateForm.controls.addressProofType.patchValue(
        this.addressProofList[0],
      );
      this.isNriUser = true;
      this.addressUpdateForm.controls.addressProofType.disable();
    }

    this.disableDropdown =
      (this.addressObj?.nriFlag == 1 && this.addressObj?.addrType == "02") ||
      (this.personalDetailsAdd.nriFlag == 1 &&
        this.personalDetailsAdd.type == "correspondenceAddress");

    // this.addressTYPE = this.addressObj?.addrType;
    // if (this.kycMode == "EKYC") {
    //   this.isShowAddDetails = false;
    // }

    this.countries = this.dghData.countryList_u;
    this.filteredCountries =
      this.addressUpdateForm.controls.country.valueChanges.pipe(
        startWith(""),
        map((value: any) => this.filterCountries(value)),
      );
    console.log(this.countries, 'countries')
    // if (this.disableDropdown) {
    //   this.kycMode = "Offline";
    //   this.isShowAddDetails = true;
    //   // this.setKycMode('EKYC')
    //   this.displayAddress();
    // }
    if (this.loginType !== "post") {
      this.customerName =
        this.holderPersonalDetails.HOLDER_FIRSTNAME +
        " " +
        this.holderPersonalDetails.HOLDER_LASTNAME;
      this.customerDob = this.holderPersonalDetails.HOLDERPERSONDOB;
      this.holderMobileNo = this.holderPersonalDetails.HOLDER_MOBILE;
    } else {
      this.customerName = this.sessionStorageService.getHolderName();
      this.customerDob = this.sessionStorageService.getCustomerDOB();
      this.holderMobileNo = this.sessionStorageService.getCustomerMobile();
    }
    // this.addressUpdateForm.controls.kycMode.patchValue(
    //   this.disableDropdown ? "Offline" : "EKYC",
    // );
    // this.disableDropdown
    //   ? this.addressUpdateForm.controls.kycMode.disable()
    //   : this.addressUpdateForm.controls.kycMode.enable();

    this.addressUpdateForm.controls.kycMode.valueChanges.subscribe(
      (value: any) => {
        this.resetData();
        this.kycMode = value;
        this.enableForm();
        if (this.kycMode == "CKYC") {
          this.isReadOnly = true;
          this.isShowAddDetails = false;
        } else if (this.kycMode == "EKYC") {
          this.isShowAddDetails = false;
          this.isReadOnly = true;
        } else if (this.kycMode == "Offline") {
          if (
            !((this.addressObj?.nriFlag == 1 && this.addressObj?.addrType == "02") ||
              (this.personalDetailsAdd.nriFlag == 1 &&
                this.personalDetailsAdd.type == "corresponsdenceAddress"))
          ) {
            this.doubleActionPopupComponent.popUpMsgg =
              "We recommend to use EKYC option to change address immediately, else process may take 48 Hrs to update";
            this.doubleActionPopupComponent.action1 = "Proceed with EKYC";
            this.doubleActionPopupComponent.action2 = "Cancel";
            this.doubleActionPopupComponent.show = true;
            this.isShowAddDetails = true;
            this.displayAddress();
          }
        }
      },
    );
    console.log(this.kycMode, 'kycMode')
  }

  filterCountries(value: string): any[] {
    const filterValue = value.toLowerCase();
    return this.countries
      .filter((country) =>
        country.Country_Name.toLowerCase().includes(filterValue),
      )
      .filter((country) => country.Country_Name !== "India") // Exclude India
      .sort((a, b) => a.Country_Name.localeCompare(b.Country_Name)); // Sort alphabetically
  }

  // get Offline details
  displayAddress = (addressObj?: any) => {
    console.log(this.addressObj)
    if (addressObj == "") {
      this.resetData();
      this.showEkycForm = false;
      this.showCkcycForm = false;
    }

    else {
      if (this.kycMode !== "Offline") {
        let addressType = this.addressObj?.addrType;
        this.addressObj = addressObj;
        this.addressObj.addrType = addressType;
        this.addressUpdateForm.patchValue({
          mobileNumber: this.addressObj.mobile,
          addressOne: this.addressObj.addr1,
          addressTwo: this.addressObj.addr2,
          addressThree: this.addressObj.addr3,
          PIN: this.addressObj.pinCode,
        });
        this.getStateCity();
        if (this.kycMode == "EKYC") {
          this.showEkycForm = true;
        }
        if (this.kycMode == "CKYC") {
          this.showCkcycForm = true;
        }
      }
      this.isShowAddDetails = true;
    }
  };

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

  onBrowseAddressProof = (input: any, index: number) => {
    if (!input?.target?.files || input.target.files.length === 0) {
      this.documentsList[index] = null;
      this.docFileName[index] = "";
      // this.displayDoc[index] = false;
      this.fileAddress[index] = null;
      // reset input value to allow reselecting same file
      input.target.value = "";
      return;
    }
    if (
      this.addressUpdateForm.controls.addressProofType.disabled &&
      this.isReuploadDoc
    ) {
      return;
    }
    var file = input.dataTransfer
      ? input.dataTransfer.files[0]
      : input.target.files[0];
    // Check file size (1MB = 1048576 bytes)
    if (file.size > 1048576) {
      this.displayPopUpComponent.showPopUp("File size should not exceed 1 MB");
      this.documentsList[index] = null;
      this.docFileName[index] = "";
      // this.displayDoc[index] = false;
      this.fileAddress[index] = null;

      // Clear the input element
      if (input.target) {
        input.target.value = "";
      }

      return;
    }
    if (file) {
      if (
        this.fileProcessService.isImageFileByFileType(file) ||
        this.fileProcessService.isPDFFile(file)
      ) {
        if (this.fileProcessService.isImageFileByFileType(file)) {
          //Image
          this.fileProcessService
            .compressFile(file)
            .then((compressedBase64: any) => {
              this.documentsList[index] = compressedBase64;
            })
            .catch((err) => {
              this.fileProcessService.getBase64(file).then((base64: any) => {
                this.documentsList[index] = base64;
              });
            });
        } else {
          //PDF
          if (this.fileProcessService.validateFileSize(document)) {
            this.fileProcessService.getBase64(file).then((base64: any) => {
              this.documentsList[index] = base64;
            });
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.fileSizeExceededErr,
            );
            return;
          }
        }
        this.docFileName[index] = file.name;
        // this.displayDoc[index + 1] = true;
        // this.fileAddress = file;
        this.fileAddress[index] = file;
        console.log(this.fileAddress)
        //  if (index === this.documentsList.length - 1) {
        //     this.addNewRow();
        //   }
        // });
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.fileTypeAllowedMsg,
        );
        this.documentsList[index] = null;
        this.docFileName[index] = "";
        // this.displayDoc[index] = false;
        this.fileAddress[index] = null;
        // Clear the input element
        if (input.target) {
          input.target.value = "";
        }
        return;
      }
    } else {
      this.displayPopUpComponent.showPopUp(this.stringConstantService.selctDoc);
      this.documentsList[index] = null;
      this.docFileName[index] = "";
      // this.displayDoc[index] = false;
      this.fileAddress[index] = null;
    }
  };

  removeDoc(index: number) {
    this.documentsList.splice(index, 1);
    this.docFileName.splice(index, 1);
    this.fileAddress.splice(index, 1);

    // Optional: ensure at least one row exists
    if (this.documentsList.length === 0) {
      // this.addNewRow();
      setTimeout(() => this.addNewRow(), 0);
    }
  }

  // removeDoc = (index: number) => {
  //   console.log(index)
  //   this.docFileName.splice(index, 1);
  //   this.documentsList.splice(index, 1);
  //   this.displayDoc[index] = false;
  //   this.addressUpdateForm.controls.addressDocument.setValue("");
  //   this.fileAddress[index] = null;
  // };

  // removeDoc(index: number): void {
  //   console.log(index)
  //   this.docFileName[index] = "";
  //   this.documentsList[index] = null;
  //   this.displayDoc[index] = false;
  //   this.fileAddress[index] = null;

  //   // Hide this row only if it's NOT the first row
  //   if (index !== 0) {
  //     this.displayDoc[index] = false;
  //   }

  //   // Always ensure first row is visible
  //   if (!this.displayDoc[0]) {
  //     this.displayDoc[0] = true;
  //   }
  //   // input.target.value = "";
  //   // this.addressUpdateForm.controls.addressDocument.setValue("");
  //   const inputEl = this.addressFileInputs?.toArray()[index];
  //   if (inputEl) {
  //     inputEl.nativeElement.value = '';
  //   }
  // }

  private resetIndex(index: number, input?: any): void {
    this.docFileName[index] = "";
    this.documentsList[index] = null;
    // this.displayDoc[index] = false;
    this.fileAddress[index] = null;

    if (input?.target) {
      input.target.value = "";
    }
  }

  validateForm = () => {
    var form = this.addressUpdateForm.getRawValue();
    var formControl = this.addressUpdateForm.controls;
    var showPopUp = this.displayPopUpComponent.showPopUp;
    var serviceList = this.stringConstantService;
    // this.country_details = this.dghData.countryList_u.find(
    //   (item) =>
    //     item.Country_Name === this.addressUpdateForm.getRawValue().country,
    // );

    this.filteredCountries.subscribe((countries) => {
      this.isCountryListed = countries.some(
        (country) => country.Country_Name === form.country,
      );
    });

    if (
      form.kycMode == "Offline" &&
      ((this.addressObj?.nriFlag == 1 && this.addressObj?.addrType == "02") ||
        (this.personalDetailsAdd.nriFlag == 1 &&
          this.personalDetailsAdd.type == "correspondenceAddress"))
    ) {
      if (
        !formControl.addressOne.dirty &&
        !formControl.addressTwo.dirty &&
        !formControl.addressThree.dirty
      ) {
        showPopUp(this.stringConstantService.changeDetailsinOflineAdd);
        return false;
      } else if (form.addressOne == "") {
        showPopUp(serviceList.enterAdd1);
        return false;
      } else if (form.addressTwo == "") {
        showPopUp(serviceList.enterAdd2);
        return false;
      } else if (form.NRIPIN == "") {
        showPopUp(serviceList.enterPIN);
        return false;
      } else if (form.country == "") {
        showPopUp(serviceList.enterCountry);
        return false;
      } else if (!this.isCountryListed) {
        showPopUp(this.stringConstantService.countryCodeNotListed);
        return false;
      } else if (form.addressProofType == "Select") {
        showPopUp(serviceList.selectAddDoc);
        return false;
      }
      if (
        this.documentsList[0] == undefined ||
        this.documentsList[0] == null ||
        this.documentsList[0]?.length == 0
      ) {
        showPopUp(serviceList.browseAddDco);
        return false;
      }
    } else if (form.kycMode == "Offline") {
      if (form.addressProofType == "Select") {
        showPopUp(serviceList.selectAddDoc);
        return false;
      } else if (
        !formControl.addressOne.dirty &&
        !formControl.addressTwo.dirty &&
        !formControl.addressThree.dirty
      ) {
        showPopUp(serviceList.changeDetailsinOflineAdd);
        return false;
      } else if (form.addressOne == "") {
        showPopUp(serviceList.enterAdd1);
        return false;
      } else if (form.PIN == "") {
        showPopUp(serviceList.enterPIN);
        return false;
      }
      //  else if (form.mobileNumber == "") {
      //   showPopUp(serviceList.enterMob);
      //   return false;
      // } else if (form.mobileNumber!.length < 10) {
      //   showPopUp(serviceList.enterValidMob);
      //   return false;
      // }
      if (
        this.documentsList[0] == undefined ||
        this.documentsList[0] == null ||
        this.documentsList[0]?.length == 0
      ) {
        showPopUp(serviceList.browseAddDco);
        return false;
      }
    }

    return true;
  };

  globalOTPGeneration() {
    this.otpVerificationService
      .generateOTPGlobal(
        this.holderMobileNo,
        this.sessionStorageService.getCustomerEmail(),
      )
      .then((result: any) => {
        if (result == 1) {

          this.isOTPSent = true;
          this.isOtpValidate = false;
          // this.otpVerificationService.disableOTPBtn(
          //   this.generateOTPBtn,
          //   this.otpTimerComponent,
          //   "anchor",
          //   this.generateOTP,
          // );
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.getOTPSentMsg(
              this.holderMobileNo,
              this.addressObj.email,
            ),
            (this.isOTPSent = true),
          );
          this.bsModal.show();
          this.startOtpTimer();
        }
        //  this.disableForm();
      })
      .catch(function (err) {
        alert(err);
      });
    return true;
  }

  disableForm() {
    this.addressUpdateForm.controls.addressOne.disable();
    this.addressUpdateForm.controls.addressTwo.disable();
    this.addressUpdateForm.controls.addressThree.disable();
    this.addressUpdateForm.controls.PIN.disable();
    this.addressUpdateForm.controls.state.disable();
    this.addressUpdateForm.controls.city.disable();
    this.addressUpdateForm.controls.country.disable();
    this.addressUpdateForm.controls.NRIPIN.disable();
    this.addressUpdateForm.controls.addressProofType.disable();
    this.addressUpdateForm.controls.addressDocument.disable();
  }

  enableForm() {
    this.addressUpdateForm.controls.addressOne.enable();
    this.addressUpdateForm.controls.addressTwo.enable();
    this.addressUpdateForm.controls.addressThree.enable();
    this.addressUpdateForm.controls.PIN.enable();
    this.addressUpdateForm.controls.state.enable();
    this.addressUpdateForm.controls.city.enable();
    this.addressUpdateForm.controls.country.enable();
    this.addressUpdateForm.controls.NRIPIN.enable();
    this.docFileName = [];
  }

  generateOTPAdd() {

    const errorMsg = this.validationMsg();
    if (errorMsg) {
      this.displayPopUpComponent.showPopUp(
        errorMsg
      )
      return;
    }
    this.generateOTP();
  };

  validateOTP = () => {
    var form = this.addressUpdateForm.getRawValue();
    console.log(form)
    var addressOne = form.addressOne;
    var addressTwo = form.addressTwo;
    var addressThree = form.addressThree;
    var PIN = form.PIN!;
    var addressType = this.addressObj?.addrType;
    //added by Rk
    //var mobileNumber = '9702257022'

    // if (!this.validateForm()) return false;

    // if (this.otpInputComponent.otp.value! == "") {
    //   this.displayPopUpComponent.showPopUp(this.stringConstantService.enterOTP);
    //   return false;
    // }
    this.otpVerificationService
      .validateOTPGlobal(this.holderMobileNo, this.otpValue)
      .then((result) => {

        if (result == 1) {
          this.isOTPSent = false;
          this.isOTPVerified = true;

          var policyNumber = this.singlePolicy;
          if (policyNumber == undefined || policyNumber == null) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.technicalFailureMsg,
            );
            return false;
          }
          this.personalUpdateService
            .getCustomerDetailsParivartanCommon(
              policyNumber,
              this.addressObj?.dob,
              this.loginType,
            )
            .then((result: any): void => {
              if (result) {
                var branchCode = result[0].BRCOD;
                if (this.kycMode == "CKYC" || this.kycMode == "EKYC") {
                  var docTypeSelected = this.addressObj.Type;
                  var fileExt = "pdf";
                  var fileName = `${policyNumber}_${this.globalService.getFileAbbreviation(
                    docTypeSelected,
                  )}_01.${fileExt}`;

                  if (docTypeSelected == "A") {
                    docTypeSelected = "Passport";
                  } else if (docTypeSelected == "D") {
                    docTypeSelected = "Driving License";
                  } else if (docTypeSelected == "C") {
                    docTypeSelected = "Pan Card";
                  } else if (docTypeSelected == "E") {
                    docTypeSelected = "Aadhaar Card";
                  } else if (docTypeSelected == "B") {
                    docTypeSelected = "Voter s Identity Card";
                  }

                  if (this.kycMode == "CKYC") {
                    this.kycRecord = new AddressModal(
                      this.addressObj.photo,
                      this.addressObj.name,
                      this.addressObj.gender,
                      this.addressObj.dob,
                      this.addressObj.fatherName,
                      this.addressObj.motherName,
                      docTypeSelected,
                      this.addressObj.mobile,
                      this.addressObj.email,
                      this.addressObj.edtIDNumber,
                      this.addressObj.addPR1,
                      this.addressObj.addPR2,
                      this.addressObj.addPR3,
                      this.addressObj.cityPR,
                      this.addressObj.distPR,
                      this.addressObj.statePR,
                      this.addressObj.countryPR,
                      this.addressObj.pinPR,
                      this.addressObj.addCO1,
                      this.addressObj.addCO2,
                      this.addressObj.addCO3,
                      this.addressObj.cityCO,
                      this.addressObj.distCO,
                      this.addressObj.stateCO,
                      this.addressObj.countryCO,
                      this.addressObj.pinCO,
                    );
                  } else {

                    var fName = this.addressObj.name.split(" ");
                    this.kycRecord = new AddressModal(
                      this.addressObj.photo,
                      this.addressObj.name,
                      this.addressObj.gender,
                      // this.holderInfo.KYCDetails.dob,
                      this.addressObj.dob,
                      fName[1],
                      "",
                      this.addressObj.Type,
                      this.addressObj.mobile,
                      "",
                      this.addressObj.edtIDNumber,
                      this.addressObj.addr1,
                      this.addressObj.addr2,
                      this.addressObj.addr3,
                      this.addressUpdateForm.getRawValue().city
                        ? this.addressUpdateForm.getRawValue().city?.toString()
                        : "",
                      this.addressObj.dist,
                      this.addressObj.state,
                      this.addressObj.country,
                      this.addressObj.pinCode,
                      this.addressObj.addr1,
                      this.addressObj.addr2,
                      this.addressObj.addr3,
                      "",
                      "",
                      "",
                      "",
                      this.addressObj.pincode,
                    );
                  }
                  if (this.addressObj.aadharBase64) {
                    this.documentsList = this.addressObj.aadharBase64;
                    this.uploadAndProceed(
                      this.documentsList,
                      fileName,
                      policyNumber,
                      fileExt,
                      docTypeSelected,
                      addressOne,
                      addressTwo,
                      addressThree,
                      PIN,
                      "",
                      "C",
                      addressType,
                      branchCode,
                      "",
                    );
                  } else {
                    this.kycPdfService
                      .generateKYCPdf(this.kycRecord, this.kycMode)
                      .then((response: any) => {
                        this.documentsList = response;
                        this.uploadAndProceed(
                          this.documentsList,
                          fileName,
                          policyNumber,
                          fileExt,
                          docTypeSelected,
                          addressOne,
                          addressTwo,
                          addressThree,
                          PIN,
                          "",
                          "C",
                          addressType,
                          branchCode,
                          "",
                        );
                      });
                  }
                  // return true;
                } else {
                  docTypeSelected =
                    this.addressUpdateForm.controls.addressProofType.value;
                  for (
                    let index = 0;
                    index < Object.keys(this.documentsList).length;
                    index++
                  ) {
                    this.fileProcessService
                      .getFileExtension(this.docFileName[index])
                      .then((fileExt: any) => {
                        var fileName = `${policyNumber}_${this.globalService.getFileAbbreviation(
                          docTypeSelected,
                        )}_01.${fileExt}`;
                        var isAadhar = docTypeSelected!
                          .toLowerCase()
                          .includes("aadhaar")
                          ? true
                          : false;

                        if (isAadhar) {
                          const adharObject = {
                            inputdocument: this.documentsList[index],
                            fileextension: fileExt,
                            filename: fileName,
                            txnid: "12345",
                            module_name: "MCONNECT",
                            image_path: "",
                            Product_name: "",
                            sanName: "",
                          };

                          this.aadharMaskingService
                            .getMaskedAdhar(
                              JSON.stringify(adharObject),
                              policyNumber,
                            )
                            .then((maskedResponse: any) => {
                              if (maskedResponse) {
                                maskedResponse = JSON.parse(maskedResponse);
                                maskedResponse = JSON.parse(
                                  maskedResponse.Output,
                                );
                              } else {
                                this.displayPopUpComponent.showPopUp(
                                  this.stringConstantService
                                    .technicalFailureMsg,
                                );
                              }
                              var docType = maskedResponse.doctype;
                              maskedResponse = maskedResponse.outputdocument;

                              if (maskedResponse != 0 && docType == "Aadhaar") {
                                // inputs[0] = maskedResponse;
                                this.uploadAndProceed(
                                  maskedResponse,
                                  fileName,
                                  policyNumber,
                                  fileExt,
                                  docTypeSelected,
                                  addressOne,
                                  addressTwo,
                                  addressThree,
                                  PIN,
                                  "",
                                  "C",
                                  addressType,
                                  branchCode,
                                  index,
                                );
                              } else {
                                this.isOTPVerified = false;
                                this.isOTPSent = false;
                                this.displayPopUpComponent.showPopUp(
                                  this.globalService.uploadValidAadharDoc,
                                );
                                // this.generateOTP()
                                // this.otpVerificationService.enableOTPBtn(
                                //   this.generateOTPBtn,
                                //   this.otpTimerComponent,
                                //   "anchor",
                                //   this.generateOTP,
                                // );
                                return false;
                              }
                              return true;
                            });
                          return true;
                        } else {
                          this.uploadAndProceed(
                            this.documentsList[index],
                            fileName,
                            policyNumber,
                            fileExt,
                            docTypeSelected,
                            addressOne,
                            addressTwo,
                            addressThree,
                            PIN,
                            "",
                            "C",
                            addressType,
                            branchCode,
                            index,
                          );
                          return true;
                        }
                      });
                  }
                }
              } else {
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.technicalFailureMsg,
                );
              }
            });
          return true;
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.otpVerificationFailed,
          );
          return false;
        }
      })
      .catch((err) => {
        alert(err);
      });
    return true;
  };

  uploadAndProceed = (
    base64: any,
    fileName: any,
    policyNumber: any,
    fileExt: any,
    docTypeSelected: any,
    addressOne: any,
    addressTwo: any,
    addressThree: any,
    PIN: any,
    NoOfDur: any,
    type: any,
    addressTypeToUpdate: any,
    branchCode: any,
    docIndex: any,
  ) => {
    if (fileName.toLowerCase().includes("jfif")) {
      fileName = fileName.split(".")[0] + ".jpeg";
      fileExt = ".jpeg";
    }
    let custId =
      this.sessionStorageService.getCustomerId() == ""
        ? this.holderPersonalDetails.CUSTOMER_ID
        : this.sessionStorageService.getCustomerId();
    this.fileUploadService
      // .uploadFilePayoutService(base64, fileName, policyNumber, fileExt, "open")
      .uploadFilePayoutService(base64, fileName, policyNumber, custId, this.holderMobileNo, fileExt, "open", moment(this.customerDob, "MM-DD-YYYY").format("DD-MMM-YYYY"),)
      .then((data: any) => {
        if (data == "1") {
          let custId =
            this.sessionStorageService.getCustomerId() == ""
              ? this.holderPersonalDetails.CUSTOMER_ID
              : this.sessionStorageService.getCustomerId();
          const customerDetails =
            this.sessionStorageService.getCustomerDetails();
          let currentPAN = customerDetails?.HOLDERPANNUMBER;

          if (
            docIndex == Object.keys(this.documentsList).length - 1 ||
            this.kycMode == "CKYC" ||
            this.kycMode == "EKYC"
          ) {
            if (
              (this.addressObj.Type == "C" &&
                currentPAN == this.addressObj.edtIDNumber) ||
              (this.kycMode == "EKYC" &&
                currentPAN == this.addressObj.edtIDNumber)
            ) {
              this.addressUpdateThroughINGINIUM(
                addressOne,
                addressTwo,
                addressThree,
                PIN,
                custId,
                type,
                policyNumber,
              );
            } else {
              if (this.kycMode == "EKYC") {
                let mydate = moment(this.addressObj.dob, "DD-MM-YYYY");
                let dob = moment(mydate).format("MM-DD-YYYY");
                this.updatePanService
                  .nameMatching(this.customerName, this.addressObj.name)
                  .then((matchingResponse: any) => {
                    matchingResponse = JSON.parse(matchingResponse);
                    if (
                      (parseInt(matchingResponse.Output) >= 40 &&
                        this.customerDob == dob) ||
                      parseInt(matchingResponse.Output) >= 90
                    ) {
                      this.addressUpdateThroughINGINIUM(
                        addressOne,
                        addressTwo,
                        addressThree,
                        PIN,
                        custId,
                        type,
                        policyNumber,
                      );
                    } else {
                      this.addressUpdateThroughAdvisor(
                        custId,
                        addressOne,
                        addressTwo,
                        addressThree,
                        PIN,
                        type,
                        addressTypeToUpdate,
                        branchCode,
                        policyNumber,
                      );
                    }
                  });
              } else {
                this.addressUpdateThroughAdvisor(
                  custId,
                  addressOne,
                  addressTwo,
                  addressThree,
                  PIN,
                  type,
                  addressTypeToUpdate,
                  branchCode,
                  policyNumber,
                );
              }
            }
          }
        } else if (data == "0") {
          this.isOTPVerified = false;
          this.isOTPSent = false;
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.failedUploadDoc,
          );

          this.isOtpValidate = true;
          this.isReuploadDoc = false;
          this.addressUpdateForm.controls.addressDocument.enable();
        }
      })
      .catch((e: any) => {
        console.log(e);
        this.isOTPVerified = false;
        this.isOTPSent = false;
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.failedUploadDoc,
        );
      });
  };



  firstAction() {
    this.setKycMode('EKYC');
    // this.addressUpdateForm.controls.kycMode.patchValue("EKYC");
    this.isShowAddDetails = false;
    this.showEkycForm = false;
    this.resetData()
    // this.cdr.detectChanges();
  }

  secondAction() {
    this.doubleActionPopupComponent.show = false;
    this.displayAddress();
    this.isShowAddDetails = true;
  }

  addressUpdateThroughINGINIUM(
    addressOne: any,
    addressTwo: any,
    addressThree: any,
    PIN: any,
    custId: any,
    type: any,
    policyNumber: any,
  ) {
    let updateAdd = {
      policyNo: policyNumber,
      addressOne: addressOne,
      addressTwo: addressTwo,
      addressThree: addressThree,
      PIN: PIN,
      custId: custId,
      NoOfDur: this.NoOfDur,
      type: type,
      addressType: this.addressObj?.addrType ? this.addressObj?.addrType : "02",
    };
    this.addressUpdateService.updateAddress(updateAdd).then((response) => {
      if (response != "0" && response != "01") {
        if (
          response ==
          "An address record already exists for address type and date entered."
        ) {
          this.displayPopUpComponent.showPopUp(
            "An address record already exists for address type and date entered.",
            this.routeParamsService.redirectToPostLoginHome,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            "Request submitted Successfully",
            this.routeParamsService.redirectToPostLoginHome,
          );
          this.addressUpdateService
            .SendeKYCSuccessonSMS(
              this.holderInfo.edtIDNumber,
              this.holderInfo.KYCDetails.responseCode,
              this.holderMobileNo,
              this.loginType,
            )
            .then((response) => {
              this.displayPopUpComponent.showPopUp(response);
            });
        }
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.serviceFailureMsg,
          this.routeParamsService.redirectToPostLoginHome,
        );
      }
    });
  }

  addressUpdateThroughAdvisor(
    custId: any,
    addressOne: any,
    addressTwo: any,
    addressThree: any,
    PIN: any,
    type: any,
    addressTypeToUpdate: any,
    branchCode: any,
    policyNumber: any,
  ) {
    var xmlStr = this.personalUpdateService.generateBankServiceXML(
      custId,
      addressOne,
      addressTwo,
      addressThree,
      PIN,
      this.NoOfDur,
      type,
      addressTypeToUpdate,
      "",
      "",
      "",
      "",
      "",
      "Address Update",
      branchCode,
      "Open",
      policyNumber,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      this.kycMode,
      this.addressObj?.nriFlag,
      this.country_details?.Country_Name,
      this.country_details?.Country_Code,
      "",
      "",
      "",
    );
    this.personalUpdateService
      .saveRequest_scCommon(
        this.globalService.escapeInputHTML(xmlStr),
        "Address_Update",
        this.sessionStorageService.getCustomerId(),
        // policyNumber,
      )
      .then((result: any) => {
        this.routeParamsService.loginType = this.loginType;
        if (result == 1) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.requestSubmitedtoAdvisor,
            this.routeParamsService.redirectToPostLoginHome,
          );
        } else if (result == 2) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.requAlredyPlaced,
            this.routeParamsService.redirectToPostLoginHome,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg,
            this.routeParamsService.redirectToPostLoginHome,
          );
        }
      });
  }

  resetData() {
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.isShowAddDetails = false;
    this.addressUpdateForm.patchValue({
      mobileNumber: "",
      addressOne: "",
      addressTwo: "",
      addressThree: "",
      PIN: "",
      city: "",
      state: "",
      addressProofType: "Select",
      OTP: "",
    });
  }

  displayErrormsg(msg: any) {
    this.displayPopUpComponent.showPopUp(msg);
  }

  // setKycMode(mode: string) {
  //   this.addressUpdateForm.get('kycMode')?.setValue(mode);
  // }



  setKycMode(mode: string) {
    this.addressUpdateForm.patchValue({ kycMode: mode });
    console.log(mode, 'mode')
    // if(mode == 'EKYC'){
    //   this.showEkycForm = false;
    // }
    // if(mode == 'CKYC'){
    //   this.showCkcycForm = false;
    // }
  }

  generateOTP = () => {

    this.otpPopup.openModal({
      logintype: 'post',
      otptype: 'global',
      policynumber: this.loginBy
      // dob: inputs.dob
    });
  }

  generateOTPManual() {

    const policyNumber = this.singlePolicy;
    const dob = this.sessionStorageService.getCustomerDOB();
    console.log(policyNumber)
    console.log(dob)
    console.log(this.loginType)
    // console.log(inputs, 'inputs', this.loginType,)
    if (policyNumber) {
      this.apiservice
        .getUserEmail(
          this.policyType,
          policyNumber,
          this.loginType,
          dob
        )
        .then((response: any) => {
          console.log(response, 'response')
          // this.isSaharaWithoutMobile = false;
          if (
            response?.mobile != undefined &&
            response?.mobile != null &&
            response?.mobile?.trim() != ""
          ) {
            this.inputData = {
              custMobile: response.mobile,
              custEmail: response.data,
              customerId: response.otherData.HOLDERID,
              customerName: "",
              currentPAN: "",
              PolicyNumber: response.otherData.POLICYNUMBER,
              loginType: this.loginType,
              dob: response.otherData.HOLDERPERSONDOB,
            };

            this.otpVerificationService
              .generateOTPGlobal(
                this.inputData.custMobile,
                this.inputData.custEmail
              )
              .then((response) => {
                console.log(response, 'response')
                if (response == 1) {
                  this.isOTPSent = true;
                  this.bsModal.show();
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.getOTPSentMsg(
                  //     this.inputData.custMobile,
                  //     this.inputData.custEmail
                  //   )
                  // );
                  this.isOTPVerified = false;
                  // setTimeout(() => {
                  //   this.otpVerificationService.disableOTPBtn(
                  //     this.generateOTPBtn,
                  //     this.otpTimerComponent,
                  //     "anchor",
                  //     this.onClickGenerateOTP
                  //   );
                  // }, 1000);
                } else {
                  this.isOTPSent = false;
                  this.isOTPVerified = false;
                  // this.displayPopUpComponent.showPopUp(
                  //   this.errMsgServiceList.serviceFailureMsg,
                  //   // this.reloadstate
                  //   this.routerParamsService.redirectToPreLoginHome,
                  // );
                }
              });
          }
          else {
            this.displayPopUpComponent.showPopUp(
              this.errMsgServiceList.validateInputDetailsMsg,

            );

          }

        });
    }
  }

  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  validateOTPAndProceedPost() {
    const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');
    console.log(otp, 'otp')
    if (otp.length < 6 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    } else {
      this.otpValue = otp;

      // this.closeModal();
      this.validateOtpRestApiManual();
      // this.validateOTP();
      // let checkValidateOtp = this.validateOTP();
      // console.log(checkValidateOtp, "checkValidateOtp")

      // this.displayPopUpComponent.showPopUp(
      //   'Successfully saved',
      //   () => this.Router.navigate(['/postLogin/home'])
      // );
      // this.addressUpdateForm.reset()
      // this.resetOtp();


      // this.displayPopUpComponent.showPopUp(
      //   this.stringConstantService.requAlredyPlaced,
      //   this.routeParamsService.redirectToPostLoginHome,
      // );
      // 
      // this.Router.navigate(['/postLogin/home'])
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
  resetOtp() {
    this.otpInputs.forEach(input => {
      input.nativeElement.value = '';
    });
    this.otpArray = new Array(6);
    setTimeout(() => {
      this.otpInputs.first?.nativeElement.focus();
    });
    // this.otpValue = '';
    this.otpErrorMsg = '';
  }

  validationMsg(): string {
    var serviceList = this.stringConstantService;
    const form = this.addressUpdateForm.getRawValue();
    if (this.kycMode === 'Offline') {
      if (!form.addressOne?.trim()) {
        return 'Address Line 1 cannot be empty';
      }

      if (!form.addressTwo?.trim()) {
        return 'Address Line 2 cannot be empty';
      }

      // if (!form.addressThree?.trim()) {
      //   return 'Address Line 3 cannot be empty';
      // }
      //FOR NRI correspondese address users only
      if (
        form.kycMode == "Offline" &&
        ((this.addressObj?.nriFlag == 1 && this.addressObj?.addrType == "02") ||
          (this.personalDetailsAdd.nriFlag == 1 &&
            this.personalDetailsAdd.type == "correspondenceAddress"))
      ) {

        this.filteredCountries.subscribe((countries) => {
          this.isCountryListed = countries.some(
            (country) => country.Country_Name === form.country,
          );
        });

        if (!form.PIN || form.PIN.toString().trim() === '') {
          return 'PIN/ Zip Code cannot be empty';
        } else if (form.country == "") {
          return serviceList.enterCountry;
        } else if (!this.isCountryListed) {
          return this.stringConstantService.countryCodeNotListed;
        }

      }
      //FOR NRI correspondese address users only
      else {
        if (!form.PIN || form.PIN.toString().trim() === '') {
          return 'Pincode cannot be empty';
        }

        if (!form.city?.trim()) {
          return 'City cannot be empty';
        }

        if (!form.state?.trim()) {
          return 'State cannot be empty';
        }
      }
      if (form.addressProofType == 'Select') {
        return 'Please select Address Proof document type';
      }
      // if (!this.docFileName || this.docFileName.length === 0 || !this.docFileName[0]) {
      //   return 'Please upload Address Proof document';
      // }
      if (
        !this.docFileName ||
        this.docFileName.length === 0 ||
        !this.docFileName.some(file => file && file.trim() !== '')
      ) {
        return 'Please upload Address Proof document';
      }

    }
    return '';
  }

  resendOtp() {
    if (this.isResendDisabled()) return;
    console.log('Resending OTP');
    this.startOtpTimer();
  }
  startOtpTimer() {
    this.timer.set(30);
    this.isResendDisabled.set(true);

    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      this.timer.update(v => v - 1);

      if (this.timer() === 0) {
        clearInterval(this.intervalId);
        this.isResendDisabled.set(false);
      }
    }, 1000);
  }
  resendglobalOTPGeneration() {
    if (this.isResendDisabled()) return;
    this.isResendDisabled.set(true);
    this.otpVerificationService
      .generateOTPGlobal(
        this.holderMobileNo,
        this.sessionStorageService.getCustomerEmail(),
      )
      .then((result: any) => {
        if (result == 1) {
          this.startOtpTimer();
          // this.isOTPSent = true;
          this.isOtpValidate = false;
          // this.otpVerificationService.disableOTPBtn(
          //   this.generateOTPBtn,
          //   this.otpTimerComponent,
          //   "anchor",
          //   this.generateOTP,
          // );
          // this.displayPopUpComponent.showPopUp(
          //   this.stringConstantService.getOTPSentMsg(
          //     this.holderMobileNo,
          //     this.addressObj.email,
          //   ),
          //   (this.isOTPSent = true),
          // );
        } else {
          this.isResendDisabled.set(false);
        }

        // this.disableForm();
      })
      .catch(function (err) {
        alert(err);

        // this.isResendDisabled.set(false);
        // .catch(function (err) {
        //   self.isResendDisabled.set(false);
        // });
      });
    return true;
  }

  sanitizeAddressInput(event: any, controlName: keyof typeof this.addressUpdateForm.controls) {
    let value: string = event.target.value;

    // Allow letters, numbers, /, -, single space (no consecutive spaces)
    value = value.replace(/[^a-zA-Z0-9\/\- ]/g, '');  // remove invalid chars
    value = value.replace(/  +/g, ' ');               // remove consecutive spaces

    // Update the form control value
    this.addressUpdateForm.controls[controlName].setValue(value, { emitEvent: false });
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.otpValue = event.otp;
      this.validateOTP();
    } else {
      console.log('OTP validation failed');
    }
  }
  // Loader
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
  // loader

  generateOtpRestApiValidation() {
    const cb_delaration = this.addressUpdateForm.get(
      "cb_delaration"
    )?.value;

    if (!cb_delaration) {
      return this.displayPopUpComponent.showPopUp(
        "Please select the declaration to proceed further"
      )
    }
    // this.bsModal.show();
    const errorMsg = this.validationMsg();
    if (errorMsg) {
      this.displayPopUpComponent.showPopUp(
        errorMsg
      )
      return;
    }
    this.otpValue = '';
    // this.generateOtpRestApi();
    this.checkAddressStatus()
  }
  //working
  // generateOtpRestApi() {

  //   let strRequest: any = {
  //     'type': this.personalDetailsAdd.type,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj.mobile,
  //     'Action': 'Generate OTP Called',
  //     'Module': 'Address Manual'
  //   }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiservice.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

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
  //           this.bsModal.show();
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
  generateOtpRestApi() {

    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj.mobile,
      'Action': 'Generate OTP Called',
      'Module': 'Address Manual'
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
            this.bsModal.show();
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

  resendGenerateOtpRestApi() {
    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj.mobile,
      'Action': 'Generate OTP Called',
      'Module': 'Address Manual'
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
            this.resetOtp();
            this.startOtpTimer();
            //add timer
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
            this.closeModal()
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
  // working code
  // validateOtpRestApiManual() {
  //   const form = this.addressUpdateForm.getRawValue();
  //   let strRequest: any = {
  //     'type': this.personalDetailsAdd.type,
  //     'loginBy': this.loginBy,
  //     'PolicyNo': this.singlePolicy,
  //     'CustomerID': this.customerId,
  //     'EmailID': this.customerMobileEmailObj.email,
  //     'MobileNo': this.customerMobileEmailObj.mobile,
  //     'Action': 'Verify OTP Called',
  //     'Module': 'Address Manual',
  //     'otp': this.otpValue,
  //     'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID,
  //     'ProcessType': this.personalDetailsAdd.type,
  //     'AddressType': this.personalDetailsAdd.type,
  //     'Address1': form.addressOne?.trim(),
  //     'Address2': form.addressTwo?.trim(),
  //     'Address3': form.addressThree?.trim(),
  //     'pincode': form.PIN,
  //     'duration': '',
  //     'city': form.city?.trim(),
  //     'stateCode': form.state?.trim(),
  //     'district': '',
  //     'Country': this.isNriUser? form?.country : 'India'
  //   }
  //   // let strRequest: any = {
  //   //   'type': this.personalDetailsAdd.type,
  //   //   'loginBy': this.loginBy,
  //   //   'PolicyNo': this.singlePolicy,
  //   //   'CustomerID': this.sessionStorageService.getCustomerId() == "" ? this.holderPersonalDetails.CUSTOMER_ID : this.sessionStorageService.getCustomerId(),
  //   //   'EmailID': this.addressObj.email,
  //   //   'MobileNo': this.addressObj.mobile,
  //   //   'Action': 'Verify OTP Called',
  //   //   'Module': 'Address Manual',
  //   //   'otp': this.otpValue,
  //   //   'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID
  //   // }
  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiservice.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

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
  //           this.closeModalManually();
  //           this.closeModal();
  //           this.ManualRestApiCall();
  //         } else if (checkStatus.includes('Invalid OTP Enter')) {
  //           let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
  //           if (attempt >= 4) {
  //             this.displayPopUpComponent.showPopUp(
  //               'Invalid OTP - you have reached maximum attempts.'
  //             );
  //             this.otpErrorMsg = '';
  //             this.closeModalManually();
  //             this.closeModal();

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
  //           this.closeModal();
  //         } else {
  //           this.displayPopUpComponent.showPopUp(
  //             "Failed to send OTP,Please try again later"
  //           );
  //           this.otpErrorMsg = '';
  //           this.closeModalManually()
  //           this.closeModal()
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
  //         this.closeModal()
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //         this.otpErrorMsg = '';
  //         this.closeModalManually()
  //         this.closeModal()
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });

  // }

  validateOtpRestApiManual() {
    const form = this.addressUpdateForm.getRawValue();
    let strRequest: any = {
      'type': this.personalDetailsAdd.type,
      'loginBy': this.loginBy,
      'PolicyNo': this.singlePolicy,
      'CustomerID': this.customerId,
      'EmailID': this.customerMobileEmailObj.email,
      'MobileNo': this.customerMobileEmailObj.mobile,
      'Action': 'Verify OTP Called',
      'Module': 'Address Manual',
      'otp': this.otpValue,
      'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID,
      'ProcessType': this.personalDetailsAdd.type,
      'AddressType': this.personalDetailsAdd.type,
      'Address1': form.addressOne?.trim(),
      'Address2': form.addressTwo?.trim(),
      'Address3': form.addressThree?.trim(),
      'pincode': form.PIN,
      'duration': '',
      'city': (form.city ?? '').trim(),
      'stateCode': (form.state ?? '').trim(),
      'district': '',
      'Country': this.isNriUser ? form?.country : 'India',
      'source': 'SmartAdvisor'
    }
    // let strRequest: any = {
    //   'type': this.personalDetailsAdd.type,
    //   'loginBy': this.loginBy,
    //   'PolicyNo': this.singlePolicy,
    //   'CustomerID': this.sessionStorageService.getCustomerId() == "" ? this.holderPersonalDetails.CUSTOMER_ID : this.sessionStorageService.getCustomerId(),
    //   'EmailID': this.addressObj.email,
    //   'MobileNo': this.addressObj.mobile,
    //   'Action': 'Verify OTP Called',
    //   'Module': 'Address Manual',
    //   'otp': this.otpValue,
    //   'Unique_ID': this.commonGetOTPData?.Table[0]?.Unique_ID
    // }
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
            this.closeModalManually();
            this.closeModal();
            this.ManualRestApiCall();
          } else if (checkStatus.includes('Invalid OTP Enter')) {
            let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
            if (attempt >= 4) {
              this.displayPopUpComponent.showPopUp(
                'Invalid OTP - you have reached maximum attempts.'
              );
              this.otpErrorMsg = '';
              this.closeModalManually();
              this.closeModal();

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
            this.closeModal();
          } else {
            this.displayPopUpComponent.showPopUp(
              "Failed to send OTP,Please try again later"
            );
            this.otpErrorMsg = '';
            this.closeModalManually()
            this.closeModal()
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
          this.closeModal()
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
          this.otpErrorMsg = '';
          this.closeModalManually()
          this.closeModal()
        }


      },

      complete: () => {
        console.log('complete')
      }
    });

  }

  //working api
  // ManualRestApiCall() {
  //   let fileValue = this.addressUpdateForm.controls.addressProofType.value;
  //   console.log(fileValue)
  //   const form = this.addressUpdateForm.getRawValue();
  //   let strRequest: any = {
  //     'loginBy': this.loginBy,
  //     'policyno': this.singlePolicy,
  //     'dob': this.customerDob,
  //     'customerid': this.customerId,
  //     'mobileno': this.customerMobileEmailObj.mobile,
  //     'emailid': this.customerMobileEmailObj.email,
  //     'Address1': form.addressOne?.trim(),
  //     'Address2': form.addressTwo?.trim(),
  //     'Address3': form.addressThree?.trim(),
  //     'Pin': form.PIN,
  //     'City': form.city?.trim(),
  //     'State': form.state?.trim(),
  //     'Module': 'Address Manual',
  //     'Action': 'Update Address Called',
  //     'type': this.personalDetailsAdd.type,
  //     'imagetype': fileValue,
  //     'Country':this.isNriUser? form?.country : 'India'
  //   }


  //   const fd = new FormData();
  //   fd.append('strRequest', this.apiService.encryptDataFormData(strRequest));
  //   // fd.append('file', this.fileAddress);
  //   this.fileAddress.forEach((file, index) => {
  //     if (file) {
  //       fd.append('file', file); // backend usually expects same key
  //       // OR fd.append(`file${index}`, file); if backend expects unique keys
  //     }
  //   });

  //   console.log("strRequest", strRequest)
  //   const uniqueLoaderId = String(Math.random());
  //   this.showLoader(uniqueLoaderId);
  //   this.apiservice.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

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
  //       this.apiService.postForm(ENDPOINTS.POST.UpdateManualAddress, fd)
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
  //           this.resetAddressForm();
  //           if (this.loginType !== "post") {
  //             this.displayPopUpComponent.showPopUp(
  //               this.stringConstantService.requestSubmitedtoAdvisor,
  //               this.routeParamsService.redirectToPreLoginHome,
  //             );
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               this.stringConstantService.requestSubmitedtoAdvisor,
  //               this.routeParamsService.redirectToPostLoginHome,
  //             );
  //           }

  //         }
  //         else {
  //           if (this.loginType !== "post") {
  //             this.displayPopUpComponent.showPopUp(
  //               this.stringConstantService.serviceFailureMsg,
  //               this.routeParamsService.redirectToPreLoginHome,
  //             );
  //           } else {
  //             this.displayPopUpComponent.showPopUp(
  //               this.stringConstantService.serviceFailureMsg,
  //               this.routeParamsService.redirectToPostLoginHome,
  //             );
  //           }


  //         }

  //         // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
  //       }

  //     },

  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.serviceFailureMsg
  //         );
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.serviceFailureMsg
  //         );
  //       }


  //     },

  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }
  ManualRestApiCall() {
    let fileValue = this.addressUpdateForm.controls.addressProofType.value;
    console.log(fileValue)
    const form = this.addressUpdateForm.getRawValue();
    let strRequest: any = {
      'loginBy': this.loginBy,
      'policyno': this.singlePolicy,
      'dob': this.customerDob,
      'customerid': this.customerId,
      'mobileno': this.customerMobileEmailObj.mobile,
      'emailid': this.customerMobileEmailObj.email,
      'Address1': form.addressOne?.trim(),
      'Address2': form.addressTwo?.trim(),
      'Address3': form.addressThree?.trim(),
      'Pin': form.PIN,
      'City': (form.city ?? '').trim(),
      'State': (form.state ?? '').trim(),
      'Module': 'Address Manual',
      'Action': 'Update Address Called',
      'type': this.personalDetailsAdd.type,
      'imagetype': fileValue,
      'Country': this.isNriUser ? form?.country : 'India'
    }


    const fd = new FormData();
    fd.append('strRequest', this.apiService.encryptDataFormData(strRequest));
    // fd.append('file', this.fileAddress);
    this.fileAddress.forEach((file, index) => {
      if (file) {
        fd.append('file', file); // backend usually expects same key
        // OR fd.append(`file${index}`, file); if backend expects unique keys
      }
    });

    console.log("strRequest", strRequest)
    const uniqueLoaderId = String(Math.random());
    this.showLoader(uniqueLoaderId);
    this.apiService.postForm(ENDPOINTS.POST.UpdateManualAddress, fd).pipe(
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
            this.resetAddressForm();
            if (this.loginType !== "post") {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.requestSubmitedtoAdvisor,
                this.routeParamsService.redirectToPreLoginHome,
                false
              );
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.requestSubmitedtoAdvisor,
                this.routeParamsService.redirectToPostLoginHome,
                false
              );
            }

          }
          else {
            if (this.loginType !== "post") {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.serviceFailureMsg,
                this.routeParamsService.redirectToPreLoginHome,
              );
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.serviceFailureMsg,
                this.routeParamsService.redirectToPostLoginHome,
              );
            }


          }

          // ref.toastr.error(originalResponse.USER_VERIFICATION_ErrMsg);
        }

      },

      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg
          );
        }


      },

      complete: () => {
        console.log('complete')
      }
    });
  }

  closeModal() {
    this.bsModal.hide();
    this.resetOtp();
  }

  onOtpInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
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
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    // Allow navigation & control keys
    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    // Block non-numeric keys
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  resetAddressForm() {
    this.addressUpdateForm.patchValue({
      addressOne: "",
      addressTwo: "",
      addressThree: "",
      PIN: "",
      city: "",
      state: "",
      addressProofType: "Select",
      OTP: "",
    });
    this.addressUpdateForm.get('addressDocument')?.reset();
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
  //   this.apiservice.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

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
  //         if (originalResponse == '0' || originalResponse == 0) {
  //           this.generateOtpRestApi()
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
  //         this.closeModal()
  //       } else {
  //         this.displayPopUpComponent.showPopUp(
  //           this.errMsgServiceList.serviceFailureMsg,
  //         );
  //         this.otpErrorMsg = '';
  //         this.closeModalManually()
  //         this.closeModal()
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
          if (originalResponse == '0' || originalResponse == 0) {
            this.generateOtpRestApi()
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
          // let checkStatus = originalResponse?.Table[0]?.Message
          // if (checkStatus == 'Success') {
          //   this.otpErrorMsg = '';
          //   this.closeModalManually();
          //   this.closeModal();
          //   this.ManualRestApiCall();
          // } else if (checkStatus.includes('Invalid OTP Enter')) {
          //   let attempt = parseInt(checkStatus.split('_').pop() || '0', 10);
          //   if (attempt >= 4) {
          //     this.displayPopUpComponent.showPopUp(
          //       'Invalid OTP - you have reached maximum attempts.'
          //     );
          //     this.otpErrorMsg = '';
          //     this.closeModalManually();
          //     this.closeModal();

          //   } else if (attempt >= 0 && attempt < 4) {
          //     this.displayPopUpComponent.showPopUp(
          //       `Invalid OTP.`
          //     );
          //   }
          // }
          // else if (checkStatus.includes('Fail')) {
          //   this.displayPopUpComponent.showPopUp(
          //     'Failed to send OTP,Please try after some time'
          //   );
          //   this.otpErrorMsg = '';
          //   this.closeModalManually();
          //   this.closeModal();
          // } else {
          //   this.displayPopUpComponent.showPopUp(
          //     "Failed to send OTP,Please try again later"
          //   );
          //   this.otpErrorMsg = '';
          //   this.closeModalManually()
          //   this.closeModal()
          // }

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
          this.closeModal()
        } else {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
          this.otpErrorMsg = '';
          this.closeModalManually()
          this.closeModal()
        }


      },

      complete: () => {
        console.log('complete')
      }
    });

  }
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

  sanitizeCityStateInput(event: any, controlName: keyof typeof this.addressUpdateForm.controls) {
    let value: string = event.target.value;

    // Allow letters, spaces, dot (.), hyphen (-), and apostrophe (')
    // No consecutive spaces
    value = value.replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ\s.\-']/g, '');  // remove invalid chars
    value = value.replace(/  +/g, ' ');                        // remove consecutive spaces

    // Trim spaces at start/end
    value = value.trimStart();

    // Update the form control value
    this.addressUpdateForm.controls[controlName].setValue(value, { emitEvent: false });
  }

  sanitizeZipInput(event: any, controlName: keyof typeof this.addressUpdateForm.controls, maxLength: number = 10) {
    let value: string = event.target.value;

    // Allow letters, digits, hyphen, space (common in international postal codes)
    value = value.replace(/[^a-zA-Z0-9\- ]/g, ''); // remove invalid chars

    // Remove consecutive spaces
    value = value.replace(/  +/g, ' ');

    // Limit length
    value = value.substring(0, maxLength);

    // Trim leading spaces
    value = value.trimStart();

    // Update the form control value
    this.addressUpdateForm.controls[controlName].setValue(value, { emitEvent: false });
  }

  sanitizeCountryInput(event: any, controlName: keyof typeof this.addressUpdateForm.controls) {
    let value: string = event.target.value;

    // Allow letters, spaces, dot, hyphen, apostrophe, parentheses
    value = value.replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ\s.\-()']/g, '');

    // Remove consecutive spaces
    value = value.replace(/  +/g, ' ');

    // Trim leading spaces
    value = value.trimStart();

    // Limit to 40 characters
    value = value.substring(0, 40);

    // Update form control
    this.addressUpdateForm.controls[controlName].setValue(value, { emitEvent: false });
  }
}