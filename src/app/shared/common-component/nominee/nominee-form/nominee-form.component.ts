import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { AbstractControl, FormControl, Validators, FormBuilder } from "@angular/forms";
import moment from "moment";
import { Router, ActivatedRoute } from "@angular/router";
import { ESignService } from "./e-sign/e-sign.service";
import { DeviceVerificationService } from "../../../services/device-verification/device-verification.service";
import { ValidationService } from "../../../services/validation-Service/validation.service";
import { StringConstantService } from "../../../app-string/string-constant.service";
import { NomineeUpdateService } from "../../../services/nominee-update/nominee-update.service";
import { LocalStorageService } from "../../../services/web-storage/local-storage.service";
import { PolicyDetailsService } from "../../../services/policy-details/policy-details.service";
import { PdfServiceService } from "../../../services/pdf-service/pdf-service.service";
import { SessionStorageService } from "../../../services/web-storage/session-storage.service";
import { FileUploadService } from "../../../services/file-upload-Service/file-upload.service";
import { UserDetailsService } from "../../../services/user-detail/user-details.service";
import { DisplayPopUpComponent } from "../../../global-component/display-pop-up/display-pop-up.component";
import { NomineePdfServiceService } from "./nominee-pdf-service.service";
import { SendMailService } from "../../../services/send-mail/send-mail.service";
import { ApiServiceService } from "../../../services/api-service/api-service.service";
import { RouteParamsService } from "../../../services/route-params/route-params.service";

@Component({
  selector: "app-nominee-form",
  templateUrl: "./nominee-form.component.html",
  styleUrls: ["./nominee-form.component.scss"],
  standalone: false,
})
export class NomineeFormComponent implements OnInit {

