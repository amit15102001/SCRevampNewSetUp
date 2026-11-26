import { Component, EventEmitter, Input, Output, SimpleChanges, ViewChild } from '@angular/core';
import { SetAutoDebitService } from './set-auto-debit.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { StringConstantService } from '../../app-string/string-constant.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { BankBranchDetails } from '../../services/ifsc-code-details/bankbranch-details';
import { IfscCodeDetailsService } from '../../services/ifsc-code-details/ifsc-code-details.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import moment from 'moment';

@Component({
  selector: 'app-set-auto-debit-details',
  standalone: false,
  templateUrl: './set-auto-debit-details.component.html',
  styleUrl: './set-auto-debit-details.component.scss',
})
export class SetAutoDebitDetailsComponent {

  @Input() inputData: any;
  @Output() showAutoPayDetails = new EventEmitter<boolean>();
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;

  bankBranchDetails: any = new BankBranchDetails();
  isPreferredHitDay: boolean = false;
  selectedHitDay: any = "1";
  hitDays: number[] = [];

  customerDetail: any;
  emandateRequest = `https://sbiluatposservices.sbilife.co.in/eMandateRequest.aspx?req=`;
  emandateCRequest = `https://sbiluatposservices.sbilife.co.in/eMandateCRequest.aspx?req=`;
  mandateType: string = "upi";
  bankAccountNumber: string = "";
  reBankAccountNumber: string = "";
  ifscCode: string = "";
  tncAccepted = false;
  showInstructions = false;
  pptEndDate: any;

