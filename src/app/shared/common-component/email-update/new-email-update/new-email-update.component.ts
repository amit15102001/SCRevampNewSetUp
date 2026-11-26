import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, Output, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Route } from '@angular/router';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { EmailUpdateService } from '../email-update.service';
import { PolicyIndicatorService } from '../../../services/policy-indicator/policy-indicator.service';
import { UpdateEmailPANService } from '../../../services/update-email-pan/update-email-pan.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { interval, Subscription, take } from 'rxjs';
declare var bootstrap: any;

@Component({
  selector: 'app-new-email-update',
  standalone: false,
  templateUrl: './new-email-update.component.html',
  styleUrl: './new-email-update.component.scss',
})
export class NewEmailUpdateComponent {


  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChildren('otpInputsmail') otpInputsmail!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

  otpErrorMsg: string = "";
  otpArray = new Array(6);
  otpArraynew = new Array(6);
  @Input() personalData: any = {
    custMobile: "",
    custEmail: "",
    customerId: "",
    customerName: "",
    loginType: "",
    policyNumber: "",
    otp: "",
  };
  newEmailId: any;
  @Output() showSuccessPage = new EventEmitter<boolean>();
  invalidEmailMsg: string = "";
  countdown = 0;
  timerSub?: Subscription;
  cb_delaration: boolean = true;
  isShowDeclaration = false;
  declarationTxt1 =
    "I hereby give my consent to the Company to consider the data furnished  ";
  declarationTxt2 =
    " specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.";



  constructor(
    // private router: Route, 
    // private apiservice: ApiServiceService, 
    // private otpVerificationService: OtpVerificationService,
    private cdr: ChangeDetectorRef,
    private updateEmailService: EmailUpdateService,
    private policyIndicatorService: PolicyIndicatorService,
    private updateEmailPANService: UpdateEmailPANService,
    private validationService: ValidationService,
    private otpVerificationService: OtpVerificationService
  ) { }

  onClick() {

    this.showSuccessPage.emit(true);
  }

  //   moveToNextEmail(event: any, index: number) {
  //         this.otpErrorMsg = '';

  //   const input = event.target as HTMLInputElement;

  //   // Remove non-numeric characters
  //   input.value = input.value.replace(/[^0-9]/g, '');

  //   if (input.value && index < this.otpInputsmail.length - 1) {
  //     this.otpInputsmail.toArray()[index + 1].nativeElement.focus();
  //   }

  //   if (!input.value && index > 0) {
  //     this.otpInputsmail.toArray()[index - 1].nativeElement.focus();
  //   }
  // }

  // moveToNextEmail(event: any, index: number) {
  //   this.otpErrorMsg = '';

  //   const input = event.target as HTMLInputElement;

  //   // Allow only numbers
  //   input.value = input.value.replace(/[^0-9]/g, '');

  //   const mobileInputs = this.otpInputsmail.toArray();

  //   // Move forward
  //   if (input.value && index < mobileInputs.length - 1) {
  //     mobileInputs[index + 1].nativeElement.focus();
  //   }

  //   // Move backward
  //   if (!input.value && index > 0) {
  //     mobileInputs[index - 1].nativeElement.focus();
  //   }

  //   // LAST mobile OTP filled → focus FIRST email OTP
  //   if (
  //     input.value &&
  //     index === mobileInputs.length - 1 &&
  //     mobileInputs.every(
  //       (el) => el.nativeElement.value !== ''
  //     )
  //   ) {
  //     setTimeout(() => {
  //       this.otpInputs.first?.nativeElement.focus();
  //     });
  //   }
  // }

  // onEmailOtpInput(event: Event, index: number) {
  //   this.otpErrorMsg = '';

  //   const input = event.target as HTMLInputElement;
  //   const emailInputs = this.otpInputsmail.toArray();

  //   // Allow only single digit
  //   if (!/^\d$/.test(input.value)) {
  //     input.value = '';
  //     return;
  //   }

