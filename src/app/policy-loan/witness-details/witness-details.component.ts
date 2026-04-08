import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { AvailLoanService } from '../../shared/services/avail-loan/avail-loan.service';
import { LoanDataService } from '../../shared/services/loan-data/loan-data.service';
import { RouteParamsService } from '../../shared/services/route-params/route-params.service';
import { ValidationService } from '../../shared/services/validation-Service/validation.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { LoanDataModel } from '../../shared/services/loan-data/loan-data-model';

@Component({
  selector: 'app-witness-details',
  standalone: false,
  templateUrl: './witness-details.component.html',
  styleUrl: './witness-details.component.scss',
})
export class WitnessDetailsComponent {

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  mobileError: string;

  constructor(
    public validationService: ValidationService,
    private loanService: LoanDataService,
    private router: Router,
    private availLoanService: AvailLoanService,
    private routerParameterService: RouteParamsService,
      private apiService: ApiServiceService,
     private sessionStorageService: SessionStorageService,

  ) { }

  isEditable: boolean = false
  witnessform = new FormGroup({
    name: new FormControl("", [Validators.required,Validators.minLength(2), Validators.maxLength(20)]),
    mobile: new FormControl("", [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]),
    email: new FormControl("", Validators.required,),
  });
  loanObj: LoanDataModel
  ngOnInit(): void {
    this.loanService.loanData$.subscribe((data: any) => {
      this.loanObj = data
      if (data?.witnessDetails?.isValid) {
        this.witnessform.setValue(data.witnessDetails.formValues)
        this.isEditable = true
      }
    });
  }

  validateMobileNumber() {

  this.mobileError = "";
  const mobile = this.witnessform.controls.mobile.value;

  if (!mobile) {
    this.mobileError = "Mobile number is required.";
    return false;
  }

  if (mobile.toString().length !== 10) {
    this.mobileError = "Mobile number must be 10 digits.";
    return false;
  }

  if (!this.validationService.validateMobile(mobile)) {
    this.mobileError = "Invalid mobile number.";
    return false;
  }

  if (this.validationService.checkSameDigits(mobile)) {
    this.mobileError = "Invalid mobile number (same digits not allowed).";
    return false;
  }

  if (!this.validationService.validateIndianMobile(mobile)) {
    this.mobileError = "Enter a valid Indian mobile number.";
    return false;
  }

  return true;
}

  onProcced() {

    if (this.witnessform.valid) {
      if (!this.validationService.validateEmail(this.witnessform.controls.email.value)) {
        this.witnessform.controls.email.setValue('')
      }
      else if (!this.validateMobileNumber()) {
       
        this.witnessform.controls.mobile.setValue('')
      }
      else if ((this.witnessform.value.name?.toLocaleLowerCase() == this.loanObj.policy?.policyHolderName?.toString().toLocaleLowerCase()) || this.witnessform.controls.mobile.value == this.loanObj.policy?.mobileNo?.toString() || this.witnessform.controls.email.value?.toLocaleLowerCase() == this.loanObj.policy?.email?.toString().toLocaleLowerCase()) {
        this.displayPopUpComponent.showPopUp("Witness Details should not be same as PolicyHolder's Details .")
      }
      else {

        this.loanService.saveData({
          witnessDetails: {
            formValues: this.witnessform?.value,
            isValid: true
          }
        })
        this.availLoanService.getSetLoanStatus('2', this.loanObj).then((response) => {
          if (response == 0 || response == '0') {
            this.displayPopUpComponent.showPopUp("Please try again", this.routerParameterService.redirectToPostLoginHome)
          } else {
            //sanidhya campaign loan 20/11/25
             if( this.apiService.FromCampaign){ // Added by Sanidhya
             this.sessionStorageService.setItemInSessionStorage('isCampaign', JSON.stringify(true));
            this.router.navigate(['/campaign/policy-loan/policy-loan-document'])
          }else{
            this.router.navigate(['/post/policy-loan/policy-loan-document'])
          }
        }
        })
      }
    }
    else this.witnessform.markAllAsTouched()
  }



  onBack() {
    //sanidhya campaign loan 20/11/25
      if( this.apiService.FromCampaign){ // Added by Sanidhya
            this.router.navigate(['/campaign/policy-loan/update-bank-account'])
          }else{
    this.router.navigate(['/post/policy-loan/update-bank-account'])
          }
  }

}
