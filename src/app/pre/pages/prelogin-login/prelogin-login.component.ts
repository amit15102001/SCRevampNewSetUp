import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { RefreshTokenService } from '../../../shared/services/referashe_token/refresh-token.service';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { CommonFieldFormComponent } from '../../../shared/common-component/common-field-form/common-field-form.component';
import { VerifyOtpComponent } from '../../../shared/common-component/verify-otp/verify-otp.component';
import { validDateRangeValidator } from '../../../shared/validators/dateRangeValidator';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { Modal } from 'bootstrap';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { PreLoginService } from './pre-login.service';
import { WhatsappCheckBoxComponent } from '../../../shared/global-component/whatsapp-check-box/whatsapp-check-box.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { finalize, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { MpinService } from '../../../shared/common-component/mpin-success/mpin-success.service';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { policyValidator } from '../../../shared/validators/policyNoValidator';
import { strictEmailValidator } from '../../../shared/validators/emailValidators';
import { MpinComponent } from '../../../shared/global-component/mpin/mpin.component';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { EndSessionService } from '../../../shared/services/referashe_token/end-session.service';
import { NavMenuService } from '../../../shared/services/nav-menu/nav-menu.service';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
// import { MpinComponent } from '../../../shared/global-component/mpin/mpin.component';



declare const $: any;

@Component({
    selector: 'app-prelogin-login',
    standalone: false,
    templateUrl: './prelogin-login.component.html',
    styleUrl: './prelogin-login.component.scss'
})
export class PreloginLoginComponent implements AfterViewInit {
    @ViewChild(MpinComponent) mpinComponent?: MpinComponent;
    @ViewChild(VerifyOtpComponent) verifyComp?: VerifyOtpComponent;
    @ViewChild(CommonFieldFormComponent) commonComponent?: CommonFieldFormComponent;
    @ViewChild('msgModal') msgModal!: ElementRef;
    @ViewChild(WhatsappCheckBoxComponent)
    whatsAppOptComponent!: WhatsappCheckBoxComponent;
    private bsModal!: Modal;
    @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

    selectedTab: String = 'Mobile';
    isMobile: boolean = false;
    otpSent: boolean = false;
    loading: boolean = false;
    showmpin: boolean = false;
    showdob: boolean = true;
    showhidempin = true;
    validateOtpPayload: any;
    loginDetails: any = { Table: [] };
    userDetails: any = { Table: [], UniqueIdDetails: [] };
    mobileForm!: FormGroup;
    emailForm!: FormGroup;
    policyForm!: FormGroup;
    mpinForm!: FormGroup;
    commonForm!: FormGroup;
    jsFiles = [
        'assets/JS/tabs.js'
    ];
    headJSFile = [
        'assets/Bootstrap/bootstrap.bundle.min.js'
    ]

    loadStyles = [
        "assets/css/global.css",
        "assets/css/Bootstrap.min.css"
    ]
    triggerTimer!: boolean;
    captchaAnswer!: number;
    mobileForWhatsappOpt: string = "";

    userPolDet: any;
    userDetails1: any;
    private destroy$ = new Subject<void>();
    constructor(
        private mpinService: MpinService,
        private fb: FormBuilder,
        private apiService: ApiServiceService,
        private apiservice: ApiServiceService,
        private tknService: RefreshTokenService,
        private cs: CryptoService,
        private router: Router,
        private sessionStorageService: SessionStorageService,
        private encryptService: EncryptionService,
        private preLoginService: PreLoginService,
        private as: ApiServiceService,
    private stringConstantService :StringConstantService,
    private navmenu: NavMenuService,
private ES:EndSessionService) {

        this.mobileForm = this.fb.group({
            mobileNumber: ['', [Validators.required, Validators.pattern(/^[6-9](?!.*(\d)\1{5})\d{9}$/), Validators.maxLength(10)]]
        });

        this.emailForm = this.fb.group({
            email: ['', [Validators.required, strictEmailValidator(), Validators.maxLength(30)]],
        });

        this.policyForm = this.fb.group({
            policyNumber: ['', [Validators.required, policyValidator]],
        });

        // this.mpinForm = this.fb.group({
        //     mpin: ['', [Validators.required, Validators.pattern('^[0-9]{5}$')]],
        //     captcha: ['', Validators.required]
        // });

        this.commonForm = this.fb.group({
            dob: ['', [Validators.required, validDateRangeValidator()]],
            captcha: ['', Validators.required]
        })

        // this.mobileForm.get('otp')?.valueChanges.subscribe(val=> {
        //     console.log(val);
        // })
    }

    async ngOnInit() {
        this.sessionStorageService.removeItemInSessionStorage("sessionID");
        this.mpinService.triggerMpinLoginMethod$.pipe(takeUntil(this.destroy$)).subscribe((shouldTrigger) => {
            if (shouldTrigger) {
                this.navigateToSetUpMpin();
                this.mpinService.resetTrigger();
                this.resetForms();
            }
        })

        this.getToken();
    }

    ngAfterViewInit() {
        this.bsModal = new Modal(this.msgModal.nativeElement);
        // Optional: automatically start timer after view loads
        // this.verifyComp?.startTimer();
        this.isMobile =
      Capacitor.getPlatform() === 'ios' ||
      Capacitor.getPlatform() === 'android';
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();


    }

    onEmailInput(event: any) {
        const input = event.target as HTMLInputElement;
        if (input.value.length > 30) {
            input.value = input.value.slice(0, 30);
        }
        input.value = input.value.replace(/[^a-zA-Z0-9@.]/g, '');

    }

