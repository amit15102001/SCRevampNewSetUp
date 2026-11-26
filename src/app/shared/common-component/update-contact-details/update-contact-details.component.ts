import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { EKycService } from './e-kyc/e-kyc.service';
import { Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'shared-update-contact-details',
  standalone: false,
  templateUrl: './update-contact-details.component.html',
  styleUrl: './update-contact-details.component.scss',
})
export class UpdateContactDetailsComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  kycMode = "Select";
  mobileNo: any;
  MobInputErr: any = '';
  @Input() personalData: any;

  showPopup: boolean = false;
  showscreenOne: boolean = true
  newMobileNo: boolean = false;
  mobileInputField: boolean = true;
  showAdharPopup: boolean = false;
  Selectdd: boolean = false;
  isValidationsPassed: boolean = false;
  kycModeOffline: boolean = false;
  newMobileNoHeading: boolean = false;
  declarationTxt1 =
    "I hereby give my consent to the Company to consider the ";
  declarationTxt2 =
    "data furnished specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.";
  cb_delaration: boolean = true;
  isShowDeclaration = false;
  oldmobileNo: any;

  constructor(private sessionStorageService: SessionStorageService,
    public validationService: ValidationService,
    private eKycService: EKycService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.mobileNo = this.sessionStorageService.getCustomerMobile() ? this.sessionStorageService.getCustomerMobile() : this.personalData?.custMobile;
    this.oldmobileNo = this.sessionStorageService.getCustomerMobile() ? this.sessionStorageService.getCustomerMobile() : this.personalData?.custMobile;

    console.log("mobileNo", this.mobileNo, this.personalData);
  }

  showDeclaration() {
    this.isShowDeclaration = !this.isShowDeclaration;
  }

  get isMobileValid(): boolean {
    return this.mobileNo && this.mobileNo.length === 10;
  }


  async onKycModeSubmit() {

    if (this.kycMode == "Offline") {
      if (!this.cb_delaration) {
        return this.displayPopUpComponent.showPopUp(
          "Please select the declaration to proceed further"
        )
      }
    }

    this.MobInputErr = '';
    this.Selectdd = false;
    // EKYC requires valid mobile
    if (!this.isMobileValid) {
      this.MobInputErr = "Please enter a valid mobile number";
      return;
    }

    if (this.validateIndianMobile(this.mobileNo)) {
      this.MobInputErr = "Please enter a valid mobile number";
      return false;
    }

    if (this.kycMode == "Select") {
      this.Selectdd = true;
      return;
    }

    // Same number validation
    console.log("this.mobileNo", this.mobileNo, this.personalData?.custMobile);
    const existingMobile =
      this.sessionStorageService.getCustomerMobile() || this.personalData?.custMobile;

    if (this.mobileNo === existingMobile) {
      this.MobInputErr = "Same number cannot be update.";
      return;
    }
    // if (this.mobileNo === this.sessionStorageService.getCustomerMobile() ? this.sessionStorageService.getCustomerMobile() : this.personalData?.custMobile) {
    //   this.MobInputErr = "Same number cannot be update.";
    //   return;
    // } 

    const isAgentsNumber = await this.eKycService.isAgentNumber(this.mobileNo);
    if (isAgentsNumber) {
      this.MobInputErr = "This mobile number is already registered with an agent";
      return;
    }

    const isMobileNumberDuplication = await this.eKycService.isDuplicationMobile(this.mobileNo, this.personalData?.customerId, this.personalData?.loginType);

    if (isMobileNumberDuplication) {
      this.MobInputErr = "Mobile number already exists under another client ID";
      return;
    }




    // No error
    this.MobInputErr = '';
    this.showAdharPopup = true;

    if (this.kycMode == "Offline") {
      this.kycModeOffline = true;
      this.newMobileNo = false;
      console.log(this.cb_delaration, 'frrffdff')
      if (!this.cb_delaration) {
        return this.displayPopUpComponent.showPopUp(
          "Please select the declaration to proceed further"
        )
      }
    }
    console.log("nnn", this.kycMode, this.kycModeOffline);

  }


  openInfoPopup() {
    this.showPopup = true;
    this.mobileInputField = false;
    this.newMobileNoHeading = true;
  }

  closeInfoPopup() {
    this.showPopup = false;
    this.showscreenOne = false;
    this.mobileInputField = true;
    this.newMobileNo = true;
    this.mobileNo = '';
  }

  yesAadharPopup() {
    console.log("yesAadharPopup");
    this.showAdharPopup = false;
    this.isValidationsPassed = true;
    this.newMobileNo = false;
  }

  noAadharPopup() {
    this.showAdharPopup = false;
    // const currentUrl = this.router.url;

    // this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    //   this.router.navigateByUrl(currentUrl);
    // });
  }

  validateIndianMobile(mobile: any): boolean {
    // Must start with 6–9 and be exactly 10 digits
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return true; // invalid
    }

    // Block numbers like 0000000000, 1111111111, etc.
    if (/^([0-9])\1{9}$/.test(mobile)) {
      return true; // invalid
    }

    return false; // valid
  }

}
