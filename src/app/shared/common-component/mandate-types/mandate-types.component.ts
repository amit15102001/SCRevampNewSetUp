import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StringConstantService } from '../../app-string/string-constant.service';
import { BankBranchDetails } from '../../services/ifsc-code-details/bankbranch-details';
import { IfscCodeDetailsService } from '../../services/ifsc-code-details/ifsc-code-details.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { PolicyDetailsModel } from './models/policy-details';

@Component({
  selector: 'app-mandate-types',
  standalone: false,
  templateUrl: './mandate-types.component.html',
  styleUrl: './mandate-types.component.scss',
})
export class MandateTypesComponent {
 @Input() mandateDetails: PolicyDetailsModel;
  @Output() setEndDate = new EventEmitter();

  mandateType: string = "nach";
  bankAccountNumber: string = "";
  reBankAccountNumber: string = "";
  ifscCode: string = "";
  showInstructions = false;
  bankBranchDetails: any = new BankBranchDetails();
  tncAccepted = false;

  isBankAccountAvailable: boolean = false;
  isIFSCAvailable: boolean = false;

  constructor(
    private stringsService: StringConstantService,
    public ifscService: IfscCodeDetailsService,
    public validationService: ValidationService,
  ) {}

  ngOnInit(): void {
    this.bankAccountNumber = this.mandateDetails?.accountNumber;
    this.reBankAccountNumber = this.mandateDetails?.accountNumber;
    this.ifscCode = this.mandateDetails.ifscCode;
    if (this.mandateDetails.ifscCode != "") this.onChangeIFSCCode();
  }

  // get branch details using IFSC code - use to verify entered ifsc code is valid or not
  // if branch details extists for entered IFSC code then it is a valid IFSC code
  onChangeIFSCCode() {
    this.ifscService
      .getIFSCCodeDetailsGlobal(this.ifscCode)
      .then((ifscResponse: any) => {
        this.bankBranchDetails = ifscResponse;
        if (ifscResponse?.isIFSCValid == 0) {
        }
      });
  }

  validateNachDetails() {
    if (!this.validateTNCDetails().isValid) {
      // verify terms & conditions are accepted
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
      !this.bankAccountNumber.match(this.stringsService.positive_number_regex)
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
      this.reBankAccountNumber == null ||
      this.reBankAccountNumber?.trim() == ""
    ) {
      return {
        isValid: false,
        err: "Please Enter Re-Enter Bank Account Number.",
      };
    }

    if (this.bankAccountNumber !== this.reBankAccountNumber.toString()) {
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
        err: this.stringsService.inValidIFSCMsg,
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

  // validate card/UPI
  validateTNCDetails() {
    if (!this.tncAccepted) {
      // verify terms & conditions are accepted
      return {
        isValid: false,
        err: "Kindly accept terms & conditions.",
      };
    }

    return {
      isValid: true,
    };
  }

  // validate nach(bank Account) form
  validateDetails() {
    if (!this.tncAccepted) {
      // verify terms & conditions are accepted
      return {
        isValid: false,
        err: "Kindly accept terms & conditions.",
      };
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
      !this.bankAccountNumber.match(this.stringsService.positive_number_regex)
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
      this.reBankAccountNumber == null ||
      this.reBankAccountNumber?.trim() == ""
    ) {
      return {
        isValid: false,
        err: "Please Enter Re-Enter Bank Account Number.",
      };
    }

    if (this.bankAccountNumber !== this.reBankAccountNumber.toString()) {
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
        err: this.stringsService.inValidIFSCMsg,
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

  // block generic dummy account numbers such as 0000000000, 1111111111, etc
  checkSameDigits(num: any) {
    var numb = Number(num);
    var first = numb % 10;
    while (numb) {
      if (numb % 10 !== first) return false;
      numb = Math.floor(numb / 10);
    }
    return true;
  }

  getpptEndDate() {
    this.setEndDate.emit();
  }
}
