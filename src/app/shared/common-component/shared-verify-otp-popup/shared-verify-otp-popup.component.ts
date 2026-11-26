import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, QueryList, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription, interval, take } from 'rxjs';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { Modal } from 'bootstrap';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';

@Component({
  selector: 'app-shared-verify-otp-popup',
  standalone: false,
  templateUrl: './shared-verify-otp-popup.component.html',
  styleUrl: './shared-verify-otp-popup.component.scss',
})
export class SharedVerifyOtpPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  otp: string[] = ["", "", "", "", "", ""];

  @ViewChild('otpModal') otpModal!: ElementRef;
  @ViewChildren('otpInput') otpInputs: QueryList<ElementRef>;
  @Output() otpResult = new EventEmitter<{
    success: boolean;
    otp?: string;
    userdata?: any;
  }>();
  @Output() forceClose = new EventEmitter<boolean>();
  @Output() withoutOTP = new EventEmitter<boolean>();

  // @Input() otpData!: OtpData;
  otpForm: FormGroup;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  private bsModal!: Modal;
  private isModalOpen = false;
  loading: boolean = false;

  countdown = 0;
  timerSub?: Subscription;
  otpErrorMsg: string;
  contactObj: ContactObj = {
    mobile: '',
    email: ''
  };
  otpData: any;
  userdata: any;


  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef,
    private otpVerificationService: OtpVerificationService,
    private stringConstantService: StringConstantService,
    private sessionStorageService: SessionStorageService,
    private apiservice: ApiServiceService,
  ) {
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.min(6)]]
    })
  }

  ngOnInit(): void {
    console.log(this.otpData);
    console.log("SharedVerifyOtpPopupComponent");
  }

  ngAfterViewInit(): void {
    console.log(this.otpData);
    console.log("ngAfterViewInitSharedVerifyOtpPopupComponent");

    this.bsModal = new Modal(this.otpModal.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });

    // 🔑 Focus AFTER modal is fully visible
    this.otpModal.nativeElement.addEventListener('shown.bs.modal', () => {
      this.resetOtp();
      this.focusFirstInput();
    });

    this.otpModal.nativeElement.addEventListener('hidden.bs.modal', () => {
      this.isModalOpen = false;
      this.stopTimer();
      this.resetOtp();
    });
    // setTimeout(() => {
    //   this.bsModal = new Modal(this.otpModal.nativeElement, {
    //     backdrop: 'static',
    //     keyboard: false
    //   });

    //    // Clean up when modal is hidden
    // this.otpModal.nativeElement.addEventListener('hidden.bs.modal', () => {
    //   this.isModalOpen = false;
    //   this.stopTimer();     // STOP TIMER
    //   this.resetOtp();
    // });
    //    setTimeout(() => {
    //   this.focusFirstInput();
    // }, 0);
    // });
  }

  ngOnDestroy(): void {
    this.timerSub?.unsubscribe();
    this.bsModal?.dispose();
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['otpData'] && changes['otpData'].currentValue) {
      console.log('otpData received:', this.otpData);
    }
  }


  // onOtpInput(event: any, index: number) {
  //   const val = event.target.value;
  //   if (!/^\d$/.test(val)) {
  //     event.target.value = '';
  //     return;
  //   }
  //   this.otp[index] = val;
  //   if (index < 5) {
  //     this.otpInputs.toArray()[index + 1].nativeElement.focus();
  //   }
  //   this.otpForm.get('otp')?.setValue(this.otp.join(''));
  // }

  onOtpInput(event: any, index: number) {
    const val = event.target.value;
    if (val.length > 1) {
      const otpDigits = val.replace(/\D/g, '').slice(0, 6).split('');
      const inputs = this.otpInputs.toArray();

      otpDigits.forEach((digit: any, i: any) => {
        this.otp[i] = digit;

        const input = inputs[i]?.nativeElement;
        if (input) {
          input.value = digit;
        }
      });

      //  Move cursor to last filled digit
      const lastIndex = otpDigits.length - 1;

      setTimeout(() => {
        inputs[lastIndex]?.nativeElement.focus();
      });

      this.otpForm.get('otp')?.setValue(this.otp.join(''));
      return;
    }
    if (!/^\d$/.test(val)) {
      event.target.value = '';
      return;
    }

    this.otp[index] = val;

    //  Move to next input
    if (index < 5) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }

    //  Update form control
    this.otpForm.get('otp')?.setValue(this.otp.join(''));
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = this.otpInputs.toArray()[index].nativeElement;
    if (event.key === 'Backspace' && input.value === '' && index > 0) {
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }
  }

  sendOTP() {
    this.displayPopUpComponent.showPopUp("We've sent an OTP to your mobile number.");
    this.resetOtp();
    this.generateOTP();

    this.startTimer(30); // START TIMER HERE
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

  isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // generateOTP = async (): Promise<boolean> => {

  //   try {
  //     if (!this.otpData) {
  //       throw new Error('OTP data missing');
  //     }

  //     // Resolve contact details
  //     if (this.otpData.logintype === 'post') {
  //       console.log("this.otpData.logintype", this.otpData.logintype);

  //       this.contactObj.mobile = this.sessionStorageService.getCustomerMobile();

  //       this.contactObj.email = this.sessionStorageService.getCustomerEmail();
  //     } else {
  //       console.log("this.otpData.logintype", this.otpData.logintype);
  //       let res = true;
  //       if (this.otpData?.inputs?.mobileNumber) {
  //         res = await this.apiservice.getUserDetailsMobileNew(this.otpData.dob, this.otpData.inputs.mobileNumber)
  //           .then(async (response: any) => {
  //             if (response?.status == 0) {
  //               this.displayPopUpComponent.showPopUp(
  //                 this.stringConstantService.validateInputDetailsMsgMobile,
  //               );
  //               return false;
  //             }
  //             const policyNumbers = response?.otherData
  //               ?.map((item: any) => item?.POLICYNUMBER)
  //               ?.filter((pn: any) => pn && pn.trim() !== '');

  //             this.otpData.policynumber = policyNumbers?.[0] || null;
  //             // this.otpData.policynumber = response?.otherData[0]?.POLICYNUMBER;
  //             console.log('response.otherData', this.otpData, response);
  //             console.log('response.otherData', response);
  //             return true;
  //           });
  //       }
  //       if (!res) {
  //         return false;
  //       }
  //       const response = await this.apiservice.getUserEmail(
  //         'PolicyData',
  //         this.otpData.policynumber,
  //         this.otpData.logintype,
  //         this.otpData.dob
  //       ) as any; // service constraint
  //       console.log(response, 'response');
  //       if (!response?.mobile?.trim()) {
  //         this.displayPopUpComponent.showPopUp(
  //           this.stringConstantService.validateInputDetailsMsg
  //         );
  //         return false;
  //       }
  //       this.userdata = response;
  //       this.contactObj.mobile = response.mobile;
  //       this.contactObj.email = response?.data;
  //       // }else if(this.otpData.inputs.mobileNumber){
  //       //   const response = await this.apiservice.getUserEmail(
  //       //     'MobileNo',
  //       //     this.otpData.inputs.mobileNumber,
  //       //     this.otpData.logintype,
  //       //     this.otpData.dob
  //       //   ) as any; // service constraint
  //       //   console.log(response, 'response');
  //       //   if (response?.status != 1) {
  //       //     this.displayPopUpComponent.showPopUp(
  //       //       this.stringConstantService.validateInputDetailsMsgMobile
  //       //     );
  //       //     return false; 
  //       //   }
  //       //   this.userdata = response;
  //       //   this.contactObj.mobile = this.otpData.inputs.mobileNumber;
  //       //   this.contactObj.email = response.data;
  //       // }
  //     }

  //     const { mobile, email } = this.contactObj;
  //     console.log('contactObj', this.contactObj);


  //     // Call OTP API
  //     let otpResponse: any;

  //     switch (this.otpData.otptype) {
  //       case 'coe':
  //         otpResponse = await this.otpVerificationService.generateOTPGlobalCOE(
  //           mobile,
  //           email,
  //           this.otpData.annuityNo
  //         );
  //         break;

  //       case 'reg':
  //         otpResponse = await this.otpVerificationService.generateOTPReg(
  //           mobile,
  //           email
  //         );
  //         break;

  //       default:
  //         otpResponse = await this.otpVerificationService.generateOTPGlobal(
  //           mobile,
  //           email
  //         );
  //     }

  //     this.handleGenerateOtpResponse(otpResponse);
  //     return true;

  //   } catch (error) {
  //     console.error('Generate OTP failed:', error);
  //     this.displayPopUpComponent.showPopUp(
  //       this.stringConstantService.technicalFailureMsg
  //     );
  //     return false;
  //   }
  // };


  generateOTP = async (): Promise<boolean> => {

    try {
      if (!this.otpData) {
        throw new Error('OTP data missing');
      }

      // Resolve contact details
      if (this.otpData.logintype === 'post') {
        console.log("this.otpData.logintype", this.otpData.logintype);

        this.contactObj.mobile = this.sessionStorageService.getCustomerMobile();

        this.contactObj.email = this.sessionStorageService.getCustomerEmail();
      } else {
        console.log("this.otpData.logintype", this.otpData.logintype);
        let res = true;
        if (this.otpData?.inputs?.mobileNumber) {
          res = await this.apiservice.getUserDetailsMobileNew(this.otpData.dob, this.otpData.inputs.mobileNumber)
            .then(async (response: any) => {
              if (response?.status == 0) {
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.validateInputDetailsMsgMobile,
                );
                return false;
              }
              const policyNumbers = response?.otherData
                ?.map((item: any) => item?.POLICYNUMBER)
                ?.filter((pn: any) => pn && pn.trim() !== '');


              console.log("policyNumbers", policyNumbers);

              this.otpData.policynumber = policyNumbers?.[0] || null;
              // this.otpData.policynumber = response?.otherData[0]?.POLICYNUMBER;
              console.log('response.otherData', this.otpData, response);
              console.log('response.otherData', response);
              return true;
            });
        }

        if (!this.otpData.policynumber) {
          res = true;
        }

        if (!res) {
          return false;
        }
        console.log("ressssssssssss", res, this.otpData);
        console.log("this.otpData.policynumber", this.otpData.policynumber);


        if (this.otpData.policynumber) {
          const response = await this.apiservice.getUserEmail(
            'PolicyData',
            this.otpData.policynumber,
            this.otpData.logintype,
            this.otpData.dob
          ) as any; // service constraint
          console.log(response, 'response');
          if (!response?.mobile?.trim()) {
            if (this.otpData.otptype == 'Sahara') {
              this.withoutOTP.emit(true);
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.validateInputDetailsMsg
              );
              return false;
            }
          }
          this.userdata = response;
          this.contactObj.mobile = response.mobile;
          this.contactObj.email = response?.data;
        } else {
          const response = await this.apiservice.getUserEmail(
            'MobileNo',
            this.otpData.inputs.mobileNumber,
            this.otpData.logintype,
            this.otpData.dob
          ) as any; // service constraint
          console.log(response, 'response');
          if (response?.status != 1) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.validateInputDetailsMsgMobile
            );
            return false;
          }
          this.userdata = response;
          this.contactObj.mobile = this.otpData.inputs.mobileNumber;
          this.contactObj.email = response.data;
        }
      }

      const { mobile, email } = this.contactObj;
      console.log('contactObj', this.contactObj);


      // Call OTP API
      let otpResponse: any;

      switch (this.otpData.otptype) {
        case 'coe':
          otpResponse = await this.otpVerificationService.generateOTPGlobalCOE(
            mobile,
            email,
            this.otpData.annuityNo
          );
          break;

        case 'reg':
          otpResponse = await this.otpVerificationService.generateOTPReg(
            mobile,
            email
          );
          break;

        case 'Sahara':
          otpResponse = await this.otpVerificationService.generateOTPGlobal(
            mobile,
            email,
            true
          );
          break;

        default:
          otpResponse = await this.otpVerificationService.generateOTPGlobal(
            mobile,
            email
          );
      }

      this.handleGenerateOtpResponse(otpResponse);
      return true;

    } catch (error) {
      console.error('Generate OTP failed:', error);
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.technicalFailureMsg
      );
      return false;
    }
  };

  private handleGenerateOtpResponse(response: any): void {
    console.log("handleGenerateOtpResponseresponse", response);

    if (response == 1) {

      this.isModalOpen = true;
      this.bsModal.show();

      // this.displayPopUpComponent.showPopUp(
      //   this.stringConstantService.getOTPSentMsg(
      //     this.contactObj.mobile,
      //     this.contactObj.email
      //   )
      // );
      return;
    }

    if (response == 2) {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.mobileNotRegistered
      );
      return;
    }

    this.displayPopUpComponent.showPopUp(
      this.stringConstantService.unableToProcessErr
    );
  }


  validateOTPLogin = async (): Promise<boolean> => {
    try {
      // Collect OTP
      const otpArray = this.otpInputs
        .toArray()
        .map((input: any) => input.nativeElement.value.trim());

      const otp = otpArray.join('');
      console.log('OTP:', otp, otpArray);

      // Validate OTP input
      if (otpArray.some((val: string) => val === '') || otp.length !== 6) {
        this.otpErrorMsg = 'Please enter a valid 6-digit OTP.';
        return false;
      }

      this.otpErrorMsg = '';

      // Call API
      const result = await this.otpVerificationService.validateOTPGlobal(
        this.contactObj.mobile,
        otp
      );

      // Handle API response
      if (result == 1) {
        // this.loading = false;
        this.otpResult.emit({
          success: true,
          otp,
          userdata: this.userdata
        });

        this.closeModal(false);
        return true;
      }

      // Invalid OTP
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.otpVerificationFailed
      );
      return false;

    } catch (error) {
      // Technical / network error
      console.error('OTP validation error:', error);

      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.technicalFailureMsg
      );

      return false;
    }
  };

  /** Called by parent */
  openModal(data: any) {
    if (this.isModalOpen) return;

    console.log("data", data);

    // SET DATA SYNCHRONOUSLY
    this.otpData = data;

    // this.isModalOpen = true;
    // this.bsModal.show();

    // Now safe
    this.generateOTP();
    this.startTimer(30);

    setTimeout(() => {
      this.otpInputs?.first?.nativeElement.focus();
    });
  }

  /** Called by X button */
  // closeModal(event:any) {
  //   if (!this.isModalOpen) return;
  //   this.bsModal.hide();
  //    this.forceClose.emit(event);
  // }
  closeModal(isUserAction: boolean) {
    if (!this.isModalOpen) return;
    this.bsModal.hide();

    if (isUserAction) {
      this.forceClose.emit(true);
    }
  }



  private focusFirstInput() {
    const first = this.otpInputs?.first?.nativeElement;
    first?.focus();
  }
  private resetOtp() {
    this.otp = ['', '', '', '', '', ''];
    this.otpForm.reset();
    this.otpErrorMsg = '';

    // this.otpInputs?.forEach((input: any) => {
    //   input.nativeElement.value = '';
    // });

    // Clear input values
    this.otpInputs?.forEach((input: any) => input.nativeElement.value = '');

    // Focus the first input after reset
    this.focusFirstInput();
  }




  stopTimer() {
    this.timerSub?.unsubscribe();
    this.timerSub = undefined;
    this.countdown = 0;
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

}



export interface OtpData {
  logintype: any;
  mobile: any;
  otptype: 'coe' | 'Sahara' | 'reg' | 'global';
  policynumber: any;
  dob: any;
  email?: string;
  annuityNo?: string;
}

interface ContactObj {
  mobile: string;
  email: string;
}


