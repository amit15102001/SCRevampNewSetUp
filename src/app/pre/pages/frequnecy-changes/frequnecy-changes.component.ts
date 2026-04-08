import { AfterViewInit, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { Router } from '@angular/router';
import { OtpVerificationService } from '../../../shared/services/otp-verification/otp-verification.service';
import { PolicyDetailsService } from '../../../shared/services/policy-details/policy-details.service';
import moment from 'moment';
import { catchError, concat, firstValueFrom, of, toArray } from "rxjs";
import { Modal } from 'bootstrap';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';

@Component({
  selector: 'app-frequnecy-changes',
  standalone: false,
  templateUrl: './frequnecy-changes.component.html',
  styleUrl: './frequnecy-changes.component.scss',
})
export class FrequnecyChangesComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpErrorMsg: string = "";
  @ViewChild(PolicyInputWithDobComponent)
  policyInputWithDobComponent!: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;

  @ViewChild('otpModal') otpModal!: ElementRef;
  private bsModal!: Modal;
  isShow: boolean = false;
  showSuccess: boolean = false;
  policyList: any[] = [];
  selectedDOB: any;
  openLoginType: any = 'open'
  otpArray = new Array(5);

  uinno: any;
  personalDatails: any = {};
  constructor(private router: Router,
    private apiService: ApiServiceService,
    private otpVerificationService: OtpVerificationService,
    private errMsgServiceList: StringConstantService,

    private policydetailsevice: PolicyDetailsService,) {

  }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }
  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  validateOTPAndProceed() {

    const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');

    if (otp.length < 5 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    } else {
      this.otpErrorMsg = '';
      this.closeModalManually();
      this.bsModal.hide();
      // Need to add here api call to validate otp
      // from Page1 -> Page2
      console.log('inside validateOTPAndProceed')
      this.isShow = true;
      this.showSuccess = false;
    }
  }

  onShowSuccess(event: boolean) {
    this.isShow = false;
    this.showSuccess = true;
    console.log('inside onShowSuccess')
  }
  onClickGenerateOTP = () => {
    if (this.policyInputWithDobComponent.validateInputs()) {
      this.checkPolicyOrMobile(this.policyInputWithDobComponent.getData());
    }
  };

  checkPolicyOrMobile(inputs: any) {
    if (inputs.mobileNumber) {
      let policyData: any = this.policyInputWithDobComponent.getData();
      this.apiService
        .getUserDetailsMobile(policyData.dob, policyData.mobileNumber)
        .then((response: any) => {
          if (response?.status === 1 && response.otherData?.length > 0) {
            this.policyList = response.otherData.map(
              (item: any) => item.POLICYNUMBER
            );
            inputs.policyNumber = this.policyList[0];
            this.selectedDOB = inputs.dob;
            this.generateOtp(inputs);
          } else {
            this.displayPopUpComponent.showPopUp('Mobile number not registered');
          }
        })
        ;
    } else {
      this.generateOtp(inputs);
    }
  }

  generateOtp(inputs: any) {
    
    this.apiService.getUserEmail("PolicyData", inputs.policyNumber, this.openLoginType, inputs.dob,)
      .then(async (response: any) => {
        if (
          response?.mobile != undefined &&
          response?.mobile != null &&
          response?.mobile?.trim() != ""
        ) {
          console.log("response", response);
          const uin$ = this.policydetailsevice
            .getPolicyUIN(inputs.policyNumber, inputs.dob, "")!
            .pipe(
              catchError((error) => {
                console.error("Error fetching UIN:", error);
                return of(null);
              }),
            );

          const results = await firstValueFrom(
            concat(uin$).pipe(
              toArray(),
              catchError((error) => {
                console.error("Error in one of the Observables:", error);
                return of([null, null]);
              }),
            ),
          );
          console.log("resilt", results, results[0]?.CustDls?.Table?.UIN);
          this.uinno = results[0]?.CustDls?.Table?.UIN;
          this.personalDatails = {
            customerMobile: response.mobile,
            customerEmail: response.data,
            customerId: response.otherData.HOLDERID,
            customerName: "",
            policyNumber: response.otherData.POLICYNUMBER,
            loginType: this.openLoginType,
            isPolicyEligible: true,
            status: response.otherData.STATUS,
            policyType: response.otherData.POLICYTYPE,
            policySubType: response.otherData.POLICYTYPESUB,
            policyuin: this.uinno,
            productName: results[0]?.CustDls?.Table?.PRODUCTNAME
          };
          this.otpVerificationService
            .generateOTPGlobal(
              this.personalDatails.customerMobile,
              this.personalDatails.customerEmail,
            )
            .then((response) => {
              if (response == 1) {
                this.bsModal.show();
                console.log('OTP sent successfully')
              } else {
                console.log('OTP failure')
              }
            });
        } else {

          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.validateInputDetailsMsg,
          );
        }
      });
    // }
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

}
