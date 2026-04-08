import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class StringConstantService {
  constructor() { }

  returnEnterValidErrMsg = (input: any) => {
    return `Please Enter Valid ${input}.`;
  };
  returnEnterValidErrMsgTEST = (input: any) => {
    return { popUpmsg: ` Please Enter Valid ${input}.`, errorCode: "L001" };
  };
  returnSelectValidErrMsg = (input: any) => {
    return `Please Enter Valid ${input}.`;
  };

  returnValidErrMsg = (input: any) => {
    return `Please Enter Valid ${input}.`;
  };

  number = /^[0-9]+$/;
  filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  technicalFailureMsg =
    "We are unable to process your request. Kindly approach nearest SBI Life branch executive to submit offline request";
  technicalFailureMsg1 =
    "We are unable to process your request. Kindly approach nearest SBI Life branch executive for assistance";
  noLoanPossible = "Policy is not eligible for loan quote"
  serviceFailureMsg =
    "Unable to process now. Please try again later or call Toll free number 1800 267 9090 for further assistance";

  technicalDifficulty =
    "We are currently experiencing a technical difficulty! We apologise for the inconvenience.Please retry after some time.";
  PPTAlredayCompleted = "Premium payment term already completed.";
  emandateRequest = `https://sbiluatposservices.sbilife.co.in/eMandateRequest.aspx?req=`;
  // emandateCRequest = `https://sbiluatposservices.sbilife.co.in/eMandateCRequest.aspx?req=`;
  emandateCRequest = `https://sbiluatposservices.sbilife.co.in/rzemandate/emandate.aspx`;
  emandateUsingAadhar =
    "https://sbiluatposservices.sbilife.co.in/Emandate/RequestPage.aspx?req=";
  emandateNBAadharRequest =
    "https://sbiluatposservices.sbilife.co.in/Emandate/RequestPageNB.aspx?req=";
  // Validation messages
  // Pre
  validDOBMsg = this.returnEnterValidErrMsg("Date of Birth");
  inValidPolicyPreErr = this.returnEnterValidErrMsg("Policy Number");
  // Post
  inValidPolicyPostErr = this.returnSelectValidErrMsg("Policy Number");
  tryaftersometime = "Try After Sometime!!"

  // login msgs
  unregisteredMsg =
    "Invalid Credentials.. Recheck the input or sign up if new to Smart care";
  inValidCredsMsg =
    "Invalid Credentials. Please try again with valid credentials";
  loginFailedMultiTime =
    "Invalid credentials. Please call Toll free number 1800 267 9090 for further assistance";

  noCssGeneratePINMsg =
    "User ID and Password of older customer portal / Easy Access app are now not needed for login. Please generate an MPIN";
  registerToOTPLoginMsg = "kindly register to login using otp";
  noPPCFoundMsg = "No premium received for selected period.";
  alreadyRegisterDoForgetPINMsg =
    'Your Policy Number is already registered. Kindly perform "Forget PIN" to set your new PIN';
  notEligibleToFrequencyChange =
    "Sorry!! Your Policy is not eligible to update frequency.";
  mobileNotRegistered =
    "Your mobile no or Email is not registered with us. Kindly approach nearest SBI Life branch executive to register your mobile number.";
  noPolicyDocGenerated = "Policy document has not been generated yet!";
  noPremiumPending = "Premium already paid";
  tdsDocFailure =
    "TDS certificate is not available for this duration. Kindly visit nearest SBI Life branch for further assistance.";
  loginToRevivePolicy =
    "Your policy has lapsed. Please Login to your account to Revive it online now.";
  otpVerificationFailed = "Please enter VALID OTP !!";

  // forgot mpin
  otpWillSentMsg =
    "OTP will be sent to your registered Mobile Number. NRI Customers may please check the registered email ID for OTP sent";
  mpinNotDob =
    "Your MPIN cannot be same as your DOB for security reasons. Please set a different MPIN.";

  // pay-premium
  premiumNotDue = "Premium is not due for payment";
  lapseSurrenderedNotAllowed =
    "Lapse Surrendered policies are not allowed to pay premium";
  preloginReviveMsg =
    "Your policy has lapsed. Please use the Online Revival facility to revive it now";
  postLoginReviveMsg =
    "Your policy has lapsed. Please use the Online Revival facility to revive it now";
  loginNow = "Login Now";
  reviveNow = "Revive Now";
  skip = "Skip";
  premiumAlreadyPaidMsg = "Premium Already Paid!";

  emailNotRegisteredMail =
    "Your Email Id is not registered with us. Kindly Add your Email Id first.";
  // online revival
  RequestSavedMsg =
    "Thankyou for providing your Declaration of Good Health . Kindly pay your premium.";
  // Validation messages
  inValidPolicyMsg = this.returnEnterValidErrMsg("Policy Number");
  selectPolicyMsg = "Please Select Policy Number";

  // Claim Tracker
  claimTrackerFailure =
    "Claim not initimated. Please call Toll free number 1800 267 9090 for further assistance";
  unvrifiedPolicy = this.returnEnterValidErrMsg("details");

  // Bonus Details
  noBonusAvailable = "No Bonus Data Available";
  policyNotAllowedForBonus = "This policy is not allowed for Bonus Details";

  // Frequency Change
  frequencyChangeNotAllowed =
    "Frequency change is not allowed for this product.";
  policyNotAllowedForModeChange =
    "Unable to process your request. Please refer policy conditions to check eligibility";

  // whatsapp opt in messages
  whatsapp_optIn_confirMsg =
    "You will receive receipts and other notifications on WhatsApp";
  whatsappAction1 = "Not Now";
  whatsappAction2 = "OK";
  whatsapp_opted_msg =
    "Successfully opted for WhatsApp. Now you will receive receipts and other notifications on WhatsApp";
  alreadyOptedForWhatsapp =
    "You are already opted in for whatsapp receipts and notifications";
  failure_whatsapp_optin =
    "Failed to register for WhatsApp. Please try again later.";

  uploadValidAadharDoc = "Please upload valid Aadhar Document";

  // partial withdrawal
  pwPolicyNotEligibleMsg =
    "Policy selected is not eligible for Partial Withdrawal. Please call Toll free number 1800 267 9090 for further assistance";

  //set-pin
  fillFields = "Kindly fill all fields to proceed";
  pinNotMatched = "PIN does not match";
  pinSetSuccessfully = "You have set your PIN succesfully";

  // Proposal Tracker
  noProposalMsg = "No Proposals Found";

  //FundRedirection
  notAllowedForFR =
    "Fund Redirection is not allowed for this policy. Please call Toll free number 1800 267 9090 for further assistance.";
  ulipAllowedForFR = "Only ULIP policies are allowed for Fund Redirection";
  canceledNotAllowedForFR =
    "Cancelled policy is not allowed for Fund Redirection";
  totalAllocation100 = "Please enter total allocation to 100%";
  fundredirectionrequestsensuccessfully =
    "Fund Redirection request submitted successfully";

  source = "SmartCare";

  //otp
  otpMsg = this.returnEnterValidErrMsg("OTP");

  //Bank account update
  enterHolderName = "Please Enter Account Holder Name";
  enterValidHolderName = this.returnEnterValidErrMsg("Account Holder Name");
  selectBankAccType = "Please Select Bank Account Type";
  enterValidBankAccNo = this.returnEnterValidErrMsg("Bank Account Number");
  accNoNotMatched = "Account Number do not match";
  enterIFSCCode = "Please Enter IFSC Code";
  enteredValidIFSCCode = this.returnEnterValidErrMsg("IFSC Code");
  selectDoc = "Please Select Document to Upload";
  browserBankProofDoc = "Please browse the Bank Proof Document";
  alphabets_with_spaces_regex = /^(?=.*[a-zA-Z])[a-zA-Z ]*$/;
  positive_number_regex = /^[0-9]\d*$/;
  enterOTP = "Please enter OTP";
  accUpdationFailed = "Bank Account Updation failed";
  requAlredyPlaced = "Request already placed";
  requestSubSucc = "Request submitted successfully.";
  selectproperimgformat = "Please Select JPEG, JPG, PNG, PDF file only";
  selctDoc = "Please Select Pan Card";
  PANUploadFailed = "Failed to upload PAN card";

  //address update
  failedUploadDoc = "Failed to upload address proof document";
  otpSent = "OTP has been sent your registered mobile number & EmailId";
  browseAddDco = "Please browse address proof document";
  enterMob = "Please enter Mobile Number";
  selectAddDoc = this.returnSelectValidErrMsg("Address Proof Document");
  enterState = "Please enter State";
  enterCity = "Please enter City";
  enterAdd1 = "Please enter Address line 1";
  enterAdd2 = "Please enter Address line 2";
  enterCountry = "Please enter country";
  enterPIN = "Please enter PIN";
  enterSixDigitPIN = "Please enter 6 digit PIN";
  KYCUnavailable =
    "This service is temporarily unavailable. Please select 'No' and complete the process";
  ServiceUnavailable =
    'This service is temporarily unavailable. Please select "No" and complete the process';
  enterValidMob = this.returnEnterValidErrMsg("Mobile Number");
  enterNoOfDuration = "Please enter No. Of Duration.";
  requestSubmittedMsg = "Your Address Update Request Submitted Successfully";
  changeDetailsinOflineAdd =
    "Please make changes in the address field before submitting.";
  requestSubmitedtoAdvisor = "Your Request will be updated after verification ";

  countryCodeNotListed =
    "Entered Country Name is not listed. Please select from the available options.";
  nriCorrespondenceAddress =
    "Only Foreign Address can be updated as Corresspondence Address. Do you want to proceed";
  nriPermanentAddress =
    "Only Indian Address can be updated as Permanent Address. Do you want to Proceed.";

  // fund Value
  policyNotEligibleForFV = "Only ulip policies are associated with Funds";

  //Fund-switch
  policyNotEligibleMsg =
    "Policy selected is not eligible.Please call Toll free number 1800 267 9090 for further assistance";
  notAllowedForFundSwitch =
    "Fund Switch is not allowed for this policy. Please call Toll free number 1800 267 9090 for further assistance.";
  notAllowedDecimal = "Switch to(%) less than 1 are not allowed in decimals.";
  fundAllocationValidation =
    "Fund allocation(Switch From) should be greater than 0% and upto 100%";
  funAlloNot100 = "Fund allocation(Switch To) is not 100 %";
  switchFromAndSwitchToDiff =
    "Switch from and switch to funds should be different";
  acceptTermAndCon = "Kindly accept terms and condition.";
  FSRequSubmitedSucc = "Fund Switch request submitted successfully.";
  fundSwitchReqErr =
    "Unable to process Fund Switch Request. Please call Toll free number 1800 267 9090 for further assistance.";

  //update pan
  enterPan = "Please enter PAN Number.";
  enterValidPan = this.returnEnterValidErrMsg("10 Digit PAN Number");
  enterDiffPanNumber = "Please enter different PAN Number.";
  enterValidPanNum = "Kindly enter Valid PAN Number.";
  PleaseTryAgain = "Please try again.";
  ePanNotExist = "E-PAN DOES NOT EXIST and INVALID";
  serviceNotAvailable = "Service Not Availiable Please try after some time";
  serviceErrorOccured = "Service Error occurred";
  failedToSaveChanges = "Failed to save your changes";
  invalidOTP = "Invalid OTP";

  // SignUp
  enterValidDOB = this.returnEnterValidErrMsg("DOB");
  noRecordFound = "No record found";
  checkPolicyNoandDOB =
    "Please Enter correct Policy Number and DOB of Policy Holder.";

  //FOrget PIN
  enterPolicyNum = "Please enter 11 digit policy no";
  enterMobNum = "Please enter mobile no";
  validateMob = this.returnEnterValidErrMsg("Mobile Number");
  ValidateMOBandPolicyNum = "Invalid Mobile no and Policy No";
  notRegister = "You have not yet registered. Register Yourself";
  properOTP = "Please enter proper OTP";

  //E-mandate deactivate
  checkInternetConn = "Please check internet connection";
  alreadyDeactivated(policy: any) {
    return `Policy ${policy} is already deactivated`;
  }
  deactivatedSuccessFully(policy: any) {
    return `Emandate for the policy ${policy} has been deactivated successfully`;
  }

  failedToDeactivated(policy: any) {
    return `Failed to deactivate emandate for the policy ${policy}.`;
  }

  //whatsapp
  succeOptedwhatsapp = "Successfully Opted For Whatsapp";
  failedtoSubWhatsapp =
    "Failed to subscribe for whatsapp notifications, Please try after sometime.";

  // E-mandate messages
  getNotAllowedToMandateMsg(policyStatus: any) {
    return `${policyStatus} policy is not allowed to set Auto Pay`;
  }

  getAlreadyRegisteredMsg(policyNumber: any) {
    // return `Your policy is already set for auto pay. Do you want to update to a new auto pay mode? The current auto pay will be deactivated. Do you want to proceed?`;
    return `Policy ${policyNumber} is already registered for auto debit`;
  }
  validateInputDetailsMsg = "Kindly check your Policy number & DOB.";
  validateInputDetailsMsgMobile = "Kindly check your Mobile number & DOB.";
  inValidIFSCMsg = this.returnEnterValidErrMsg("IFSC Code");

  source_1 = "SB!L!F@";

  getOTPSentMsg(mobile: any, email: any) {
    var isEmailExists = email ? true : false;
    const maskedMobile = this.getMaskedMobile(mobile);
    const maskedEmail = isEmailExists ? this.getMaskedEmail(email) : "";
    return `OTP has been sent to registered mobile number <span class="data">${maskedMobile}</span> ${isEmailExists ? `& Email Id <span class="data">${maskedEmail}</span>` : ""
      }. NRI Customers may please check the registered email ID for OTP sent.`;
  }

  OTPWillSentMsg(mobile: any, email: any) {
    var isEmailExists = email ? true : false;
    const maskedMobile = this.getMaskedMobile(mobile);
    const maskedEmail = isEmailExists ? this.getMaskedEmail(email) : "";
    return `OTP will be sent to registered mobile number <span class="data">${maskedMobile}</span> ${isEmailExists ? `& Email Id <span class="data">${maskedEmail}</span>` : ""
      }. NRI Customers may please check the registered email ID for OTP sent.`;
  }

  getMaskedMobile(mobile: any) {
    mobile = String(mobile);
    var last4 = mobile.substring(mobile.length - 4);
    var mask = mobile.substring(0, mobile.length - 4).replace(/\d/g, "*");
    return mask + last4;
  }

  getMaskedEmail(email: any) {
    var emailStr = email.split("");
    let finalArr: any[] = [];
    let len = emailStr.indexOf("@");
    emailStr.forEach((item: any, pos: any) => {
      pos >= 1 && pos <= len - 2
        ? finalArr.push("*")
        : finalArr.push(emailStr[pos]);
    });

    return finalArr.join("");
  }

  // Change MPIN
  emptyFieldsErr = "Kindly fill all fields to proceed";
  pinLengthErr = "Existing pin should be 4 or 6 digit";
  samePinErr = "New pin should be different from the existing one to update";
  noMatchErr = "PIN and confirm PIN are not matched.";
  mpinSuccess = "Your MPIN has changed sucessfully.";
  changeErr = "Old MPIN entered does not match our records.";
  newPINLengthErr = "Length of new MPIN should be 6 digits.";

  // Premium Holiday
  noRecordFoundErr = "No record found";
  emptyYearErr = "Please Select Number of Years";
  emptyOTPErr = "Please enter OTP";

  //Policy Dispatch
  emptyProposalErr = "Please Enter Proposal Number";

  unableToProcessErr = "Unable to process the request";
  dispatchPendingErr = "Policy is pending for dispatch";
  serverNotRespondingErr = "Server not responding,try again..";
  notAuthUserErr = "You are not authorised user";
  proposalNotValidErr = "Proposal Number is not valid";

  //Statement
  offlineErr = "Please check internet connection";
  noPPCFoundErr = "No premium received for selected period.";
  noPPAReceivedErr = "Failed to receive Premium Payment Acknowledgement";
  enterValidPAN = this.returnEnterValidErrMsg("PAN Card No");
  emptyAssesmentErr = "Kindly Select Assessment Year.";
  unitStatementExcErr = "Unit Statement is for ULIP policies only.";
  unitStatementMaxErr =
    // "Unit statement can be downloaded for over maximum of 6 months.";
    "Unit statement cannot be downloaded for a period over 6 months."
  fromDateErr = "Please Select From Date";
  toDateErr = "Please Select To Date";
  noDOBErr = "Please Enter DOB";
  validDate = "Please Enter valid DOB.";
  myTransactionErr = "Transactions can be shown for over maximum of 6 months";
  sendStatementOnEmailSuccess(email: any) {
    return `Successfully delivered to your registered mail ID ${this.getMaskedEmail(email)}`;
  }

  //?Harshal 2.0

  //FreqChange
  inforcePolicyAllowedErr =
    "Only inforce policy is allowed to update frequency";

  //LTR
  noBankAcNo = "Please Enter Bank Account Number";
  noIFSC = "Please Enter IFSC Code";

  //Downoad BI PDF
  noBiPdfErr = "BI PDF not available";
  checkDetBI = "Kindly check your policy/proposal number & dob";
  noProposalErr = "Please Enter Proposal Number";

  noMobileErr = this.returnEnterValidErrMsg("Mobile Number");
  emailErrMsg = this.returnEnterValidErrMsg("Email ID");

  sendEmailSuccessMsg =
    "Thank you for providing details. Our advisor will call you back soon.";
  infoMailId = "info@sbilife.co.in";

  noValidMobile = "Mobile number should be 10 digits.";

  //soujanya
  policyStatus = "lapse surrendered";

  loanQuoteErrorMsg =
    "Loan quote service is available for inforce and eligible policy only.";

  // proposal tracker
  productVideoNotAvailable = "Video not available";

  routes = {
    homePrelogin: "home-prelogin",
  };

  // otp-input container -
  noOTPErr = this.returnEnterValidErrMsg("OTP");

  //coe
  otpGenerationFailureInCOE = "Invalid Mobile no and Policy No";
  getCOEDueWillStartMsg(applicatbleDate: string) {
    return "Please submit the Certificate after " + applicatbleDate;
  }
  acceptTNC = "Kindly submit the declaration by selecting the checkbox";
  coeGeneratedMsg = "Your eCOE has been successfully generated.";
  coeMailWillSentMsg =
    "It will be sent to your registered email ID, Subject to Verification.";
  coeSyncFailureMsg =
    "Data not synced.Please try again later or visit nearest SBI Life insurance branch.";

  // SR Status
  inCorrectSRN = this.returnEnterValidErrMsg("SR Number");

  // File processing
  fileTypeAllowedMsg = "Kindly upload only image or pdf file";
  fileTypeImageAllowedMsg = "Kindly upload only image file";
  fileSizeExceededErr = "File size should not exceed 1MB.";
  //C-Kyc
  pleaseAcceptDisclaimer = "Please accept the consent first";
  pleaseSelectIdentity = "Please select Identity Type";
  enterIDNumber = "Please enter ID number";
  errorInXML = "Error in KYC XML";

  //e-kyc
  detailsNotFound = "Details not found";
  sessionExpired = "Session has expired, please login to continue";
  TryAgain = "Please Try Again !!!";

  // Login
  validPINLengthErr = this.returnEnterValidErrMsg("4 or 6 digit PIN");
  noCaptchaErr = this.returnEnterValidErrMsg("Captcha");
  incorrectCaptcha = "Incorrect Captcha Answer";
  loginErr = {
    notRegister: "Kindly register to login using OTP",
    notAuthUser: "Not Authorized User",
    invalidCreds1: "Invalid credentials",
    invalidCreds21: "Invalid credentials. Two attempts left!",
    invalidCreds2:
      "Invalid Credentials.. Recheck the input or sign up if new to Smart care",
    invalidCreds3: "Oops..Invalid credentials! Go to forget PIN",
    loginFailedMultiTime:
      "Invalid credentials. Please call Toll free number 1800 267 9090 for further assistance",
    noServer: "Server not Found. Please try after some time.",
    notRegistered: "This Mobile number is not registered with Smart Care",
    multipleClientsLinkedMsg:
      "Multiple Customer ID are linked to this contact. Please login with Policy Number",
  };
  OTPSentMsg =
    "OTP has been sent to registered mobile number . NRI Customers may please check the registered email ID for OTP sent.";
  userIDPhasedMsg =
    "Login with User ID will be phased out from 31st March 2023, please use OTP/MPIN to login";
  userIDDisContMsg =
    "Login through User ID & Password has been discontinued. Please set and use an MPIN instead.";
  forgotPassMsg =
    "User ID and Password of older customer portal / Easy Access app are now not needed for login. Please generate an MPIN";
  noAuthModeErr = "Please select authentication mode";
  // ?Randeep

  getAgeLimitErr(minage: any, maxage: any) {
    return `age must be between ${minage} to ${maxage}`;
  }

  getMaturityAgeErr(age: any) {
    return `Max. Maturity age is ${age} years`;
  }

  genderError = "Please select your gender.";

  getPolicyTermError(
    premiumPaymentTerm: any,
    minPTForPpt5: any,
    minPTForPpt10: any,
    maxPolicyTermLimit: any
  ) {
    if (premiumPaymentTerm == 5) {
      return `Please select Policy term from ${minPTForPpt5} to ${maxPolicyTermLimit}`;
    } else
      return `Please select Policy term from ${minPTForPpt10} to ${maxPolicyTermLimit}`;
  }

  getSumAssuredErr(errorFlag: any, minLimtSA: any, muiltipleSA: any) {
    switch (errorFlag) {
      case "nullOrMinSA":
        return `Sum assured should be greater than or equal to ${new Intl.NumberFormat(
          "en-IN"
        ).format(minLimtSA)}`;
        break;

      case "multipleSA":
        return `Sum assured should be multiple of ${muiltipleSA}`;
        break;
    }

    return "OutOfSwitch";
  }

  getCcRiderSumAssuredErr(
    errorFlag: any,
    minLimtSA: any,
    maxLimitSA: any,
    multipleSA: any
  ) {
    switch (errorFlag) {
      case "nullOrMinSA":
        return `Enter Sum assured for Criti Care 13 Non Linked Rider between ${new Intl.NumberFormat(
          "en-IN"
        ).format(minLimtSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxLimitSA
        )}`;
        break;

      case "multipleSA":
        return `Sum assured for Criti Care 13 Non Linked Rider should be multiple of ${multipleSA}`;
        break;
    }

    return "OutOfSwitch";
  }

  getABDRiderSumAssuredErr(
    errorFlag: any,
    minLimtSA: any,
    maxLimitSA: any,
    multipleSA: any
  ) {
    switch (errorFlag) {
      case "nullOrMinSA":
        return `Enter Sum assured for Accidental Death Benefit Rider between ${new Intl.NumberFormat(
          "en-IN"
        ).format(minLimtSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxLimitSA
        )}`;
        break;

      case "multipleSA":
        return `Sum assured for Accidental Death Benefit(ADB) Rider should be multiple of ${multipleSA}`;
        break;
    }

    return "OutOfSwitch";
  }
  getATPDBRiderSumAssuredErr(
    errorFlag: any,
    minLimtSA: any,
    maxLimitSA: any,
    multipleSA: any
  ) {
    switch (errorFlag) {
      case "nullOrMinSA":
        return `Enter Sum assured for Accidental Total and Permenent Disability Benefit Rider between ${new Intl.NumberFormat(
          "en-IN"
        ).format(minLimtSA)} and ${new Intl.NumberFormat("en-IN").format(
          maxLimitSA
        )}`;
        break;

      case "multipleSA":
        return `Sum assured for Accidental Total and Permenent Disability Benefit(ATPDB) Rider should be multiple of ${multipleSA}`;
        break;
    }

    return "OutOfSwitch";
  }

  getValidateTermRiderErr(errorFlag: any, policyTerm: any, maxLimit: any) {
    switch (errorFlag) {
      case "policyTermCC":
        return `Please enter Policy Term of Criti Care 13 Non Linked Rider between 5 and ${policyTerm}.`;
        break;

      case "ADBRider":
        return `Maximum term for Accidental Death Benefit Rider is ${maxLimit} years.`;
        break;

      case "ATPDBRider":
        return `Maximum term for Accidental Total and Permenent Disability Benefit Rider is ${maxLimit} years.`;
        break;
    }
    return "OutOfSwitch";
  }

  getBirthdayMsg(customerName: string) {
    return `
            <span class="custName">Happy Birthday</span> <br/><br/>
            SBI Life Insurance wishes you a very Happy Birthday and year filled with Happiness, Good Health and Success!
            SBI Life-Apne liye.Apno ke liye`;
  }
  TollNumberTiming = "Customer Service Timing: 24X7";
  AadharDigits = this.returnEnterValidErrMsg("12-Digit Aadhar Number");
  productFailure = "Something went wrong. Please try again later";
  LoginBlockedforYearEnd =
    "Dear Customer. Due to essential maintenance activities, some services may be temporarily unavailable. We regret the inconvenience caused.";
  eIAPopUp =
    "Your policy is not registered under eIA. To registeryour policy under eIA, please write us at demat@sbilife.co.in";
}
