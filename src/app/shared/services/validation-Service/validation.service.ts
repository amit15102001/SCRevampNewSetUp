import { Injectable } from "@angular/core";
import moment from "moment";

@Injectable({
  providedIn: "root",
})
export class ValidationService {
  // emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  // emailRegex = /^(?=[a-zA-Z0-9]*[a-zA-Z])(?=[a-zA-Z0-9]*\d)[a-zA-Z0-9]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    emailRegex = /^(?=[a-zA-Z0-9._]*[a-zA-Z])[a-zA-Z0-9._]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  positiveNumberRegex = /^[0-9]\d*$/;
  constructor() {}

  checkSameDigits(num: any) {
    var numb = Number(num);
    var first = numb % 10;
    while (numb) {
      if (numb % 10 !== first) return false;
      numb = Math.floor(numb / 10);
    }
    return true;
  }

  alphanumericValidation(stringEntered: any) {
    var regexp = new RegExp(/^[a-zA-Z0-9 ]+$/);
    if (!regexp.test(stringEntered)) {
      return false;
    }
    return true;
  }

  alphanumericHypenOnly(e: any) {
    return (e.target.value.replace(/[^0-9a-z-]/gi, ''))
  }

  alphabetValidationRegexGlobal(word: any) {
    if (!/^[_A-z0-9]*((-|\s)*[_A-z0-9])*$/.test(word)) {
      return false;
    }
    return true;
  }

 upperCaseOnly(e: any) {
        let text = e.target.value.toUpperCase()
        return text
    }

   //instaloan Changes
    numberwithDotOnly(e: any) {
        return e.target.value.replace(/[^0-9.]/g, '')
    }

  isNumberKey(event: KeyboardEvent) {
    const pattern = /[0-9]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
      // invalid character, prevent input
      event.preventDefault();
    }
  }

  validateMobile(mobile: any) {
    if (
      mobile &&
      mobile.toString().length === 10 &&
      mobile.toString().match(this.positiveNumberRegex)
    )
      return true;
    return false;
  }

  validateIndianMobile(mobile: any) {
  return /^[6-9]\d{9}$/.test(mobile);
}

  validate15DigitMobile(mobile: any) {
    if (
      mobile.toString().length >= 10 &&
      mobile.toString().length <= 15 &&
      mobile.toString().match(this.positiveNumberRegex)
    )
      return true;
    return false;
  }

  validateEmail(email: any) {
    if (email.match(this.emailRegex)) return true;
    return false;
  }

  validatePolicyNumber(policyNumber: any) {
    if (policyNumber.toString().length !== 11) return false;
    return true;
  }

  alphanumericOnly(e: any) {
    return e.target.value.replace(/[^0-9a-z]/gi, "");
  }

  alphaNumericWithSpace(e: any) {
    return e.target.value.replace(/[^a-z ]/gi, "");
  }

  numberOnly(e: any) {
    return e.target.value.replace(/[^0-9]/g, "");
  }

  checkOTPInput(e: any, length: any = 5) {
    let otp = e.target.value;
    if (otp?.length <= length) return this.numberOnly(e);
    else return otp.slice(0, 5);
  }

  validateBankAccNo(e: any) {
    let bankAccNo = e.target.value;
    if (bankAccNo?.length <= 18) return this.numberOnly(e);
    else return bankAccNo.slice(0, 18);
  }

  validatePAN_Number(e: any) {
    let panNumber = e.target.value;
    if (panNumber?.length <= 10) return this.alphanumericOnly(e);
    else return panNumber.slice(0, 10);
  }

  singleDigitOnly(e: any) {
    let otp = e.target.value;
    if (otp?.length <= 1) return this.numberOnly(e);
    else return otp.slice(0, 1);
  }

  get10DigitMobile(e: any) {
    let mobile = e.target.value;
    if (mobile?.length <= 10) return this.numberOnly(e);
    else return mobile.slice(0, 10);
  }

  validatePolicyNo(e: any) {
    let policy = e.target.value;
    if (policy?.length <= 11) return this.alphanumericOnly(e);
    else return policy.slice(0, 11);
  }

  validateFormNo(e: any) {
    let policy = e.target.value;
    if (policy?.length <= 10) return this.alphanumericOnly(e);
    else return policy.slice(0, 10);
  }

  validateMPIN(e: any) {
    let mpin = e.target.value;
    if (mpin?.length <= 6) return this.alphanumericOnly(e);
    else return mpin.slice(0, 6);
  }

   checkIf24HoursPassed(dateString: string): boolean {
        try {
            const givenDate = moment(dateString);
            const now = moment();

            // Calculate the difference in hours
            const diffInHours = now.diff(givenDate, 'hours');
            console.log("diffInHours", diffInHours);

            return diffInHours >= 24 ? true : false;
        } catch (error) {
            return false
        }

    }
}

// change mpin - post login
