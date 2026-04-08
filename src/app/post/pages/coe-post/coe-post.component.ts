import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { BasePostComponent } from '../base-post/base-post.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { AnnuityInputComponent } from '../../../shared/common-component/coe/annuity-input/annuity-input.component';
import { CoeGlobalService } from '../../../shared/services/coe-global/coe-global.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { CoeService } from '../../../shared/services/coe/coe.service';

@Component({
  selector: 'app-coe-post',
  standalone: false,
  templateUrl: './coe-post.component.html',
  styleUrl: './coe-post.component.scss',
})

export class CoePostComponent extends BasePostComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopup: DisplayPopUpComponent;

  @ViewChild(AnnuityInputComponent)
  annuityInputComponent: AnnuityInputComponent;

  @ViewChild('coeSection') coeSection!: ElementRef;

  isShow: boolean = false;
  isGroupProduct = false;
  inputData: any;
  isOTPSent = false;
  policyNumber: any;
  otp: any;
  annutiyNumber: any;
  coeDetails: any;
  PolicyData: any;
  productCode: any;
  pageName = "coe";
  policyNumberSelectId: any = '';
  policies: any[] = [];
  isPolicyInvalid = false;

  constructor(
    private coeGlobalService: CoeGlobalService,
    private productCodeService: ProductCodeService,
    private policyService: PolicyService,
    public stringConstants: StringConstantService,
    private coeservice: CoeService
  ) {
    super();
  }

  override ngOnInit(): void { this.getPolicies();
      const policyNumberhistory = history.state.policyData;
    if (policyNumberhistory) {
      this.policyNumberSelectId = policyNumberhistory.policy;
    }
   }

  isOtpValid = false;
  coeNoteValid = true;

  onOtpValidated(isValid: boolean) {
    this.isOtpValid = isValid;
    this.coeNoteValid = false;

    if (isValid) {
      requestAnimationFrame(() => {
        this.coeSection.nativeElement.scrollIntoView({ block: 'start' });
      });
    }
  }

  // onOtpValidated(status: boolean) {
  //   this.isOtpValid = status; // true => show generate-coe component
  // }

  onPolicyNumberChange = (event: any): void => {
    this.policyNumber = event;
    this.productCode = this.productCodeService.getProductCode(
      this.policyNumber
    );
    this.isGroupProduct = this.coeGlobalService.checkIsGroupProduct(
      this.productCode?.toLowerCase()
    );
  };

  validateCOEFormInputs = (): any => {
    this.inputData = {};
    let isValid = false;
    this.annuityInputComponent.annuityNumberErr = "";

    if (
      !this.policyNumberSelectId ||
      this.policyNumberSelectId === 'Select Policy Number'
    ) {
      this.isPolicyInvalid = true;

      this.displayPopup.showPopUp(
        'Please select a policy number to continue.',
      );

      return { isValid: false, inputData: {} };
    }

    const policyData = this.getSelectedPolicy();

    if (!policyData) {
      this.isPolicyInvalid = true;

      this.displayPopup.showPopUp(
        'The selected policy number is not valid. Please choose a valid policy from the list.'
      );

      return { isValid: false, inputData: {} };
    }

    this.isPolicyInvalid = false;

    // const policyData = this.getSelectedPolicy();
    if (policyData?.policyNumber !== undefined) {
      let formInputs: any = {
        policyNumber: policyData.policyNumber,
        productCode: this.productCode,
        annutiyNumber: this.annuityInputComponent.annutiyNumber,
        dob: policyData.dob,
        loginType: "POST_LOGIN",
        annuitytype: "INDIVIDUAL",
        primaryKey: this.isGroupProduct ? "ANNUITY_NO" : "POLICY_NO",
      };

      const validationData =
        this.coeGlobalService.validateFormInputs(formInputs);
      isValid = validationData.isValid;
      if (validationData.isValid) this.inputData = formInputs;
      else this.annuityInputComponent.annuityNumberErr = validationData.err;
    }

    return {
      isValid,
      inputData: this.inputData,
    };
  };

  validate(value: any) {
    console.log('VALUE', value);
  }

  getPolicies() {
    this.policyService
      .getAllPolicies(this.pageName, this.loginType)
      .then((policies: any) => {
        this.policies = policies;
      });
  }

  onPolicyChange(selectedPolicyNumber: any) {
    this.policyNumberSelectId = selectedPolicyNumber;

    if (!selectedPolicyNumber || selectedPolicyNumber === 'Select Policy Number') {
      this.isPolicyInvalid = true;
      return;
    }

    this.isPolicyInvalid = false;

    this.policyNumber = selectedPolicyNumber;
    this.productCode = this.productCodeService.getProductCode(this.policyNumber);
    this.isGroupProduct = this.coeGlobalService.checkIsGroupProduct(
      this.productCode?.toLowerCase()
    );
  }

  getSelectedPolicy() {
    return this.policies.find(
      (p: any) => p.policyNumber === this.policyNumberSelectId
    );
  }



}
