import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { BasePostComponent } from '../../../post/pages/base-post/base-post.component';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { StringConstantService } from '../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { BankBranchDetails } from '../../services/ifsc-code-details/bankbranch-details';
import { IfscCodeDetailsService } from '../../services/ifsc-code-details/ifsc-code-details.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { LtrService } from './ltr.service';

@Component({
  selector: 'app-lapsed-terminated-request',
  standalone: false,
  templateUrl: './lapsed-terminated-request.component.html',
  styleUrl: './lapsed-terminated-request.component.scss',
})
export class LapsedTerminatedRequestComponent
  extends BasePostComponent
  implements OnInit
{
  @ViewChild(DisplayPopUpComponent)
  displayPopUp: DisplayPopUpComponent;
  @Input() showLTRAllDivData: boolean = false;
  // @Input() loginType: boolean = false;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;
  otpErrorMsg: string = '';
  // @Output() otpMsgLengthChanged = new EventEmitter<number>(); // Emit event for OTP length
  @Output() otpDetails = new EventEmitter<{
    otpSentMsg: string;
    OTPInput: any;
  }>(); // Emit an object

  @Input() policyData: any;
  countryList: any = ['India'];
  residentList: any[] = ['Indian', 'NRI'];
  // policyData: any;
  bankBranchDetails: any = new BankBranchDetails();
  OTPInput: any = {};
  otpSentMsg: any;
  personalData: any = {
    customerMobile: '',
    customerEmail: '',
  };
  showPassword: boolean = false;
  constructor(
    private sessionStorageService: SessionStorageService,
    private stringsService: StringConstantService,
    private otpService: OtpVerificationService,
    private router: Router,
    private ltrService: LtrService,
    public ifscService: IfscCodeDetailsService,
    public validationService: ValidationService,
  ) {
    super();
  }
  LTRForm = new FormGroup({
    bankAccName: new FormControl(),
    IFSC: new FormControl(),
    residentStatus: new FormControl(''),
    country: new FormControl(''),
  });
  override ngOnInit(): void {
    console.log(this.policyData);
    this.personalData = {
      customerMobile: this.sessionStorageService.getCustomerMobile(),
      customerEmail: this.sessionStorageService.getCustomerEmail(),
      holderName: this.sessionStorageService.getHolderName(),
    };
    this.policyData = { ...this.policyData };
    this.LTRForm.get('IFSC')?.valueChanges.subscribe(() => {
      this.bankBranchDetails = new BankBranchDetails();
    });
  }
  showAccountNumber() {
    this.showPassword = !this.showPassword;
  }
  onResidenceChange() {
    this.countryList = [];

    var value = this.LTRForm.value.residentStatus;
    console.log(this.LTRForm.value.residentStatus);
    if (value == 'Indian') {
      this.countryList = ['India'];
      this.LTRForm.get('country')?.setValue('India');
    } else {
      this.countryList = this.ltrService.countryNamesGlobal();
      this.LTRForm.get('country')?.setValue('');
    }
  }
  onSubmit() {
    console.log(this.policyData);
    var policyNumber = this.policyData.policyNumber;
    var ACNumber = this.LTRForm.value.bankAccName;
    var IFSCCOde = this.LTRForm.value.IFSC;
    var ResidentialStatus = this.LTRForm.value.residentStatus;
    var countryName = this.LTRForm.value.country;

    if (ACNumber == '') {
      this.displayPopUp.showPopUp('Please Enter Bank Account Number');
      return;
    } else if (IFSCCOde == '') {
      this.displayPopUp.showPopUp('Please Enter IFSC Code');
      return;
    } else if (ResidentialStatus == '') {
      this.displayPopUp.showPopUp('Please Select Residential Status');
      return;
    } else if (countryName == '' || countryName == 'Select Country') {
      this.displayPopUp.showPopUp('Please Select Country');
      return;
    } else if (
      this.bankBranchDetails.bn_NAME == '' ||
      this.bankBranchDetails.br_NAME == ''
    ) {
      this.onChangeIFSCCode();
    } else {
      var serviceRequestObject = {
        ACNumber: ACNumber,
        IFSCCOde: IFSCCOde,
        ResidentialStatus: ResidentialStatus,
        countryName: countryName,
        WithDrawAmount: '',
        policyNumber: policyNumber,
        BA_NAME: this.bankBranchDetails.bn_NAME,
        BR_NAME: this.bankBranchDetails.br_NAME,
        cancelReasonDet: '',
        PAYOUT_TYPE: 'Lapsed Terminated Refund Request',
        POLICYHOLDER_NAME: this.personalData.holderName,
        EMAIL_ID: this.personalData.customerEmail,
        MOBILE_NO: this.personalData.customerMobile,
      };
      console.log(serviceRequestObject);
      this.sessionStorageService.setLTRData(serviceRequestObject);
      let data = this.sessionStorageService.setLTRData(serviceRequestObject);
      // this.generateOTP();
      this.router.navigate(['/post/LTR-document-upload']);
    }
  }
  onChangeIFSCCode() {
    var ACNumber = this.LTRForm.value.bankAccName;
    var IFSCCOde = this.LTRForm.value.IFSC;
    if (ACNumber?.trim() == '' || ACNumber == undefined || ACNumber == null) {
      this.displayPopUp.showPopUp(this.stringsService.noBankAcNo);
      return;
    } else if (
      IFSCCOde?.trim() == '' ||
      IFSCCOde == undefined ||
      IFSCCOde == null
    ) {
      this.displayPopUp.showPopUp(this.stringsService.noIFSC);
      return;
    }
    this.ifscService
      .getIFSCCodeDetailsGlobal(IFSCCOde)
      .then((ifscResponse: any) => {
        this.bankBranchDetails = ifscResponse;
        if (ifscResponse?.isIFSCValid == 0) {
          this.displayPopUp.showPopUp(this.stringsService.enteredValidIFSCCode);
        }
      });
  }
  // generateOTP() {
  //   this.otpPopup.openModal({
  //     logintype: 'post',
  //     otptype: 'global',
  //     policynumber: this.policyData.policyNumber,
  //     // dob: inputs.dob
  //   });
  // }
  // onOtpResult(event: { success: boolean; otp?: string }) {
  //   if (event.success) {
  //      this.router.navigate(['/post/LTR-document-upload']);
  //     // window.location.href = '/post/LTR-document-upload';
  //     // this.router.navigate(['/post/LTR-document-upload']).then(() => {
  //     //   // Force a full page reload after navigation
  //     //   window.location.reload();
  //     // });
  //   } else {
  //     console.log('OTP validation failed');
  //   }
  // }
}