  //   // Move forward
  //   if (index < emailInputs.length - 1) {
  //     emailInputs[index + 1].nativeElement.focus();
  //   }

  //   // LAST email OTP → FIRST mobile OTP
  //   if (
  //     index === emailInputs.length - 1 &&
  //     emailInputs.every(el => el.nativeElement.value !== '')
  //   ) {
  //     setTimeout(() => {
  //       this.otpInputs.first?.nativeElement.focus();
  //     });
  //   }
  // }
  onEmailOtpInput(event: Event, index: number) {
    // this.otpErrorMsg = '';

    // const input = event.target as HTMLInputElement;
    // const emailInputs = this.otpInputsmail.toArray();

    // // Allow only single digit
    // if (!/^\d$/.test(input.value)) {
    //   input.value = '';
    //   return;
    // }

    // // Move forward
    // if (index < emailInputs.length - 1) {
    //   emailInputs[index + 1].nativeElement.focus();
    // }

    // // LAST email OTP → FIRST mobile OTP
    // if (
    //   index === emailInputs.length - 1 &&
    //   emailInputs.every((el) => el.nativeElement.value !== '')
    // ) {
    //   setTimeout(() => {
    //     this.otpInputs.first?.nativeElement.focus();
    //   });
    // }
    this.otpErrorMsg = '';

    const input = event.target as HTMLInputElement;
    const emailInputs = this.otpInputsmail.toArray();
    const value = input.value;

    // 👉 Handle full OTP (auto-fill / paste)
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').split('');

      digits.forEach((digit, i) => {
        if (emailInputs[i]) {
          emailInputs[i].nativeElement.value = digit;
        }
      });

      // focus last filled input
      const lastIndex = Math.min(digits.length - 1, emailInputs.length - 1);
      emailInputs[lastIndex]?.nativeElement.focus();

      // Move to mobile OTP if all filled
      if (digits.length >= emailInputs.length) {
        setTimeout(() => {
          this.otpInputs.first?.nativeElement.focus();
        });
      }

      return;
    }

    // Single digit validation
    if (!/^\d$/.test(value)) {
      input.value = '';
      return;
    }

    //  Move forward
    if (index < emailInputs.length - 1) {
      emailInputs[index + 1].nativeElement.focus();
    }

