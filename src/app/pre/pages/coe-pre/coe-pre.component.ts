import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { PolicyInputComponent } from '../../../shared/global-component/policy-input/policy-input.component';
import { CoeGlobalService } from '../../../shared/services/coe-global/coe-global.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AnnuityInputComponent } from '../../../shared/common-component/coe/annuity-input/annuity-input.component';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-coe-pre',
  standalone: false,
  templateUrl: './coe-pre.component.html',
  styleUrl: './coe-pre.component.scss',
})
export class CoePreComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopup: DisplayPopUpComponent;

  @ViewChild(PolicyInputWithDobComponent)
  policyDOBComponent: PolicyInputWithDobComponent;

  @ViewChild(PolicyInputComponent)
  policyInputComponent: PolicyInputComponent;

  @ViewChild(AnnuityInputComponent)
  annuityInputComponent: AnnuityInputComponent;

  @ViewChild('coeSection') coeSection!: ElementRef;

  dob: any;
  policyNumber: any;
  productCode: any;
  inputData: any;
  isGroupProduct = false;
  policyNo: any;
  isEnvDevelopment = false;
  isTopSectionDisabled = false;
  isOtpValid = false;
  coeNoteValid = true;
  annuitytype: any = "Individual";
  constructor(
    public coeGlobalService: CoeGlobalService,
    private productCodeService: ProductCodeService,
    private route: ActivatedRoute,
  ) {
    // super();
  }

  ngOnInit(): void {
    this.isEnvDevelopment = !environment.production;
    console.log(this.isEnvDevelopment);
    this.getDataFromRoute();
  }

  onOtpValidated(isValid: boolean) {
    this.isOtpValid = isValid;
    this.coeNoteValid = false;

    if (isValid) {
      requestAnimationFrame(() => {
        this.coeSection.nativeElement.scrollIntoView({ block: 'start' });
      });
    }
  }

  onGenerateOtpClicked() {
    this.isTopSectionDisabled = true;
  }

  // get selected policy number if user has came from campaign page
  getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policy != undefined && params.policy != null) {
        var policyNumber = params.policy;
        if (
          policyNumber != "" &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
        }
      }
    });
  }

  onPolicyNumberChange = (event: any): void => {
    this.policyNumber = event;
    this.productCode = this.productCodeService.getProductCode(
      this.policyNumber,
    );
    this.isGroupProduct = this.coeGlobalService.checkIsGroupProduct(
      this.productCode?.toLowerCase(),
    );
  };

  validateCOEFormInputs = (): any => {
    this.inputData = {};
    let isValid = false;
    this.annuityInputComponent.annuityNumberErr = "";
    if (this.policyDOBComponent.validateInputs()) {
      const policyDobData = this.policyDOBComponent.getData();
      let formInputs: any = {
        policyNumber: policyDobData?.policyNumber,
        productCode: this.productCode,
        annutiyNumber: this.annuityInputComponent.annutiyNumber,
        mobile: policyDobData?.mobileNumber,
        dob: policyDobData.dob,
        loginType: "PRE_LOGIN",
        primaryKey: this.isGroupProduct || this.annuitytype === "Group" ? "ANNUITY_NO" : "POLICY_NO",
        annuitytype: this.annuitytype === "Individual" ? "INDIVIDUAL" : "GROUP",
        isMobile:
          policyDobData?.mobile === "" || policyDobData?.mobile == undefined
            ? false
            : true,
      };
      console.log('formInputs', formInputs);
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

  displayMsg(obj: any) {
    this.displayPopup.showPopUp(obj.msg, obj.action);
  }

}
