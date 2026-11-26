import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { PremiumHolidayService } from './premium-holiday.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { FundValuedetailsService } from '../fund-details/fund-valuedeatils.service';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';

@Component({
  selector: 'premium-holiday',
  standalone: false,
  templateUrl: './premium-holiday.component.html',
  styleUrl: './premium-holiday.component.scss',
})
export class PremiumHolidayComponent {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild('otpPopup') otpPopup!: any;

  @Input() inputData: any;
  @Input() loginType: any;

  popUpMsgg = '';
  action1 = '';
  action2 = '';
  nextAction: any;
  isOTPVerified = false;
  isOTPSent = false;
  year: string = '';
  totalFundValue: any = 0;
  fundData: any = {
    isFundAvailable: false,
    data: [],
  };

  constructor(
    private premiumHolidayService: PremiumHolidayService,
    private routeParamsService: RouteParamsService,
    private policyIndicatorService: PolicyIndicatorService,
    private fundValuedetailsService: FundValuedetailsService
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputData']?.currentValue) {
      this.fetchFunValueDetails(this.inputData.policyNumber);
    }
  }

  validateForm() {
    if (this.year == '') {
      this.displayPopUpComponent.showPopUp(
        'Please select year',
      );
      return false;
    } else return true;
  }

  onSubmit = () => {
    if (this.isOTPVerified) {
      this.updatepremiumHoliday();
    } else {
      this.generateOTP();
    }
  };

  generateOTP = () => {
    let validateForm = this.validateForm();
    if (validateForm) {
      this.otpPopup.openModal({
        logintype: this.loginType,
        otptype: 'global',
        policynumber: this.inputData.policyNumber,
        dob: this.inputData.dob,
        inputs: { mobileNumber: this.inputData.mobileNumber },
      });
    };
  }

  updatepremiumHoliday() {
    this.premiumHolidayService
      .premiumHolidayServiceCall(
        this.inputData.policyProposalNumber,
        this.year,
      )
      .then((response: any) => {
        this.displayPopUpComponent.showPopUp(
          response,
          this.routeParamsService.redirectToPostLoginHome,
        );
      });
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.updatepremiumHoliday();
    } else {
      console.log('OTP validation failed');
    }
  }

  fetchFunValueDetails(policyNumber: any) {
    this.policyIndicatorService
      .isIndigoPolicy(policyNumber, this.loginType)
      .then((response: any) => {
        if (response) {
          this.fundValuedetailsService
            .getMyPolicyDetailsIndigo(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response);
            });
        } else {
          this.fundValuedetailsService
            .AsyncFundSwitchDetails(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response);
            });
        }
      });
  }

  handleFundResponse(response: any) {
    if (response == 0) {
      this.resetAll();
    } else if (response?.fundData?.length > 0) {
      this.fundData = {
        isFundAvailable: true,
        // data: response.fundData.sort((a: any, b: any) => b.VALUE - a.VALUE),
        productName: response.productName,
        totalFundValue: response.totalFundValue
      };
    } else {
      this.resetAll();
    }
  }

  resetAll() {
    this.fundData = {
      isFundAvailable: false,
      data: [],
    };
    this.totalFundValue = 0;
  }

}
