import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { ENDPOINTS } from '../../../shared/utils/endpoints';
import { CryptoService } from '../../../shared/services/cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ChangeMpinService } from './change-mpin.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { BasePostComponent } from '../base-post/base-post.component';
import { RouteParamsService } from '../../../shared/services/route-params/route-params.service';

@Component({
  selector: 'app-change-mpin',
  standalone: false,
  templateUrl: './change-mpin.component.html',
  styleUrl: './change-mpin.component.scss',
})
export class ChangeMpinComponent extends BasePostComponent implements OnInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChildren('otpInputnew') otpInputnew!: QueryList<ElementRef>;
  @ViewChildren('otpInputExisting') otpInputExisting!: QueryList<ElementRef>;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

  otpArray = new Array(6);
  otpArraynew = new Array(6);
  otpArrayExisting = new Array(6);
  mpinError: boolean = false;
  confirmError: boolean = false;
  mpinExistingError:boolean = false;
  respon: string;
  response: string;
  loading: boolean = false;
  holderName: any;
  constructor(private router: Router, private as: ApiServiceService, private cs: CryptoService,   private stringsService: StringConstantService,
    private changeMpinService: ChangeMpinService,
    private sessionStorageService: SessionStorageService,
    public validationService: ValidationService,private apiService: ApiServiceService,
    private errMsgServiceList: StringConstantService,
  private routeParamsService:RouteParamsService) {
      super();
     }

    override ngOnInit(): void {
      this.holderName = this.sessionStorageService.getHolderName();
    }
  
  validateMPIN() {
    ;
    const mpin = this.getMPIN(this.otpInputs);
    const confirmMpin = this.getMPIN(this.otpInputnew);
    const existingMpin = this.getMPIN(this.otpInputExisting);
    console.log('existingMpin')
    console.log(existingMpin)
    
    if(existingMpin.length <= 3){
      this.mpinExistingError = true;
      return
    }else{
      this.mpinExistingError = false;
    }
    // Validate MPIN length
    if (mpin.length !== this.otpArray.length) {
      this.mpinError = true;
      this.confirmError = false;
      return;
    } else {
      this.mpinError = false;
    }

    // Validate match
    if (mpin !== confirmMpin) {
      this.confirmError = true;
      return;
    } else {
      this.confirmError = false;
    }
        if (existingMpin == confirmMpin){
      this.displayPopUpComponent.showPopUp(
        "Existing MPIN and New MPIN cannot be same"
      );
      return;
    }

    // All OK -> navigate
    this.navigatetompinsuccess();
  }

  // ----------------------
  // HELPER: JOIN INPUT VALUES
  // ----------------------
  getMPIN(list: QueryList<ElementRef>) {
    let pin = '';
    list.toArray().forEach(box => {
      pin += (box.nativeElement.value || '');
    });
    return pin;
  }

  navigatetompinsuccess() {
    this.loading = true;
    // let userDetail:any = localStorage.getItem('userData');
    let userDetail:any = this.sessionStorageService.getUserData()
    let data = JSON.parse(userDetail);
    let dob = sessionStorage.getItem('dob');
    var oldPIN = this.getMPIN(this.otpInputExisting);
    var newPIN = this.getMPIN(this.otpInputs)
    let strRequest = {
      policyno: this.sessionStorageService.getSinglePolicyNo(),
      customerid:data.Table[0].PL_PERSON_ID,
      mobileno:this.sessionStorageService.getCustomerMobile(),
      oldmpin:oldPIN,
      newmpin:newPIN
    }
    console.log(strRequest)
    console.log(oldPIN)
    console.log(newPIN)
    this.apiService.post(ENDPOINTS.POST.ChangeMPINDetail, strRequest).subscribe({
      next: (res) => {
          this.loading = false;
          console.log(res);
          let msg:any = this.cs.decryptKey(res.response, environment.key, environment.iv);
          // alert(msg);
          // this.resetForms()
          console.log(msg)
          msg = JSON.parse(msg)
          let status:any = msg?.Desc ? msg?.Desc[0]?.StatusDesc : 'Failed';
          if(status == 'Success'){
            this.resetMpinFields()
            this.displayPopUpComponent.showPopUp(
              "MPIN Successfully Changed", this.routeParamsService.redirectToPostLoginHome,
          );
          }else{
            this.displayPopUpComponent.showPopUp(
              "Existing MPIN is Incorrect"
          );
          }
          
          
         
      },
      error: (err) => {
          this.loading = false;
          let msg = this.cs.decryptKey(err.error.text, environment.key, environment.iv);
          // alert(msg);
          // this.resetForms()
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.serviceFailureMsg,
          );
          
      

      }, complete: () => {
         
      }
  })
  }

  moveToNext(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputs.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputs.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }
  onOtpInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputs.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace → clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace → move to previous box
        const prevInput = this.otpInputs.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    // Allow navigation & control keys
    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    // Block non-numeric keys
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  moveToNextnew(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputnew.length - 1) {
      const nextInput = this.otpInputnew.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputnew.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }
  onOtpInputNew(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputnew.length - 1) {
      this.otpInputnew.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDownNew(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace → clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace → move to previous box
        const prevInput = this.otpInputnew.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    // Allow navigation & control keys
    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    // Block non-numeric keys
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  moveToNextExisting(event: any, index: number) {
    const input = event.target;
    const value = input.value;

    // Move to next input if value entered
    if (value && index < this.otpInputExisting.length - 1) {
      const nextInput = this.otpInputExisting.toArray()[index + 1].nativeElement;
      nextInput.focus();
    }

    // If user presses backspace on empty box → go back
    if (!value && index > 0) {
      const previousInput = this.otpInputExisting.toArray()[index - 1].nativeElement;
      previousInput.focus();
    }
  }

  onOtpInputExisting(event: Event, index: number) {
    const input = event.target as HTMLInputElement;

    // Allow only digits
    if (!/^\d$/.test(input.value)) {
      input.value = '';
      return;
    }

    // Move to next input
    if (index < this.otpInputExisting.length - 1) {
      this.otpInputExisting.toArray()[index + 1].nativeElement.focus();
    }
  }

  onOtpKeyDownExisting(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (input.value) {
        // First backspace → clear current box
        input.value = '';
        event.preventDefault();
      } else if (index > 0) {
        // Second backspace → move to previous box
        const prevInput = this.otpInputExisting.toArray()[index - 1].nativeElement;
        prevInput.focus();
        prevInput.value = '';
        event.preventDefault();
      }
      return;
    }

    // Allow navigation & control keys
    if (['Tab', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      return;
    }

    // Block non-numeric keys
    if (!/^\d$/.test(event.key)) {
      event.preventDefault();
    }
  }

  resetMpinFields() {
    // Clear Existing MPIN
    this.otpInputExisting?.forEach(input => {
      input.nativeElement.value = '';
    });
  
    // Clear New MPIN
    this.otpInputs?.forEach(input => {
      input.nativeElement.value = '';
    });
  
    // Clear Confirm MPIN
    this.otpInputnew?.forEach(input => {
      input.nativeElement.value = '';
    });
  
    // Reset error flags
    this.mpinExistingError = false;
    this.mpinError = false;
    this.confirmError = false;
  
    // Focus first Existing MPIN input
    setTimeout(() => {
      this.otpInputExisting?.first?.nativeElement.focus();
    });
  }
  
}
