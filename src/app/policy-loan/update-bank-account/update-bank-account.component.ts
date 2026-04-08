import { Component, ElementRef, ViewChild } from '@angular/core';
import { BankBranchDetails } from '../../shared/services/ifsc-code-details/bankbranch-details';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { StringConstantService } from '../../shared/app-string/string-constant.service';
import { UpdatePanService } from '../../shared/common-component/pan-update/update-pan.service';
import { DisplayPopUpComponent } from '../../shared/global-component/display-pop-up/display-pop-up.component';
import { DoubleActionPopupComponent } from '../../shared/global-component/double-action-popup/double-action-popup.component';
import { AvailLoanService } from '../../shared/services/avail-loan/avail-loan.service';
import { BankAccountService } from '../../shared/services/bank-account/bank-account.service';
import { EncryptionService } from '../../shared/services/encryption/encryption.service';
import { FileProcessingService } from '../../shared/services/file-processing/file-processing.service';
import { FileUploadService } from '../../shared/services/file-upload-Service/file-upload.service';
import { IfscCodeDetailsService } from '../../shared/services/ifsc-code-details/ifsc-code-details.service';
import { PolicyDetailsService } from '../../shared/services/policy-details/policy-details.service';
import { RouteParamsService } from '../../shared/services/route-params/route-params.service';
import { UpdateEmailPANService } from '../../shared/services/update-email-pan/update-email-pan.service';
import { UserDetailsService } from '../../shared/services/user-detail/user-details.service';
import { ValidationService } from '../../shared/services/validation-Service/validation.service';
import { SessionStorageService } from '../../shared/services/web-storage/session-storage.service';
import { ApiServiceService } from '../../shared/services/api-service/api-service.service';
import { LoanDataService } from '../../shared/services/loan-data/loan-data.service';
import { LoanDataModel } from '../../shared/services/loan-data/loan-data-model';

@Component({
  selector: 'app-update-bank-account',
  standalone: false,
  templateUrl: './update-bank-account.component.html',
  styleUrl: './update-bank-account.component.scss',
})
export class UpdateBankAccountComponent {

   @ViewChild("bankAccNumber", { static: false })
  bankAccNumber!: ElementRef;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  @ViewChild(DoubleActionPopupComponent)
  doubleActionComponent!: DoubleActionPopupComponent;
  //sanidhya campaign loan 20/11/25
  holderPersonDOB: any;
  holderFirstName: any;
  panDetails: any;
  currentPAN: any;
  contactObj: any;
  loanAmtCamp: any;
  campaignCall: boolean = false;
  Ifscvalid: boolean=false;

  constructor(
    private sanitizer: DomSanitizer,
    private routerParameterService: RouteParamsService,
    public stringConstantService: StringConstantService,
    public validationService: ValidationService,
    private sessionStorageService: SessionStorageService,
    private fileUploadService: FileUploadService,
    private fileProcessService: FileProcessingService,
    public ifscService: IfscCodeDetailsService,
    private IfscCodeDetails: IfscCodeDetailsService,
    private bankAccountService: BankAccountService,
    private loanService: LoanDataService,
    private router: Router,
    private availLoanService: AvailLoanService,
    private apiService: ApiServiceService,

  ) {}

  bankDocOption = [
    
    "Cancelled Cheque",
    "Copy of Bank Statement",
    "Copy of Bank Passbook",
  ];
  branchDetails = new BankBranchDetails();
  statusTrId: any;
  documentData = {
    base64: "",
    fileName: "",
    ext: "",
  };
  isAccountAvailale: boolean = false;
  isUploadDocument: boolean = false;
  isShowBankConfirmation: boolean = false;
  isEditable: boolean = false;
  loanObj: LoanDataModel;
  accountHolderName: any;
  isImpsResponse: any;
  nameMatchingScore: any;
  isImpsDetailsForm: boolean = false;
  isReadOnly: boolean = true;
  bankAccUpdateForm!: FormGroup;
    showPassword: boolean = false;



  isNewrequest: boolean = true;
  @ViewChild('fileUpload') fileUpload!: ElementRef;

