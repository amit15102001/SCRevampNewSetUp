import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, QueryList, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { WhatsappCheckBoxComponent } from '../../global-component/whatsapp-check-box/whatsapp-check-box.component';
import { StringConstantService } from '../../app-string/string-constant.service';
import { FundRedirectionService } from './fund-redirection.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { WhatsuppServiceService } from '../../services/whatsuppService/whatsupp-service.service';
import { Modal } from 'bootstrap';
import { take } from 'rxjs';
import moment from 'moment';

@Component({
  selector: 'share-fund-redirection',
  standalone: false,
  templateUrl: './fund-redirection.component.html',
  styleUrl: './fund-redirection.component.scss',
})
export class FundRedirectionComponent implements OnInit, OnChanges {
  @ViewChild('otpPopup') otpPopup!: any;
  @Output() noPolicyFalse: any = new EventEmitter();
  @Input() policyData: any;
  @Input() personalDatails: any = {};
  @Input() categoryPage: any;
  isPlacedFundRedirectionShow = false;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpErrorMsg: string = "";
  isOTPSent = false;
  otpArray = new Array(5);
  @Input() isOTPVerified = false;
  currenetFundAllocation = new Array();
  totalNewAllocation = 100;
  fundTo: any[] = [];
  // private bsModal!: Modal;
  // @ViewChild('otpModal') otpModal!: ElementRef;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(WhatsappCheckBoxComponent)
  whatsappCheckBoxComponent: WhatsappCheckBoxComponent;

  constructor(
    private stringConstantService: StringConstantService,
    private otpVerificationService: OtpVerificationService,
    private fundRedirectionService: FundRedirectionService,
    private validationService: ValidationService,
    private routeParamsService: RouteParamsService,
    private whatsupApiService: WhatsuppServiceService,
    private cdr: ChangeDetectorRef,
    private otpService: OtpVerificationService

  ) { }

  ngOnInit(): void {
    // if (this.policyData.loginType = "campaign") {
    //   this.getFundRedirectionData();
    // }

  }