    // //  LAST email OTP → FIRST mobile OTP
    if (
      index === emailInputs.length - 1 &&
      emailInputs.every((el) => el.nativeElement.value !== '')
    ) {
      setTimeout(() => {
        this.otpInputs.first?.nativeElement.focus();
      });
    }
  }

  onEmailOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    const emailInputs = this.otpInputsmail.toArray();

    // Move backward on backspace
    if (event.key === 'Backspace' && !input.value && index > 0) {
      emailInputs[index - 1].nativeElement.focus();
    }
  }

  // moveToNext(event: any, index: number) {
  //       this.otpErrorMsg = '';

  //   const input = event.target as HTMLInputElement;

  //   // Allow only numbers 0–9
  //   input.value = input.value.replace(/[^0-9]/g, '');

  //   const value = input.value;

  //   if (value && index < this.otpInputs.length - 1) {
  //     this.otpInputs.toArray()[index + 1].nativeElement.focus();
  //   }

  //   if (!value && index > 0) {
  //     this.otpInputs.toArray()[index - 1].nativeElement.focus();
  //   }
  // }


  // moveToNext(event: any, index: number) {
  //   const input = event.target;
  //   const value = input.value;

  //   if (value && index < this.otpInputs.length - 1) {
  //     const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
  //     nextInput.focus();
  //   }

  //   if (!value && index > 0) {
  //     const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
  //     previousInput.focus();
  //   }
  // }

  // onOtpInput(event: Event, index: number) {
  //   const input = event.target as HTMLInputElement;

  //   // Allow only digits
  //   if (!/^\d$/.test(input.value)) {
  //     input.value = '';
  //     return;
  //   }

  //   // Move forward on valid digit
  //   if (index < this.otpInputs.length - 1) {
  //     this.otpInputs.toArray()[index + 1].nativeElement.focus();
  //   }
  // }
  onOtpInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    // If multiple digits come (auto-fill or paste)
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').split('');

      digits.forEach((digit, i) => {
        if (this.otpInputs.toArray()[i]) {
          this.otpInputs.toArray()[i].nativeElement.value = digit;
        }
      });

      // focus last filled input
      const lastIndex = digits.length - 1;
      if (this.otpInputs.toArray()[lastIndex]) {
        this.otpInputs.toArray()[lastIndex].nativeElement.focus();
      }

      return;
    }

    // Allow only single digit
    if (!/^\d$/.test(value)) {
      input.value = '';
      return;
    }

    // Move forward
    if (index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    // Move backward on backspace
    if (event.key === 'Backspace' && !input.value && index > 0) {
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }
  }

  validateOTPService1 = (otp: any) => {


    // 2. Validate new email id

    // 3. Verify OTP and update Email
    //check is indigo  if yes old api
    //else new api
    //
    // this.policyIndicatorService
    //   .isIndigoPolicy(
    //     this.personalData.policyNumber,
    //     this.personalData.loginType,
    //   )
    //   .then((response: any) => {
    //
    //     if (response) {
    //
    //       //if old policy then call this api //tushar policy
    //       //indigo policy //kartik policy
    //       this.updateEmailPANService
    //         .saveUpdateRequest(
    //           this.personalData.policyNumber +
    //           "|" +
    //           this.personalData.dob +
    //           "|" +
    //           otp,
    //           "email",
    //           this.newEmailId,
    //         )
    //         .then((response: any) => {
    //           console.log("SaveUpdateRequest Response", response);
    //           if (response == "1") {
    //             // success
    //             this.isOTPSent = false;
    //             this.isOTPVerified = true;
    //             this.isUpdateRequestPlaced = true;
    //             this.displayPopUpComponent.showPopUp("Request submitted successfully, Your request will be processed in 2 working days");
    //           } else if (response == "0") {
    //             this.displayPopUpComponent.showPopUp(
    //               "OTP verification failed!!",
    //             );
    //           } else {
    //             // failure
    //             this.displayPopUpComponent.showPopUp(
    //               `Failed to save your changes`,
    //             );
    //           }
    //         })
    //         .catch((error: any) => {
    //           this.displayPopUpComponent.showPopUp("Service Error occurred.");
    //         });
    //     } else {
    //       //
    //       //if new policy then call this api
    this.updateEmailService
      .updatedEmailServices(
        this.personalData.customerId,
        this.newEmailId,
        this.personalData.policyNumber,
        otp,
      )
      .then((response: any) => {
        console.log("updatedEmailServices Response", response);

        // this.handleResponse(response);
        if (response == "0") {
          this.displayPopUpComponent.showPopUp("OTP verification failed!!");

        } else {

          this.showSuccessPage.emit(true);
        }
        // else {
        //   // failure
        //   this.displayPopUpComponent.showPopUp(
        //     Failed to save your changes,
        //   );
        // }
      })
      .catch((error: any) => {
        // code crashed
        this.displayPopUpComponent.showPopUp("Service Error occurred.");
      });

  };
  // submitBothOtps() {
  //   const mobileOtp = Array.from(
  //     document.querySelectorAll('.mobile-otp')
  //   )
  //     .map((input: any) => input.value)
  //     .join('');

  //   const emailOtp = Array.from(
  //     document.querySelectorAll('.email-otp')
  //   )
  //     .map((input: any) => input.value)
  //     .join('');

  //   console.log("MOBILE OTP:", mobileOtp);
  //   console.log("EMAIL OTP:", emailOtp);

  //   this.validateOTPService(mobileOtp, emailOtp);
  // }
  submitBothOtps() {
    const mobileOtp = this.otpInputs
      .toArray()
      .map(input => input.nativeElement.value)
      .join('');

    const emailOtp = this.otpInputsmail
      .toArray()
      .map(input => input.nativeElement.value)
      .join('');

    console.log('MOBILE OTP:', mobileOtp);
    console.log('EMAIL OTP:', emailOtp);

    this.validateOTPService(mobileOtp, emailOtp);
  }


  // validate new email id
  validateInputs() {
    console.log("this.personalData", this.personalData, this.newEmailId);

    if (this.newEmailId == undefined) {
      this.invalidEmailMsg = "Please enter Email Id.";
      return false;
    } else if (this.newEmailId == this.personalData.customerEmail) {
      this.invalidEmailMsg = "Please enter different Email Id.";
      return false;
    } else if (!this.newEmailId.match(this.validationService.emailRegex)) {
      this.invalidEmailMsg = "Please enter valid Email Id.";
      return false;
    }
    this.invalidEmailMsg = "";
    return true;
  }


  validateOTPService = (mobileOtp: string, emailOtp: string) => {


    // const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    // const otp = otpArray.join('');
    //     console.log("otpArray",this.otpInputs,otpArray);



    // if (otp.length < 5 || otpArray.some(val => val === '')) {
    //   this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    // }

    if (mobileOtp.length < this.otpArray.length || emailOtp.length < this.otpArraynew.length) {
      this.otpErrorMsg = 'Please Enter Valid OTP';
      return;
    }



    this.otpErrorMsg = '';
    // const finalOtp = mobileOtp + "|" + emailOtp;
    // const finalOtp = mobileOtp + emailOtp;
    const finalOtp = emailOtp + mobileOtp;

    this.closeModalManually();
    // 2. Validate new email id

    // 3. Verify OTP and update Email
    // check is indigo if yes old api else new api

    this.policyIndicatorService
      .isIndigoPolicy(
        this.personalData.policyNumber,
        this.personalData.loginType,
      )
      .then((response: any) => {

        if (response) {

          // OLD POLICY → call old API  
          this.updateEmailPANService
            .saveUpdateRequest(
              this.personalData.policyNumber +
              "|" +
              this.personalData.dob +
              "|" +
              finalOtp,
              "email",
              this.newEmailId,
            )
            .then((response: any) => {
              console.log("SaveUpdateRequest Response", response);

              if (response == "1") {
                // success
                console.log(
                  "Request submitted successfully, Your request will be processed in 2 working days"
                );
              } else if (response == "0") {
                console.log("OTP verification failed!!");
              } else {
                // failure
                console.log(
                  "Failed to save your changes"
                );
              }
            })
            .catch((error: any) => {
              console.log("Service Error occurred.");
            });

        } else {
          this.otpVerificationService.validateOTPGlobal(this.personalData.custMobile, finalOtp).then((response) => {
            // NEW POLICY → call NEW API
            if (response == "1") {
              this.updateEmailService
                .updatedEmailServices(
                  this.personalData.customerId,
                  this.newEmailId,
                  this.personalData.policyNumber,
                  finalOtp,
                )
                .then((response: any) => {
                  console.log("updatedEmailServices Response", response);

                  if (response == "0") {
                    this.displayPopUpComponent.showPopUp("OTP verification failed!!");
                  } else {
                    this.showSuccessPage.emit(true);
                  }
                })
                .catch((error: any) => {
                  this.displayPopUpComponent.showPopUp("Service Error occurred.");
                });
            } else {
              this.displayPopUpComponent.showPopUp(
                "OTP Verification Failed!!",
              );
            }
          });

        }
      });

  };


  onEmailChange(value: string) {
    this.newEmailId = value.toLowerCase();
  }





  //   async generateOTPEMAIL() {
  //     console.log('the new email id is', this.newEmailId)

  //         if (this.validateInputs()) {

  //  const emailExists = await this.updateEmailService.checkNewEmail(
  //       this.personalData.customerId,
  //       this.newEmailId,
  //       this.personalData.loginType,
  //     );
  //     if (emailExists) {
  //     this.displayPopUpComponent.showPopUp(`Email ID provided is already existing in another policy.Kindly contact SBI Life for further update.`)
  //       return;
  //     } else {

  //       const modalElement = document.getElementById('otpModal');
  // const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  // modal.show();
  // this.startTimer(60);

  //       this.updateEmailService
  //         .sendOTP_On_NewEmail(
  //           this.personalData.custMobile,
  //           this.newEmailId,
  //           this.personalData.dob,
  //         )
  //         .then((response: any) => {
  //           if (response == 1) {
  //             console.log('Sucessful')
  //             // window.alert('OTP sent sucessfully')
  //           } else {
  //           }
  //         });
  //     }
  //         }


  //   }

  async generateOTPEMAIL() {
    console.log('the new email id is', this.newEmailId)
    if (!this.cb_delaration) {
      return this.displayPopUpComponent.showPopUp(
        "Please select the declaration to proceed further"
      );
    }

    if (this.validateInputs()) {

      const emailExists = await this.updateEmailService.checkNewEmail(
        this.personalData.customerId,
        this.newEmailId,
        this.personalData.loginType,
      );
      if (emailExists) {
        this.displayPopUpComponent.showPopUp("Email ID provided is already existing in another policy.Kindly contact SBI Life for further update.")
        return;
      } else {

        this.updateEmailService
          .sendOTP_On_NewEmail(
            this.personalData.custMobile,
            this.newEmailId,
            this.personalData.dob,
          )
          .then((response: any) => {
            if (response == 1) {
              console.log('Sucessful')
              this.resetOtp();

              const modalElement = document.getElementById('otpModal');

              if (!modalElement) {
                console.error('OTP modal element not found');
                return;
              }
              const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

              // Focus after modal is completely shown
              modalElement.addEventListener(
                'shown.bs.modal',
                () => {
                  const firstInput = modalElement.querySelector(
                    '.otp-input'
                  ) as HTMLInputElement;

                  firstInput?.focus();
                },
                { once: true } // important: prevents multiple listeners
              );

              modal.show();
              this.startTimer(60);

              setTimeout(() => {
                const firstInput = document.querySelector('.otp-input') as HTMLInputElement;
                firstInput?.focus();
              });
            } else {
              this.displayPopUpComponent.showPopUp("Something went wrong")
            }
          });
      }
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

  sendOTP() {
    this.resetOtp();
    this.generateOTPEMAIL();
    this.startTimer(60); // START TIMER HERE
  }

  startTimer(duration: number = 50) {
    // Unsubscribe old timer if running
    this.timerSub?.unsubscribe();

    this.countdown = duration;
    this.timerSub = interval(1000)
      .pipe(take(duration))
      .subscribe({
        next: () => {
          this.countdown--;
          this.cdr.detectChanges();
        },
        complete: () => {
          this.countdown = 0;
          this.cdr.detectChanges(); // ensure reset
        }
      });
  }

  get formattedCountdown(): string {
    const minutes = Math.floor(this.countdown / 60);
    const seconds = this.countdown % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }


  resetOtp() {
    this.otpArraynew = new Array(6).fill('');
    this.otpArray = new Array(6).fill('');
    this.otpErrorMsg = '';


    // Allow view to update before clearing/focusing
    setTimeout(() => {
      this.otpInputsmail?.forEach(i => i.nativeElement.value = '');
      this.otpInputs?.forEach(i => i.nativeElement.value = '');
      this.otpInputsmail?.first?.nativeElement.focus();
    });
  }
  showDeclaration() {
    this.isShowDeclaration = !this.isShowDeclaration;
  }

}