  ngOnInit(): void {
     this.bankAccUpdateForm = new FormGroup({
    bankAccNo: new FormControl("", [
      Validators.required,
      Validators.pattern(this.stringConstantService.positive_number_regex),
    ]),
    bankAccNoRe: new FormControl("", [
      Validators.required,
      Validators.pattern(this.stringConstantService.positive_number_regex),
    ]),
    bankAccType: new FormControl("", [Validators.required]),
    bankIFSCCode: new FormControl("", [
      Validators.required,
      Validators.minLength(11),
      Validators.maxLength(11),
    ]),
    bankDocType: new FormControl(""),
  });
    window.scrollTo({ top: 0, behavior: "smooth" });
    //sanidhya campaign loan 20/11/25
    this.loanAmtCamp = this.apiService.loanAmtCamp;
    this.campaignCall = this.apiService.FromCampaign;

    this.loanService.loanData$.subscribe((data) => {
      this.loanObj = data;
      if (data?.bankDetails?.isValid) {
        this.bankAccUpdateForm.setValue(data.bankDetails.formValues);
        this.isShowBankConfirmation = true;
        this.isImpsResponse = data.bankDetails.impsDetails;
        this.isImpsDetailsForm = data.bankDetails.isImps ?? false;
        this.isEditable = true;
        this.isNewrequest = false;
      }
    });

    if (this.isNewrequest) {
      this.getAccountDetails();
    }
    this.bankAccUpdateForm
      .get("bankIFSCCode")
      ?.valueChanges.subscribe((ifsc) => {
        this.bankAccUpdateForm
          .get("bankIFSCCode")
          ?.patchValue(ifsc, { emitEvent: false });
        this.getIFSCcode(ifsc);
      });
  }
removeDoc() {
  this.statusTrId = '';
  this.fileUpload.nativeElement.value = '';
  this.documentData = {
      base64: "",
      fileName: "",
      ext: "",
    };// reset file input
}

    showAccountNumber() {
    this.showPassword = !this.showPassword;
  }
  onIFSCKeyUp(event: any): void {
    const value = this.validationService.upperCaseOnly(event);
    this.bankAccUpdateForm
      .get("bankIFSCCode")
      ?.patchValue(value, { emitEvent: false });
    this.getIFSCcode(value);
  }

