import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  QueryList,
  SimpleChanges,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../app-string/string-constant.service';
import { EMandateDeactivateService } from './e-mandate-deactivate.service';
import { Router } from '@angular/router';
import moment from 'moment';

@Component({
  selector: 'app-deactivate-auto-debit',
  standalone: false,
  templateUrl: './deactivate-auto-debit.component.html',
  styleUrl: './deactivate-auto-debit.component.scss',
})
export class DeactivateAutoDebitComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  @Input() policyData: any;
  @Input() loginType: any;

  popUpMsgg = '';
  action1 = '';
  action2 = '';
  nextAction: any;
  isOTPVerified = false;
  isOTPSent = false;
  reasonType: string = '';
  otherReason: string = '';
  emandateCheck: boolean = false;

  constructor(
    private eMandateDeactivateService: EMandateDeactivateService,
    private stringConstantService: StringConstantService,
    private cd: ChangeDetectorRef,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.getIsPolicyEligibleForMandate();
  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   console.log('hi');
  //   if (
  //     changes?.['policyData']?.currentValue?.policyNumber !==
  //     changes?.['policyData']?.previousValue?.policyNumber
  //   ) {
  //     this.getIsPolicyEligibleForMandate();
  //   }
  // }

  validateForm() {
    if (this.reasonType == '') {
      this.displayPopUpComponent.showPopUp(
        'Please select a reason for deactivation',
      );
      return false;
    } else if (this.reasonType == 'Others' && this.otherReason == '') {
      this.displayPopUpComponent.showPopUp(
        'Please enter a reason for deactivation',
      );
      return false;
    } else return true;
  }

  onSubmit = () => {
    if (this.isOTPVerified) {
      this.updateNewDebitDate();
    } else {
      this.generateOTP();
    }
  };

  generateOTP = () => {
    let validateForm = this.validateForm();
    console.log(validateForm, 'validateForm');
    if (validateForm) {
      this.otpPopup.openModal({
        logintype: this.loginType,
        otptype: 'global',
        policynumber: this.policyData.policyNumber,
        // dob: inputs.dob
        dob: this.policyData.dob,
        inputs: { mobileNumber: this.policyData.mobileNumber },
      });
    }
  };

  updateNewDebitDate() {
    var currentPolicyNum = this.policyData.policyNumber;

    if (
      currentPolicyNum !== undefined &&
      currentPolicyNum !== null &&
      currentPolicyNum !== ''
    ) {
      this.eMandateDeactivateService
        .eactivateMandate(
          this.policyData.policyNumber,
          this.loginType,
          this.otherReason,
          this.policyData.dob,
        )
        .then((response: any) => {
          if (response == 1) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.alreadyDeactivated(
                this.policyData.policyNumber,
              ),
              () => {
                window.location.reload();
              },
            );
            this.cd.detectChanges();
          } else {
            response = JSON.parse(response);
            const desc = response.Desc;
            if (desc?.toLowerCase() == 'success') {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.deactivatedSuccessFully(
                  this.policyData.policyNumber,
                ),
                () => {
                  if (this.loginType == 'pre' || this.loginType == 'open') {
                    this.router.navigate(['/loginpre']);
                  } else {
                    this.router.navigate(['/post/home']);
                  }
                },
              );
              this.cd.detectChanges();
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.failedToDeactivated(
                  this.policyData.policyNumber,
                ),
              );
              this.cd.detectChanges();
            }
          }
        });
    }
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.updateNewDebitDate();
    } else {
      console.log('OTP validation failed');
    }
  }

  getIsPolicyEligibleForMandate() {
    this.eMandateDeactivateService
      .getIsAlreadyEmandatePresent(this.policyData.policyNumber,
        this.policyData.isFromCampaign ? "post" : this.loginType,
        moment(this.policyData?.dob, "YYYY-MM-DD").format("MM/DD/YYYY"))
      .then((emandatePresent) => {
        this.emandateCheck = emandatePresent ? true : false;
        if (emandatePresent == false) {
          this.displayPopUpComponent.showPopUp(
            'Mandate not register for this policy',
          );
        }
      })
      .catch((err: any) => { });
  }
}
