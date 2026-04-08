import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { StringConstantService } from '../../app-string/string-constant.service';

@Component({
  selector: 'app-policy-input',
  standalone: false,
  templateUrl: './policy-input.component.html',
  styleUrl: './policy-input.component.scss',
})
export class PolicyInputComponent {
  @Output() policyDataEmitter = new EventEmitter();
  @Input() onKeyUp: (event: any) => void = () => {};
  @Input() policyNumber: any;
  @Input() mobileNumber: any;

  inputPolicyNumber: any = '';
  policyErrMsg = '';
  policyOrdob = '';
  policyNumberLength = 11;

  @Input() isDisabled = false;
  @Input() isDisabledmob = false;
  @Input() showMobileField = true;

  @Input() inputmobileNumber: any;

  queryParamDisabled = false;
  mobErr = '';
    campaignHide: boolean = true;


  constructor(
    public stringService: StringConstantService,
    public validationService: ValidationService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (this.router.url.includes('campaign')) {
      this.campaignHide = false;
    }
    this.route.queryParams.subscribe((params: any) => {
      if (
        params.policy &&
        params.policy != undefined &&
        params.policy != null &&
        params.policy !== ''
      ) {
        this.isDisabled = true;
        this.isDisabledmob = true;
        this.queryParamDisabled = true;

        this.inputPolicyNumber = params.policy.toUpperCase().split(':')[0];
      }

      if (
        params.mobile &&
        params.mobile != undefined &&
        params.mobile != null &&
        params.mobile !== ''
      ) {
        this.isDisabled = true;
        this.isDisabledmob = true;
        this.queryParamDisabled = true;

        this.inputmobileNumber = params.mobile;
      }
    });

    if (this.policyNumber) {
      this.inputPolicyNumber = this.policyNumber?.toUpperCase();
    }

    if (this.mobileNumber) {
      this.inputmobileNumber = this.mobileNumber;
    }
  }

  capitalizePolicyNumber(policyNumber: any) {
    this.inputPolicyNumber = policyNumber?.toUpperCase();
  }

  onInputPolicyNumber() {
    this.inputmobileNumber = '';
    this.policyOrdob = '';
    this.mobErr = '';
    this.isDisabledmob = this.inputPolicyNumber.trim().length > 0;

    if (
      this.inputPolicyNumber == undefined ||
      this.inputPolicyNumber == null ||
      this.inputPolicyNumber.trim().length !== this.policyNumberLength
    ) {
      this.policyErrMsg = 'Please enter correct policy number.';
    } else {
      this.policyErrMsg = '';
    }
  }


  onmobileNumber() {

  this.policyNumber = '';
  this.policyOrdob = '';
  this.policyErrMsg = '';

  // restrict mobile number to digits and max 10
  if (this.inputmobileNumber) {
    this.inputmobileNumber = this.inputmobileNumber.replace(/\D/g, '').slice(0, 10);
  }

  if (!this.queryParamDisabled) {
    this.isDisabled = this.inputmobileNumber?.trim()?.length > 0;
  }

  const policyEntered =
    this.inputPolicyNumber?.trim()?.length === this.policyNumberLength;

  if (!policyEntered) {

    if (!this.inputmobileNumber || this.inputmobileNumber.trim().length === 0) {
      this.mobErr = 'Please enter mobile number';
      return { isValid: false };
    }

    if (this.inputmobileNumber.trim().length < 10) {
      this.mobErr = 'Please enter valid 10 digit mobile number';
      return { isValid: false };
    }

    // ❗ same digits validation
    if (this.validationService.checkSameDigits(this.inputmobileNumber)) {
      this.mobErr = "Invalid mobile number (same digits not allowed).";
      return { isValid: false };
    }
  }

  this.mobErr = '';

  return {
    isValid: true,
    data: this.inputmobileNumber?.trim() || '',
  };
}

  // validatePolicyNumber() {

  //   if (this.showMobileField) {

  //     if (this.policyNumber == "") {
  //       this.policyOrdob = "Please enter a valid Policy Number or DOB.";
  //       return { isValid: false };
  //     }

  //     return {
  //       isValid: true,
  //       data: this.policyNumber?.trim()?.toUpperCase(),
  //       // mobile: this.inputmobileNumber,
  //     };
  //   } else {

  //     if (
  //       !this.inputPolicyNumber ||
  //       this.inputPolicyNumber.trim().length !== this.policyNumberLength
  //     ) {
  //       this.policyErrMsg = "Please enter correct policy number.";
  //       return { isValid: false };
  //     }

  //     return {
  //       isValid: true,
  //       data: this.inputPolicyNumber.trim().toUpperCase(),
  //     };
  //   }
  // }
  validatePolicyNumber() {
    //
    if (this.showMobileField) {
      if (this.policyNumber == '' && this.inputmobileNumber == '') {
        // this.
        this.policyOrdob = 'Please enter a valid Policy Number or DOB.';
        return {
          isValid: false,
        };
      } else {
        return {
          isValid: true,
          data: this.policyNumber?.trim()?.toUpperCase(),
          mobile: this.inputmobileNumber,
        };
      }
    } else {
      if (
        this.inputPolicyNumber == undefined ||
        this.inputPolicyNumber == null ||
        this.inputPolicyNumber?.trim() == '' ||
        this.inputPolicyNumber?.trim()?.length !== 11
      ) {
        this.policyErrMsg = this.stringService.inValidPolicyPreErr;
        return {
          isValid: false,
        };
      } else {
        this.policyErrMsg = '';
        return {
          isValid: true,
          data: this.inputPolicyNumber?.trim()?.toUpperCase(),
        };
      }
    }
  }
}