  @Input() loginType: any;
  @Output() ekycData = new EventEmitter<string>();

  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DisplayPopUpComponent) displayPopUp: DisplayPopUpComponent;
  @ViewChild("picker") picker: any;

  todayDate = new Date().toISOString().split('T')[0];
  dobPlaceholder: string = 'DD/MM/YYYY';
  maxDate = new Date();

  constructor(
    public deviceVerificationService: DeviceVerificationService,
    public ValidationService: ValidationService,
    public strConst: StringConstantService,
    public fb: FormBuilder,
    private nomineeUpdateService: NomineeUpdateService,
    private LocalStorageService: LocalStorageService,
    private route: Router,
    private ActivatedRoute: ActivatedRoute,
    private policyDetailsService: PolicyDetailsService,
    private userDetailsService: UserDetailsService,
    private fileUploadService: FileUploadService,
    private sessionStorageService: SessionStorageService,
    private nomineePdfServiceService: NomineePdfServiceService,
    private eSignService: ESignService,
    private pdfServiceService: PdfServiceService,
    private sendMailService: SendMailService,
    private apiService: ApiServiceService,
    private routerParamService: RouteParamsService
  ) { }

  nomineeRelationList: string[] = ['Mother', 'Father', 'Husband', 'Wife', 'Son', 'Daughter',];
  AppointeeRelationList: string[] = [
    'Aunt',
    'Brother',
    'Brother-in-law',
    'Daughter',
    'Son',
    'Daughter-in-law',
    'Father',
    'Father-in-law',
    'Grand Daughter',
    'Grand Father',
    'Grand Mother',
    'Grand Son',
    'Husband',
    'Wife',
    'Mother',
    'Mother-in-law',
    'Nephew',
    'Niece',
    'Sister',
    'Sister-in-law',
    'Son-in-law',
    'Uncle',
  ];
  femaleRltnList: string[] = ['Mother', 'Sister', 'Daughter', 'Wife', 'Aunt', 'Daughter-in-law', 'Sister-in-law', 'Niece', 'Mother-in-law', 'Grand Mother', 'Grand Daughter',];
  maleRltnList: string[] = ['Father', 'Brother', 'Son', 'Husband', 'Uncle', 'Son-in-law', 'Brother-in-law', 'Nephew', 'Father-in-law', 'Grand Father', 'Grand Son',];

  display: any = { display: 'block' };
  allowedPatterns: { [key: string]: RegExp } = {
    lastName: /^[a-zA-Z]*$/,
    firstName: /^[a-zA-Z]*$/,
    middleName: /^[a-zA-Z]*$/,
  };
  moment = moment;
  dobErrMsg: string = '';
  nomineeAge: any;
  appointeeRlntWithNominee: string[];
  show: any;
  formData: any;
  appointeeAge: any;
  filteredOptions: string[] = [];
  policyNumber: any;
  isMinor: boolean = false;
  base64ofConfirmationLetter: any;
  policyDetails: any;
  holderDetail: any;
  parentForm: any;
  custId: any;
  otp: any;
  count = 0;
  dobcalender: any;
  activeDobControl: string | null = null;

  ngOnInit() {
    this.parentForm = this.fb.group({
      updateNomineeForm: this.fb.group({
        firstName: new FormControl('', [Validators.required]),
        middleName: new FormControl(''),
        lastName: new FormControl('', [Validators.required,],),
        nomineeDOB: new FormControl('', [Validators.required, Validators.pattern(
          /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d{2}$/
        )]),
        allocation: new FormControl({ value: '100', disabled: true }, [Validators.required,]),
        relationship: new FormControl('', [Validators.required]),
        nomineeGender: new FormControl({ value: '', disabled: true }, [Validators.required,]),
        nomineePhone: new FormControl('', [Validators.pattern(/^[6-9](?!.*(\d)\1{5})\d{9}$/), Validators.maxLength(10)]),
        nomineeEmail: new FormControl('', [Validators.email]),
      }),
      apointeeForm: this.fb.group({
        firstName: new FormControl('', [Validators.required]),
        middleName: new FormControl(''),
        lastName: new FormControl('', [Validators.required]),
        relationWithLifeAssured: new FormControl(''),
        relationWithNominee: new FormControl(''),
        gender: new FormControl({ value: '', disabled: true }, [Validators.required,]),
        phone: new FormControl('', [Validators.pattern(/^[6-9](?!.*(\d)\1{5})\d{9}$/), Validators.maxLength(10)]),
        email: new FormControl('', [Validators.email]),
        dob: new FormControl('', [
          Validators.required,
          Validators.pattern(
            /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d{2}$/
          )
        ]),
      }),
    });

    this.ActivatedRoute.queryParamMap.subscribe((params) => {
      this.policyNumber = params.get('policyNumber');
      this.custId = params.get('custId');
      this.otp = params.get('otp');
      if (params.get('loginType')) {
        this.loginType = params.get('loginType');
      }
      this.fetchMyPolicyDetails();
    });

    if (this.loginType == 'open') {
      let custIdPipe = this.custId + "|" + this.policyNumber + "|" + this.otp;
      this.holderDetail = this.userDetailsService
        .getCustomerDetailsHome(this.loginType, custIdPipe)
        .then((response) => {
          this.holderDetail = response;
        });
    }
    else {
      this.holderDetail = this.userDetailsService.getPersonalDetailsData(
        this.loginType
      );
    }

    this.parentForm.controls.updateNomineeForm.controls.nomineeDOB.valueChanges.subscribe((value: string) => {
      const birthDate = moment(value, 'DD/MM/YYYY');
      const today = moment();
      this.nomineeAge = today.diff(birthDate, 'years');
      if (!value || value.trim().length === 0) {
        this.isMinor = false;
        this.nomineeAge = null;
        this.showPopup(false);
        this.parentForm.get('apointeeForm')?.reset();
        this.parentForm.get('apointeeForm.firstName')?.clearValidators();
        this.parentForm.get('apointeeForm.lastName')?.clearValidators();
        this.parentForm.get('apointeeForm.relationWithLifeAssured')?.clearValidators();
        this.parentForm.get('apointeeForm.relationWithNominee')?.clearValidators();
        this.parentForm.get('apointeeForm.gender')?.clearValidators();
        this.parentForm.get('apointeeForm.dob')?.clearValidators();
        this.parentForm.get('apointeeForm.firstName')?.updateValueAndValidity();
        this.parentForm.get('apointeeForm.lastName')?.updateValueAndValidity();
        this.parentForm.get('apointeeForm.relationWithLifeAssured')?.updateValueAndValidity();
        this.parentForm.get('apointeeForm.relationWithNominee')?.updateValueAndValidity();
        this.parentForm.get('apointeeForm.gender')?.updateValueAndValidity();
        this.parentForm.get('apointeeForm.dob')?.updateValueAndValidity();
        return;
      }
      if (birthDate.isAfter(today, 'day')) {
        this.isMinor = false;
        this.nomineeAge = null;
        return;
      }
      if (value?.length == 10) {
        if (this.nomineeAge < 18) {
          this.isMinor = true;
          this.showPopup(true);
          this.parentForm.get('apointeeForm')?.reset();
          this.parentForm.get('apointeeForm.firstName')?.addValidators([Validators.required]);
          this.parentForm.get('apointeeForm.lastName')?.addValidators([Validators.required]);
          this.parentForm.get('apointeeForm.relationWithLifeAssured')?.addValidators([Validators.required]);
          this.parentForm.get('apointeeForm.relationWithNominee')?.addValidators([Validators.required]);
          this.parentForm.get('apointeeForm.gender')?.addValidators([Validators.required]);
          this.parentForm.get('apointeeForm.dob')?.addValidators(this.valAge.bind(this));
        } else {
          this.isMinor = false;
          this.showPopup(false);
          this.parentForm.get('apointeeForm.firstName')?.clearValidators();
          this.parentForm.get('apointeeForm.lastName')?.clearValidators();
          this.parentForm.get('apointeeForm.relationWithLifeAssured')?.clearValidators();
          this.parentForm.get('apointeeForm.relationWithNominee')?.clearValidators();
          this.parentForm.get('apointeeForm.gender')?.clearValidators();
          this.parentForm.get('apointeeForm.dob')?.clearValidators();
        }
      }
    });

    this.parentForm.controls.updateNomineeForm.controls.relationship.valueChanges.subscribe((value: string) => {
      const genderControl = this.parentForm.controls.updateNomineeForm.get('nomineeGender');
      switch (value) {
        case 'Mother':
        case 'Wife':
        case 'Daughter':
          genderControl?.patchValue('Female');
          break;
        case 'Father':
        case 'Husband':
        case 'Son':
          genderControl?.patchValue('Male');
          break;
        default:
          genderControl?.patchValue('');
          break;
      }
    });

    this.parentForm.controls.apointeeForm.controls.relationWithLifeAssured.valueChanges.subscribe((value: string) => {
      const genderControl = this.parentForm.controls.apointeeForm.get('gender');
      switch (value) {
        case 'Aunt':
        case 'Daughter':
        case 'Daughter-in-law':
        case 'Grand Daughter':
        case 'Grand Mother':
        case 'Wife':
        case 'Mother':
        case 'Mother-in-law':
        case 'Niece':
        case 'Sister':
        case 'Sister-in-law':
          genderControl?.setValue('Female');
          break;
        case 'Brother':
        case 'Brother-in-law':
        case 'Son':
        case 'Father':
        case 'Father-in-law':
        case 'Grand Father':
        case 'Grand Son':
        case 'Husband':
        case 'Nephew':
        case 'Son-in-law':
        case 'Uncle':
          genderControl?.setValue('Male');
          break;
        default:
          genderControl?.setValue('');
          break;
      }
    });

    this.parentForm.controls.apointeeForm.controls.gender.valueChanges.subscribe((value: string) => {
      if (value == 'Male') {
        this.appointeeRlntWithNominee = this.maleRltnList;
      } else {
        this.appointeeRlntWithNominee = this.femaleRltnList;
      }
    });
  }

  fetchMyPolicyDetails() {
    this.policyDetailsService.getMyPolicyDetails(this.policyNumber, '', this.loginType).then((myPolicyData: any) => {
      let policyData = myPolicyData.CustDls.CustomerPolicyDetails;
      let formData = this.sessionStorageService.getItemFromSessionStorage('formData');
      if (formData) this.parentForm.patchValue(JSON.parse(formData));
      if (policyData != undefined) {
        this.policyDetails = policyData.PROPOSAL_NO
        const state = history.state;
        if (state?.isRedirected) {
          this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Esign_Success", this.policyNumber);
          this.submitBothForms();
        }
      }
    });
  }

  validateDOB() {
    const control = this.parentForm.get('updateNomineeForm.nomineeDOB');
    if (!control?.value) return;
    const selected = moment(control.value, 'DD/MM/YYYY', true);
    const today = moment().startOf('day');
    if (!selected.isValid()) {
      control.setErrors({ pattern: true });
      return;
    }
    if (selected.isAfter(today)) {
      control.setErrors({ futureDate: true });
      return;
    }
  }

  validateAppointeeDOB() {
    const control = this.parentForm.get('apointeeForm.dob');
    if (!control?.value) return;
    const selected = moment(control.value, 'DD/MM/YYYY', true);
    const today = moment().startOf('day');
    if (!selected.isValid()) {
      control.setErrors({ pattern: true });
      return;
    }

    if (selected.isAfter(today)) {

      control.setErrors({ futureDate: true });
      return;

    }

    control.updateValueAndValidity();
  }

  showDatePicker() {
    let self = this;
    setTimeout(() => {
      self.picker.open();
    }, 50);
  }

  formatNomineeDOB(input: any) {
    let dob = input?.target?.value;

    if (input.key === "Backspace") {
      this.parentForm
        .get('updateNomineeForm.nomineeDOB')
        ?.setValue(dob);
      return;
    }

    dob = dob.replaceAll(/[a-zA-Z]/g, "");

    if (dob?.length >= 2 && dob?.length < 5) {

      dob = dob.replaceAll("/", "");

      const date = dob.slice(0, 2);
      const month = dob.length > 2 ? dob.slice(2) : "";

      if (Number(date) <= 31 && Number(date) >= 1) {
        dob = date + "/" + month;
      } else {
        dob = "";
      }

    } else if (dob?.length >= 5 && dob?.length < 7) {

      const month = dob.split("/");

      let year = "";

      if (month.length == 3) {
        year = month[2];
      } else {
        year = dob.length > 5 ? month[1].slice(2) : "";
      }

      month[1] = month[1].slice(0, 2);

      if (!(Number(month[0]) <= 31)) {
        dob = "";
      } else if (Number(month[1]) >= 1 && Number(month[1]) <= 12) {
        dob = month[0] + "/" + month[1] + "/" + year;
      } else {
        dob = month[0] + "/";
      }

    } else if (dob?.length <= 10 && dob?.length >= 7) {

      const year = dob.split("/");

      if (!(Number(year[1]) <= 12)) {
        dob = year[0] + "/";
      }
      else if (
        !(Number(year[2]) >= 1900 &&
          Number(year[2]) <= moment().year()) &&
        dob.length == 10
      ) {
        dob = year[0] + "/" + year[1] + "/";
      }
    }

    this.parentForm
      .get('updateNomineeForm.nomineeDOB')
      ?.setValue(dob);
  }

  formatAppointeeDOB(input: any) {

    let dob = input?.target?.value;

    if (input.key === "Backspace") {

      this.parentForm
        .get('apointeeForm.dob')
        ?.setValue(dob);

      return;
    }

    dob = dob.replaceAll(/[a-zA-Z]/g, "");

    if (dob?.length >= 2 && dob?.length < 5) {

      dob = dob.replaceAll("/", "");

      const date = dob.slice(0, 2);

      const month = dob.length > 2 ? dob.slice(2) : "";

      if (Number(date) <= 31 && Number(date) >= 1) {
        dob = date + "/" + month;
      } else {
        dob = "";
      }

    } else if (dob?.length >= 5 && dob?.length < 7) {

      const month = dob.split("/");

      let year = "";

      if (month.length == 3) {
        year = month[2];
      } else {
        year = dob.length > 5 ? month[1].slice(2) : "";
      }

      month[1] = month[1].slice(0, 2);

      if (!(Number(month[0]) <= 31)) {
        dob = "";
      } else if (Number(month[1]) >= 1 && Number(month[1]) <= 12) {
        dob = month[0] + "/" + month[1] + "/" + year;
      } else {
        dob = month[0] + "/";
      }

    } else if (dob?.length <= 10 && dob?.length >= 7) {

      const year = dob.split("/");

      if (!(Number(year[1]) <= 12)) {
        dob = year[0] + "/";
      }
      else if (
        !(Number(year[2]) >= 1900 &&
          Number(year[2]) <= moment().year()) &&
        dob.length == 10
      ) {
        dob = year[0] + "/" + year[1] + "/";
      }
    }

    this.parentForm
      .get('apointeeForm.dob')
      ?.setValue(dob);
  }

  onDateKeyPress(event: KeyboardEvent) {
    const allowed = /^[0-9/]$/;

    if (!allowed.test(event.key)) {
      event.preventDefault();
    }
  }

  onDatePaste(event: ClipboardEvent) {
    const pasteData = event.clipboardData?.getData('text') ?? '';

    if (!/^[0-9/-]+$/.test(pasteData)) {
      event.preventDefault();
    }
  }

  filterOptions(event: any): void {
    const filterValue = (event?.target as HTMLInputElement)?.value.toLowerCase();
    if (!filterValue) {
      this.filteredOptions = [];

      this.display = {
        display: 'none',
      };

      return;
    }
    this.filteredOptions = this.AppointeeRelationList.filter((option) =>
      option.toLowerCase().includes(filterValue)
    );

    this.display = {
      display: 'block',
    };
  }

  selectOption(option: string): void {
    this.parentForm.get('apointeeForm.relationWithLifeAssured')?.setValue(option);
    this.filteredOptions = [option]; // Collapse dropdown
    this.display = {
      display: 'none',
    };
  }

  setEmpty(event: KeyboardEvent) {
    const inputElement = event.target as HTMLInputElement;
    if (event.key === 'Backspace' && inputElement.value === '') {
      this.filteredOptions = [];
      this.display = {
        display: 'none',
      };
    }
  }

  valAge(control: AbstractControl) {
    const birthDate = moment(control.value, 'DD/MM/YYYY');
    const today = moment();
    this.appointeeAge = today.diff(birthDate, 'years');
    if (this.appointeeAge < 18) {
      return { dobErr: true };
    }
    return null;
  }

  getFormValues() {
    var form = this.parentForm.getRawValue();
    return form;
  }

  onInputKeyup(event: any, fieldType: string) {
    const input = event.target;
    const value = input.value;
    const isValid = this.allowedPatterns[fieldType].test(value);
    if (!isValid) {
      input.value = value.replace(/[^a-zA-Z]/g, '');
    }
  }

  onlyNumber(event: KeyboardEvent): boolean {
    const charCode = event.which ? event.which : event.keyCode;

    // Allow only numbers
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }

    return true;
  }

  onPhoneInput(event: any): void {
    event.target.value = event.target.value.replace(/[^0-9]/g, '');
  }

  closePopup() {
    this.show = false;
    this.parentForm.get('updateNomineeForm.nomineeDOB')?.setValue('');
  }

  showPopup(nextAction?: any) {
    if (nextAction) {
      this.show = true;
    } else {
      this.show = false;
    }
  }

  closeNomineeForm() {
    this.route.navigate(['post/nominee-details']);
  }

  // addAppointee() {
  //   const appointeeDOBControl = this.parentForm.get('apointeeForm.dob');
  //   const appointeeDOBValue = appointeeDOBControl?.value;

  //   this.appointeeAge = moment().diff(appointeeDOBValue, 'years');

  //   if (parseInt(this.appointeeAge) < 18) {
  //     appointeeDOBControl?.setErrors({ underAge: true });
  //     // console.error("Appointee must be at least 18 years old.");
  //     return false;
  //   }

  //   if (this.parentForm.get('apointeeForm')?.valid) {
  //     const dob = moment(appointeeDOBValue, 'DD-MM-YYYY').format('DD/MM/YYYY');
  //     this.formData = this.parentForm.get('apointeeForm')?.value;
  //     this.formData.dob = dob;
  //     this.show = false;
  //   }
  //   if (this.parentForm.controls.apointeeForm.invalid) {
  //     this.parentForm.get('apointeeForm')?.markAllAsTouched();
  //     return;
  //   }
  // }

  nextAction() {
    this.route.navigate(['/post']);
  }

  footer: any = (currentPage: number, pageCount: number) => {
    return {
      margin: [0, 0, 0, 0],
      fontSize: 5,
      layout: 'noBorders',
      table: {
        widths: ['*'],
        body: [[{ text: '' }]],
      },
    };
  };

  //method for creation of  ESign Form
  createPdf() {
    if (this.isMinor) {
      if (this.parentForm.invalid) {
        this.parentForm.markAllAsTouched();
        return;
      }
    } else if (!this.isMinor) {
      if (this.parentForm.controls.updateNomineeForm.invalid) {
        this.parentForm.markAllAsTouched();
        return;
      }
    }
    let data = this.getFormValues();
    const docDefination = this.nomineePdfServiceService.eSignForm(
      data,
      this.isMinor,
      this.holderDetail,
      this.policyNumber
    );
    let isAppointee;
    if (this.isMinor) {
      isAppointee = 'true';
    } else {
      isAppointee = 'false';
    }
    this.pdfServiceService
      .generatePDF(docDefination.content, this.footer, docDefination.styles)
      .then((val: any) => {
        let obj = {
          policy: {
            policyNumber: this.policyNumber,
          },
          witnessDetails: {
            formValues: {
              email: this.holderDetail.HOLDER_EMAILID,
              mobile: this.holderDetail.HOLDER_MOBILE,
              fname: this.holderDetail.HOLDER_FIRSTNAME,
              lname: this.holderDetail.HOLDER_LASTNAME,
            },
          },
          pdf: val,
          isNominee: true,
          appointee: isAppointee,
        };
        this.eSignService.getEsignLink(obj).then((response: any) => {
          if (response != 0) {
            this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Esign_Initiated", this.policyNumber);
            this.sessionStorageService.setItemInSessionStorage(
              'formData',
              JSON.stringify(this.getFormValues())
            );
            this.sessionStorageService.setItemInSessionStorage(
              'base64ofESignPdf',
              val
            );

            let resObj = {
              docId: response.docid,
              status: response.status,
              url: response.url,
              isRediredted: true,
              isNominee: true,
              policyNo: this.policyNumber,
            };
            this.sessionStorageService.setItemInSessionStorage(
              'EsignUrl',
              JSON.stringify(resObj)
            );
            if (this.loginType == 'open') {
              this.route.navigate(['campaign/esign-link'], {
                queryParams: { loginType: this.loginType },
              });
            }
            else {
              this.route.navigate(['post/esign-link']);
            }
            // this.route.navigate(['post/esign-link']);
          } else {
            this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Esign_Failed", this.policyNumber);
            this.displayPopUp.showPopUp('Something went wrong.');
          }
        }).catch((error) => {
          this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Esign_Failed", this.policyNumber);
          this.displayPopUp.showPopUp('Something went wrong.');
          console.log(
            'An error occurred during one of the uploads:',
            error
          );
        });
      });
  }

  submitBothForms() {
    let data = this.getFormValues();
    this.nomineeUpdateService.updateNomineeDetails(data, this.policyDetails)
      .then((response) => {
        this.count++;
        if (response == 'Record updated.') {
          this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Success", this.policyNumber);
          let lastNomineeUpdatedObject: any =
            this.LocalStorageService.getLastNomineeUpdateTimestamp();
          if (
            lastNomineeUpdatedObject != null &&
            lastNomineeUpdatedObject != undefined &&
            lastNomineeUpdatedObject != ''
          ) {
            lastNomineeUpdatedObject.push({
              policy: this.policyNumber,
              lastUpdatedTime: Date.now(),
            });
          } else
            lastNomineeUpdatedObject = [
              { policy: this.policyNumber, lastUpdatedTime: Date.now() },
            ];

          this.LocalStorageService.setLastNomineeUpdateTime(
            lastNomineeUpdatedObject
          );

          const docDefination =
            this.nomineePdfServiceService.confirmationLetter(
              data,
              this.holderDetail,
              this.policyNumber
            );

          this.pdfServiceService
            .generatePDF(
              docDefination.content,
              this.footer,
              docDefination.styles
            )
            .then((base64pdf: any) => {

              this.base64ofConfirmationLetter = base64pdf;
              const fileName1 = `NomineeUpdate_Form${this.policyNumber}.pdf`;
              let base64ofESignPdf =
                this.sessionStorageService.getItemFromSessionStorage(
                  'base64ofESignPdf'
                );

              const fileName2 = `NomineeUpdate_ConfLetter${this.policyNumber}.pdf`;
              // const upload1 = this.fileUploadService.uploadFilePayoutService(
              //   base64ofESignPdf,
              //   fileName1,
              //   this.policyNumber,
              //   'pdf',
              //   'pre'
              // );
              // const upload2 = this.fileUploadService.uploadFilePayoutService(
              //   this.base64ofConfirmationLetter, // Assuming you have a base64 string for the confirmation letter
              //   fileName2,
              //   this.policyNumber,
              //   'pdf',
              //   'pre'
              // );
              const upload1 = this.fileUploadService.uploadFilePayoutService(
                base64ofESignPdf,
                fileName1,
                this.policyNumber,
                "",
                "",
                'pdf',
                'pre',
                ""
              );
              const upload2 = this.fileUploadService.uploadFilePayoutService(
                this.base64ofConfirmationLetter, // Assuming you have a base64 string for the confirmation letter
                fileName2,
                this.policyNumber,
                "",
                "",
                'pdf',
                'pre',
                ""
              );
              Promise.all([upload1, upload2])
                .then((results: any) => {
                  if (results[0] == '1' && results[1] == '1') {
                    this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileSuccess", this.policyNumber);
                    let nomineeName =
                      data.updateNomineeForm.firstName +
                      ' ' +
                      data.updateNomineeForm.middleName +
                      ' ' +
                      data.updateNomineeForm.lastName;
                    let appointeeName =
                      data.apointeeForm.firstName +
                      ' ' +
                      data.apointeeForm.middleName +
                      ' ' +
                      data.apointeeForm.lastName;
                    appointeeName = appointeeName != '' ? appointeeName : '';
                    let appointeeRltn =
                      data.apointeeForm.relationWithNominee != ''
                        ? data.apointeeForm.relationWithNominee
                        : '';

                    const date = moment(data.updateNomineeForm.nomineeDOB, 'DD/MM/YYYY');
                    // Format the date to 'DD-MM-YYYY'
                    let nomineeDob = date.format('DD-MM-YYYY');

                    this.sendMailService
                      .sendMailNew(
                        this.base64ofConfirmationLetter,
                        `NomineeChange_ConfLetter${this.policyNumber}.pdf`,
                        // this.holderDetail?.HOLDER_EMAILID,
                        'rushikeshkadam1296@gmail.com',
                        'nominee',
                        this.policyNumber,
                        nomineeName,
                        data.updateNomineeForm.relationship,
                        nomineeDob,
                        appointeeName,
                        appointeeRltn
                      )
                      .then((res: any) => {
                        console.log(res);
                        this.displayPopUp.buttonName = 'Download Nominee Change Letter';
                        this.displayPopUp.showPopUp(
                          'Your Nomination Changes has been saved successfully.',
                          this.DownloadNomineeUpdateConfLetter.bind(this)
                        );
                      });
                  } else {
                    this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileFailed", this.policyNumber);
                    this.displayPopUp.showPopUp(
                      'Failed to upload document for update Nominee'
                    );
                  }
                })
                .catch((error) => {
                  this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileFailed", this.policyNumber);
                  this.displayPopUp.showPopUp(
                    'Failed to upload document for update Nominee'
                  );
                  console.log(
                    'An error occurred during one of the uploads:',
                    error
                  );
                });
            });
        } else {
          if (this.count == 1) {
            this.submitBothForms()
          } else {
            this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Failed", this.policyNumber);
            this.sessionStorageService.removeItemInSessionStorage('formData');
            this.sessionStorageService.removeItemInSessionStorage('base64ofESignPdf');
            this.displayPopUp.showPopUp(
              'Your request for nomination change could not be registered. Request you to contact nearest SBI Life Branch for further details.',
              this.routerParamService.redirectToHome
            );
          }
        }
      }).catch((error) => {
        this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|Failed", this.policyNumber);
        this.sessionStorageService.removeItemInSessionStorage('formData');
        this.sessionStorageService.removeItemInSessionStorage('base64ofESignPdf');
        this.displayPopUp.showPopUp(
          'Your request for nomination change could not be registered. Request you to contact nearest SBI Life Branch for further details.',
          this.routerParamService.redirectToHome
        );
      });;
  }

  DownloadNomineeUpdateConfLetter() {
    this.pdfServiceService.downloadPDF(
      this.base64ofConfirmationLetter,
      `NomineeChange_ConfLetter${this.policyNumber}.pdf`
    );
    this.sessionStorageService.removeItemInSessionStorage('formData');
    this.sessionStorageService.removeItemInSessionStorage('base64ofESignPdf');
    this.route.navigate(['/post/home']);
  }

  // new flow wise changes

  onSubmit = async () => {

    if (this.isMinor) {
      if (this.parentForm.invalid) {
        this.parentForm.markAllAsTouched();
        return;
      }
    } else {
      if (this.parentForm.controls.updateNomineeForm.invalid) {
        this.parentForm.markAllAsTouched();
        return;
      }
    }

    let data = this.getFormValues();
    data.updateNomineeForm.policyNumber = this.policyNumber;

    try {
      const nomineeRes: any = await this.nomineeUpdateService
        .saveNomineeDetails(data, this.policyDetails);

      if (nomineeRes !== '1') {
        this.failFlow();
        return;
      }

      if (this.isMinor) {
        data.apointeeForm.policyNumber = this.policyNumber;

        const appointeeRes: any = await this.nomineeUpdateService
          .saveAppointeeDetails(data, this.policyDetails);

        if (appointeeRes !== '1') {
          this.failFlow();
          return;
        }
      }

      this.generateOTP();

    } catch (error) {
      console.error(error);
      this.displayPopUp.showPopUp(
        'Something went wrong while saving details.'
      );
    }
  };

  generateOTP = () => {
    let policyHolderDob = this.sessionStorageService.getCustomerDOB();

    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: this.policyNumber,
      dob: policyHolderDob,
    });
  };

  async onOtpResult(event: { success: boolean; otp?: string }) {

    if (event.success) {

      const nomineeRes: any = await this.nomineeUpdateService.nomineeUpdate(
        this.policyNumber
      );

      const updateResponse = nomineeRes?.UpdateNomineeResponse;

      if (
        updateResponse?.RESULT === 'OK' &&
        updateResponse?.ERROR === 'Beneficiary Inquiry/Update Successfull'
      ) {
        this.apiService.callServiceHits(
          "nomineeupdate_sc",
          this.policyDetails + "|Success",
          this.policyNumber
        );

        // this.displayPopUp.showPopUp(
        //   'We have received your request for Nomination Change and same shall be updated within 24 hours. The changes will reflect on your app.',
        //   () => {
        //     this.route.navigate(['/post/home']);
        //   }
        // );
        const data = this.getFormValues();

        console.log(this.holderDetail, 'this.holderDetail');

        const docDefination =
          this.nomineePdfServiceService.confirmationLetter(
            data,
            this.holderDetail,
            this.policyNumber
          );

        this.pdfServiceService
          .generatePDF(
            docDefination.content,
            this.footer,
            docDefination.styles
          )
          .then((base64pdf: any) => {

            this.base64ofConfirmationLetter = base64pdf;

            // this.displayPopUp.buttonName = 'Download Nominee Change Letter';

            // this.displayPopUp.showPopUp(
            //   'We have received your request for Nomination Change and same shall be updated within 24 hours. The changes will reflect on your app.',
            //   this.DownloadNomineeUpdateConfLetter.bind(this)
            // );

            // this.base64ofConfirmationLetter = base64pdf;
            // const fileName1 = `NomineeUpdate_Form${this.policyNumber}.pdf`;
            // let base64ofESignPdf =
            //   this.sessionStorageService.getItemFromSessionStorage(
            //     'base64ofESignPdf'
            //   );

            // const fileName2 = `NomineeUpdate_ConfLetter${this.policyNumber}.pdf`;
            // const upload1 = this.fileUploadService.uploadFilePayoutServiceNominee(
            //   base64ofESignPdf,
            //   fileName1,
            //   this.policyNumber,
            //   'pdf',
            //   'post'
            // );
            // const upload2 = this.fileUploadService.uploadFilePayoutServiceNominee(
            //   this.base64ofConfirmationLetter, // Assuming you have a base64 string for the confirmation letter
            //   fileName2,
            //   this.policyNumber,
            //   'pdf',
            //   'post'
            // );
            // Promise.all([upload1, upload2])
            //   .then((results: any) => {
            //     if (results[0] == '1' && results[1] == '1') {
            //       this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileSuccess", this.policyNumber);
            let nomineeName =
              data.updateNomineeForm.firstName +
              ' ' +
              data.updateNomineeForm.middleName +
              ' ' +
              data.updateNomineeForm.lastName;
            let appointeeName =
              data.apointeeForm.firstName +
              ' ' +
              data.apointeeForm.middleName +
              ' ' +
              data.apointeeForm.lastName;
            appointeeName = appointeeName != '' ? appointeeName : '';
            let appointeeRltn =
              data.apointeeForm.relationWithNominee != ''
                ? data.apointeeForm.relationWithNominee
                : '';

            const date = moment(data.updateNomineeForm.nomineeDOB, 'DD/MM/YYYY');
            // Format the date to 'DD-MM-YYYY'
            let nomineeDob = date.format('DD-MM-YYYY');

            this.sendMailService
              .sendMailNew(
                this.base64ofConfirmationLetter,
                `NomineeChange_ConfLetter${this.policyNumber}.pdf`,
                // this.holderDetail?.HOLDER_EMAILID,
                'rushikadam1078@gmail.com',
                'nominee',
                this.policyNumber,
                nomineeName,
                data.updateNomineeForm.relationship,
                nomineeDob,
                appointeeName,
                appointeeRltn
              )
              .then((res: any) => {
                console.log(res);
                this.displayPopUp.buttonName = 'Download Nominee Change Letter';
                this.displayPopUp.showPopUp(
                  'We have received your request for Nomination Change and same shall be updated within 24 hours. The changes will reflect on your app.',
                  this.DownloadNomineeUpdateConfLetter.bind(this)
                );
              });
          }
            //        else {
            //         this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileFailed", this.policyNumber);
            //         this.displayPopUp.showPopUp(
            //           'Failed to upload document for update Nominee 1'
            //         );
            //       }
            //     })
            //     .catch((error) => {
            //       this.apiService.callServiceHits("nomineeupdate_sc", this.policyDetails + "|UploadFileFailed", this.policyNumber);
            //       this.displayPopUp.showPopUp(
            //         'Failed to upload document for update Nominee 2'
            //       );
            //       console.log(
            //         'An error occurred during one of the uploads:',
            //         error
            //       );
            //     });
            // });
          )
      } else if (
        updateResponse?.RESULT === 'NOK' &&
        updateResponse?.ERROR === 'Beneficiary Inquiry/Update Not Successfull'
      ) {
        this.apiService.callServiceHits(
          "nomineeupdate_sc",
          this.policyDetails + "|Failed",
          this.policyNumber
        );

        this.displayPopUp.showPopUp(
          'Your request for nomination change could not be registered. Request you to contact nearest SBI Life Branch for further details.'
        );
      }
    } else {

      this.displayPopUp.showPopUp(
        'OTP validation failed. Please try again.'
      );

    }
  }

  failFlow() {
    this.apiService.callServiceHits(
      "nomineeupdate_sc",
      this.policyDetails + "|Failed",
      this.policyNumber
    );

    this.displayPopUp.showPopUp(
      'Failed to save nominee/appointee details. Please try again.'
    );
  }

  openDatePicker(controlName: string) {
    this.activeDobControl = controlName;
    this.picker.open();
  }

  assignDate() {
    if (!this.activeDobControl || !this.dobcalender) return;

    const dob = moment(this.dobcalender).format("DD/MM/YYYY");

    const control = this.parentForm.get(this.activeDobControl);

    if (control) {
      control.setValue(dob);
      control.markAsTouched();
    }

    this.activeDobControl = null;
  }

  // new flow wise changes
}