  getAccountDetails() {
    //sanidhya campaign loan 20/11/25
    if (this.apiService.FromCampaign) {
      this.contactObj = {
        email: this.apiService.emailCamp,
        mobile: "",
        policyNumber: this.apiService.policyNumberForKams,
        dob: this.apiService.custDobforCamp,
        holderId: this.apiService.custIdforCamp,
      };
      var custIdPipe =
        this.apiService.custIdforCamp +
        "|" +
        this.apiService.policyNumberForKams +
        "|" +
        this.apiService.sharedOTp +
        "|" +
        this.apiService.custDobforCamp;

      this.contactObj.custId = custIdPipe;

      console.log("the contact object is", this.contactObj);
      this.bankAccountService
        .getExistingBankAccountDetails("open", this.contactObj)
        .then((policyData: any) => {
          console.log("policyData:", policyData, typeof policyData);
          console.log(policyData?.existingIFSC, "sourabh");
          const hasValidAccountData =
            policyData?.existingAccountNo &&
            policyData?.existingAccType &&
            policyData?.existingIFSC;

          if (
            policyData !== undefined &&
            policyData !== null &&
            policyData !== "" &&
            policyData !== "0" &&
            hasValidAccountData
          ) {
            console.log("ijjffff", policyData?.existingAccType);
            this.isAccountAvailale = true;
            this.bankAccUpdateForm.controls['bankAccNo'].setValue(
              policyData?.existingAccountNo,
            );
            this.bankAccUpdateForm.controls['bankAccNoRe'].setValue(
              policyData?.existingAccountNo,
            );
            this.bankAccUpdateForm.controls['bankAccType'].setValue(
              policyData?.existingAccType,
            );
            this.bankAccUpdateForm.controls['bankIFSCCode'].setValue(
              policyData?.existingIFSC,
            );
            this.bankAccUpdateForm.controls['bankAccNoRe'].disable();
            this.bankAccUpdateForm.controls['bankAccType'].disable();
            this.bankAccUpdateForm.controls['bankIFSCCode'].disable();
          } else {
            console.log("inelse");
            this.isAccountAvailale = false;
            this.bankAccUpdateForm.enable();
          }
        });
    } else {
      this.bankAccountService
        .getExistingBankAccountDetails("post")
        .then((policyData: any) => {
          console.log("policyData:", policyData, typeof policyData);
          console.log(policyData?.existingIFSC, "sourabh");
          const hasValidAccountData =
            policyData?.existingAccountNo &&
            policyData?.existingAccType &&
            policyData?.existingIFSC;

          if (
            policyData !== undefined &&
            policyData !== null &&
            policyData !== "" &&
            policyData !== "0" &&
            hasValidAccountData
          ) {
            console.log("ijjffff", policyData?.existingAccType);
            this.isAccountAvailale = true;
            this.bankAccUpdateForm.controls['bankAccNo'].setValue(
              policyData?.existingAccountNo,
            );
            this.bankAccUpdateForm.controls['bankAccNoRe'].setValue(
              policyData?.existingAccountNo,
            );
            this.bankAccUpdateForm.controls['bankAccType'].setValue(
              policyData?.existingAccType,
            );
            this.bankAccUpdateForm.controls['bankIFSCCode'].setValue(
              policyData?.existingIFSC,
            );
            this.bankAccUpdateForm.controls['bankAccNoRe'].disable();
            this.bankAccUpdateForm.controls['bankAccType'].disable();
            this.bankAccUpdateForm.controls['bankIFSCCode'].disable();
          } else {
            console.log("inelse");
            this.isAccountAvailale = false;
            this.bankAccUpdateForm.enable();
          }
        });
    }
  }
  setBankDetails(accountDetails: any, isAccountDetailsAvailable: boolean) {
    this.isAccountAvailale = isAccountDetailsAvailable;
    if (isAccountDetailsAvailable) {
      var ifscCode, AccountNo;
      AccountNo = accountDetails?.NewDataSet?.Table.NBD_PROP_ACCOUNT_NO;
      ifscCode = accountDetails?.NewDataSet?.Table.NBD_PROP_IFSC_CODE;

      if (AccountNo !== undefined && AccountNo !== null && AccountNo !== "") {
        this.bankAccUpdateForm.controls['bankAccNo'].setValue(AccountNo);
        this.bankAccUpdateForm.controls['bankAccNoRe'].setValue(AccountNo);
      }
      if (ifscCode !== undefined && ifscCode !== null && ifscCode !== "") {
        this.bankAccUpdateForm.controls['bankIFSCCode'].setValue(ifscCode);
      }
    }
  }

  getIFSCcode(ifscCode: any) {
    this.branchDetails = new BankBranchDetails();
    if (ifscCode?.length === 11) {
      this.IfscCodeDetails.getIFSCCodeDetailsGlobal(ifscCode).then(
        (response: any) => {
          if (response != undefined && response != null && response != "") {
            if (!response?.isIFSCValid) {
              this.Ifscvalid=true;
              this.displayPopUpComponent.showPopUp(
                this.stringConstantService.enteredValidIFSCCode,
              );
            } else {
              this.branchDetails = new BankBranchDetails(
                response?.isIFSCValid,
                response?.bn_NAME,
                response?.br_NAME,
                response?.MICR_CD,
              );
            }
          }
        },
      );
    }
  }