    resetForms() {

        this.mobileForm.reset();
        this.policyForm.reset();
        this.emailForm.reset();
        this.commonForm.reset();
        // this.mpinForm.reset();
        if (this.showmpin) {
            this.mpinComponent?.resetMPINAndCaptcha();
        } else {
            this.commonComponent?.refreshCaptcha();
        }


    }


    navigateToSetUpMpin() {
        this.showmpin = true;
        this.showdob = false;
        this.showhidempin = false;
        this.resetForms();
    }
    navigateToOTP() {
        this.showmpin = false;
        this.showdob = true;
        this.showhidempin = true;
        this.resetForms();
    }

    setSelectedTab(tab: string) {
        this.selectedTab = tab;
        this.resetForms();

    }

    isFormValid(): boolean {
        if (!this.commonForm.valid) return false;

        switch (this.selectedTab) {
            case 'Mobile':
                return this.mobileForm.valid;
            case 'Email':
                return this.emailForm.valid;
            case 'Policy':
                return this.policyForm.valid;
            default:
                return false;

        }
    }

    getToken() {

        this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).subscribe((token: any) => {
            let lastUnderscoreIndex = token.token.lastIndexOf('_');
            let encryptedToken;
            let datePart;
            if (lastUnderscoreIndex !== -1) {
                encryptedToken = token.token.substring(0, lastUnderscoreIndex);
                datePart = token.token.substring(lastUnderscoreIndex + 1);
            }

            let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);

            console.log(dtpr);

            let tkn: any = sessionStorage.setItem('token', encryptedToken);
            let dtp: any = sessionStorage.setItem('datePart', datePart);

            this.apiService.setToken(tkn);
            this.apiService.setDateTime(dtp);
        })
    }

     generateOTP() {
        let type = this.selectedTab;
        if (!this.isFormValid()) return;
        this.loading = true;
        let strRequest: any = { type };
        let dob = this.commonForm.value.dob;
        const userInput = parseInt(this.commonForm.value.captcha);
        if (userInput !== this.captchaAnswer) {
            this.commonComponent?.refreshCaptcha();
            this.displayPopUpComponent.showPopUp('Incorrect CAPTCHA!');
            this.loading = false;
            return;
        }
        if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
            strRequest = { ...strRequest, loginBy: this.mobileForm.value.mobileNumber, dob: dob };
            this.validateOtpPayload = strRequest;
            sessionStorage.setItem('loginBy', this.mobileForm.value.mobileNumber);
            let obj: any = { type: type, mode: "O" };
            sessionStorage.setItem('mode', JSON.stringify(obj));
        }
        else if (type == 'Email' && this.emailForm.get('email')?.valid) {
            strRequest = { ...strRequest, loginBy: this.emailForm.value.email, dob: dob };
            this.validateOtpPayload = strRequest;
            sessionStorage.setItem('loginBy', this.emailForm.value.email);
            let obj: any = { type: type, mode: "O" };
            sessionStorage.setItem('mode', JSON.stringify(obj));
        }
        else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
            strRequest = { ...strRequest, loginBy: this.policyForm.value.policyNumber, dob: dob };
            this.validateOtpPayload = strRequest;
            sessionStorage.setItem('loginBy', this.policyForm.value.policyNumber);
            let obj: any = { type: type, mode: "O" };
            sessionStorage.setItem('mode', JSON.stringify(obj));

        }
        else {
            this.displayPopUpComponent.showPopUp(
                'Please enter valid mobile or email first'
            );
            this.loading = false;
            return;
        }

        console.log('OTP Request Payload:', strRequest);
        const uniqueLoaderId = String(Math.random());
        this.as.showLoader(uniqueLoaderId);
        this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
            tap((token: any) => {
                let lastUnderscoreIndex = token.token.lastIndexOf('_');
                let encryptedToken = '';
                let datePart = '';
                if (lastUnderscoreIndex !== -1) {
                    encryptedToken = token.token.substring(0, lastUnderscoreIndex);
                    datePart = token.token.substring(lastUnderscoreIndex + 1);
                }

                sessionStorage.setItem('token', encryptedToken);
                sessionStorage.setItem('datePart', datePart);

                this.apiService.setToken(encryptedToken);
                this.apiService.setDateTime(datePart);
            }),
            switchMap(() =>
                this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest)
            ),
            finalize(() => {
                this.as.hideLoader(uniqueLoaderId);
                this.loading = false;
            })
        ).subscribe({
            next: (res: any) => {
                this.loginDetails = this.cs.decryptKey(
                    res.response,
                    environment.key,
                    environment.iv
                );
                // localStorage.setItem('logDetails', this.loginDetails);
                this.sessionStorageService.setLoginDetails(this.loginDetails);
                let data = JSON.parse(this.loginDetails);
                if (data.Table[0].Message == 'Session Active') {
                    this.otpSent = false;
                    this.bsModal.show();

                }
                else if (data.Table[0].Message == 'Record not found') {
                    this.otpSent = false;
                    if (type == 'Policy') {
                        this.displayPopUpComponent.showPopUp(
                            "Mobile number is not registered with this policy. Please call Toll free number 1800 267 9090 for further assistance."
                        );
                    } else {
                        this.displayPopUpComponent.showPopUp(
                            "Your mobile no or Email is not registered with us. Kindly approach nearest SBI Life branch executive to register your mobile number."
                        );
                    }
                    this.resetForms();

                }else if (data.Table[0].Message == 'Multiple ClientId') {
                    this.otpSent = false;
                    this.displayPopUpComponent.showPopUp(this.stringConstantService.loginErr.multipleClientsLinkedMsg);
                    this.resetForms();
                }
                else if (data.Table[0].Message == 'Exceeded number of OTP Generate') {
                    this.otpSent = false;
                    this.displayPopUpComponent.showPopUp('Exceeded number of OTP Generate');
                    this.resetForms();
                }
                else {
                    this.otpSent = true;
                    this.triggerTimer = !this.triggerTimer;
                    this.verifyComp?.startTimer(30);
                    this.ES.startSessionTimer();
                }
            },
            error: (err: any) => {
                if (err?.error?.Message == undefined) {
                    this.displayPopUpComponent.showPopUp('Please try after some time');
                } else {
                    this.displayPopUpComponent.showPopUp(err.error.Message);
                }

                this.commonComponent?.refreshCaptcha();
            },
            complete: () => {
                console.log('Generate OTP API flow completed');
            }
        });
    }


    // async generateOTP() {
    //     let type = this.selectedTab;
    //     if (!this.isFormValid()) return;
    //     this.loading = true;
    //     let strRequest: any = { type };
    //     let dt: any = this.commonForm.value.dob;
    //     const [year, month, day] = dt.split('-');
    //     let dob = this.commonForm.value.dob;
    //     const userInput = parseInt(this.commonForm.value.captcha);

    //     if (userInput !== this.captchaAnswer) {
    //         //   this.toastr.error('Incorrect CAPTCHA!');
    //         this.commonComponent?.refreshCaptcha();
    //         this.displayPopUpComponent.showPopUp(
    //             'Incorrect CAPTCHA!'
    //         );
    //         this.loading = false;
    //         this.commonComponent?.refreshCaptcha();
    //         return;
    //     } else {
    //         if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
    //             strRequest = { ...strRequest, loginBy: this.mobileForm.value.mobileNumber, dob: dob };
    //             this.validateOtpPayload = strRequest;
    //             sessionStorage.setItem('loginBy', this.mobileForm.value.mobileNumber)
    //             let obj: any = { type: type, mode: "O" }
    //             sessionStorage.setItem('mode', JSON.stringify(obj));

    //         } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
    //             strRequest = { ...strRequest, loginBy: this.emailForm.value.email, dob: dob };
    //             this.validateOtpPayload = strRequest;
    //             sessionStorage.setItem('loginBy', this.emailForm.value.email)
    //             let obj: any = { type: type, mode: "O" }
    //             sessionStorage.setItem('mode', JSON.stringify(obj));

    //         } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
    //             strRequest = { ...strRequest, loginBy: this.policyForm.value.policyNumber, dob: dob };
    //             this.validateOtpPayload = strRequest;
    //             sessionStorage.setItem('loginBy', this.policyForm.value.policyNumber)
    //             let obj: any = { type: type, mode: "O" }
    //             sessionStorage.setItem('mode', JSON.stringify(obj));

    //         } else {
    //             this.displayPopUpComponent.showPopUp(
    //                 'Please enter valid mobile or email first'
    //             );
    //             // this.loading = false; //new change
    //             //   this.toastr.error('Please enter valid mobile or email first');
    //         }

    //         // //new change
    //         // this.otpSent = true;
    //         // this.triggerTimer = true;

    //         // // Force immediate render (removes visible delay)
    //         // this.cdr.detectChanges();
    //         // //new change
    //        await this.getToken();

    //         setTimeout(() => {
    //             const uniqueLoaderId = String(Math.random());
    //             this.as.showLoader(uniqueLoaderId);
    //             this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest).subscribe({
    //                 next: (res: any) => {
    //                     this.as.hideLoader(uniqueLoaderId);
    //                     this.loginDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
    //                     localStorage.setItem('logDetails', this.loginDetails);
    //                 },
    //                 error: (err: any) => {
    //                     this.as.hideLoader(uniqueLoaderId);
    //                     if (err?.error?.Message == undefined) {
    //                         this.displayPopUpComponent.showPopUp(
    //                             "Please try after some time"
    //                         );
    //                     } else {
    //                         this.displayPopUpComponent.showPopUp(
    //                             err.error.Message
    //                         );
    //                     }

    //                     this.commonComponent?.refreshCaptcha();
    //                     // let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
    //                     //   this.toastr.error(err.error.Message);
    //                     this.loading = false;
    //                 },
    //                 complete: () => {
    //                     this.as.hideLoader(uniqueLoaderId);
    //                     let data = JSON.parse(this.loginDetails);
    //                     if (data.Table[0].Message == 'Session Active') {
    //                         this.otpSent = false;
    //                         this.loading = false;
    //                         this.bsModal.show();
    //                     } else if (data.Table[0].Message == 'Record not found') {
    //                         this.otpSent = false;
    //                         this.loading = false;
    //                         // this.displayPopUpComponent.showPopUp(
    //                         //     'Invalid User'
    //                         // );
    //                         if (type == 'Policy') {
    //                             this.displayPopUpComponent.showPopUp(
    //                                 "Mobile number is not registered with this policy. Please call Toll free number 1800 267 9090 for further assistance.",
    //                             );
    //                         } else {
    //                             this.displayPopUpComponent.showPopUp(
    //                                 "Your mobile no or Email is not registered with us. Kindly approach nearest SBI Life branch executive to register your mobile number.",
    //                             );

    //                         }

    //                         this.resetForms()
    //                         //   this.toastr.error('Invalid User');
    //                     } else if (data.Table[0].Message == 'Exceeded number of OTP Generate') {
    //                         this.otpSent = false;
    //                         this.loading = false;
    //                         this.displayPopUpComponent.showPopUp(
    //                             'Exceeded number of OTP Generate'
    //                         );
    //                         this.resetForms();
    //                         //   this.toastr.error('Exceeded number of OTP Generate');
    //                     } else {
    //                         this.otpSent = true;
    //                         this.loading = false;
    //                         this.triggerTimer = !this.triggerTimer;
    //                         this.verifyComp?.startTimer(30);
    //                     }

    //                 }
    //             });
    //         }, 1500);
    //         console.log(this.validateOtpPayload);

    //     }

    //     // this.otpSent = true;
    //     // this.loading = false;
    // }
    //   generateOTP() {
    //       let type = this.selectedTab;
    //       if (!this.isFormValid()) return;
    //       this.loading = true;
    //       let strRequest: any = { type };
    //       let dt: any = this.commonForm.value.dob;
    //       const [year, month, day] = dt.split('-');
    //       let dob =  this.commonForm.value.dob;
    //       const userInput = parseInt(this.commonForm.value.captcha);

    //       if (userInput !== this.captchaAnswer) {
    //         //   this.toastr.error('Incorrect CAPTCHA!');
    //           alert('Incorrect CAPTCHA!');
    //           this.loading = false;
    //           this.commonComponent?.refreshCaptcha();
    //           this.cdr.detectChanges();
    //           return;
    //       } else {
    //           if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
    //               strRequest = { ...strRequest, loginBy: this.mobileForm.value.mobileNumber, dob: dob };
    //               this.validateOtpPayload = strRequest;

    //           } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
    //               strRequest = { ...strRequest, loginBy: this.emailForm.value.email, dob: dob };
    //               this.validateOtpPayload = strRequest;

    //           } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
    //               strRequest = { ...strRequest, loginBy: this.policyForm.value.policyNumber, dob: dob };
    //               this.validateOtpPayload = strRequest;

    //           } else {
    //               alert('Please enter valid mobile or email first');
    //             //   this.toastr.error('Please enter valid mobile or email first');
    //           }
    //           console.log(this.validateOtpPayload);
    //           this.apiService.post(ENDPOINTS.AUTH.GENERATE_OTP, strRequest).subscribe({
    //               next: (res: any) => {
    //                   this.loginDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
    //                   localStorage.setItem('logDetails', this.loginDetails);
    //               },
    //               error: (err:any) => {
    //                   // let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
    //                   alert(err.error.Message);
    //                 //   this.toastr.error(err.error.Message);
    //                   this.loading = false;
    //               },
    //               complete: () => {
    //                   let data = JSON.parse(this.loginDetails);
    //                 //   if (data.Table[0].Message == 'Session Active') {
    //                 //       this.otpSent = false;
    //                 //       this.loading = false;
    //                 //       this.bsModal.show();
    //                 //   } else 
    //                     if (data.Table[0].Message == 'Record not found') {
    //                       this.otpSent = false;
    //                       this.loading = false;
    //                       alert('Invalid User');
    //                     //   this.toastr.error('Invalid User');
    //                   } else if (data.Table[0].Message == 'Exceeded number of OTP Generate') {
    //                       this.otpSent = false;
    //                       this.loading = false;
    //                       alert('Exceeded number of OTP Generate');
    //                     //   this.toastr.error('Exceeded number of OTP Generate');
    //                   } else {
    //                       this.otpSent = true;
    //                       this.loading = false;
    //                       this.triggerTimer = true;
    //                   }

    //               }
    //           });
    //       }

    //       // this.otpSent = true;
    //       // this.loading = false;
    //   }

    validateOTP(otpdata: any) {
        this.loading = true;
        // const form = this.selectedTab === 'Mobile' ? this.mobileForm : this.emailForm;
        let type = this.selectedTab;
        const otp = otpdata.otp;
        let strRequest: any = { type };
        if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
            strRequest = { ...strRequest, otp: otp, loginBy: this.mobileForm.value.mobileNumber };
            sessionStorage.setItem('loginBy', this.mobileForm.value.mobileNumber);
            let obj: any = { type: type, mode: "O" }
            sessionStorage.setItem('mode', JSON.stringify(obj));

        } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
            strRequest = { ...strRequest, otp: otp, loginBy: this.emailForm.value.email };
            sessionStorage.setItem('loginBy', this.emailForm.value.email)
            let obj: any = { type: type, mode: "O" }
            sessionStorage.setItem('mode', JSON.stringify(obj));

        } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
            strRequest = { ...strRequest, otp: otp, loginBy: this.policyForm.value.policyNumber };
            sessionStorage.setItem('loginBy', this.policyForm.value.policyNumber)
            let obj: any = { type: type, mode: "O" }
            sessionStorage.setItem('mode', JSON.stringify(obj));

        } else {
            this.displayPopUpComponent.showPopUp(
                'Please enter valid mobile or email first'
            );
        }

        // let data = {
        //     loginBy: this.mobileForm.get('mobileNumber')?.value,
        //     otp: otp,
        //     type: this.selectedTab
        // };
        const uniqueLoaderId = String(Math.random());
        this.as.showLoader(uniqueLoaderId);
        this.apiService.post(ENDPOINTS.AUTH.VALIDATE_OTP, strRequest).subscribe({
            next: (res: any) => {
                this.as.hideLoader(uniqueLoaderId);
                this.userDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
                // localStorage.setItem('userData', this.userDetails);
                this.sessionStorageService.setUserData(this.userDetails);
                this.navmenu.setUser(JSON.parse(this.userDetails));
                this.userPolDet = JSON.parse(this.userDetails);
                console.log(this.userDetails, "this.userDetails");
                var encryptedPassword = this.encryptService.encrypt6PinPassword(otp);
                this.sessionStorageService.setSessionId(
                    this.generateSessionID());


                console.log(this.userPolDet?.Table?.[0]?.PL_PERSON_ID, "this.userDetails.Table.PL_PERSON_ID")
                this.sessionStorageService.setCustomerID(this.userPolDet?.Table?.[0]?.PL_PERSON_ID,);
                this.sessionStorageService.setCustomerMobile(this.userPolDet?.Table?.[0]?.PR_MOBILE);
                // this.sessionStorageService.setHolderName(this.userPolDet?.Table?.[0]?.PR_FULL_NM);
                this.sessionStorageService.setAuthData("O", this.userPolDet?.Table?.[0]?.PR_MOBILE, encryptedPassword);
///sssprod
                // this.sessionStorageService.setAuthData("O", this.userPolDet?.Table?.[0]?.PR_MOBILE, otp);
///sssprod
                this.sessionStorageService.setCustomerEmail(this.userPolDet?.Table?.[0]?.PR_EMAIL);
                this.sessionStorageService.setCustomerDOB(this.userPolDet?.Table?.[0]?.HOLDERPERSONDOB);
                this.sessionStorageService.setCustomerPAN(this.userPolDet?.Table?.[0]?.HOLDERPANNUMBER);
                this.sessionStorageService.setCustomerPANStatus(this.userPolDet?.Table?.[0]?.AADHARSEEDING, this.userPolDet?.Table?.[0]?.PANSTATUS);
                // this.saveWAGTM(this.userPolDet?.Table?.[0]?.PR_MOBILE);


            },
            error: (err: any) => {
                this.as.hideLoader(uniqueLoaderId);
                console.log(err);
                let msg = this.cs.decryptKey(err?.error?.text, environment.key, environment.iv);
                this.displayPopUpComponent.showPopUp(
                    msg
                );
                //   this.toastr.error(msg);
                this.loading = false;
            },
            complete: () => {
                this.as.hideLoader(uniqueLoaderId);
                let data = JSON.parse(this.userDetails);
                if (data == "" || data == undefined || data == null) {
                    this.displayPopUpComponent.showPopUp(
                        'Please try after some time'
                    );
                    //   this.toastr.error('No response');
                    this.otpSent = false;
                    this.loading = false;
                } else if (data.Table[0].hasOwnProperty('Message')) {
                    let attempt = parseInt(data.Table[0].Message.split('_').pop() || '0', 10);
                    if (attempt >= 4) {
                        this.displayPopUpComponent.showPopUp(
                            'Invalid OTP - you have reached maximum attempts.'
                        );
                        //   this.toastr.error('Invalid OTP - you have reached maximum attempts.');
                        this.otpSent = false;
                        this.loading = false;
                        this.mobileForm.reset();
                        this.policyForm.reset();
                        this.emailForm.reset();
                        this.commonForm.reset();
                    } else if (attempt >= 0 && attempt < 4) {
                        this.displayPopUpComponent.showPopUp(
                            `Invalid OTP.`
                        );
                        //   this.toastr.error(`Invalid OTP.`);
                        this.loading = false;
                    }

                } else {
                    sessionStorage.setItem('loginCheck', String(true));
                    //   this.tknService.sartSessionWatcher();
                    this.router.navigate(['post/home']);
                    this.loading = false;
                }
            }
        })

    }

    validateMPIN(mpindata: any) {
        this.loading = true;
        let type = this.selectedTab;
        if (this.isFormValid()) {
            this.displayPopUpComponent.showPopUp('Please enter your login details.');
            this.loading = false;
            return;
        }
        if (type == 'Mobile' && !this.mobileForm.get('mobileNumber')?.valid) {
            this.displayPopUpComponent.showPopUp('Please enter your Mobile Number.');
            this.loading = false;
            return;
        } else if (type == 'Email' && !this.emailForm.get('email')?.valid) {
            this.displayPopUpComponent.showPopUp('Please enter your Email.');
            this.loading = false;
            return;
        } else if (type == 'Policy' && !this.policyForm.get('policyNumber')?.valid) {
            this.displayPopUpComponent.showPopUp('Please enter your Policy Number.');
            this.loading = false;
            return;
        }
        const mpin = mpindata.mpin;
        let strRequest: any = { type };

        if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
            strRequest = { ...strRequest, mpin: mpin, loginBy: this.mobileForm.value.mobileNumber };
            sessionStorage.setItem('loginBy', this.mobileForm.value.mobileNumber);
            let obj: any = { type: type, mode: "M" };
            sessionStorage.setItem('mode', JSON.stringify(obj));

        } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
            strRequest = { ...strRequest, mpin: mpin, loginBy: this.emailForm.value.email };
            sessionStorage.setItem('loginBy', this.emailForm.value.email);
            let obj: any = { type: type, mode: "M" };
            sessionStorage.setItem('mode', JSON.stringify(obj));

        } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
            strRequest = { ...strRequest, mpin: mpin, loginBy: this.policyForm.value.policyNumber };
            sessionStorage.setItem('loginBy', this.policyForm.value.policyNumber);
            let obj: any = { type: type, mode: "M" };
            sessionStorage.setItem('mode', JSON.stringify(obj));
        }
        console.log(strRequest);
        const uniqueLoaderId = String(Math.random());
        this.as.showLoader(uniqueLoaderId);
        this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(
            tap((token: any) => {
                let lastUnderscoreIndex = token.token.lastIndexOf('_');
                let encryptedToken = '';
                let datePart = '';

                if (lastUnderscoreIndex !== -1) {
                    encryptedToken = token.token.substring(0, lastUnderscoreIndex);
                    datePart = token.token.substring(lastUnderscoreIndex + 1);
                }

                let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
                console.log(dtpr);
                sessionStorage.setItem('token', encryptedToken);
                sessionStorage.setItem('datePart', datePart);
                this.apiService.setToken(encryptedToken);
                this.apiService.setDateTime(datePart);
            }),
            switchMap(() => this.apiService.post(ENDPOINTS.AUTH.MPIN, strRequest)),
            finalize(() => {
                this.as.hideLoader(uniqueLoaderId);
                this.loading = false;
            })
        ).subscribe({
            next: (res: any) => {
                this.userDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
                // localStorage.setItem('userData', this.userDetails);
                this.sessionStorageService.setUserData(this.userDetails);
                this.navmenu.setUser(JSON.parse(this.userDetails));
                this.userDetails1 = JSON.parse(this.userDetails);
                var encryptedPassword = this.encryptService.encrypt6PinPassword(mpin);
                this.sessionStorageService.setSessionId(this.generateSessionID());
                this.sessionStorageService.setCustomerID(this.userDetails1?.Table?.[0]?.PL_PERSON_ID);
                this.sessionStorageService.setCustomerMobile(this.userDetails1?.Table?.[0]?.PR_MOBILE);
                this.sessionStorageService.setAuthData("M", this.userDetails1?.Table?.[0]?.PR_MOBILE, encryptedPassword);
                this.sessionStorageService.setCustomerEmail(this.userDetails1?.Table?.[0]?.PR_EMAIL);
                this.sessionStorageService.setCustomerDOB(this.userDetails1?.Table?.[0]?.HOLDERPERSONDOB);
                this.sessionStorageService.setCustomerPAN(this.userDetails1?.Table?.[0]?.HOLDERPANNUMBER);
                this.sessionStorageService.setCustomerPANStatus(this.userDetails1?.Table?.[0]?.AADHARSEEDING, this.userDetails1?.Table?.[0]?.PANSTATUS);
                // this.saveWAGTM(this.userDetails1?.Table?.[0]?.PR_MOBILE);
            },

            error: (err: any) => {
                let msg = this.cs.decryptKey(err.error?.text, environment.key, environment.iv);
                if (err?.error?.Message == undefined) {
                    this.displayPopUpComponent.showPopUp("Please try after some time");
                } else {
                    this.displayPopUpComponent.showPopUp(err.error.Message);
                }
                this.resetForms();
                this.commonComponent?.refreshCaptcha();
                this.loading = false; // ✅ keep it exactly
            },

            complete: () => {
                let data = JSON.parse(this.userDetails);
                if (data == "" || data == undefined || data == null) {
                    this.displayPopUpComponent.showPopUp('Please try after some time');
                    this.otpSent = false;
                    this.loading = false;

                } else if (data.Table[0].Message == 'Session Active') {
                    this.otpSent = false;
                    this.loading = false;
                    this.bsModal.show();

                }else if (data.Table[0].Message == 'Multiple ClientId') {
                    this.otpSent = false;
                    this.displayPopUpComponent.showPopUp(this.stringConstantService.loginErr.multipleClientsLinkedMsg);
                    this.resetForms();
                }
                 else if (data.Table[0].hasOwnProperty('Message')) {
                    if(data.Table[0].Message == 'Invalid Credential'){
                        this.displayPopUpComponent.showPopUp(`Invalid Credential`);
                        this.resetForms();
                        this.loading = false;
                        this.otpSent = false;
                        return
                    }
                    let attempt = parseInt(data.Table[0].Message.split('_').pop() || '0', 10);

                    if (attempt >= 4) {
                        this.displayPopUpComponent.showPopUp('Invalid MPIN - you have reached maximum attempts.');
                        this.otpSent = false;
                        this.loading = false;
                        this.mobileForm.reset();
                        this.policyForm.reset();
                        this.emailForm.reset();
                        this.commonForm.reset();
                        this.resetForms();

                    } else if (attempt >= 0 && attempt < 4) {
                        this.displayPopUpComponent.showPopUp(`Invalid MPIN.`);
                        this.resetForms();
                        this.loading = false;
                    }

                } else {
                    sessionStorage.setItem('loginCheck', String(true));
                    this.router.navigate(['post/home']);
                    this.loading = false;
                    this.ES.startSessionTimer();
                }

            }
        });

    }


    // async validateMPIN(mpindata: any) {
    //      this.loading = true;
    //     let type = this.selectedTab;
    //     if (this.isFormValid()) {
    //         this.displayPopUpComponent.showPopUp(
    //             'Please enter your login details.'
    //         );
    //         return
    //     }
    //     if (type == 'Mobile' && !this.mobileForm.get('mobileNumber')?.valid) {
    //         this.displayPopUpComponent.showPopUp(
    //             'Please enter your Mobile Number.'
    //         );
    //         return
    //     } else if (type == 'Email' && !this.emailForm.get('email')?.valid) {
    //         this.displayPopUpComponent.showPopUp(
    //             'Please enter your Email.'
    //         );
    //         return

    //     } else if (type == 'Policy' && !this.policyForm.get('policyNumber')?.valid) {
    //         this.displayPopUpComponent.showPopUp(
    //             'Please enter your Policy Number.'
    //         );
    //         return
    //     }

       
    //     // let type = this.selectedTab;
    //     const mpin = mpindata.mpin;
    //     let strRequest: any = { type };
    //     if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
    //         strRequest = { ...strRequest, mpin: mpin, loginBy: this.mobileForm.value.mobileNumber };
    //         sessionStorage.setItem('loginBy', this.mobileForm.value.mobileNumber);
    //         let obj: any = { type: type, mode: "M" }
    //         sessionStorage.setItem('mode', JSON.stringify(obj));

    //     } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
    //         strRequest = { ...strRequest, mpin: mpin, loginBy: this.emailForm.value.email };
    //         sessionStorage.setItem('loginBy', this.emailForm.value.email)
    //         let obj: any = { type: type, mode: "M" }
    //         sessionStorage.setItem('mode', JSON.stringify(obj));

    //     } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
    //         strRequest = { ...strRequest, mpin: mpin, loginBy: this.policyForm.value.policyNumber };
    //         sessionStorage.setItem('loginBy', this.policyForm.value.policyNumber)
    //         let obj: any = { type: type, mode: "M" }
    //         sessionStorage.setItem('mode', JSON.stringify(obj));

    //     } else {
    //         // alert('Please enter valid mobile or email first');
    //     }

    //     console.log(strRequest);
    //     await this.getToken();
    //     setTimeout(() => {
    //         const uniqueLoaderId = String(Math.random());
    //         this.as.showLoader(uniqueLoaderId);
    //         this.apiService.post(ENDPOINTS.AUTH.MPIN, strRequest).subscribe({
    //             next: (res) => {
    //                 this.as.hideLoader(uniqueLoaderId);
    //                 console.log(res);
    //                 this.userDetails = this.cs.decryptKey(res.response, environment.key, environment.iv);
    //                 localStorage.setItem('userData', this.userDetails);
    //                 this.userDetails1 = JSON.parse(this.userDetails);
    //                 console.log(this.userDetails, "this.userDetails");
    //                 var encryptedPassword = this.encryptService.encrypt6PinPassword(mpin);
    //                 this.sessionStorageService.setSessionId(
    //                     this.generateSessionID());


    //                 console.log(this.userDetails1?.Table?.[0]?.PL_PERSON_ID, "this.userDetails.Table.PL_PERSON_ID")
    //                 this.sessionStorageService.setCustomerID(this.userDetails1?.Table?.[0]?.PL_PERSON_ID,);
    //                 this.sessionStorageService.setCustomerMobile(this.userDetails1?.Table?.[0]?.PR_MOBILE);
    //                 // this.sessionStorageService.setHolderName(this.userDetails1?.Table?.[0]?.PR_FULL_NM);
    //                 this.sessionStorageService.setAuthData("M", this.userDetails1?.Table?.[0]?.PR_MOBILE, encryptedPassword);
    //                 this.sessionStorageService.setCustomerEmail(this.userDetails1?.Table?.[0]?.PR_EMAIL);
    //                 this.sessionStorageService.setCustomerDOB(this.userDetails1?.Table?.[0]?.HOLDERPERSONDOB);
    //                 this.sessionStorageService.setCustomerPAN(this.userDetails1?.Table?.[0]?.HOLDERPANNUMBER);
    //                 this.sessionStorageService.setCustomerPANStatus(this.userDetails1?.Table?.[0]?.AADHARSEEDING, this.userDetails1?.Table?.[0]?.PANSTATUS);
    //                 this.saveWAGTM(this.userDetails1?.Table?.[0]?.PR_MOBILE);
    //             },
    //             error: (err) => {
    //                 this.as.hideLoader(uniqueLoaderId);
    //                 let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
    //                 // alert(msg);
    //                 // this.resetForms()
    //                 if (err?.error?.Message == undefined) {
    //                     this.displayPopUpComponent.showPopUp(
    //                         "Please try after some time"
    //                     );
    //                 } else {
    //                     this.displayPopUpComponent.showPopUp(
    //                         err.error.Message
    //                     );
    //                 }

    //                 this.resetForms();
    //                 this.commonComponent?.refreshCaptcha();
    //                 //   this.toastr.error(msg);
    //                 this.loading = false;

    //             }, complete: () => {
    //                 this.as.hideLoader(uniqueLoaderId);
    //                 let data = JSON.parse(this.userDetails);
    //                 if (data == "" || data == undefined || data == null) {
    //                     // alert('No response');
    //                     // this.resetForms()
    //                     this.displayPopUpComponent.showPopUp(
    //                         'Please try after some time'
    //                     );
    //                     //   this.toastr.error('No response');
    //                     this.otpSent = false;
    //                     this.loading = false;
    //                 } else if (data.Table[0].Message == 'Session Active') {
    //                     this.otpSent = false;
    //                     this.loading = false;
    //                     this.bsModal.show();
    //                 } else if (data.Table[0].hasOwnProperty('Message')) {
    //                     let attempt = parseInt(data.Table[0].Message.split('_').pop() || '0', 10);
    //                     if (attempt >= 4) {
    //                         this.displayPopUpComponent.showPopUp(
    //                             'Invalid MPIN - you have reached maximum attempts.'
    //                         );
    //                         // alert('Invalid OTP - you have reached maximum attempts.');
    //                         //   this.toastr.error('Invalid OTP - you have reached maximum attempts.');
    //                         this.otpSent = false;
    //                         this.loading = false;
    //                         this.mobileForm.reset();
    //                         this.policyForm.reset();
    //                         this.emailForm.reset();
    //                         this.commonForm.reset();
    //                         this.resetForms();
    //                     } else if (attempt >= 0 && attempt < 4) {
    //                         this.displayPopUpComponent.showPopUp(
    //                             `Invalid MPIN.`
    //                         );
    //                         this.resetForms()
    //                         // alert(`Invalid OTP.`);
    //                         //   this.toastr.error(`Invalid OTP.`);
    //                         this.loading = false;
    //                     }

    //                 } else {
    //                     sessionStorage.setItem('loginCheck', String(true));
    //                     //   this.tknService.sartSessionWatcher();
    //                     this.router.navigate(['postLogin/home']);
    //                     this.loading = false;
    //                 }
    //             }
    //         })
    //     }, 1500)

    // }


    generateSessionID = () => {
        // this.apiService.IDGenerator();
        // return this.apiService.generate();
        console.log(this.apiService.IDGenerator())
        return this.apiService.IDGenerator();

    };

    // saveWAGTM = (mobile: any) => {
    //     this.mobileForWhatsappOpt = String(mobile);

    //     this.preLoginService.saveGTMCode().then(() => {
    //         // Check if the component is rendered

    //         this.whatsAppOptComponent.onChangeWhatsappOpt().then(() => {
    //             this.redirectToPost();
    //         });

    //     });
    // };

    redirectToPost() {
        this.router.navigate(['/post'])
        //     , {
        //     state: {
        //       pinLength: this.getPINNumber()
        //         ? this.loginForm.value.pin?.length
        //         : 0,
        //     },
        //   });
    }



    loginMpin() {
        if (this.mpinForm.valid) {
            console.log('Login with MPIN', this.mpinForm.value.mpin);
        } else {
            this.mpinForm.markAllAsTouched();
        }
    }

    signOutAllSession() {
        var ref: any = this;
        // var tempinitialObj: any = localStorage.getItem('logDetails') || null
        var tempinitialObj: any = this.sessionStorageService.getLoginDetails();
        var initialObj = JSON.parse(tempinitialObj);
        // var tempMpinUserData: any = localStorage.getItem('userData') || null
        var tempMpinUserData: any = this.sessionStorageService.getUserData();
        var mpinUserData = JSON.parse(tempMpinUserData);
        let mode: any = sessionStorage.getItem('mode');
        mode = JSON.parse(mode);
        let loginBy = sessionStorage.getItem('loginBy');
        let type = this.selectedTab;
        let data: any;
        if (mode.mode == 'M') {
            data = {
                loginBy: loginBy,
                uniqueid: mpinUserData.Table[0].UniqueID,
                type: mode.type,
                mode: mode.mode
            }
        } else {
            data = {
                loginBy: loginBy,
                uniqueid: initialObj.Table[0].UniqueID,
                type: mode.type,
                mode: mode.mode
            }
        }


        if (type == 'Mobile' && this.mobileForm.get('mobileNumber')?.valid) {
            data = { ...data, loginBy: this.mobileForm.value.mobileNumber };

        } else if (type == 'Email' && this.emailForm.get('email')?.valid) {
            data = { ...data, loginBy: this.emailForm.value.email };

        } else if (type == 'Policy' && this.policyForm.get('policyNumber')?.valid) {
            data = { ...data, loginBy: this.policyForm.value.policyNumber };
        } else {
            this.displayPopUpComponent.showPopUp(
                'Please enter valid mobile or email first'
            );
        }
        this.apiService.post(ENDPOINTS.AUTH.LOGOUT, data).subscribe((newresponse: any) => {
            let newresult = this.cs.decryptKey(newresponse.response, environment.key, environment.iv);
            console.log(newresult)
            let result = JSON.parse(newresult)
            let temp = result?.Table[0]?.Message;
            if (temp.toLowerCase() == 'success') {
                this.bsModal.hide();
                this.displayPopUpComponent.showPopUp('You have successfully logged out from all sessions. Kindly log in again.')
                window.sessionStorage.clear();
                this.getToken();
                this.commonComponent?.refreshCaptcha();
                this.resetForms();
                // $("#exampleModal").modal("show");
                // this.loginFlag = false;
                // this.router.navigateByUrl('');
                // this.searchFlag = false;
            } else {
                $("#loader").modal("hide");
                this.bsModal.hide();
                this.displayPopUpComponent.showPopUp(
                    'Failed'
                );
                //   this.toastr.error('Failed');
                // this.loginFlag = false;
                // this.router.navigateByUrl('');
                // this.searchFlag = false;
            }

        }, (error: any) => {
            $("#loader").modal("hide");
        });
    }

    closeSessionPopup() {
        this.bsModal.hide();
        window.sessionStorage.clear();
        this.resetForms()
        // ref.generateRandomNum();
        // ref.loginform.controls['captcha'].reset()
    }

    oninputChange(event: any) {
        const value = event.target.value
        event.target.value = value.replace(/[^0-9]/g, '')
    }


    onInputAlphaNumericChange(event: any, formGroup: FormGroup, fieldName: string) {
        const value: string = event.target.value;
        const sanitizedValue = value.replace(/[^a-zA-Z0-9]/g, '');
        formGroup.get(fieldName)?.setValue(sanitizedValue);
        event.target.value = sanitizedValue;
    }

    onCaptchaGenerated(answer: number) {
        this.captchaAnswer = answer; // Final answer reaching login page
    }
    async LoginPre() {
    //  Only run on mobile

    console.log(Capacitor.isNativePlatform());
    if (!Capacitor.isNativePlatform()) {
      this.router.navigate(['loginpre']);
      return;
    }
    const userInfo = await SecureStoragePlugin.get({ key: 'UserInfo' }).catch(
      () => null,
    );
    const { value } = await Preferences.get({ key: 'mpin' });

    console.log('Stored MPIN:', value);

    // if (value === null) {
    if (!value || !userInfo?.value) {
      // First install / MPIN not set
      this.router.navigate(['/set-mpin']);
    } else {
      // MPIN already set
      this.router.navigate(['/enter-mpin']);
    }
  }
}