  constructor(
    private setAutoDebitService: SetAutoDebitService,
    private errMsgServiceList: StringConstantService,
    private dateService: DateMethodsService,
    public ifscService: IfscCodeDetailsService,
    public validationService: ValidationService
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputData']?.currentValue) {
      this.getIsPolicyEligibleForMandate();
    }
    if (this.ifscCode != "") this.onChangeIFSCCode();
    this.hitDays = Array.from({ length: 28 }, (_, i) => i + 1);
  }

  validatePreferredHitDay() {
    if (this.isPreferredHitDay && !this.selectedHitDay) {
      return {
        isValid: false,
        err: "Please select preferred hit day",
      };
    }


    return {
      isValid: true,
      selectedHitDay: this.selectedHitDay
    };
  }

  // Already Emandate set policies are not allowed to set mandate again
  getIsPolicyEligibleForMandate() {
    this.setAutoDebitService
      .getIsAlreadyEmandatePresent(this.inputData.policyNumber,
        this.inputData.isFromCampaign ? "post" : this.inputData?.loginType,
        moment(this.inputData?.dob, "YYYY-MM-DD").format("MM/DD/YYYY"),
        this.inputData?.otp)
      .then((emandatePresent) => {
        if (emandatePresent) {
          // already set then not allowed to set again
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.getAlreadyRegisteredMsg(
              this.inputData.policyNumber,
            )
          )
        } else {
          // emandate not already set then policy is eligible.
          // proceed to fetch policy details
          this.getPolicyDetailsForEMandate();
        }
      })
      .catch((err: any) => { });
  }

  getPolicyDetailsForEMandate() {
    const today = new Date().toISOString().split("T")[0];
    this.setAutoDebitService
      .getPolicyDetails(this.inputData)
      .then((policyData: any) => {
        if (policyData == "0") {
          this.displayPopUpComponent.showPopUp(this.errMsgServiceList.validateInputDetailsMsg);
        } else {
          try {
            if (policyData.CustDls != undefined) {
              policyData = policyData.CustDls;
              const custDetails = policyData.CustomerPolicyDetails;
              const lowerCaseStatus = custDetails.STATUS.toLowerCase();

              const mandateAllowedStatus = [
                "inforce",
                "in force",
                "lapse",
                "tech lapse",
                "technical lapse",
                "lapse surrendered reinvested auto",
              ];

              this.customerDetail = custDetails;
              if (mandateAllowedStatus.includes(lowerCaseStatus)) {
                this.customerDetail = custDetails;
                let date = this.getPPTEndDate(
                  custDetails.PAYMENT_TERM,
                  custDetails.DOC,
                );
                date = moment(date, "DD-MM-YYYY").toString();
                if (moment().diff(date, "days") >= 1) {
                  this.displayPopUpComponent.showPopUp(
                    this.errMsgServiceList.PPTAlredayCompleted,
                  );
                }
                localStorage.setItem(`lastPolicyCallDate${custDetails.POLICYNUMBER}`, today);
              } else {
                let emandateMessages = this.getNotAllowedToMandateMsg(custDetails.STATUS);
                this.displayPopUpComponent.showPopUp(emandateMessages);
              }
              this.pptEndDate = this.getPPTEndDate(this.customerDetail.PAYMENT_TERM, this.customerDetail.DOC);
            }
          } catch (error) {
            this.displayPopUpComponent.showPopUp(this.errMsgServiceList.validateInputDetailsMsg);
          }
        }
      });
  }

  getNotAllowedToMandateMsg(policyStatus: any) {
    return `${policyStatus} policy is not allowed to set Auto Pay`;
  }

  onClickSubmit() {
    const hitDayValidation = this.validatePreferredHitDay();
    if (!hitDayValidation.isValid) {
      this.displayPopUpComponent.showPopUp(hitDayValidation.err);
      return;
    }
    const policyDetails = {
      policyNumber: this.inputData.policyNumber,
      loginType: this.inputData.loginType,
      selectedHitDay: hitDayValidation.selectedHitDay,
      policyProposalNumber: this.inputData.policyProposalNumber,
    };

    console.log(policyDetails, 'policyDetails')

    sessionStorage.setItem("selectedHitDay", JSON.stringify(policyDetails));
    if (this.mandateType == "nach") {
      const validationData: any = this.validateNachDetails();
      if (validationData.isValid) {
        this.submitEmandateENACHRequest();
      } else {
        this.displayPopUpComponent.showPopUp(validationData.err);
      }
    } else {
      const validationData = this.validateTNCDetails();
      if (validationData.isValid) {
        this.submitEmandateCCUPIRequest();
      } else {
        this.displayPopUpComponent.showPopUp(validationData.err);
      }
    }
  }

  validateNachDetails() {
    if (!this.validateTNCDetails().isValid) {
      return this.validateTNCDetails();
    }

    if (
      this.bankAccountNumber == undefined ||
      this.bankAccountNumber == null ||
      this.bankAccountNumber?.trim() == ""
    ) {
      return {
        isValid: false,
        err: "Please Enter Bank Account Number.",
      };
    }
    if (
      !this.bankAccountNumber.match(this.errMsgServiceList.positive_number_regex)
    ) {
      return {
        isValid: false,
        err: "Please Enter Valid Account Number",
      };
    }

    if (this.checkSameDigits(this.bankAccountNumber)) {
      return {
        isValid: false,
        err: "Please Enter Valid Account Number",
      };
    }

    if (
      this.reBankAccountNumber == undefined ||
      this.reBankAccountNumber == null
      // this.reBankAccountNumber?.trim() == ""
    ) {
      return {
        isValid: false,
        err: "Please Enter Re-Enter Bank Account Number.",
      };
    }

    if (this.bankAccountNumber !== this.reBankAccountNumber) {
      return {
        isValid: false,
        err: "Bank account number and re-entered Bank account number does not match",
      };
    }

    if (
      this.ifscCode == undefined ||
      this.ifscCode == null ||
      this.ifscCode?.trim() == "" ||
      !this.bankBranchDetails.isIFSCValid
    ) {

      return {
        isValid: false,
        err: this.errMsgServiceList.inValidIFSCMsg,
      };
    }
    return {
      isValid: true,
      data: {
        bankAccountNumber: this.bankAccountNumber,
        ifscCode: this.ifscCode,
      },
    };
  }

  validateTNCDetails() {
    if (!this.tncAccepted) {
      return {
        isValid: false,
        err: "Kindly accept terms & conditions.",
      };
    }

    return {
      isValid: true,
    };
  }

  onChangeIFSCCode() {
    this.ifscService
      .getIFSCCodeDetailsGlobal(this.ifscCode)
      .then((ifscResponse: any) => {
        this.bankBranchDetails = ifscResponse;
        if (!ifscResponse?.isIFSCValid) {
          this.displayPopUpComponent.showPopUp(
            this.errMsgServiceList.enteredValidIFSCCode
          );
        }
      });
  }

  checkSameDigits(num: any) {
    var numb = Number(num);
    var first = numb % 10;
    while (numb) {
      if (numb % 10 !== first) return false;
      numb = Math.floor(numb / 10);
    }
    return true;
  }

  submitEmandateENACHRequest() {

    // Need to check this calculation to pay thorugh bank

    // let amt = parseInt(this.customerDetail.instantPremium);
    // if (this.customerDetail.policyType.toLowerCase() == "traditional") {
    //   amt = (parseInt(this.customerDetail.instantPremium) * 120) / 100;
    // }

    // var temp: any = this.customerDetail.doc;
    // temp = temp.split("-");

    // var doc = new Date(`${temp[2]}-${temp[1]}-${temp[0]}`);
    // var premiumEndDate: any = new Date(
    //   doc.setFullYear(
    //     Number(doc.getFullYear()) + Number(this.customerDetail.premiumTerm),
    //   ),
    // );
    // premiumEndDate = `${premiumEndDate.getDate()}-${premiumEndDate.getMonth() + 1
    //   }-${premiumEndDate.getFullYear()}`;

    // let amt = parseInt(this.customerDetail.INST_PREM);
    // if (this.customerDetail.policyType.toLowerCase() == "traditional") {
    //   amt = (parseInt(this.customerDetail.instantPremium) * 120) / 100;
    // }

    const params: any = {
      policyNO: this.customerDetail.POLICYNUMBER,
      proposalNo: this.customerDetail.PROPOSAL_NO,
      bankAccNo: this.bankAccountNumber,
      accType: "SB",
      IFSCCode: this.ifscCode,
      installmentPrem: Math.floor(this.customerDetail.INST_PREM),
      mandateAmount: Math.floor(this.customerDetail.INST_PREM),
      appCode: "CSS",
      userName: this.customerDetail.LIFEASSUREDNAME,
      policyHolderName: this.customerDetail.POLICYHOLDER,
      doc: this.dateService.getTodayInDDMMYYYY1(),
      ppt: this.pptEndDate,
    };

    let finalUrl = this.emandateRequest;
    for (const key in params) {
      const encrypatedData = params[key];
      finalUrl = finalUrl + encrypatedData + "|";
    }
    window.location.href = finalUrl;


    // let finalUrl = `${this.emandateRequest}?AppName=Smartcare&EmandateType=renewal&PolicyNo=${this.customerDetail?.POLICYNUMBER}&paymentMethod=emandate`;
    // window.open(finalUrl, "_blank");
  }

  submitEmandateCCUPIRequest() {
    let finalUrl;
    if (this.mandateType == "aadhar") {
      let emandateUsingAadhar = "https://sbiluatposservices.sbilife.co.in/Emandate/RequestPage.aspx?req=";
      finalUrl = emandateUsingAadhar + this.customerDetail?.PROPOSAL_NO;
    } else {
      // let type = this.mandateType == "card" ? "card" : "upi";
      const dob = moment(this.inputData?.dob, ["DD-MM-YYYY", "MM-DD-YYYY"]).format("MM-DD-YYYY");
      finalUrl = this.emandateCRequest +
        this.customerDetail?.POLICYNUMBER +
        "|" +
        dob;
      // finalUrl = `${this.emandateCRequest}?AppName=Smartcare&EmandateType=renewal&PolicyNo=${this.customerDetail?.POLICYNUMBER}&paymentMethod=${type}`;
    }
    window.open(finalUrl, "_blank");
  }

  getPPTEndDate(premiumTerm: any, doc: any) {
    let madateYear =
      this.mandateType == "card" ? 30 : 40;
    let temp: any = doc;
    temp = temp.split("-");
    premiumTerm =
      Number(premiumTerm) > madateYear ? madateYear : Number(premiumTerm);
    doc = new Date(`${temp[2]}-${temp[1]}-${temp[0]}`);
    let premiumEndDate = new Date(
      doc.setFullYear(Number(doc.getFullYear()) + Number(premiumTerm)),
    );
    return `${("0" + premiumEndDate.getDate()).slice(-2)}-${("0" + (premiumEndDate.getMonth() + 1)).slice(-2)}-${premiumEndDate.getFullYear()}`;
  }

}