  validateForm() {
    if (this.bankAccUpdateForm.valid) {
      let form = this.bankAccUpdateForm.getRawValue();
      console.log(form, "formform");
      if (this.validationService.checkSameDigits(form.bankAccNo)) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.enterValidBankAccNo,
        );
        return false;
      } else if (form.bankAccNo !== form.bankAccNoRe) {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.accNoNotMatched,
        );
        return false;
      } else if (form.bankAccType == undefined || form.bankAccType == "") {
        this.bankAccUpdateForm.markAllAsTouched();
        return false;
      } else if (
        !this.validationService.alphanumericValidation(form.bankIFSCCode) ||
        !this.branchDetails.isIFSCValid
      ) {
        this.bankAccUpdateForm.markAllAsTouched();
        return false;
        console.log(this.branchDetails.isIFSCValid);
      } else if (this.isUploadDocument && !this.isAccountAvailale) {
        if (
          form.bankDocType == "Select Document" ||
          form.bankDocType == undefined ||
          form.bankDocType == ""
        ) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.selectDoc,
          );
          return false;
        } else if (
          (this.documentData?.base64 == null ||
            this.documentData?.base64 == "") &&
          this.isUploadDocument
        ) {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.browserBankProofDoc,
          );
          return false; ///turn false
        }
        return true;
      } else return true;
    } else this.bankAccUpdateForm.markAllAsTouched();
    return false;
  }

  onNewBankDetailsProcced = () => {
    if (this.isAccountAvailale && this.validateForm()) {
      this.initiateIMPS();
    } else if (this.isShowBankConfirmation) {
      this.onProceed();
    } else {
      if (this.validateForm()) {
        if (!this.isUploadDocument && !this.isImpsDetailsForm) {
          this.initiateIMPS();
        } else {
          this.fileUploadService
            .uploadFileDigipayService(
              this.documentData.base64,
              this.documentData.fileName,
              this.loanObj.policy?.policyNumber,
              this.documentData.ext,
              "post",
            )
            .then((response: any) => {
              if (response == 1) {
                window.scrollTo({ top: 0, behavior: "smooth" });

                this.isShowBankConfirmation = true;

                this.bankAccUpdateForm.disable();
              } else {
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.accUpdationFailed,
                );
              }
            });
        }
      }
    }
  };

  async initiateIMPS() {
    //sanidhya campaign loan 20/11/25
    if (this.apiService.FromCampaign) {
      //Added by Sanidhya

      let jsonData = {
        SERVICE_NAME: "CAMS",
        proposer_FirstName: this.apiService.fullname,
        proposar_dec_accountno:
          this.bankAccUpdateForm.controls['bankAccNoRe'].value?.toString(),
        str_ifsc_code:
          this.bankAccUpdateForm.controls['bankIFSCCode'].value?.toString(),
        proposer_PanCardNo: this.apiService.currentPAN,
        Source: "SMARTCARE",
      };
      await this.bankAccountService
        .impsTransaction(jsonData)
        .then((response: any) => {
          console.log("kamsrsponse", response);
          if (response != "" && response != undefined && response != null) {
            this.nameMatchingScore = response?.Response_Name_Match_Perc;
            
            if (
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS" &&
              parseInt(response?.Response_Name_Match_Perc) >= 80
            ) {
              this.isImpsResponse = response;
              this.isImpsDetailsForm = true;
              this.bankAccUpdateForm.disable();
              this.isAccountAvailale = false;
              this.isShowBankConfirmation = true;
            } else if (
              parseInt(response?.Response_Name_Match_Perc) < 80 &&
              parseInt(response?.Response_Name_Match_Perc) >= 50 &&
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS" 
            ) {
              this.isImpsResponse = response;
              this.isImpsDetailsForm = true;
              this.doubleActionComponent.action1 = "Proceed with this Bank";
              this.doubleActionComponent.action2 = "Change Bank Details";
              this.doubleActionComponent.show = true;
              this.doubleActionComponent.popUpMsgg =
                this.sanitizer.bypassSecurityTrustHtml(
                  `<p><span><b>Policy Holder Name</b> :- ${this.sessionStorageService.getHolderName()} <br/><b>Bank Account Holder</b>:- ${response.bank_acct_name}</span><br><br><span> Policy holder name does not match with Account holder Name.</span></p>`,
                );
            }
            //////////////////////
            else if (
              parseInt(response?.Response_Name_Match_Perc) < 50 &&
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS"
            ) {
              this.bankAccUpdateForm.reset();
              this.isUploadDocument = false;
              setTimeout(() => {
                this.bankAccNumber.nativeElement.focus();
              }, 100);
              this.displayPopUpComponent.showPopUp(
                "Bank Account Holder name is not matching with Policy Holder name. Please enter new bank details",
              );
            }
            //////////////////////
            else {
              this.isAccountAvailale = false;
              this.bankAccUpdateForm.reset();
              this.isUploadDocument = false;
              setTimeout(() => {
                this.bankAccNumber.nativeElement.focus();
              }, 100);
              // this.displayPopUpComponent.showPopUp("Bank Validation on this account has failed . Please capture new bank details", this.resetForm())
              this.displayPopUpComponent.showPopUp(
                "Bank Validation has been failed. Please capture bank details again.",
                this.resetForm(),
              );
            }
            // });
          } else {
            this.bankAccUpdateForm.reset();
            this.bankAccNumber.nativeElement.focus();
            this.isUploadDocument = false;
            this.displayPopUpComponent.showPopUp(
              "Bank Validation has been failed. Please capture bank details again.",
              this.resetForm(),
            );
          }
        });
    } else {
      let jsonData = {
        SERVICE_NAME: "CAMS",
        proposer_FirstName: this.sessionStorageService.getHolderName(),
        proposar_dec_accountno:
          this.bankAccUpdateForm.controls['bankAccNoRe'].value?.toString(),
        str_ifsc_code:
          this.bankAccUpdateForm.controls['bankIFSCCode'].value?.toString(),
        proposer_PanCardNo: this.sessionStorageService.getCustomerPAN(), // session
        Source: "SMARTCARE",
      };
      this.bankAccountService
        .impsTransaction(jsonData)
        .then((response: any) => {
          console.log("kamsrsponse", response);
          if (response != "" && response != undefined && response != null) {
            this.nameMatchingScore = response?.Response_Name_Match_Perc;

            if (
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS" &&
              parseInt(response?.Response_Name_Match_Perc) >= 80
            ) {
              this.isImpsResponse = response;
              this.isImpsDetailsForm = true;
              this.bankAccUpdateForm.disable();
              this.isAccountAvailale = false;
              this.isShowBankConfirmation = true;
            } else if (
              parseInt(response?.Response_Name_Match_Perc) < 80 &&
              parseInt(response?.Response_Name_Match_Perc) >= 50 &&
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS"
            ) {
              this.isImpsResponse = response;
              this.isImpsDetailsForm = true;
              this.doubleActionComponent.action1 = "Proceed with this Bank";
              this.doubleActionComponent.action2 = "Change Bank Details";
              this.doubleActionComponent.show = true;
              this.doubleActionComponent.popUpMsgg =
                this.sanitizer.bypassSecurityTrustHtml(
                  `<p><span><b>Policy Holder Name</b> :- ${this.sessionStorageService.getHolderName()} <br/><b>Bank Account Holder</b>:- ${response.bank_acct_name}</span><br><br><span> Policy holder name does not match with Account holder Name.</span></p>`,
                );
            }
            //////////////////////
            else if (
              parseInt(response?.Response_Name_Match_Perc) < 50 &&
              response.paymt_status == "S" &&
              response.paymt_err_desc == "SUCCESS"
            ) {
              this.bankAccUpdateForm.reset();
              this.isUploadDocument = false;
              setTimeout(() => {
                this.bankAccNumber.nativeElement.focus();
              }, 100);
              this.displayPopUpComponent.showPopUp(
                "Bank Account Holder name is not matching with Policy Holder name. Please enter new bank details",
                this.resetForm(),
              );
            }
            //////////////////////
            else {
              this.isAccountAvailale = false;
              this.bankAccUpdateForm.reset();
              this.isUploadDocument = false;
              setTimeout(() => {
                this.bankAccNumber.nativeElement.focus();
              }, 100);
              this.displayPopUpComponent.showPopUp(
                "Bank Validation has been failed. Please capture bank details again.",
                this.resetForm(),
              );
            }
          } else {
            this.bankAccUpdateForm.reset();
            this.bankAccNumber.nativeElement.focus();
            this.isUploadDocument = false;
            this.displayPopUpComponent.showPopUp(
              "Bank Validation has been failed. Please capture bank details again.",
              this.resetForm(),
            );
          }
        });
    }
  }
  disableEvent(event: ClipboardEvent): void {
    event.preventDefault();
  }

  onBrowseDocument(input: any, imageViewId: any) {
    var files = input.dataTransfer
      ? input.dataTransfer.files[0]
      : input.target.files[0];

    const fileName = files.name;

    if (files) {
      if (
        this.fileProcessService.isImageFileByFileType(files) ||
        this.fileProcessService.isPDFFile(files)
      ) {
        this.fileProcessService
          .getFileExtension(fileName)
          .then((fileExtension: any) => {
            if (this.fileProcessService.isImageFileByFileType(files)) {
              //Image
              this.fileProcessService
                .compressFile(files)
                .then((compressedBase64: any) => {
                  this.onDOCSelection(
                    compressedBase64,
                    fileName,
                    fileExtension,
                  );
                })
                .catch((err) => {
                  this.fileProcessService
                    .getBase64(files)
                    .then((base64: any) => {
                      this.onDOCSelection(base64, fileName, fileExtension);
                    });
                });
            } else {
              //PDF
              if (this.fileProcessService.validateFileSize(document)) {
                this.fileProcessService.getBase64(files).then((base64: any) => {
                  this.onDOCSelection(base64, fileName, fileExtension);
                });
              } else {
                this.displayPopUpComponent.showPopUp(
                  this.stringConstantService.fileSizeExceededErr,
                );
                return;
              }
            }
          });
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstantService.fileTypeAllowedMsg,
        );
      }
    } else {
      this.displayPopUpComponent.showPopUp(this.stringConstantService.selctDoc);
    }
  }

  onDOCSelection(base64Data: string, fileName: string, extension: string) {
    this.statusTrId = fileName;
    this.documentData = {
      base64: base64Data,
      fileName: this.loanObj?.policy?.policyNumber + "_BKST_01." + extension,
      ext: extension,
    };
    console.log(this.documentData, "this.documentData");
  }

  onProceed() {
    this.loanService.saveData({
      bankDetails: {
        formValues: this.bankAccUpdateForm.getRawValue(),
        impsDetails: this.isImpsResponse,
        bankName: this.branchDetails.bn_NAME,
        isBAckAccountConfirmed: true,
        isImps: this.isImpsDetailsForm,
        isBankDocUpload: this.isImpsDetailsForm ? false : this.isUploadDocument,
        branchName: this.branchDetails.br_NAME,
        micrNo: this.branchDetails.MICR_CD,
        nameMismatchedPercent: this.isImpsDetailsForm
          ? this.nameMatchingScore
          : "",
        isValid: true,
      },
    });
    this.availLoanService
      .getSetLoanStatus("1", this.loanObj)
      .then((response) => {
        if (response == 0 || response == "0") {
          this.displayPopUpComponent.showPopUp(
            "Please try again",
            this.routerParameterService.redirectToPostLoginHome,
          );
        } else {
          //sanidhya campaign loan 20/11/25
          if (this.apiService.FromCampaign) {
            this.router.navigate(["/campaign/policy-loan/witness-details"]); // Added by Sanidhya
          } else {
            this.router.navigate(["/post/policy-loan/witness-details"]);
          }
        }
      });
  }

  proceedWithExistingBank = () => {
    this.bankAccUpdateForm.disable();
    this.bankAccUpdateForm.controls['bankDocType'].enable();
    this.isUploadDocument = true;
    this.isAccountAvailale = false;
  };
  resetForm = () => {
    this.isShowBankConfirmation = false;
    this.isEditable = false;
    this.bankAccUpdateForm.reset();
    this.isImpsDetailsForm = false;
    this.isUploadDocument = false;
    this.isAccountAvailale = false;
    this.isImpsResponse = "";
    this.documentData = {
      base64: "",
      fileName: "",
      ext: "",
    };
    this.bankAccUpdateForm.enable();

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  onBack() {
    //sanidhya campaign loan 20/11/25
    if (this.apiService.FromCampaign) {
      this.router.navigate(["/campaign/policy-loan"]); //Added by Sanidhya
    } else {
      this.router.navigate(["/post/policy-loan"]);
    }
  }

}
