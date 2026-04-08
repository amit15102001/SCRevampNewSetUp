import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription, interval, take } from 'rxjs';
import { CaptchaComponent } from '../../common-component/captcha/captcha.component';
import { DisplayPopUpComponent } from '../display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-mpin',
  standalone: false,
  templateUrl: './mpin.component.html',
  styleUrl: './mpin.component.scss',
})
export class MpinComponent {
  mpin: string[] = ["", "", "", "", "", ""];
  captchaValue!:number;
@ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  @ViewChildren('mpinInputF') mpinInputF: any;

  @ViewChild(CaptchaComponent)
  captchaComponent!: CaptchaComponent;
  @Input() data: any;
  @Input() captchaForm!: FormGroup;
  @Input() loading: boolean = false;
  @Input() reset: boolean =  false;
  @Output() clicked = new EventEmitter<void>();
  mpinForm!: FormGroup;


  @Output() captchaAnswerEvent = new EventEmitter<number>();

  constructor(private fb: FormBuilder) {
    this.mpinForm = this.fb.group({
      mpin: ['', [Validators.required, Validators.min(6)]]
    })
  }

  ngOnInit(): void {
    console.log(this.data);
    // this.isEmail(this.data.loginBy);
  }

  ngAfterViewInit(): void {
    const firstInput = this.mpinInputF.first;
    if (firstInput) {
      // firstInput.nativeElement.focus();
    }
  }

  ngOnDestroy(): void {
    // this.timerSub?.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['reset']?.currentValue) {
      this.mpinForm.reset()
      // this.resetMPINAndCaptcha();
    }

    console.log(this.captchaForm)
  }

  get captcha() {
    return this.captchaForm.get('captcha');
  }

  mpinInput(event: any, index: number) {
    const val = event.target.value;

    if (!/^\d$/.test(val)) {
      event.target.value = '';
      return;
    }

    this.mpin[index] = val;

    // Move to next
    if (index < 5) {
      this.mpinInputF.toArray()[index + 1].nativeElement.focus();
    }

    // Update your existing formControl
    this.mpinForm.get('mpin')?.setValue(this.mpin.join(''));
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    if (event.key === 'Backspace') {

      // If current box has a value → just clear it
      if (this.mpin[index] !== '') {
        this.mpin[index] = '';
        this.mpinForm.get('mpin')?.setValue(this.mpin.join(''));
        return;
      }

      // If current box is already empty → move to previous box
      if (index > 0) {
        this.mpinInputF.toArray()[index - 1].nativeElement.focus();
        this.mpin[index - 1] = '';   // clear previous box
        this.mpinForm.get('mpin')?.setValue(this.mpin.join(''));
      }
    }

  }

  onCaptchaInput(event: any) {
    const input = event.target as HTMLInputElement;
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
    if (['e', 'E', '+', '-'].includes(event.key)) {
      event.preventDefault();
    }
  }

  // validateMPIN() {
  //   if (this.mpinForm.valid) {
  //     this.clicked.emit(this.mpinForm.value);
  //   } else {
  //     this.displayPopUpComponent.showPopUp('Invalid form value');
  //   }
  // }

  sendOTP() {
    // this.resendOTP.emit();
  }

  // startTimer(duration: number = 50) {
  //   // Unsubscribe old timer if running
  //   this.timerSub?.unsubscribe();

  //   this.countdown = duration;
  //   this.timerSub = interval(1000)
  //     .pipe(take(duration))
  //     .subscribe({
  //       next: () => this.countdown--,
  //       complete: () => {
  //         this.countdown = 0; // ensure reset
  //       }
  //     });
  // }

  // get formattedCountdown(): string {
  //   const minutes = Math.floor(this.countdown / 60);
  //   const seconds = this.countdown % 60;
  //   return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  // }

  isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // get captcha() {
  //   return this.parentForm.get('captcha');
  // }

  // onCaptchaGenerated(ans: any) {
  //   this.captchaAnswerEvent.emit(ans);
  // }
  onCaptchaGenerated(ans: number) {
    this.captchaValue = ans; // store the correct captcha
    this.captchaAnswerEvent.emit(ans);
  }
  

  refreshCaptcha() {
    this.captchaComponent.generateCaptcha();
  }

  resetMPINAndCaptcha() {
    // Clear MPIN array
    this.mpin = ['', '', '', '', '', ''];
  
    // Reset MPIN form control
    this.mpinForm.reset();
  
    // Reset captcha input
    this.captchaForm.reset();
  
    // Refresh captcha image
    this.captchaComponent?.generateCaptcha();
  
    // Clear MPIN input boxes
    setTimeout(() => {
      this.mpinInputF.forEach((input:any) => {
        input.nativeElement.value = '';
      });
  
      // Focus first MPIN box
      // this.mpinInputF.first?.nativeElement.focus();
    });
  
    this.loading = false;
  }
  
  isLoginValid(): boolean {
    const loginBy = this.data?.loginBy;
    const loginId = this.data?.loginId;
    if (!loginBy || !loginId) return false;
  
    if (loginBy === 'email') {
      return this.isEmail(loginId);
    }
  
    if (loginBy === 'mobile') {
      return /^\d{10}$/.test(loginId);
    }
  
    if (loginBy === 'policy') {
      return loginId.length > 0;
    }
  
    return false;
  }
  
  
  validateMPIN() {
    const mpinValue = this.mpinForm.value.mpin;
    const captchaValue = this.captchaForm.value.captcha;
    console.log(this.data)
    // Check which login type is required
    if (!mpinValue || mpinValue.trim().length === 0) {

      if (this.data?.loginBy === 'policy') {
        this.displayPopUpComponent.showPopUp('Please enter your Policy Number.');
      } else if (this.data?.loginBy === 'mobile') {
        this.displayPopUpComponent.showPopUp('Please enter your Mobile Number.');
      } else if (this.data?.loginBy === 'email') {
        this.displayPopUpComponent.showPopUp('Please enter your Email.');
      } else {
        this.displayPopUpComponent.showPopUp('Please enter your MPIN.');
      }
      return;
    }
  
    // Captcha empty
    if (!captchaValue || captchaValue.toString().trim().length === 0) {
      this.displayPopUpComponent.showPopUp('Please enter captcha.');
      return;
    }
  
    // Incorrect captcha
    if (Number(captchaValue) !== this.captchaValue) {
      this.displayPopUpComponent.showPopUp('Incorrect captcha.');
      this.refreshCaptcha(); // Refresh captcha automatically
      this.captchaForm.reset(); // Clear the captcha input
      return;
    }
  
    // All validations passed → call API
    this.clicked.emit(this.mpinForm.value);
  }
  
  
  
  
  
}