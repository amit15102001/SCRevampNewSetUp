import { Component, OnInit, ViewChild, ViewChildren, ElementRef, AfterViewInit, Output, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SendMailService } from '../../services/send-mail/send-mail.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { Location } from "@angular/common";
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import moment from 'moment';
import { Modal } from 'bootstrap';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { ENDPOINTS } from '../../utils/endpoints';
import { finalize, switchMap, tap } from 'rxjs';
import { CryptoService } from '../../services/cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';

// import { RouteParamsService } from "src/app/services/route-params/route-params.service";
@Component({
  selector: 'app-contact-us-shared',
  standalone: false,
  templateUrl: './contact-us-shared.component.html',
  styleUrl: './contact-us-shared.component.scss',
})
export class ContactUsSharedComponent {
  @ViewChild('otpModalContactUS') otpModal!: ElementRef;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  contactForm!: FormGroup;
  captchaAnswer!: number;
  @Input() captchaForm!: FormGroup;
  submitted = false;
  private bsModal!: Modal;
  constructor(private fb: FormBuilder,
    private location: Location,
    private sendMailService: SendMailService,
    private stringConstantService: StringConstantService,
    public validationService: ValidationService,
    private apiService: ApiServiceService,
    private cs: CryptoService
    // public routeParamsService: RouteParamsService
  ) { }
  @Output() captchaAnswerEvent = new EventEmitter<number>();
  ngAfterViewInit() {
    // this.bsModal = new Modal(this.otpModal.nativeElement);
    this.bsModal = new Modal(this.otpModal.nativeElement, {
      backdrop: 'static',
      keyboard: false
    });
  }
  goBack() {
    // window.history.back();
    this.location.back();
  }
  get captcha() {
    return this.captchaForm.get('captcha');
  }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: [
        '',
        [Validators.required, Validators.pattern(/^[A-Za-z]+( [A-Za-z]+)*$/)]
      ],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^[6-9][0-9]{9}$/)]
      ],
      email: [
        '',
        [Validators.required, Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$")]
      ],
      captcha: [
        '',
        [Validators.required]
      ],
      description: ['']
    });

  }

  closeModal() {
    this.bsModal.hide();
    this.contactForm.reset();
    this.submitted = false;
  }

  onCaptchaGenerated(ans: number) {
    this.captchaAnswer = ans;          // store correct captcha
    this.captchaAnswerEvent.emit(ans); // optional if parent needs it
  }
  openModal() {
    this.bsModal.show();
    this.contactForm.reset();
    this.submitted = false;
  }

  onSubmit() {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }
    const userInput = Number(this.contactForm.value.captcha);

    if (userInput !== this.captchaAnswer) {
      this.displayPopUpComponent.showPopUp('Incorrect CAPTCHA!');
      return;
    }

    console.log(this.contactForm.value);

    console.log(this.contactForm.value);
    // API call here
    this.sendEmail();
    // var name = this.contactForm.value.name;
    // var email = this.contactForm.value.email;
    // var mobileNumber: any = this.contactForm.value.phone;
    // var discription = this.contactForm.value.description;
    // var type = this.sendMailService.sendMailConfig.requestACallback;
    // var infoMail = this.stringConstantService.infoMailId;
    // this.sendMailService
    //   .sendMailNew(
    //     "",
    //     "",
    //     infoMail,
    //     type,
    //     mobileNumber,
    //     name,
    //     mobileNumber,
    //     email,
    //     "",
    //     discription
    //   )
    //   .then((response: any) => {
    //     if (response == "1") {
    //       // this.routeParamsService.loginType = this.loginType;
    //       this.displayPopUpComponent.showPopUp(
    //         "Thank you for providing details. Our advisor will call you back soon.",
    //         // this.routeParamsService.redirectToHome
    //       );
    //       this.closeModal();
    //     } else {
    //       this.displayPopUpComponent.showPopUp(
    //         this.stringConstantService.serviceFailureMsg
    //       );
    //       this.closeModal();
    //     }
    //   });
  }

  sanitizeName(event: any) {
    let value = event.target.value;

    value = value.replace(/[^a-zA-Z ]/g, '');
    value = value.replace(/  +/g, ' ');
    value = value.trimStart();

    this.contactForm.get('name')?.setValue(value, { emitEvent: false });
  }

  sanitizeMobile(event: any) {
    let value = event.target.value;

    value = value.replace(/[^0-9]/g, '');
    value = value.slice(0, 10); // limit to 10 digits

    this.contactForm.get('phone')?.setValue(value, { emitEvent: false });
  }

  sanitizeEmail(event: any) {
    let value = event.target.value;

    // Allow letters, numbers, @ . _ -
    value = value.replace(/[^a-zA-Z0-9@._-]/g, '');

    // Allow only one @
    const atCount = (value.match(/@/g) || []).length;
    if (atCount > 1) {
      value = value.substring(0, value.lastIndexOf('@'));
    }

    this.contactForm.get('email')?.setValue(value, { emitEvent: false });
  }

  sanitizeDescription(event: any) {
    let value = event.target.value;

    value = value.replace(/[^a-zA-Z0-9 ]/g, '');
    value = value.replace(/  +/g, ' ');

    this.contactForm.get('description')?.setValue(value, { emitEvent: false });
  }

  sendEmail() {
    var name = this.contactForm.value.name;
    var email = this.contactForm.value.email;
    var mobileNumber: any = this.contactForm.value.phone;
    var discription = this.contactForm.value.description;
    var type = this.sendMailService.sendMailConfig.requestACallback;
    var infoMail = this.stringConstantService.infoMailId;
    let strRequest: any = {
      'Attachment': '',
      'fileName': '',
      'EmailTo': infoMail,
      'ContactNo': mobileNumber,
      'Name': name,
      'MobileNo': mobileNumber,
      'EmailID': email,
      'ProductName': '',
      'Description': discription,
      'Type': type
    }
    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);
    // this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

    //   tap((token: any) => {
    //     let lastUnderscoreIndex = token.token.lastIndexOf('_');
    //     let encryptedToken = '';
    //     let datePart = '';

    //     if (lastUnderscoreIndex !== -1) {
    //       encryptedToken = token.token.substring(0, lastUnderscoreIndex);
    //       datePart = token.token.substring(lastUnderscoreIndex + 1);
    //     }

    //     let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
    //     console.log(dtpr);

    //     sessionStorage.setItem('token', encryptedToken);
    //     sessionStorage.setItem('datePart', datePart);

    //     this.apiService.setToken(encryptedToken);
    //     this.apiService.setDateTime(datePart);
    //   }),

    //   // 👉 Call OTP API AFTER token API succeeds
    //   switchMap(() =>
    //     this.apiService.post(ENDPOINTS.POST.ContactInfoSendMailAPI, strRequest)
    //   )
    //   ,
    //   finalize(() => {
    //     this.apiService.hideLoader(uniqueLoaderId);
    //   })
    // )
    this.apiService.post(ENDPOINTS.POST.ContactInfoSendMailAPI, strRequest)
      .subscribe({
        next: (res: any) => {
          this.apiService.hideLoader(uniqueLoaderId);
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
            let checkStatus = originalResponse;
            if (checkStatus == 'Success') {
              this.displayPopUpComponent.showPopUp(
                "Thank you for providing details. Our advisor will call you back soon.",
                // this.routeParamsService.redirectToHome
              );
              this.closeModal();
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.serviceFailureMsg
              );
              this.closeModal();
            }
          }
        },

        error: (err: any) => {
          this.apiService.hideLoader(uniqueLoaderId);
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
  onCaptchaInput(event: any) {
    ;
    const input = event.target as HTMLInputElement;
    if (input.value.length > 3) {
      input.value = input.value.slice(0, 3);
    }
  }

}
