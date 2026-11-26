import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { UpdateDebitDateService } from './update-debit-date.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { DebitDateModel } from './debit-date-model/debit-date-model';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { Router } from '@angular/router';
import { DoubleActionPopupComponent } from '../../../shared/global-component/double-action-popup/double-action-popup.component';
import moment from 'moment';
import { RouteParamsService } from '../../services/route-params/route-params.service';

@Component({
  selector: 'app-update-debit-date',
  standalone: false,
  templateUrl: './update-debit-date.component.html',
  styleUrl: './update-debit-date.component.scss',
})

export class UpdateDebitDateComponent {

  @Input() policyData: any;
  @Input() categoryPage: any;
  @Input() isOTPVerified = false;
  @Input() loginType: any;
  @Input() personalDatails: any = {};

  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  @ViewChild(DoubleActionPopupComponent) doubleActionPopupComponent: DoubleActionPopupComponent;

  debitData: DebitDateModel = new DebitDateModel();
  dayList = new Array();
  newDebitDate: string = "";
  OTPDivId = false;
  OTPInputId: any;
  isSubmit = false;
  isOTPSent = false;
  setValidateOTPButtonDivId = false;
  setGenerateOTPButtonDivId = true;
  hitDateErr: boolean = false;
  emandateCheck: boolean = false;
  popUpMsgg = "";
  action1 = "";
  action2 = "";
  nextAction: any;

  constructor(
    private updateDebitDateService: UpdateDebitDateService,
    private stringConstantService: StringConstantService,
    private routeParamsService: RouteParamsService,
    private router: Router,
  ) { }

  ngAfterViewInit() {
  }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.["policyData"]?.currentValue?.policyNumber !==
      changes?.["policyData"]?.previousValue?.policyNumber
    ) {
      this.isOTPSent = false;
      this.isOTPVerified = false;
      this.debitData = new DebitDateModel(
        this.policyData.policyNumber,
        this.policyData.policyProposalNumber,
      );
      this.GetPolicyHitDay_fup(this.policyData.policyNumber);
      this.getIsPolicyEligibleForMandate();
    }
  }

  getIsPolicyEligibleForMandate() {
    this.updateDebitDateService
      .getIsAlreadyEmandatePresent(this.policyData.policyNumber,
        this.policyData.isFromCampaign ? "post" : this.loginType,
        moment(this.policyData?.dob, "YYYY-MM-DD").format("MM/DD/YYYY"),
        this.policyData?.otp)
      .then((emandatePresent) => {
        this.emandateCheck = emandatePresent ? true : false;
        // if (emandatePresent == false) {
        //   this.displayPopUpComponent.showPopUp(
        //     "Mandate not register for this policy",
        //   );
        // }
      })
      .catch((err: any) => { });
  }

  GetPolicyHitDay_fup(policyNumber: any) {
    this.updateDebitDateService
      .getFUP(policyNumber, this.loginType)
      .then((response: any) => {
        try {
          var valError = response?.NewDataSet?.ScreenData;
          if (valError != undefined) {
            //
          } else {
            var jsonArr: any = response?.NewDataSet?.Table;
            if (!Array.isArray(jsonArr)) jsonArr = [jsonArr];

            this.dayList = [];

            for (var i = 0; i < jsonArr.length; i++) {
              const day = jsonArr[i].DAY;
              this.debitData = new DebitDateModel(
                this.policyData.policyNumber,
                this.policyData.policyProposalNumber,
                jsonArr[i].PREMIUMFUP,
              );
              this.dayList.push(day);
            }
            this.GetPolicyHitday(this.policyData.policyProposalNumber);
          }
        } catch (error) {
          this.suggestToSetEmandate();
        }
      });
  }

  GetPolicyHitday(proposalNumber: any) {
    this.updateDebitDateService
      .getCurrentDebitDate(proposalNumber, this.loginType)
      .then((currentDateResponse: any) => {
        if (currentDateResponse.includes("INVALID")) {
          // failure
          this.suggestToSetEmandate();
        } else {
          try {
            if (currentDateResponse.includes("sometime")) {
              // failure
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.technicalFailureMsg,
              );
            } else if (currentDateResponse.includes("00")) {
              // failure
              this.suggestToSetEmandate();
            }
            else if (this.emandateCheck == false) {
              this.suggestToSetEmandate();
            } else {
              this.debitData.currentDebitDate = currentDateResponse;
              if (this.categoryPage == "campaign" || this.categoryPage == "chatBot") {
                this.isSubmit = true;
                this.isOTPVerified = true;
              }
            }
          } catch (error: any) {
            // code crashed
            this.suggestToSetEmandate();
          }
        }
      });
  }

  suggestToSetEmandate() {
    this.doubleActionPopupComponent.popUpMsgg =
      "Preferred hit date allowed only for policies registered for auto debit of premium";
    this.doubleActionPopupComponent.action1 = "Skip";
    this.doubleActionPopupComponent.action2 = "Set Auto Debit Now";
    this.doubleActionPopupComponent.show = true;
  }

  onSubmit = () => {
    if (this.newDebitDate == "") {
      this.hitDateErr = true;
      return;
    }
    this.hitDateErr = false;
    if (this.isOTPVerified) {
      this.updateNewDebitDate();
    } else {
      this.generateOTP();
    }
  };

  onDebitDateChange(value: string) {
    if (value) {
      this.hitDateErr = false;
    }
  }

  generateOTP = () => {
    this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: this.policyData.policyNumber,
      dob: this.policyData.dob,
    });
  };

  updateNewDebitDate() {
    this.updateDebitDateService
      .updateDebitDate(
        this.policyData.policyProposalNumber,
        this.newDebitDate,
        this.personalDatails?.customerMobile,
        this.personalDatails?.dob
      )
      .then((debitDateResponse) => {
        try {
          this.routeParamsService.loginType = this.loginType;
          this.displayPopUpComponent.showPopUp(
            debitDateResponse,
            () => {
              this.router.navigate(['/post/home'])
            }
          );
        } catch (error) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.serviceFailureMsg
          );
        }
      });
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.updateNewDebitDate();
    } else {
      console.log('OTP validation failed');
    }
  }

  redirectToSetAutoPay() {
    this.router.navigate(['/post/set-auto-pay'], { queryParams: { policy: this.policyData.policyNumber } });
  }

}