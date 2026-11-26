import { Component, ElementRef, Input, OnInit, QueryList, ViewChild, ViewChildren, signal } from '@angular/core';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { BankBranchDetails } from '../../services/ifsc-code-details/bankbranch-details';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { FileUploadService } from '../../services/file-upload-Service/file-upload.service';
import { FileProcessingService } from '../../services/file-processing/file-processing.service';
import { PersonalUpdateService } from '../../services/personal-update/personal-update.service';
import { OtpVerificationService } from '../../services/otp-verification/otp-verification.service';
import { CustomerDetailsService } from '../../services/customer-detail/customer-details.service';
import { IfscCodeDetailsService } from '../../services/ifsc-code-details/ifsc-code-details.service';
import { Router } from '@angular/router';
import { RouteParamsService } from '../../services/route-params/route-params.service';
import { UpdateEmailPANService } from '../../services/update-email-pan/update-email-pan.service';
import { DomSanitizer } from '@angular/platform-browser';
import { BankAccountService } from '../../services/bank-account/bank-account.service';
import { Form, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { Modal } from 'bootstrap';
import { DoubleActionPopupComponent } from '../../global-component/double-action-popup/double-action-popup.component';
import { finalize, switchMap, tap } from 'rxjs';
import { ENDPOINTS } from '../../utils/endpoints';
import { environment } from '../../../../environments/environment';
import { CryptoService } from '../../services/cypto-service/crypto.service';
declare const $: any;

@Component({
  selector: 'app-bank-update-shared',
  standalone: false,
  templateUrl: './bank-update-shared.component.html',
  styleUrl: './bank-update-shared.component.scss',
})
export class BankUpdateSharedComponent {
  // @ViewChild('otpBank') otpModal!: ElementRef;
  @ViewChild('otpModal') otpModal!: ElementRef;
  @ViewChild('otpPopup') otpPopup!: any;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  @ViewChild("generateOTPBtn") generateOTPBtn!: HTMLElement;
  @ViewChild(DisplayPopUpComponent) displayPopUp!: DisplayPopUpComponent;
  // @ViewChild(OtpTimerComponent) otpTimerComponent: OtpTimerComponent;
  // @ViewChild(OtpInputComponent) otpInputComponent: OtpInputComponent;
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;
  @Input() contactObj: any;
  @Input() loginType: any;

  isOTPSent = false;
  isOTPVerified = false;
  bankDocOption = [
    "Select Document",
    "Copy of Bank Statement",
    "Copy of Bank Passbook",
    "Cancelled Cheque",
    "Annexure |||",
  ];
  branchDetails = new BankBranchDetails();
  statusTrId: any;
  // isLogin = false;
  documentData = {
    base64: "",
    fileName: "",
    ext: "",
  };
  //DARSH
  isShowDocument: boolean = false;
  isImps: any = "N";
  nameMatchingScore: any = 0;
  password: any;
  show = false;
  docerr: boolean = false;
  editbankbtn: boolean = true;
  existingdata: any;
  reasonfork2: any;
  accountholdername: any;
  policyholdername: any;
  policyholderpanno: any;
  alphabetsRegex!: any;
  positiveRegex!: any;
  private bsModal!: Modal;
  otpErrorMsg: string = "";
  //timer & disable
  intervalId: any;
  timer = signal(30);
  isResendDisabled = signal(true);
  isOtpValidate: boolean = true;
  otpArray = new Array(5);
  errMsg: any;
  otpValue: any;
  fileGlobal: File;
  selectedFileName: any;
  updatedData: any;
  branchName: string;
  nameUser: any;

  constructor(
    private stringConstantService: StringConstantService,
    public validationService: ValidationService,
    private apiService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private fileUploadService: FileUploadService,
    private fileProcessService: FileProcessingService,
    private personalUpdateService: PersonalUpdateService,
    private otpVerificationService: OtpVerificationService,
    private customerDetailsService: CustomerDetailsService,
    public ifscService: IfscCodeDetailsService,
    private routeParamsService: RouteParamsService,
    private router: Router,
    private sanitizer: DomSanitizer,
    private bankAccountService: BankAccountService,
    private updateemailpanservice: UpdateEmailPANService,
    private cs: CryptoService,

  ) {
    this.alphabetsRegex = this.stringConstantService.alphabets_with_spaces_regex;
    this.positiveRegex = this.stringConstantService.positive_number_regex;
  }

  ngAfterViewInit() {
    this.bsModal = new Modal(this.otpModal.nativeElement);
  }

  setAccountType(type: string) {
    if (!this.bankAccUpdateForm.get('bankAccType')?.disabled) {
      this.bankAccUpdateForm.get('bankAccType')?.setValue(type);
    }
  }

  // Bank Account details form
  bankAccUpdateForm = new FormGroup({
    holderName: new FormControl("", [
      Validators.required,
      Validators.pattern(this.alphabetsRegex),
    ]),
    bankAccType: new FormControl("", [Validators.required]),
    bankAccNo: new FormControl("", [
      Validators.required,
      Validators.pattern(this.positiveRegex),
    ]),
    bankAccNoRe: new FormControl("", [
      Validators.required,
      Validators.pattern(this.positiveRegex),
    ]),
    bankIFSCCode: new FormControl("", [Validators.required]),
    bankDocType: new FormControl("", [Validators.required]),
  });

  async ngOnInit(): Promise<void> {
    //DARSH
    this.password = "password";
    this.bankAccUpdateForm.controls.holderName.disable();

    // let logintype;

    // this.isLogin = this.loginType == "post";
    if (this.loginType == "open") {
      this.loginType = "open";
    } else {
      this.loginType = "post";
    }
    console.log("contactObj", this.contactObj);

    // if (!this.sessionStorageService.getHolderName()) {
    //   await this.updateemailpanservice
    //     .getCustomerDetails_sc(this.contactObj?.holderId, this.loginType)
    //     .then((response: any) => {
    //       console.log("resgetCustomerDetails_scr", response, this.contactObj);
    //       this.policyholdername = response.PR_FULL_NM;
    //       this.policyholderpanno = response.HOLDERPANNUMBER;
    //       // this.policyholdername = "SOUJANYA DEEPAK CHITTYs";
    //       // this.policyholderpanno = "DBYPK0338F";
    //     });
    // }
    if (!this.sessionStorageService.getHolderName()) {
      try {
        const response: any =
          await this.updateemailpanservice.getCustomerDetails_sc(
            this.contactObj?.custId,
            this.loginType
          );

        console.log("resgetCustomerDetails_scr", response, this.contactObj);

        this.policyholdername = response?.PR_FULL_NM || "";
        this.policyholderpanno = response?.HOLDERPANNUMBER || "";
        // this.policyholdername = "SOUJANYA DEEPAK CHITTYs";
        // this.policyholderpanno = "DBYPK0338F";
        if (this.policyholdername == "") {
          this.displayPopUp.showPopUp(
            "Something went wrong, Customer Details not fetched",
            this.cancel
          );
        }
      } catch (error) {
        console.error("Error fetching customer details:", error);
        this.displayPopUp.showPopUp(
          this.stringConstantService.productFailure,
          this.cancel
        );
        // this.notificationService.showError('Failed to load customer details.');
      }
    }

    this.bankAccountService
      .getExistingBankAccountDetails(this.loginType, this.contactObj)
      .then((eResponse: any) => {
        console.log("eResponse", eResponse);

        if (eResponse != 0) {
          this.bankAccUpdateForm.controls.bankAccNo.setValue(
            eResponse?.existingAccountNo
          );
          this.bankAccUpdateForm.controls.bankAccNo.disable();
          this.bankAccUpdateForm.controls.bankAccNoRe.setValue(
            eResponse?.existingAccountNo
          );
          this.bankAccUpdateForm.controls.bankAccNoRe.disable();
          this.bankAccUpdateForm.controls.bankIFSCCode.setValue(
            eResponse?.existingIFSC
          );
          this.bankAccUpdateForm.controls.bankIFSCCode.disable();
          this.bankAccUpdateForm.controls.bankAccType.setValue(
            eResponse?.existingAccType
          );
          this.bankAccUpdateForm.controls.bankAccType.disable();
          this.bankAccUpdateForm.controls.holderName.setValue(
            eResponse?.existingHolderName
          );
          this.validateIFSC();
        } else {
          this.editbankbtn = false;
          console.log(
            "this.sessionStorageService.getHolderName()",
            this.sessionStorageService.getHolderName(),
            this.policyholdername
          );

          if (this.sessionStorageService.getHolderName()) {
            this.bankAccUpdateForm.controls.holderName.setValue(
              this.sessionStorageService.getHolderName()
            );
          } else {
            this.bankAccUpdateForm.controls.holderName.setValue(
              this.policyholdername
            );
          }
        }
      });

    //old
    this.bankAccUpdateForm
      .get("bankIFSCCode")
      ?.valueChanges.subscribe((val: any) => {
        if (val?.length == 11) {
          this.validateIFSC();
          // console.log("in ifcif");
        } else {
        }
      });
  }


  validateIFSC() {
    this.branchDetails = new BankBranchDetails();

    var IFSC = this.bankAccUpdateForm.value.bankIFSCCode!;
    if (IFSC?.length != 11) return;

    this.ifscService
      .getIFSCCodeDetailsGlobal(this.bankAccUpdateForm.value.bankIFSCCode)
      .then((ifscResponse: any) => {
        this.branchDetails = ifscResponse;
        this.branchName = this.branchDetails.bn_NAME
        if (!ifscResponse?.isIFSCValid) {
          this.displayPopUp.showPopUp(
            this.stringConstantService.enteredValidIFSCCode
          );
        }
      });
  }

  // popupShown: boolean = false; // component-level
  // isIFSCValid: boolean = false;

  // validateIFSC() {
  //   const IFSC = this.bankAccUpdateForm.value.bankIFSCCode;
  //   if (!IFSC || IFSC.length !== 11) return;

  //   this.ifscService.getIFSCCodeDetailsGlobal(IFSC).then((res: any) => {
  //     this.branchDetails = res;

  //     // Use component-level popupShown to prevent duplicates
  //     if (!res.isIFSCValid && !this.popupShown) {
  //       this.popupShown = true;
  //       this.displayPopUp.showPopUp(this.stringConstantService.enteredValidIFSCCode);
  //     } else if (res.isIFSCValid) {
  //       // Reset flag if valid
  //       this.popupShown = false;
  //     }
  //   });
  // }

  onClick() {
    //DARSH
    if (this.password === "password") {
      this.password = "number";
      this.show = true;
    } else {
      this.password = "password";
      this.show = false;
    }
    setTimeout(() => {
      this.show = false;
      this.password = "password";
    }, 3000);
  }

  // onDOCSelection(base64Data: string, fileName: string, extension: string) {
  //   this.statusTrId = "Captured";
  //   this.documentData = {
  //     base64: base64Data,
  //     fileName: fileName,
  //     ext: extension,
  //   };
  // }

  validateForm() {
    this.errMsg = "";
    var form = this.bankAccUpdateForm.value;
    // Replace periods with spaces, but only if holderName is not null or undefined
    /// darsh change 16/10/25

    form.holderName = this.sessionStorageService.getHolderName()
      ? this.sessionStorageService.getHolderName()
      : this.policyholdername;

    /// darsh change 30/10/25 holdername shifted down
    form.holderName = form.holderName?.replace(/\./g, " ") ?? form.holderName;
    form.bankAccType = this.bankAccUpdateForm.controls["bankAccType"].value;
    form.bankAccNo = this.bankAccUpdateForm.controls["bankAccNo"].value;
    form.bankAccNoRe = this.bankAccUpdateForm.controls["bankAccNoRe"].value;
    form.bankIFSCCode = this.bankAccUpdateForm.controls["bankIFSCCode"].value;
    console.log("form", form);
    if (form.holderName == undefined || form.holderName == "") {
      this.displayPopUp.showPopUp(this.stringConstantService.enterHolderName);
      return false;
    } else if (
      !form.holderName.match(
        this.stringConstantService.alphabets_with_spaces_regex
      )
    ) {
      this.displayPopUp.showPopUp(
        this.stringConstantService.enterValidHolderName
      );
      return false;
    } else if (form.bankAccType == undefined || form.bankAccType == "") {
      this.displayPopUp.showPopUp(this.stringConstantService.selectBankAccType);
      return false;
    }
    else if (
      form.bankAccNo == undefined ||
      form.bankAccNo == "" ||
      !form.bankAccNo
        .toString()
        .match(this.stringConstantService.positive_number_regex)
    ) {
      this.displayPopUp.showPopUp(
        this.stringConstantService.enterValidBankAccNo
      );
      return false;
    } else if (this.validationService.checkSameDigits(form.bankAccNo)) {
      this.displayPopUp.showPopUp(
        this.stringConstantService.enterValidBankAccNo
      );
      return false;
    } else if (form.bankAccNo !== form.bankAccNoRe) {
      this.displayPopUp.showPopUp(this.stringConstantService.accNoNotMatched);
      return false;
    } else if (form.bankIFSCCode == undefined || form.bankIFSCCode == "") {
      this.displayPopUp.showPopUp(this.stringConstantService.enterIFSCCode);
      return false;
    } else if (
      !this.validationService.alphanumericValidation(form.bankIFSCCode) ||
      !this.branchDetails.isIFSCValid
    ) {
      // this.displayPopUp.showPopUp(
      //   this.stringConstantService.enteredValidIFSCCode
      // );
      this.displayPopUp.showPopUp(
        "Invalid or incorrectly formatted IFSC code",
        // this.reloadCurrentPage
      );
      return false;
    } else if (this.isShowDocument) {
      if (
        form.bankDocType == "Select Document" ||
        form.bankDocType == undefined ||
        form.bankDocType == ""
      ) {
        this.docerr = true;
        this.displayPopUp.showPopUp(this.stringConstantService.selectDoc);
        return false;
      } else if (
        this.documentData?.base64 == null ||
        this.documentData.base64 == ""
      ) {
        this.displayPopUp.showPopUp(
          this.stringConstantService.browserBankProofDoc
        );
        this.statusTrId = "";
        return false;
      }
    }
    return true;
  }

  onDocSelectChange(): void {
    this.docerr = false; // Set docerr to false when an option is selected
  }

  async sameExistingInputs(): Promise<boolean> {
    try {
      const eResponse: any =
        await this.bankAccountService.getExistingBankAccountDetails(
          this.loginType,
          this.contactObj
        );
      console.log("eResponse", eResponse);

      const form = this.bankAccUpdateForm.controls;

      if (
        (form["bankAccNo"].value || "").toString().toLowerCase() ===
        (eResponse?.existingAccountNo || "").toString().toLowerCase() &&
        (form["bankIFSCCode"].value || "").toString().toLowerCase() ===
        (eResponse?.existingIFSC || "").toString().toLowerCase()
      ) {
        console.log("inif");

        this.displayPopUp.showPopUp(
          // "The provided bank account details are identical to the existing ones."
          "Entered bank details already exist."
        );
        return false;
      }
      return true;
    } catch (error) {
      console.error("Failed to fetch existing bank account details", error);
      return false; // or true, depending on your error-handling logic
    }
  }

  maskFullName(fullName: string): string {
    if (!fullName) return '';

    // Trim and split words
    const words = fullName.trim().split(/\s+/).filter(w => w.length > 0);

    if (words.length === 0) return fullName;

    // Detect title as first word
    const titlePart = words[0];
    const nameWords = words.slice(1);

    // Join remaining words into single string (remove spaces)
    const nameString = nameWords.join('');

    // If actual name length < 10 → no mask
    if (nameString.length < 10) {
      return fullName;
    }

    // Mask: first letter + 8 stars + last letter
    const firstChar = nameString[0];
    const lastChar = nameString[nameString.length - 1];

    const maskedName = `${firstChar}********${lastChar}`;

    return `${titlePart} ${maskedName}`;
  }

  getIMPS() {
   let strRequest: any = {
      policynumber: this.loginType == "post"
        ? this.sessionStorageService.getSinglePolicyNo()
        : this.contactObj.policyNumber,
      mobilenumber: this.contactObj.mobile,
      bankname: this.branchName,
      bankaccountnumber: this.bankAccUpdateForm.get("bankAccNo")?.value,
      ifcscode: this.bankAccUpdateForm.get("bankIFSCCode")?.value,
      accounttype: this.bankAccUpdateForm.get("bankAccType")?.value,
      pannumber: this.sessionStorageService.getCustomerPAN()
        ? this.sessionStorageService.getCustomerPAN()
        : this.policyholderpanno,
      bankholdername: this.bankAccUpdateForm.get("holderName")?.value,
      bankproofdocid: this.bankAccUpdateForm.get("bankDocType")?.value,
      service_brcode: '',
      custid: this.contactObj.custID
    }
    console.log("strRequest", strRequest);
    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.GetKAMSDetails, strRequest).pipe(
      finalize(() => {
        this.apiService.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateIMPS = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        const apiResponse = JSON.parse(generateIMPS)

        console.log(generateIMPS + "respinitiateIMPS", strRequest, this.loginType)
        // this.fileUploadProof(false);
        // this.isShowDocument = true;
        if (
          apiResponse != "" &&
          apiResponse != undefined &&
          apiResponse != null &&
          apiResponse != 0
        ) {
          if (
            apiResponse.paymt_status == "S" &&
            apiResponse.paymt_err_desc == "SUCCESS"
            // apiResponse.paymt_status == "F" || apiResponse.paymt_status == "S" || true
          ) {
            this.isImps = "Y";
            this.accountholdername = apiResponse?.bank_acct_name;
            console.log(
              "this.accountholdername",
              this.accountholdername,
              apiResponse
            );
            this.nameMatchingScore = apiResponse.Response_Name_Match_Perc;
            if (apiResponse.Response_Name_Match_Perc >= 95) {
              // this.uploadBankProofDocument(true);
              this.fileUploadProof(true);
            } else {
              this.isShowDocument = true;
              // this.isOTPSent = false;
              // this.isOTPVerified = false;
              // this.displayPopUp.showPopUp(
              //   "Name not Matched with Policy Holder. \nAccount validation has failed, Please Upload Bank account Document.",
              // );
              // this.displayPopUp.showPopUp(
              //   "Policy name does not match with Account Name.",
              // );
              // this.nameUser = this.accountholdername;
              this.nameUser = this.maskFullName(this.accountholdername);
              this.doubleActionPopupComponent.popUpMsgg =
                this.sanitizer.bypassSecurityTrustHtml(
                  `<p><span><b>Policy Holder Name</b> :- ${this.sessionStorageService.getHolderName() ? this.sessionStorageService.getHolderName() : this.policyholdername} <br/><b>Bank Account Holder</b>:- ${this.nameUser}</span><br><br><span> Policy Holder Name does not match with Bank Account Holder Name.</span></p>`
                );

              this.doubleActionPopupComponent.action1 =
                "Proceed with this Bank";
              this.doubleActionPopupComponent.action2 = "Change Bank Details";
              this.doubleActionPopupComponent.show = true;

              this.reasonfork2 = "Name Mismatch, Less than 95%";
            }
            // });
          } else if (apiResponse?.toString().replace(/"/g, '').trim() === "Failed") {
            this.displayPopUp.showPopUp(this.stringConstantService.serviceFailureMsg,
              this.reloadCurrentPage
            )
          } else {
            this.isOTPSent = false;
            this.isOTPVerified = false;
            this.editbankbtn = false;
            this.displayPopUp.showPopUp(
              "Account verification has failed, hence cannot be processed. You may try with another bank account details or contact nearest SBI life Branch.",
              // this.cancel
            );
            // const interval = setInterval(() => {
            //   if (!this.displayPopUp.show) {
            //     clearInterval(interval);
            //     this.cancel();
            //   }
            // }, 200);
            // return;
          }
          //  else {
          //   this.isShowDocument = true;
          //   this.isOTPSent = false;
          //   this.isOTPVerified = false;
          //   if ((response.paymt_status == "F" &&
          //     response.paymt_err_desc == "Cannot be validated as same account number is passed for the given Merchant within 3 minutes") ||
          //     (response.paymt_status == "F" &&
          //       response.paymt_err_desc == "Cannot be validated as same account number is passed for the given Merchant within 30 minutes")) {
          //     this.displayPopUp.showPopUp("The same account number has been submitted within the last 30 minutes.\n Please wait 30 minutes before trying again.");
          //     this.reasonfork2 = "IMPS failed: Duplicate attempt with 30 minutes";
          //   } else {
          //     this.displayPopUp.showPopUp("The same account number has been submitted within the last 30 minutes.\n Please wait 30 minutes before trying again.");
          //     this.reasonfork2 = "IMPS Failed: Invalid Bank Details"
          //   }
          // }
        } else {
          this.isShowDocument = true;
          this.isOTPSent = false;
          this.isOTPVerified = false;
          this.editbankbtn = false;
          this.reasonfork2 = "IMPS System was Failed";
          this.displayPopUp.showPopUp(
            "Account verification has failed, hence cannot be processed. You may try with another bank account details or contact nearest SBI life Branch.",
            // this.cancel
          );
          // const interval = setInterval(() => {
          //   if (!this.displayPopUp.show) {
          //     clearInterval(interval);
          //     this.cancel();
          //   }
          // }, 200);
          // return;
        }
        // this.loginDetails = this.cs.decryptKey(
        //   res.response,
        //   environment.key,
        //   environment.iv
        // );
        // localStorage.setItem('logDetails', this.loginDetails);
      },
      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUp.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUp.showPopUp(
            err.error.Message
          );
        }
      },
      complete: () => {
        console.log('complete')
      }
    });
  }

  onBankDocSelect(input: any, isDirectUpdate: boolean = false) {
    // Extract the file
    const file: File = input?.dataTransfer?.files?.[0] ?? input?.target?.files?.[0];

    if (!file) {
      this.displayPopUp.showPopUp("Please select a document.");
      return;
    }

    const allowedExtensions = ["png", "jpg", "jpeg", "pdf", "jfif"];
    const maxFileSize = 1 * 1024 * 1024; // 1MB
    const fileName = file.name;
    const nameParts = fileName.split(".");
    const extension = nameParts.pop()?.toLowerCase();
    const hasDoubleExtension = nameParts.length > 1;

    // Validate extension
    if (!extension || !allowedExtensions.includes(extension)) {
      this.displayPopUp.showPopUp("Please upload a valid file (.jpg, .png, .jpeg, .pdf, .jfif).");
      return;
    }

    // Validate size
    if (file.size > maxFileSize) {
      this.displayPopUp.showPopUp(this.stringConstantService.fileSizeExceededErr);
      return;
    }

    // Check double extension
    if (hasDoubleExtension) {
      this.displayPopUp.showPopUp("Invalid file name. Multiple extensions are not allowed.");
      return;
    }
    this.fileGlobal = file;
    this.selectedFileName = file.name;
    console.log("this.fileGlobal", this.fileGlobal)
    // this.fileGlobal = file
    // All validations passed, upload file
    // this.fileUploadProof(isDirectUpdate);
  }

  deleteSelectedFile(fileInput?: HTMLInputElement) {
    // Clear stored file data
    this.fileGlobal = undefined as any;
    this.selectedFileName = null;

    // Reset document data if used elsewhere
    this.documentData = {
      base64: "",
      fileName: "",
      ext: ""
    };

    // Reset file input element (VERY IMPORTANT)
    if (fileInput) {
      fileInput.value = '';
    }

    // Reset document error flag
    this.docerr = false;

    // Optional: hide document section if needed
    // this.isShowDocument = false;

    console.log('Selected bank document deleted');
  }

  fileUploadProof(isDirectUpdate: boolean = false) {
    const form: any = {};
    form.holderName = this.accountholdername;
    form.bankAccType = this.bankAccUpdateForm.controls["bankAccType"].value;
    form.bankAccNo = this.bankAccUpdateForm.controls["bankAccNo"].value;
    form.bankAccNoRe = this.bankAccUpdateForm.controls["bankAccNoRe"].value;
    form.bankIFSCCode = this.bankAccUpdateForm.controls["bankIFSCCode"].value;

    const customerId = this.sessionStorageService.getCustomerId() || this.contactObj.holderId;

    if (isDirectUpdate) {
      this.bankAccountService.updateBankAccountRequest(form, customerId, this.contactObj, this.loginType)
        .then((response: any) => {
          if (response == "1") {
            this.displayPopUp.showPopUp(
              "Bank account updated successfully. Changes reflect after 24 hours.",
              this.reloadCurrentPage
            );
          } else {
            this.displayPopUp.showPopUp("Bank Account Updation Failed.", this.reloadCurrentPage);
          }
        })
        .catch(() => this.displayPopUp.showPopUp(this.stringConstantService.technicalDifficulty, this.reloadCurrentPage));
    } else {
      const policyNumber = this.loginType === "post"
        ? this.sessionStorageService.getSinglePolicyNo()
        : this.contactObj.policyNumber;

      this.updatedData = new FormData();
      this.updatedData.append("IFormFile", this.fileGlobal); // Direct file upload

      let obj = {
        policynumber: policyNumber,
        imagetype: "BNK",
        mobilenumber: this.contactObj.mobile,
        accounttype: this.bankAccUpdateForm.get('bankAccType')?.value,
        custid: this.contactObj.custID,
        ifsc_code: this.bankAccUpdateForm.get('bankIFSCCode')?.value,
        bank_account_number: this.bankAccUpdateForm.get('bankAccNo')?.value,
        bank_account_holder_name: this.bankAccUpdateForm.get("holderName")?.value,
        service_brcode: '',
        bankproofdocid: this.bankAccUpdateForm.get("bankDocType")?.value,
      }
      console.log('obj', obj);
      console.log('contactObj', this.contactObj);
      const uniqueLoaderId = String(Math.random());
      this.apiService.showLoader(uniqueLoaderId);

      this.apiService.postFormData(ENDPOINTS.POST.UploadFile_BankUpdate, obj, this.fileGlobal).pipe(
        finalize(() => {
          this.apiService.hideLoader(uniqueLoaderId);
        })
      ).subscribe({
        next: (res: any) => {
          let responseFile = this.cs.decryptKey(
            res.response,
            environment.key,
            environment.iv
          );
          const getResponseFile = JSON.parse(responseFile);
          // const correctedRsponse = res.response.replace(/^"|"$/g, '');
          console.log("responseFile", responseFile);

          if (getResponseFile == 'Success') {
            this.displayPopUp.showPopUp(
              this.stringConstantService.requestSubSucc +
              "There is a mismatch in Bank account details vis-a-vis policy records. Request will be reviewed & processed in 2 working days.",
              this.routeParamsService.redirectToPostLoginHome
            );
          } else {
            this.displayPopUp.showPopUp(this.stringConstantService.accUpdationFailed);
          }
        },
        error: (err: any) => {
          this.displayPopUp.showPopUp(err?.error?.Message || "Please try after some time");
        },
        complete: () => console.log("Upload complete")
      });
    }
  }

  generateOTP() {
    // Validate form once
    if (!this.validateForm()) return;

    // Check if inputs are different
    const isDifferent = this.sameExistingInputs();
    if (!isDifferent) return;

    console.log("policynumber", sessionStorage.getItem('loginBy'));

    // Open OTP modal
    this.otpPopup.openModal({
      logintype: 'post',
      otptype: 'global',
      policynumber: sessionStorage.getItem('loginBy')
    });
    // this.placeUpdateRequest();

    // Disable form controls
    // this.bankAccUpdateForm.controls.holderName.disable();
    // this.bankAccUpdateForm.controls.bankAccType.disable();
    // this.bankAccUpdateForm.controls.bankAccNo.disable();
    // this.bankAccUpdateForm.controls.bankAccNoRe.disable();
    // this.bankAccUpdateForm.controls.bankIFSCCode.disable();
  };

  validateOTPLogin = () => {
    // this.isOTPVerified = false;
    // const otpArray = this.otpInputs.toArray().map(input => input.nativeElement.value.trim());
    // const otp = otpArray.join('');
    // console.log(otp, 'otp')
    // if (otp.length < 5 || otpArray.some(val => val === '')) {
    //   this.otpErrorMsg = 'Please Enter Valid OTP.'; return;
    // } 
    // if (this.otpInputComponent.otp.value! == "") {
    //   this.displayPopUp.showPopUp(this.stringConstantService.enterOTP);
    //   return false;
    // }
    this.otpVerificationService
      .validateOTPGlobal(
        this.contactObj.mobile,
        this.otpInputs
      )
      .then((result) => {
        if (result) {
          this.isOTPSent = false;
          this.isOTPVerified = true;
          // this.uploadBankProofDocument();
          console.log("isShowDocument", this.isShowDocument);
          // this.bsModal.hide()

          if (this.isShowDocument == true) {
            // this.uploadBankProofDocument(false);
          } else {
            // this.initiateIMPS();
            this.getIMPS();
          }
        } else {
          this.displayPopUp.showPopUp(
            this.stringConstantService.otpVerificationFailed
          );
        }
      })
      .catch((err) => {
        this.displayPopUp.showPopUp(
          this.stringConstantService.technicalFailureMsg
        );
      });

    return true;
  };

  editBankInfo() {
    let strRequest = {
      action: 'Bank',
      policynumber: this.loginType == "post"
        ? this.sessionStorageService.getSinglePolicyNo()
        : this.contactObj.policyNumber,
      customerid: this.sessionStorageService.getCustomerId(),
      // loginby: this.sessionStorageService.getCustomerMobile()
    }
    console.log("strRequest", strRequest);
    const uniqueLoaderId = String(Math.random());
    this.apiService.showLoader(uniqueLoaderId);
    this.apiService.post(ENDPOINTS.POST.CheckAddressBankUpdateStatus, strRequest).pipe(
      finalize(() => {
        this.apiService.hideLoader(uniqueLoaderId);
      })
    ).subscribe({
      next: (res: any) => {
        let generateIMPS = this.cs.decryptKey(
          res.response,
          environment.key,
          environment.iv
        );
        const result = JSON.parse(generateIMPS)

        if (result === "0" || result == 0) {

          this.bankAccUpdateForm.controls.holderName.setValue("");
          this.bankAccUpdateForm.controls.holderName.disable();
          this.bankAccUpdateForm.controls.bankAccNo.setValue("");
          this.bankAccUpdateForm.controls.bankAccNo.enable();
          this.bankAccUpdateForm.controls.bankAccNoRe.setValue("");
          this.bankAccUpdateForm.controls.bankAccNoRe.enable();
          this.bankAccUpdateForm.controls.bankIFSCCode.setValue("");
          this.bankAccUpdateForm.controls.bankIFSCCode.enable();
          this.bankAccUpdateForm.controls.bankAccType.setValue("");
          this.bankAccUpdateForm.controls.bankAccType.enable();

          console.log(
            "this.sessionStorageService.getHolderName()",
            this.sessionStorageService.getHolderName(),
            this.policyholdername
          );

          this.bankAccUpdateForm.controls.holderName.setValue(
            this.sessionStorageService.getHolderName()
              ? this.sessionStorageService.getHolderName()
              : this.policyholdername
          );

          this.editbankbtn = false;
          this.branchDetails.isIFSCValid = false;
          this.isShowDocument = false;
          this.isOTPSent = false;
          this.isOTPVerified = false;
        }
        else {
          if (!this.validateForm()) return;
          this.displayPopUp.showPopUp(
            this.stringConstantService.requAlredyPlaced,
            this.routeParamsService.redirectToPostLoginHome
          );
        }
      },
      error: (err: any) => {
        if (err?.error?.Message == undefined) {
          this.displayPopUp.showPopUp(
            "Please try after some time"
          );
        } else {
          this.displayPopUp.showPopUp(
            err.error.Message
          );
        }
      },
      complete: () => {
        console.log('complete')
      }
    });
  }

  cancel() {
    this.router.navigateByUrl("/post/home");
  }

  submitdoc() {
    // check if select input is chosen
    if (!this.bankAccUpdateForm?.get('bankDocType')?.value) {
      this.displayPopUp.showPopUp("Please select Document Type");
      return;
    }

    // check if file is uploaded
    if (!(this.fileGlobal instanceof File)) {
      this.displayPopUp.showPopUp("Please upload Bank Document");
      return;
    }

    // both validations passed → call upload
    this.fileUploadProof(false);
  }

  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      console.log('OTP validated successfully:', event.otp);
      this.otpValue = event.otp;
      this.validateOTPLogin();
      // this.bankAccUpdateForm.controls.holderName.disable();
      // this.bankAccUpdateForm.controls.bankAccType.disable();
      // this.bankAccUpdateForm.controls.bankAccNo.disable();
      // this.bankAccUpdateForm.controls.bankAccNoRe.disable();
      // this.bankAccUpdateForm.controls.bankIFSCCode.disable();
    } else {
      console.log('OTP validation failed');
    }
  }

  reloadCurrentPage = () => window.location.reload();

  // placeUpdateRequest() {
  //   let strRequest = {
  //     action: 'Bank',
  //     policynumber: this.loginType == "post"
  //       ? this.sessionStorageService.getSinglePolicyNo()
  //       : this.contactObj.policyNumber,
  //     customerid: this.sessionStorageService.getCustomerId(),
  //     // loginby: this.sessionStorageService.getCustomerMobile()
  //   }
  //   console.log("strRequest", strRequest);
  //   const uniqueLoaderId = String(Math.random());
  //   this.apiService.showLoader(uniqueLoaderId);
  //   this.apiService.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

  //     tap((token: any) => {
  //       let lastUnderscoreIndex = token.token.lastIndexOf('_');
  //       let encryptedToken = '';
  //       let datePart = '';

  //       if (lastUnderscoreIndex !== -1) {
  //         encryptedToken = token.token.substring(0, lastUnderscoreIndex);
  //         datePart = token.token.substring(lastUnderscoreIndex + 1);
  //       }

  //       let dtpr = this.cs.decryptKey(datePart, environment.key, environment.iv);
  //       console.log(dtpr);

  //       sessionStorage.setItem('token', encryptedToken);
  //       sessionStorage.setItem('datePart', datePart);

  //       this.apiService.setToken(encryptedToken);
  //       this.apiService.setDateTime(datePart);
  //     }),
  //     switchMap(() =>
  //       this.apiService.post(ENDPOINTS.POST.CheckAddressBankUpdateStatus, strRequest)
  //     ),
  //     finalize(() => {
  //       this.apiService.hideLoader(uniqueLoaderId);
  //     })
  //   ).subscribe({
  //     next: (res: any) => {
  //       let generateIMPS = this.cs.decryptKey(
  //         res.response,
  //         environment.key,
  //         environment.iv
  //       );
  //       const result = JSON.parse(generateIMPS)

  //       if (result === "0" || result == 0) {

  //         this.generateOTP()
  //       }
  //       else {
  //         if (!this.validateForm()) return;
  //         this.displayPopUp.showPopUp(
  //           this.stringConstantService.requAlredyPlaced,
  //           this.routeParamsService.redirectToPostLoginHome
  //         );
  //       }
  //     },
  //     error: (err: any) => {
  //       if (err?.error?.Message == undefined) {
  //         this.displayPopUp.showPopUp(
  //           "Please try after some time"
  //         );
  //       } else {
  //         this.displayPopUp.showPopUp(
  //           err.error.Message
  //         );
  //       }
  //     },
  //     complete: () => {
  //       console.log('complete')
  //     }
  //   });
  // }
}
