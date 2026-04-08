import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import moment from 'moment';
import { PolicyInputComponent } from '../policy-input/policy-input.component';
import { Router } from '@angular/router';
import { StringConstantService } from '../../app-string/string-constant.service';

@Component({
  selector: 'app-policy-input-with-dob',
  standalone: false,
  templateUrl: './policy-input-with-dob.component.html',
  styleUrl: './policy-input-with-dob.component.scss',
})
export class PolicyInputWithDobComponent {
  startDate = new Date(1980, 0, 1);
  today = new Date();
  dateForm: FormGroup;
  inputPolicyNumber = '';
  inputs: any;
  inputmobileNumber: any;
  dobErrMsg: string = '';
  mobErr: string = ''
  // dob: any = '';

  showDob = true;
   @Input() showMobileField: boolean = true;
  @Input() dobHide!: boolean;
  @Input() ddob!: boolean;
  @Input() dob: any = "";
  @Input() isDisabled: boolean = false;
  @Input() isDisabledmob: boolean = false;

  moment = moment;
  dobcalender: any;
  @Input() onKeyUp: (event: any) => void = function () { };
  @Input() policyNumber: any;
  @Input() mobileNumber: any;
  @Input() DobRecv: any
  // startDate = new Date(1980, 0, 1);

  @ViewChild(PolicyInputComponent)
  policyInputComponent!: PolicyInputComponent;

  constructor(
    public strConst: StringConstantService,
    // public deviceVerificationService: DeviceVerificationService,
    private router: Router
  ) {
    this.dateForm = new FormGroup({
      'dob': new FormControl('', Validators.required),
    })
  }

  isMobile: any;
  showMobile: boolean;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dob'] && changes['dob'].currentValue) {
      const rawDob = decodeURIComponent(changes['dob'].currentValue);
      console.log("Raw DOB received:", rawDob); // 👈 Add this

      const parsed = moment(rawDob, ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD']);
      console.log("Parsed Moment:", parsed.toString()); // 👈 And this

      if (parsed.isValid()) {
        this.dob = parsed.format('DD/MM/YYYY');
        this.dobErrMsg = '';
      } else {
        this.dob = '';
        this.dobErrMsg = 'Invalid Date Format in URL';
      }
    }
  }

  ngOnInit(): void {
    // this.isMobile =
    //   this.deviceVerificationService.getDeviceType() == 'mobile' ? true : false;
    // if (this.policyNumber) {
    //   this.inputPolicyNumber = this.policyNumber;
    // }
    // if (this.router.url.includes('pay-renewal')) {
    //   this.showMobile = true;
    // } else {
    //   this.showMobile = false;
    // }
    ///
    // if (this.mobileNumber) {
    //   this.inputmobileNumber = this.mobileNumber;
    // }




  }

  @ViewChild('picker') picker: any;
  showDatePicker() {
    let self = this;
    setTimeout(() => {
      self.picker.open();
    }, 50);
  }

  formatDates(input: any) {
    // Update with your desired date format and validation rules
    var dob = input?.target?.value;
    if (input.key == 'Backspace') {
      dob = dob;
    } else {
      dob = dob.replaceAll(/[a-zA-Z]/g, '');
      if (dob?.length >= 2 && dob?.length < 5) {
        dob = dob.replaceAll('/', '');
        var date = dob.slice(0, 2);
        var month = dob.length > 2 ? dob.slice(2) : '';
        if (Number(date) <= 31 && Number(date) >= 1) dob = date + '/' + month;
        else dob = '';
      } else if (dob?.length >= 5 && dob?.length < 7) {
        var month = dob.split('/');
        // var year = ""
        if (month.length == 3) year = month[2];
        else year = dob.length > 5 ? month[1].slice(2) : '';
        month[1] = month[1].slice(0, 2);
        if (!(month[0] <= 31)) dob = '';
        else if (Number(month[1]) >= 1 && Number(month[1]) <= 12)
          dob = month[0] + '/' + month[1] + '/' + year;
        else dob = month[0] + '/';
      } else if (dob?.length <= 10 && dob?.length >= 7) {
        var year = dob.split('/');
        if (!(year[1] <= 12)) dob = year[0] + '/';
        else if (
          !(year[2] >= 1900 && year[2] <= moment().year()) &&
          dob.length == 10
        ) {
          dob = year[0] + '/' + year[1] + '/';
        } else if (/[a-zA-Z]/g.test(year[2])) {
          dob = year[0] + '/' + year[1] + '/';
        }
      } else if (/[a-zA-Z]/g.test(dob)) dob = '';
    }

    this.dob = dob;
  }

  onInputDOB() {
    ;
    if (
      this.dob == undefined ||
      this.dob == null ||
      this.dob?.trim() == '' ||
      moment().isSameOrBefore(this.dob)
    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob)
        ? this.strConst.validDate
        : this.strConst.noDOBErr;
    } else {
      this.dobErrMsg = '';
    }
  }

  getData() {
    this.inputs = {
      policyNumber: this.policyInputComponent.inputPolicyNumber?.trim(),
      dob: moment(this.dateForm.controls['dob'].value, 'DD/MM/YYYY')
        .format('YYYY-MM-DD'),
      // dob: moment(this.dob?.trim(), 'DD/MM/YYYY').format('YYYY-MM-DD'),
      mobileNumber: this.policyInputComponent.inputmobileNumber
    };

    return this.inputs;

  }


  validateInputs() {
    ;
    this.policyNumber = this.policyInputComponent.inputPolicyNumber;
    console.log(this.policyNumber)
    const policyValidationData = this.policyInputComponent.validatePolicyNumber();
    const isPolicyNumberValid = policyValidationData.isValid;

    const mobileValidationData = this.policyInputComponent.onmobileNumber();
    const isMobileNumberValid = mobileValidationData.isValid;
    // this.inputMobileNumber &&
    // this.inputMobileNumber.toString().trim().length === this.mobileNumberLength;

    if (!isPolicyNumberValid && !isMobileNumberValid) {
      // this.mobileErrMsg = this.strConst.ValidateMOBandNum;
      return false;
    }
    else {
      this.mobErr = "";
    }

    if (
      this.dateForm.controls['dob'].value == undefined ||
      this.dateForm.controls['dob'].value == null ||
      this.dateForm.controls['dob'].value == '' ||
      !moment(this.dateForm.controls['dob'].value, 'DD/MM/YYYY', true).isValid()

    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob)
        ? this.strConst.validDate
        : this.strConst.noDOBErr;
      // this.dobErrMsg = "Please enter correct DOB";
      // this.dobErrMsg = this.strConst.noDOBErr
      return false;
    } else {
      this.dobErrMsg = "";
    }

    return true;
  }

  // validateInputs() {
  //   this.inputPolicyNumber = this.policyInputComponent.inputPolicyNumber;
  //   const policyValidationData =
  //     this.policyInputComponent.validatePolicyNumber();
  //   if (!policyValidationData.isValid) {
  //     return false;
  //   } else if (this.dob.trim() == '' || this.dob == undefined) {
  //     this.dobErrMsg = this.strConst.noDOBErr;
  //     return false;
  //   } else {
  //     this.dobErrMsg = '';
  //     return true;
  //   }
  // }

  clearData() {
    this.policyInputComponent.inputPolicyNumber = '';
    this.dob = '';
    // this.policyInputComponent.inputmobileNumber = '';
  }

  assignDate() {
    var dob = this.dobcalender;
    dob = moment(dob).format('DD/MM/YYYY');
    this.dob = dob;
  }

}


