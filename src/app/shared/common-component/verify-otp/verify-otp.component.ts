import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, QueryList, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription, interval, take } from 'rxjs';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
// import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'sc-verify-otp',
  standalone: false,
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.scss'
})
export class VerifyOtpComponent implements OnInit, AfterViewInit, OnDestroy, OnChanges {
  otp: string[] = ["", "", "", "", "", ""];
  otpErrorMsg: any;
  // @ViewChildren('otpInput') otpInputs: any;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @Input() data: any;
  @Input() loading: boolean = false;
  @Input() triggerTimer: boolean = false;
  @Output() clicked = new EventEmitter<void>();
  @Output() resendOTP = new EventEmitter<void>();
  otpForm: FormGroup;
  // @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  countdown = 0;
  timerSub?: Subscription;
  maskedEmail: any;
  maskedMobile: any;

  constructor(private fb: FormBuilder, private sessionStorageService: SessionStorageService) {
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.min(6)]]
    })
  }

  ngOnInit(): void {
    console.log(this.data);
    // this.isEmail(this.data.loginBy);
    // let tempData: any = localStorage.getItem('logDetails') || null;
    let tempData: any = this.sessionStorageService.getLoginDetails();
    console.log(tempData)
    tempData = JSON.parse(tempData)
    console.log(tempData);
    let mobile = tempData.Table[0].MobileNumber;
    let email = tempData.Table[0].EmailId;
    this.maskedEmail = this.getMaskedEmail(email);
    this.maskedMobile = this.maskMobile(mobile);
  }

  ngAfterViewInit(): void {
    const firstInput = this.otpInputs.first;
    if (firstInput) {
      firstInput.nativeElement.focus();
    }
  }

  ngOnDestroy(): void {
    this.timerSub?.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['triggerTimer'] && this.triggerTimer) {
      this.startTimer(30);
    }
  }

  // onOtpInput(event: any, index: number) {
  //   const val = event.target.value;

  //   if (val.length > 1) {
  //     const otpDigits = val.replace(/\D/g, '').slice(0, 6).split('');

  //     otpDigits.forEach((digit: any, i: any) => {
  //       this.otp[i] = digit;

  //       const input = this.otpInputs.toArray()[i]?.nativeElement;
  //       if (input) {
  //         input.value = digit;
  //       }
  //     });

  //     this.otpForm.get('otp')?.setValue(this.otp.join(''));
  //     return;
  //   }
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

  // onOtpKeyDown(event: KeyboardEvent, index: number) {
  //   if (event.key === 'Backspace' && this.otp[index] === '' && index > 0) {
  //     this.otpInputs.toArray()[index - 1].nativeElement.focus();
  //   }
  // }
  // onOtpKeyDown(event: KeyboardEvent, index: number) {
  //   // if (event.key === 'Backspace' && this.otp[index] === '' && index > 0) {
  //   //   this.otpInputs.toArray()[index - 1].nativeElement.focus();
  //   const input = this.otpInputs.toArray()[index].nativeElement;
  //   // }
  //   if (event.key === 'Backspace' && input.value === '' && index > 0) {
  //     this.otpInputs.toArray()[index - 1].nativeElement.focus();
  //   }
  // }

  onOtpInput(event: any, index: number) {
    const val = event.target.value;

    //  Handle paste (multiple digits)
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

    //  Allow only single digit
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

  validateOTP() {
    console.log(this.otpForm.value)
    const otpValue = this.otpForm.value.otp;
    console.log(this.otpForm.value);
    if (!otpValue || otpValue.length < 6) {
      this.otpErrorMsg = 'Please enter valid OTP';
      return;
    }
    if (this.otpForm.valid) {
      this.otpErrorMsg = '';
      this.clicked.emit(this.otpForm.value);
    } else {
      this.displayPopUpComponent.showPopUp('Invalid form value');
    }
  }

  sendOTP() {
    this.resendOTP.emit();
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
        },
        complete: () => {
          this.countdown = 0;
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


  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = this.otpInputs.toArray()[index].nativeElement;

    if (event.key === 'Backspace') {
      event.preventDefault();

      // Case 1: Current box has value → clear it
      if (input.value) {
        input.value = '';
        this.otp[index] = '';
      } else if (index > 0) {
        // Case 2: Current box empty → move to previous and clear it else if (index > 0) €
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        prevInput.value = '';
        this.otp[index - 1] = '';
        prevInput.focus();
      }

      this.otpForm.get('otp')?.setValue(this.otp.join(''));

    }

    // Block non-numeric keys

    if (!/[0-9]/.test(event.key) &&
      event.key !== 'Backspace' &&
      event.key !== 'Tab') {
      event.preventDefault();
    }

  }

  // getMaskedMobile(mobile: any) {
  //   mobile = String(mobile);
  //   var last4 = mobile.substring(mobile.length - 4);
  //   var mask = mobile.substring(0, mobile.length - 4).replace(/\d/g, "*");
  //   return mask + last4;
  // }

  // getMaskedEmail(email: any) {
  //   var emailStr = email.split("");
  //   let finalArr: any[] = [];
  //   let len = emailStr.indexOf("@");
  //   emailStr.forEach((item: any, pos: any) => {
  //     pos >= 1 && pos <= len - 2
  //       ? finalArr.push("*")
  //       : finalArr.push(emailStr[pos]);
  //   });
  //   return finalArr.join("");
  // }

  getMaskedMobile(mobile: any) {
    if (mobile === null || mobile === undefined || mobile === '') {
      return 'xxxxxxxxxxxx';
    }

    const mobileStr = String(mobile).trim();

    if (mobileStr.length <= 4) {
      return 'xxxxxxxxxxxx';
    }

    const last4 = mobileStr.slice(-4);
    const masked = '*'.repeat(mobileStr.length - 4);

    return masked + last4;
  }



  private maskMobile(value: string | number): string {
    if (value === null || value === undefined || value === '') {
      return 'xxxxxxxxxxxx';
    }

    const str = String(value).trim();

    if (str.length <= 4) {
      return '*'.repeat(str.length);
    }

    return '*'.repeat(str.length - 4) + str.slice(-4);
  }



  getMaskedEmail(email: any) {
    if (!email || !String(email).includes('@')) {
      return 'xxxxxxxxxxxx';
    }

    const emailStr = String(email).split('');
    const atIndex = emailStr.indexOf('@');

    return emailStr
      .map((char, index) =>
        index >= 1 && index <= atIndex - 2 ? '*' : char
      )
      .join('');
  }


  getOTPSentMsg(mobile: any, email: any) {
    var isEmailExists = email ? true : false;
    const maskedMobile = this.getMaskedMobile(mobile);
    const maskedEmail = isEmailExists ? this.getMaskedEmail(email) : "";
    return `OTP has been sent to registered mobile number <span class="data">${maskedMobile}</span> ${isEmailExists ? `& Email Id <span class="data">${maskedEmail}</span>` : ""
      }. NRI Customers may please check the registered email ID for OTP sent.`;
  }
}