import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { PolicyIndicatorService } from '../../../services/policy-indicator/policy-indicator.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { FundSwitchGlobalService } from '../../../services/fund-switch-global/fund-switch-global.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { Router } from '@angular/router';
import { FundSwitchServiceService } from '../fund-switch-service.service';
import { FundValueModel } from '../fund-value-model/fund-value-model';
import { PolicyInputWithDobComponent } from '../../../global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { FundSwitchPolicyModel } from '../fund-switch-policy-model/fund-switch-policy-model';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import moment from 'moment';
@Component({
  selector: 'app-fund-switch-next',
  standalone: false,
  templateUrl: './fund-switch-next.component.html',
  styleUrl: './fund-switch-next.component.scss',
})
export class FundSwitchNextComponent {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild('otpPopup') otpPopup!: any;
  otpErrorMsg: string = '';
  fundSwitchPolicyList: FundSwitchPolicyModel[] = new Array();
  queryPolicyNumber: string = '';
  selectedPolicy: any;
  @Input() policyData: any;
  @Input() personalData: any;
  @Input() loginType: any;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  callnextcomp: boolean = false;
  policyType: any;
  status: any;
  isIndigoPolicy: any;
  policyNumber: any;
  fundValuesList = new Array();
  totalFundValue: any;
  policyHolderName: string = '';
  fundList = new Array();
  edtValTo: any[] = [];
  edtValFrom: any[] = [];
  summaryNewFV: any[] = [];
  otpArray = new Array(5);
  private fundPercentTimer: any;

  isOTPSent = false;
  isOTPVerified = false;
  isTNCAccepted = false;
  enterOTPnow: boolean = false;

  showFirstPage: boolean = true;
  showFundForm: boolean = false;
  showSuccess: boolean = false;
  hideYesNo: boolean = false;
  daysRemaining: number | null = null;

  constructor(
    private stringConstantService: StringConstantService,
    private policyIndicatorService: PolicyIndicatorService,
    private otpVerificationService: OtpVerificationService,
    private fundSwitchService: FundSwitchServiceService,
    private fundSwitchGlobalService: FundSwitchGlobalService,
    public validationService: ValidationService,
    private routeParamsService: RouteParamsService,
    private router: Router,
    public apiservice: ApiServiceService
  ) { }

  ngOnChanges() {
    if (this.policyData) {
      this.resetFundState();
      console.log('the policyData', this.policyData);

      this.policyType = this.policyData.policyType;
      this.status = this.policyData.status;
      this.policyNumber = this.policyData.policyNumber;

      // Load policies available for Fund Switch
      this.getPolicyDetails();

      // Step 1: Check if policy is valid Indigo/Ingenium
      this.policyIndicatorService
        .isIndigoPolicy(this.policyNumber, this.loginType)
        .then((response: any) => {
          this.isIndigoPolicy = response;
          this.checkAssignee(); // Step 2
        });
    }
  }

  generateOTP = () => {
    if (!this.isValidated()) {
      return;
    }
    if (this.isValidated()) {
      if (this.isOTPVerified) {
        const fromToFundData = this.getFundFromAndTo();
        this.placeFundSwitchRequest(
          this.policyNumber,
          fromToFundData.fromList,
          fromToFundData.toList,
          this.loginType
        );
      }
      // else {
      //    this.validateAndGenerateOTP();
      // }
    }


    this.otpPopup.openModal({
      logintype: 'post',
      otptype: 'global',
      policynumber: this.personalData.policyNumber,
      // dob: inputs.dob
    });
  };