  ngAfterViewInit() {
    // this.bsModal = new Modal(this.otpModal.nativeElement);
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes["policyData"]?.currentValue?.polObject?.POLICYNO !=
      changes["policyData"]?.previousValue?.polObject?.POLICYNO
    ) {
      this.getFundRedirectionData();
    }
  }
  onBlurFund(index: number) {
    if (
      this.fundTo[index] === null ||
      this.fundTo[index] === '' ||
      this.fundTo[index] === undefined
    ) {
      this.fundTo[index] = 0;
    }
    this.addAllocation();
  }


  getFundRedirectionData() {
    console.log("personalDatails,", this.personalDatails)
    // this.policyData.loginType="campaign"
    let policyPipe: string;
    if (["post", "chatbot", "campaign"].includes(this.policyData.loginType)) {
      policyPipe = this.policyData.polObject.PROPOSALNUMBER;
    } else {
      ;
      policyPipe = `${this.policyData.polObject.PROPOSALNUMBER}|${this.policyData.polObject.dob}|${this.policyData.otp}`;
    }
    console.log("ppppppppp", this.policyData, policyPipe);
    ;
    this.fundRedirectionService
      .getFundRedirectDetails(
        policyPipe,
        this.policyData.polObject.POLICYNO,
        this.policyData.loginType,
        this.policyData.polObject.dob,
        // this.personalDatails.dob
      )
      .pipe(take(1)) // Take only the first emission and complete
      .subscribe({
        next: (response: any) => {
          if (response !== undefined && response !== null && response != "0") {
            if (response?.PolicyDetails !== undefined) {
              if (
                response?.ScreenData !== undefined &&
                response?.ScreenData !== null
              ) {
                this.displayPopUpComponent.showPopUp(
                  response.ScreenData.ErrDesc,
                );
              } else if (response.ErrCode == 1) {
                this.displayPopUpComponent.showPopUp(
                  response.ScreenData.ErrDesc,
                );
              } else {
                let fundDetails = response?.PolicyDetails?.Fund_Detail;
                if (!Array.isArray(fundDetails)) {
                  fundDetails = [fundDetails];
                }
                this.currenetFundAllocation = fundDetails;
                this.fundTo = Array(this.currenetFundAllocation.length).fill(0);

                if (this.categoryPage == "campaign") {
                  this.isPlacedFundRedirectionShow = true;
                }
              }
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.notAllowedForFR
                ,
                  this.policyData.loginType == "post"
                ? this.goBack
                : this.routeParamsService.redirectToHome

              );
            }
          } else if (response == "0") {
            ;
            this.displayPopUpComponent.showPopUp(
              this.policyData.loginType == "post"
                ? this.stringConstantService.policyNotEligibleMsg
                : this.stringConstantService.otpVerificationFailed,
            );
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.technicalFailureMsg,
              this.goBack,
            );
          }
        },
        error: (error) => {
          console.error("Error fetching fund redirection details:", error);
          if (error.errorCode) {
            let extractDate = (text: string) => {
              const dateRegex = /\((\d{4}-\d{2}-\d{2})\)/;
              const match = text.match(dateRegex);
              if (match && match[1]) {
                return (moment(match[1]).format("DD/MM/YYYY"));
              } else {
                return null;
              }
            };
            let defferedDate = extractDate(error.message);
            this.displayPopUpComponent.showPopUp(
              `Fund Redirection request cannot be accepted as an Active Fund Redirection request is already available in your policy with effective date of ${defferedDate}. Please try new request after this date.`,
              this.routeParamsService.redirectToPostLoginHome,
            );
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.technicalFailureMsg,
              this.goBack,
            );
          }
        },
      });
  }

  addAllocation() {
    this.totalNewAllocation = 0;
    for (var i = 0; i < this.fundTo.length; i++) {
      let fundValue = this.fundTo[i] ? this.fundTo[i] : 0;
      if (fundValue == undefined || fundValue == null || fundValue == "") {
        fundValue = 0;
      }
      if (fundValue != null) {
        this.totalNewAllocation = parseInt(fundValue) + this.totalNewAllocation;
      }
    }
  }

  validateFundPercent(e: any) {
    let fundPercent = e.target.value;
    if (fundPercent?.length <= 3) return this.validationService.numberOnly(e);
    else return fundPercent.slice(0, 3);
  }
  // onFundChange(event: any, index: number) {
  //   let value = parseInt(event.target.value);

  //   if (value > 100) {
  //     this.displayPopUpComponent.showPopUp("Total desired composition cannot exceed 100%.");
  //     this.fundTo[index] = 100;
  //     return;
  //   }

  //   this.fundTo[index] = this.validateFundPercent(event);
  //   this.addAllocation();
  // }
  onFundChange(event: any, index: number) {
    let value = parseInt(event.target.value) || 0;

    // Calculate total except current index
    let totalWithoutCurrent = this.fundTo.reduce((sum: number, val: number, i: number) => {
      return i !== index ? sum + (val || 0) : sum;
    }, 0);

    let remaining = 100 - totalWithoutCurrent;

    if (value > remaining) {
      this.displayPopUpComponent.showPopUp(
        "Total desired composition cannot exceed 100%."
      );
      this.fundTo[index] = 0;
      return;
    }

    this.fundTo[index] = value;
    this.addAllocation();
  }

  validateFunds() {
    var total = 0;
    var currentAllocation: any = new Array(),
      requiredAllocation: any = new Array();

    for (var i = 0; i < this.currenetFundAllocation.length; i++) {
      var requiredAllocationPercentage: any = parseInt(this.fundTo[i]);


      if (
        requiredAllocationPercentage != null &&
        requiredAllocationPercentage !== "" &&
        requiredAllocationPercentage != undefined
      ) {
        total = total + parseInt(requiredAllocationPercentage);
      } else {
        total = total + 0;
      }

      if (
        requiredAllocationPercentage == null ||
        requiredAllocationPercentage === ""
      ) {
        requiredAllocationPercentage = 0;
      }

      if (i != this.currenetFundAllocation.length - 1) {
        currentAllocation =
          currentAllocation + this.currenetFundAllocation[i].FundID + ",";
        requiredAllocation =
          requiredAllocation + requiredAllocationPercentage + ",";
      } else {
        currentAllocation =
          currentAllocation + this.currenetFundAllocation[i].FundID;
        requiredAllocation = requiredAllocation + requiredAllocationPercentage;
      }
    }
    if (total != 100) {
      // alert("hi")
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.totalAllocation100,
      );

      return { status: false };
    }

    return {
      status: true,
      total,
      currentAllocation,
      requiredAllocation,
    };
  }

  // validate fund status and generate OTP
  onSubmit = () => {
    if (this.validateFunds().status) {
      if (this.isOTPVerified) {
        this.sendFundRedirectionReq();
      } else {
        this.otpPopup.openModal({
          logintype: 'post',
          otptype: 'global',
          policynumber: this.policyData.policyNumber,
          // dob: inputs.dob
        });
        // this.validateAndGenerateOTP();
      }
    }

  };


  // Validate all funds and redirect the funds
  validateAndProceedFundRedirect() {
    const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    const otp = otpArray.join('');
    if (otp.length < 5 || otpArray.some(val => val === '')) {
      this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    }
    this.otpErrorMsg = '';
    var validationData = this.validateFunds();
    if (validationData.status) {
      if (this.isOTPSent) {
        return false;
      } else {
        this.otpVerificationService
          .validateOTPGlobal(
            this.personalDatails.customerMobile,
            otp
          )
          .then((response) => {
            if (response == 1) {
              this.isOTPVerified = true;
              this.isOTPSent = false;
              this.sendFundRedirectionReq();
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.otpVerificationFailed,
              );
            }
          });
      }
    }
    return true;
  }

  showOTPDiv() {
    this.isOTPSent = true;
    this.isOTPVerified = false;
    // this.otpVerificationService.disableOTPBtn(
    //   this.generateOTPBtn,
    //   this.otpTimerComponent,
    //   "anchor",
    //   this.onSubmit,
    // );
  }

  hideOTPDiv() {
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.displayPopUpComponent.showPopUp(
      this.stringConstantService.serviceFailureMsg,
    );
  }

  sendFundRedirectionReq() {
    this.whatsappCheckBoxComponent.onChangeWhatsappOpt();
    var validationData = this.validateFunds();
    this.fundRedirectionService
      .sendAllocationToServer(
        validationData.currentAllocation,
        validationData.requiredAllocation,
        this.policyData.polObject.PROPOSALNUMBER,
        this.policyData.polObject.POLICYNO,
      )
      .then((response: any) => {
        if (response !== undefined || response !== null) {
          if (response !== undefined) {
            if (response.toLowerCase().includes("ok")) {
              this.routeParamsService.loginType = this.policyData.loginType;
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService
                  .fundredirectionrequestsensuccessfully,
                // this.routeParamsService.redirectToHome,
                this.routeParamsService.redirectToPostLoginHome
              );
            } else {
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.serviceFailureMsg,
                this.goBack,
              );
            }
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringConstantService.technicalFailureMsg,
              this.goBack,
            );
          }
        } else {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.technicalFailureMsg,
            this.goBack,
          );
        }
      });
  }

  goBack = () => {
    this.noPolicyFalse.emit();
  };

  extractDate(text: string) {
    const dateRegex = /\((\d{4}-\d{2}-\d{2})\)/;
    const match = text.match(dateRegex);

    if (match && match[1]) {
      return match[1];
    } else {
      return null;
    }
  }
  /// new

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.sendFundRedirectionReq();
    } else {
      console.log('OTP validation failed');
    }
  }
}