  getPolicyDetails() {
    this.fundSwitchPolicyList = [];
    this.selectedPolicy = { ...this.policyData };
    this.fundSwitchService
      .getPoliciesForFundSwitch(this.loginType, this.policyData.customerID)
      .then((fundSwitchData: any) => {
        if (fundSwitchData?.CustDls == undefined) {
          // failure
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.notAllowedForFundSwitch
          );
          this.apiservice.showyesNoswitch = false;
        } else {
          // success

          let policies = fundSwitchData.CustDls.Table;
          if (!Array.isArray(fundSwitchData.CustDls.Table))
            policies = [policies];

          for (var i = 0; i < policies.length; i++) {
            const policy = policies[i];
            if(!policy.POLICYSUBTYPE){
              policy.POLICYSUBTYPE = this.selectedPolicy.policySubType
            }
            if (
              this.fundSwitchGlobalService.isPolicyAllowedForFS(
                policy?.POLICYTYPE,
                policy?.STATUS,
                policy?.POLICYNO
              )
            ) {
              this.fundSwitchPolicyList.push(
                new FundSwitchPolicyModel(
                 policy.POLICYNO,
                  policy.STATUS,
                  policy.FUP,
                  policy.FUNDVALUE,
                  policy.POLICYSUBTYPE,
                  policy.POLICYTYPE,
                  policy.PRODUCTNAME,
                )
              );
            }
          }
          if (this.fundSwitchPolicyList.length == 0) {
            this.displayPopUpComponent.showPopUp(
              'No policy is eligibile for FundSwitch.',
              () => this.router.navigate(['post/home'])
            );
          }
          // choose selected policy
          if (this.queryPolicyNumber) {
            const matched = this.fundSwitchPolicyList.find(
              (policy: any) => policy.policyNumber === this.queryPolicyNumber
            );
            // if not found, fallback to first policy (if any)
            this.selectedPolicy =
              matched || this.fundSwitchPolicyList[0] || null;
          } else {
            // no query param: just pick first policy or null
            // this.selectedPolicy = this.fundSwitchPolicyList[0] ;
            this.fundSwitchPolicyList.filter((ele) => {
              if (ele.policyNumber == this.policyData.policyNumber) {
                this.selectedPolicy = ele;
              }
            });
          }

          console.log('selectedPolicy:', this.selectedPolicy);
          // this.calculateRemainingDays(this.selectedPolicy?.FUP);
          this.calculateRemainingDays(this.selectedPolicy?.fup);
        }
        // this.cdr.detectChanges()
      });
    // this.cdr.detectChanges()
  }
  checkAssignee() {
    this.fundSwitchService
      .checkAssignee(this.policyNumber, this.loginType)
      .then((response) => {
        if (response == 'yes') {
          // asignee present, then get asignee name
          this.getAssigneeName();
        } else {
          // 5. asignee not present then get fund values
          this.getFundValues();
        }
      })
      .catch((error) => {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.serviceFailureMsg,
          () => this.router.navigate(['post/home'])
          // this.goBack,
          // this.reloadFundSwitchRoute
        );
      });
  }

  getAssigneeName() {
    this.fundSwitchService
      .getAssigneeName(this.policyNumber, this.loginType)
      .then((response: any) => {
        response = response.Table;
        var policyHolderName = response.POLICYHOLDER;
        var assigneeName = response.ASSIGNEE_NAME;
        if (policyHolderName.uppercase != assigneeName.uppercase) {
          this.getFundValues();
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.notAllowedForFundSwitch
            // () => this.router.navigate(['/post'])
          );
          this.apiservice.showyesNoswitch = false;
        }
      })
      .catch((error) => {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.serviceFailureMsg,
          () => this.router.navigate(['/post/home'])
          // this.goBack,
          // this.reloadFundSwitchRoute
        );
      });
  }

  getFundValues() {
    console.log('this policy is', this.personalData, this.policyData,)
    var policyPipe = this.policyNumber;
    if(this.apiservice.FromCampaign)
      {
      this.loginType= 'campaign'
      }
    this.fundSwitchService
      .getFundValues(policyPipe,this.loginType, this.policyData.dob)
      // .getFundValues(policyPipe,'campaign')
      .then((response: any) => {
        if (response != null && response != '0' && response != undefined) {
          try {
            response = JSON.stringify(response).replaceAll('NS1:', '');
            response = JSON.parse(response);
            if (response.Dataset.error) {
              let errorMessage = response.Dataset.error.errorDescription;
              if (
                errorMessage.includes(
                  'NO MORE DEFERRED ACTIVITES ALLOWED TODAY'
                )
              ) {
                let defferedDate = this.extractDate(errorMessage);
                this.displayPopUpComponent.showPopUp(
                  `Fund Switch request cannot be accepted as an Active Fund Switch request is already available in your policy with effective date of ${defferedDate}. Please try new request after this date.`
                ),
                  () => this.router.navigate(['post/home']);
                this.apiservice.showyesNoswitch = false;
                return;
              }
            }
            let funds = response?.Dataset?.Table;
            if (!Array.isArray(funds)) funds = [funds];

            this.fundValuesList = new Array();

            funds.sort(
              (a: any, b: any) => parseFloat(b.VALUE) - parseFloat(a.VALUE)
            );
            this.totalFundValue = 0;
            for (var i = 0; i < funds.length; i++) {
              this.fundValuesList.push(
                new FundValueModel(
                  funds[i].FUNDNAME,
                  funds[i].UNITS,
                  funds[i].NAV,
                  funds[i].VALUE
                )
              );
              this.totalFundValue =
                this.totalFundValue + this.fundValuesList[i].VALUE;
            }
            this.getFundDetails(); //6.
          } catch (error) {
            console.error(error);

            // this.displayPopUpComponent.showPopUp(
            //   this.stringConstantService.notAllowedForFundSwitch,
            //   this.goBack,
            // );
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.notAllowedForFundSwitch
              // () => this.router.navigate(['/post'])
              // this.reloadFundSwitchRoute
            );
            this.apiservice.showyesNoswitch = false;
          }
        } else if (response == '0')
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.otpVerificationFailed,
            () => this.router.navigate(['/post/home'])
            // this.goBack,
            // this.reloadFundSwitchRoute
          );
        else
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.notAllowedForFundSwitch
            // () => this.router.navigate(['/post'])
            // this.goBack,
            // this.reloadFundSwitchRoute
          );
        this.apiservice.showyesNoswitch = false;
      })
      .catch((error) => {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.notAllowedForFundSwitch
          // () => this.router.navigate(['/post'])
          // this.goBack,
          // this.reloadFundSwitchRoute
        );
        this.apiservice.showyesNoswitch = false;
      });
  }

  extractDate(text: string) {
    const dateRegex = /\((\d{4}-\d{2}-\d{2})\)/;
    const match = text.match(dateRegex);

    if (match && match[1]) {
      return match[1];
    } else {
      return null;
    }
  }
  callnext() {
    this.callnextcomp = true;
  }

  getFundDetails() {
    if(this.apiservice.FromCampaign)
      {
      this.loginType= 'open'
      }
    this.fundSwitchService
      .getFundDetails(this.policyNumber, this.loginType)
      .then((response: any) => {
        try {
          let jsonData = response?.NewDataSet?.Table1;
          let fundDetailsList = new Array();
          if (jsonData != null) {
            for (var i = 0; i < jsonData.length; i++) {
              var FundName, FundValue;

              FundName = jsonData[i].FundName;
              if (FundName == undefined) {
                FundName = '';
              }

              FundValue = jsonData[i].FundValue;
              if (FundValue == undefined) {
                FundValue = '';
              }
              fundDetailsList.push({
                FundName: FundName,
                FundValue: FundValue,
              });
            }
            // 7. check  eligibility & proceed to display funds
            this.checkEligibilityAndDisplayEditableFunds(fundDetailsList);
            //Change this 05-12-2025
            // if (this.categoryPage == "campaign") {
            //   this.isPlacedFundSwitchShow = true;
            // }
          }
        } catch (error) { }
      });
  }

  checkEligibilityAndDisplayEditableFunds(fundDetailsList: any) {
    let status, prevprocstatus;

    for (var i = 0; i < fundDetailsList.length; i++) {
      if (fundDetailsList[i].FundName == 'STATUS') {
        status = fundDetailsList[i].FundValue;
      } else if (fundDetailsList[i].FundName == 'POLICY_STATUS') {
      } else if (fundDetailsList[i].FundName == 'PH_NAME') {
        this.policyHolderName = fundDetailsList[i].FundValue;
      } else if (fundDetailsList[i].FundName == 'PREVPROCSTATUS') {
        prevprocstatus = fundDetailsList[i].FundValue;
      } else if (fundDetailsList[i].FundName == 'SWITCH_CHARGE') {
      } else if (fundDetailsList[i].FundName == 'Error_desc') {
      } else {
        if (status == 'OK' && prevprocstatus == 'OK') {
          this.apiservice.showyesNoswitch = true;
          // proceed to display funds
          try {
            fundDetailsList[i].DISPLAYNAME = this.getDisplayFundName(
              fundDetailsList[i].FundName
            );
            this.fundList.push(fundDetailsList[i]);
            this.edtValTo.length = this.fundList.length;
            // this.edtValTo.fill(0);
            this.edtValTo = new Array(this.fundList.length).fill(null);
            this.summaryNewFV.length = this.fundList.length;
            this.summaryNewFV.fill(0);
            this.edtValFrom.length = this.fundList.length;
            this.edtValFrom.fill(0);
          } catch (err) { }
        }else{
          this.displayPopUpComponent.showPopUp(this.stringConstantService.notAllowedForFundSwitch)
        }
      }
    }
    this.fundList = this.fundList.sort(this.dynamicSort('FundValue'));
    this.fundList = this.fundList.reverse();
    if (status !== 'OK' && prevprocstatus !== 'OK') {
      //Change this 05-12-2025
      // this.noPolicyFalse.emit();
      // navigate to first view of parent component
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.notAllowedForFundSwitch
        // () => this.router.navigate(['/post'])
        // this.goBack,
        // this.reloadFundSwitchRoute
      );
      this.apiservice.showyesNoswitch = false;
    }
  }

  getDisplayFundName(fundName: string) {
    let name = fundName;
    try {
      if (name.toLowerCase().startsWith('fn')) {
        name = name.substring(6);
      }
    } catch (error) {
      name = fundName;
    }

    return name;
  }

  dynamicSort(property: any) {
    var sortOrder = 1;
    if (property[0] === '-') {
      sortOrder = -1;
      property = property.substr(1);
    }
    return function (a: any, b: any) {
      var result = parseFloat(a[property]) < parseFloat(b[property]) ? -1 : 1;
      return result * sortOrder;
    };
  }
  getCurrentFundPercentage(currentFundValue: number) {
    var percent =
      Math.round(
        (Number(currentFundValue) / Number(this.totalFundValue)) * 100 * 100
      ) / 100;
    return isNaN(percent) ? 0 : percent;
  }
  // validateFundPercent(e: any) {
  //   let fundPercent = e.target.value;
  //   if (fundPercent?.length <= 3) return this.validationService.numberOnly(e);
  //   else return fundPercent.slice(0, 3);
  // }

  validateFundPercent(e: any) {
    let fundPercent = e.target.value;

    // allow only numbers
    // this.validationService.numberOnly(e);
     // Allow only digits and decimal point
  fundPercent = fundPercent.replace(/[^0-9.]/g, '');
 
      // Allow only one decimal point
  const parts = fundPercent.split('.');
  if (parts.length > 2) {
    fundPercent = parts[0] + '.' + parts[1];
  }

  // Limit to 2 digits after decimal
  if (parts[1] && parts[1].length > 2) {
    fundPercent = parts[0] + '.' + parts[1].slice(0, 2);
  }

    // remove leading zero
    if (fundPercent && fundPercent.length > 1) {
      fundPercent = fundPercent.replace(/^0+/, '');
    }

    // limit to 3 digits
    // if (fundPercent.length > 3) {
    //   fundPercent = fundPercent.slice(0, 3);
    // }

    return fundPercent;
  }

  onChangeFundPercentOLD() {
    for (var i = 0; i < this.edtValTo.length; i++) {
      if (this.edtValTo[i] != null) {
        var newFundPercent = this.edtValTo[i];
        var newFundvalue = (newFundPercent * this.totalFundValue) / 100;
        this.summaryNewFV[i] = Math.round(newFundvalue * 100) / 100;
      }
    }
  }

  onChangeFundPercent() {
    clearTimeout(this.fundPercentTimer);

    this.fundPercentTimer = setTimeout(() => {
      let totalPercent = 0;

      // calculate total entered %
      for (let i = 0; i < this.edtValTo.length; i++) {
        const val = Number(this.edtValTo[i]) || 0;
        totalPercent += val;
      }

      if (totalPercent > 100) {
        this.displayPopUpComponent.showPopUp(
          'Total desired composition cannot exceed 100%.'
        );

        this.summaryNewFV.fill(0);
        return;
      }

      for (let i = 0; i < this.edtValTo.length; i++) {
        if (this.edtValTo[i] != null) {
          const newFundPercent = Number(this.edtValTo[i]) || 0;
          const newFundValue = (newFundPercent * this.totalFundValue) / 100;
          this.summaryNewFV[i] = Math.round(newFundValue * 100) / 100;
        }
      }
    }, 500); //delay in milliseconds
  }

  //sanidhy code
  //   onClickGenerateOTP = () => {
  //   console.log(this.PolicyInputWithDob.getData(), 'this.PolicyInputWithDob.getData()')
  //   this.policyType = "PolicyData";
  //   if (this.PolicyInputWithDob.validateInputs()) {
  //     this.generateOtp(this.PolicyInputWithDob.getData());
  //   }
  // };

  isValidated() {
    
    if (this.isTNCAccepted) {
      var percentTo = 0;
      var percentFrom: any = 0;
      var isSameFundsToSwitch = false;

      try {
        for (var i = 0; i < this.fundList.length; i++) {
          var fromVal: any = Number(this.edtValFrom[i]);
          var toVal: any = Number(this.edtValTo[i]);
          if (
            fromVal == undefined ||
            fromVal == null ||
            fromVal == '' ||
            isNaN(fromVal)
          ) {
            fromVal = 0;
          }

          if (
            toVal == undefined ||
            toVal == null ||
            toVal == '' ||
            isNaN(toVal)
          ) {
            toVal = 0;
          }
          if (toVal > 0 && toVal < 1) {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.notAllowedDecimal
            );
            return false;
          }

          if (this.isIndigoPolicy && fromVal > 0 && toVal > 0) {
            isSameFundsToSwitch = true;
          }
          percentFrom = parseInt(percentFrom) + fromVal;
          percentTo = Number(percentTo) + toVal;
        }
      } catch (Error) { }

      if (this.isIndigoPolicy && percentFrom <= 0) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.fundAllocationValidation
        );
        return false;
      } else if (percentTo != 100) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.funAlloNot100
        );
        return false;
      } else if (this.isIndigoPolicy && isSameFundsToSwitch) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.switchFromAndSwitchToDiff
        );
        return false;
      } else {
        return true;
      }
    } else {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.acceptTermAndCon
      );
      return false;
    }
  }


  // sanidhy code
  // onNextClicked() {
  //   // A.
  //   if (this.isValidated()) {
  //     if (this.isOTPVerified) {
  //       const fromToFundData = this.getFundFromAndTo();
  //       this.placeFundSwitchRequest(
  //         this.policyNumber,
  //         fromToFundData.fromList,
  //         fromToFundData.toList,
  //         this.loginType
  //       );
  //     } else {
  //       // this.validateAndGenerateOTP();
  //     }
  //   }
  // }

  getFundFromAndTo() {
    var fromList = '',
      toList = '';
    try {
      for (var i = 0; i < this.fundList.length; i++) {
        if (this.isIndigoPolicy) {
          if (this.edtValFrom[i] > 0) {
            fromList =
              fromList +
              this.fundList[i].FundName +
              '|' +
              this.fundList[i].FundValue +
              '|' +
              this.edtValFrom[i] +
              ',';
          }
        }
        if (this.edtValTo[i] > 0) {
          toList =
            toList + this.fundList[i].FundName + '|' + this.edtValTo[i] + ',';
        }
      }
      fromList = fromList.slice(0, fromList.length - 1);
      toList = toList.slice(0, toList.length - 1);
    } catch (Error) { }
    return {
      fromList,
      toList,
    };
  }
  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);

      const fromToFundData = this.getFundFromAndTo();
      this.placeFundSwitchRequest(
        this.policyNumber,
        fromToFundData.fromList,
        fromToFundData.toList,
        this.loginType
      );
    } else {
      console.log('OTP validation failed');
    }
  }

  generateOtp() {
    this.apiservice
      .getUserEmail(
        this.policyType,
        this.policyNumber,
        'pre',
        this.policyData.dob
      )
      .then((response: any) => {
        console.log(response, 'response');
        // this.isSaharaWithoutMobile = false;
        if (
          response?.mobile != undefined &&
          response?.mobile != null &&
          response?.mobile?.trim() != ''
        ) {
          this.policyData = {
            policyNumber: response?.otherData?.POLICYNUMBER,
            policyType: response?.otherData?.POLICYTYPE,
            status: response?.otherData?.POLICYSTATUS,
            dob: response?.otherData?.HOLDERPERSONDOB,
            otp: '',
          };
          this.personalData = {
            customerMobile: response.mobile,
            customerEmail: response.data,
          };

          this.otpVerificationService
            .generateOTPGlobal(
              this.policyData.custMobile,
              this.policyData.custEmail
            )
            .then((response) => {
              console.log(response, 'response');
              if (response == 1) {
                this.isOTPSent = true;
                // this.enterOTPnow = true

                // this.displayPopUpComponent.showPopUp(
                //   this.errMsgServiceList.getOTPSentMsg(
                //     this.policyData.custMobile,
                //     this.policyData.custEmail
                //   )
                // );
                this.isOTPVerified = false;
                // setTimeout(() => {
                //   this.otpVerificationService.disableOTPBtn(
                //     this.generateOTPBtn,
                //     this.otpTimerComponent,
                //     "anchor",
                //     this.onClickGenerateOTP
                //   );
                // }, 1000);
              } else {
                this.isOTPSent = false;
                this.isOTPVerified = false;
                // this.displayPopUpComponent.showPopUp(
                //   this.errMsgServiceList.serviceFailureMsg,
                //   // this.reloadstate
                //   this.routerParamsService.redirectToPreLoginHome,
                // );
              }
            });
        }
      });
  }

  validateOTPAndProceed() {
    const otpArray = this.otpInputs
      .toArray()
      .map((input) => input.nativeElement.value.trim());
    const otp = otpArray.join('');

    if (otp.length < 5 || otpArray.some((val) => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.';
      return;
    }
    this.otpErrorMsg = '';

    this.closeModalManually();

    // let policyData: any = this.PolicyInputWithDob.getData();

    // this.policyObj = {
    //   policyNumber: this.policyData.PolicyNumber,
    //   DOB: this.policyData.dob,
    //   loginType: this.policyData.loginType,
    //   isCampaign: false,
    //   mobileNo: this.policyData.custMobile,
    //   emailId: this.policyData.custEmail,
    //   otp: '12345',
    // };

    this.isOTPSent = false;
    this.isOTPVerified = true;
    const fromToFundData = this.getFundFromAndTo();
    this.placeFundSwitchRequest(
      this.policyNumber,
      fromToFundData.fromList,
      fromToFundData.toList,
      this.loginType
    );
    // this.isShow = true;
  }

  placeFundSwitchRequest(
    policyNumber: string,
    fromList: string,
    toList: string,
    loginType: string
  ) {
    // E
    this.fundSwitchService
      .switchValidation(policyNumber, fromList, toList, loginType)
      .then((validationResponse: any) => {
        if (validationResponse?.toLowerCase().includes('errors encountered')) {
          // if(validationResponse?.toLowerCase().includes("deferment")){
          //   console.log(validationResponse)
          //   this.displayPopUpComponent.showPopUp("Fund Switch request cannot be accepted as an Active Fund Switch request is already available in your policy with effective date of <<dd-mm-yyyy>>. Please try new request after this date.")
          // }else{
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.notAllowedForFundSwitch
            // () => this.router.navigate(['/post'])
            // this.goBack,
            // this.reloadFundSwitchRoute
          );
          // }
        } else if (validationResponse?.toLowerCase() === 'ok') {
          // F.
          this.fundSwitchService
            .switchFund(this.policyNumber, fromList, toList)
            .then((response: any) => {
              if (response?.toLowerCase() === 'ok') {
                this.routeParamsService.loginType = this.loginType;
                this.showFundForm = false;
                this.showSuccess = true;
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.FSRequSubmitedSucc,
                  () => this.router.navigate(['post/home'])
                );
              } else {
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.fundSwitchReqErr,
                  () => this.router.navigate(['post/home'])
                );
              }
            });
        }
        else {
          this.displayPopUpComponent.showPopUp(
            validationResponse
          )
        }
      });
  }
  closeModalManually() {
    const modal = document.getElementById('otpModal');
    if (modal) {
      modal.classList.remove('show');
      modal.style.display = 'none';
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName('modal-backdrop');
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }

  goToFundForm() {
    this.showFirstPage = false;
    this.showFundForm = true;
  }
  calculateRemainingDays(fupDate: string | null | undefined) {
    console.log(fupDate);
    if (!fupDate) {
      this.daysRemaining = null;
      return;
    }
    const targetDate = moment(fupDate, 'DD-MMM-YYYY', true);
    const today = moment();
    this.daysRemaining = targetDate.diff(today, 'days');
  }
  //   getFormattedValue(value: number): string {
  //   return (value || 0).toFixed(2).replace(/,/g, '');
  // }

  onnofundRedirection() {
    this.router.navigate(['/post/home']);
  }

  resetFundState() {
    this.fundSwitchPolicyList = [];
    this.fundValuesList = [];
    this.fundList = [];

    this.edtValTo = [];
    this.edtValFrom = [];
    this.summaryNewFV = [];

    this.totalFundValue = 0;
    this.showFundForm = false;
    this.showFirstPage = true;
    this.showSuccess = false;
  }


}