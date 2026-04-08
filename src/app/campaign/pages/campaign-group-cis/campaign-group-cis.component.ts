import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PDFDocument, rgb } from 'pdf-lib';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { EncryptionService } from '../../../shared/services/encryption/encryption.service';
import { FileUploadService } from '../../../shared/services/file-upload-Service/file-upload.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { GroupCisService } from './group-cis.service';

@Component({
  selector: 'app-campaign-group-cis',
  standalone: false,
  templateUrl: './campaign-group-cis.component.html',
  styleUrl: './campaign-group-cis.component.scss',
})
export class CampaignGroupCisComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  constructor(
    public strConst: StringConstantService,
    // private documentListService: DocumentsListService,
    private pdfservice: PdfServiceService,
    private groupService: GroupCisService,
    private fileUploadService: FileUploadService,
    private validationService: ValidationService,
    private encryptDecryptService: EncryptionService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  public isDownloadable: boolean = false;
  ngOnInit(): void {
    this.route.queryParams.subscribe((params: any) => {
      const policy = params.policy;
      const empCode = params.empCode;

      if (policy && empCode) {
        this.groupCisForm.patchValue({
          masterPolicyNumber: policy,
          employeeCode: empCode,
        });

        this.groupCisForm.get('masterPolicyNumber')?.disable();
        this.groupCisForm.get('employeeCode')?.disable();
        this.isDownloadable = true;
      }
    });
  }

  isChecked = false;
  buttonDisabled = true;
  policyObj: { policyNumber: any; dob: any; loginType: string };

  policyDocBase64: any;
  consent: any;
  gCode: any;
  yesterday = new Date(Date.now() - 864e5);
  isLanguage: boolean = false;
  showLanguageDrpdwn: boolean = false;
  listOfLanguages: string[] = [
    'Select Language',
    'English',
    'Marathi',
    'Hindi',
    'Gujarati',
    'Oriya',
    'Tamil',
    'Telugu',
    'Malayalam',
    'Kannada',
    'Punjabi',
    'Bengali',
    'Assamese',
    'Manipuri',
    'Marwadi',
    'Mizo',
    'Naga',
  ];

  // selectedLang: string;
  selectedLang: string = 'English';
  public groupCisForm = new FormGroup({
    masterPolicyNumber: new FormControl('', Validators.required),
    employeeCode: new FormControl('', Validators.required),
    dob: new FormControl('', Validators.required),
  });

  validateMasterPolicyNo(e: any, maxlength: any) {
    let policy = e.target.value;
    if (policy?.length <= maxlength)
      return this.validationService.alphanumericOnly(e);
    else return policy.slice(0, maxlength);
  }

  validateEmpolyeeCode(e: any) {
    let policy = e.target.value;
    if (policy?.length <= 25) return policy.replace(/[^a-zA-Z0-9\/_-]/, '');
    else return policy.slice(0, 25);
  }

  onclickDownloadButton() {
    const formValue = this.groupCisForm.getRawValue();
    console.log(this.groupCisForm.valid);
    if (this.groupCisForm.valid) {
      const empcode = this.getEmpcode(formValue.employeeCode);
      const policyObj = {
        policyNumber: formValue.masterPolicyNumber + '_GCIS_' + empcode,
        dob: formValue.dob,
        policypipe:
          formValue.masterPolicyNumber +
          '_GCIS_' +
          empcode +
          (this.isDownloadable ? '_R' : ''),
      };

      this.groupService
        .getContactDeails(
          'PolicyData',
          formValue.masterPolicyNumber,
          formValue.dob,
          formValue.employeeCode,
        )
        .then((data: any) => {
          if (data.status != '0') {
            this.gCode = data.otherData.G_CODE;

            this.groupService
              .getPolicyDocDownload(policyObj, 'open', true, true)
              .then((result: any) => {
                if (result?.pdf64 && !this.isDownloadable) {
                  this.policyDocBase64 = result.pdf64;
                  this.groupService
                    .saveCIS(
                      formValue.masterPolicyNumber,
                      formValue.employeeCode,
                      this.gCode,
                    )
                    .then((response: any) => {
                      if (response == 1) {
                        this.pdfservice.downloadPDF(
                          result.pdf64,
                          `${policyObj.policyNumber}`,
                        );
                        this.consent = true;
                      } else if (response == 2) {
                        this.displayPopUpComponent.showPopUp(
                          'Consent Already Exist.',
                          this.redirectToParent(),
                        );
                      } else {
                        this.displayPopUpComponent.showPopUp(
                          this.strConst.serviceFailureMsg,
                        );
                      }
                    });
                } else {
                  this.pdfservice.downloadPDF(
                    result.pdf64,
                    `${policyObj.policyNumber}_R`,
                  );
                  // this.redirectToParent();
                  // this.displayPopUpComponent.showPopUp("CIS not available");
                }
              })
              .catch((err: any) => {
                this.displayPopUpComponent.showPopUp(err);
              });
          } else {
            this.displayPopUpComponent.showPopUp(
              'Please Check your Master Policy,Employee code,DOB',
            );
          }
        });
    } else {
      this.groupCisForm.markAllAsTouched();
    }
  }

  onCheckOfLanguage(event: any) {
    var isBoxChecked = event.target.checked;
    if (isBoxChecked) {
      this.showLanguageDrpdwn = true;
    } else {
      this.showLanguageDrpdwn = false;
    }
  }

  onSelectoflanguage(event: any) {
    const formValue = this.groupCisForm.getRawValue();
    const empcode = this.getEmpcode(formValue.employeeCode);

    const policyObj = {
      policyNumber: formValue.masterPolicyNumber + '_GCIS_' + empcode,
      dob: formValue.dob,
      policypipe: formValue.masterPolicyNumber + '_GCIS_' + empcode,
    };

    this.selectedLang = event.target.value;

    if (this.selectedLang === 'English') {
      this.groupService
        .getPolicyDocDownload(policyObj, 'open', true, true)
        .then((result: any) => {
          if (result?.pdf64) {
            this.policyDocBase64 = result.pdf64;
            this.groupService
              .saveCIS(
                formValue.masterPolicyNumber,
                formValue.employeeCode,
                this.gCode,
              )
              .then((response: any) => {
                if (response == 1) {
                  this.pdfservice.downloadPDF(
                    result.pdf64,
                    `${policyObj.policyNumber}`,
                  );
                  this.consent = true;
                  this.displayPopUpComponent.showPopUp(
                    `Your Customer Information Sheet in the preferred ${this.selectedLang} language has been downloaded successfully.`,
                  );
                } else if (response == 2) {
                  this.displayPopUpComponent.showPopUp(
                    'Consent Already Exist.',
                    this.redirectToParent(),
                  );
                } else {
                  this.displayPopUpComponent.showPopUp(
                    this.strConst.serviceFailureMsg,
                  );
                }
              });
          } else {
            this.displayPopUpComponent.showPopUp('CIS not available');
          }
        })
        .catch((err: any) => {
          this.displayPopUpComponent.showPopUp(err);
        });
    }
  }

  submit() {
    const formValue = this.groupCisForm.getRawValue();

    if (this.selectedLang && this.selectedLang !== 'Select Language') {
      const policyNo = this.showLanguageDrpdwn
        ? `${formValue.masterPolicyNumber}|${this.selectedLang}`
        : formValue.masterPolicyNumber;

      this.groupService
        .saveCisConcern(policyNo, formValue.employeeCode, this.gCode)
        .then((result) => {
          if (result == 1) {
            this.ModifyPDF(this.policyDocBase64).then((res) => {
              let empCode = this.getEmpcode(formValue.employeeCode);
              const fileName = `${formValue.masterPolicyNumber}_ACKGCIS_${empCode}.pdf`;

              this.fileUploadService
                .uploadFileSCGroups(
                  res,
                  fileName,
                  formValue.masterPolicyNumber,
                  empCode,
                )
                .then((response) => {
                  if (response == 1) {
                    this.displayPopUpComponent.showPopUp(
                      'Thank you for the interest shown in receiving the Customer Information Sheet in a Preferred Language.The documenet will be shared with you shortly',
                      this.redirectToParent(),
                    );
                  } else {
                    this.displayPopUpComponent.showPopUp(
                      'Failed to upload acknowledgement,try again.',
                      this.uploadAcknowledgeAgain(res, fileName),
                    );
                  }
                });
            });
          } else if (result == 2) {
            this.displayPopUpComponent.showPopUp('Consent Already Exist.');
          } else {
            this.displayPopUpComponent.showPopUp(
              this.strConst.serviceFailureMsg,
            );
          }
        });
    } else {
      this.displayPopUpComponent.showPopUp(
        'Please Select Language and then Submit.',
      );
    }
  }

  redirectToParent() {
    console.log('redirect');
    this.router.navigate(['/campaign/group-cis']);
    this.consent = false;
    this.isChecked = false;
    this.groupCisForm.get('employeeCode')?.reset();
    this.groupCisForm.get('masterPolicyNumber')?.reset();
    this.groupCisForm.get('dob')?.reset();
    this.groupCisForm.get('employeeCode')?.enable();
    this.groupCisForm.get('masterPolicyNumber')?.enable();
    this.isDownloadable = false;
  }

  uploadAcknowledgeAgain = (res: any, fileName: any) => {
    //try uploading file if it is failed
    const formValue = this.groupCisForm.getRawValue();

    this.fileUploadService
      .uploadFileSCGroups(
        res,
        fileName,
        // this.groupCisForm.value.masterPolicyNumber,
        formValue.masterPolicyNumber,
        this.getEmpcode(formValue.employeeCode),

        // this.getEmpcode(this.groupCisForm.value.employeeCode),
      )
      .then((response) => {
        if (response == 1)
          this.displayPopUpComponent.showPopUp(
            'We appreciate your time and Thank you for the acknowledgement',
            this.redirectToParent(),
          );
        else
          this.displayPopUpComponent.showPopUp(
            'Failed to upload acknowledgement,Try again.',
            () => this.uploadAcknowledgeAgain(res, fileName),
          );
      });
  };

  async ModifyPDF(pdfstr: string) {
    return new Promise<string>(async (resolve, reject) => {
      const pdfDoc = await PDFDocument.load(pdfstr);
      const pages = pdfDoc.getPageCount();

      if (pages) {
        const page = pdfDoc.getPage(pages - 1);
        const form = pdfDoc.getForm();

        let str = `I have read the Customer Information Sheet (CIS) and confirm having noted the details.`;
        let str2 = `Authenticated on ` + new Date().toLocaleString('en-IN'),
          alignment: 'right';
        page.drawText(str, {
          size: 10,
          x: 30,
          y: 50,
          color: rgb(0, 0, 0),
          lineHeight: 24,
        });
        page.drawText(str2, {
          size: 10,
          x: 200,
          y: 35,
          color: rgb(0, 0, 0),
          lineHeight: 24,
        });
      }
      // for (let index = 0; index < pages; index++) {
      //   try {
      //     const page = pdfDoc.getPage(index);
      //     let str = 'Authenticated via OTP shared for proposal no.' + " on " + new Date().toLocaleString("en-IN"), alignment: 'right';
      //     page.drawText(str, { size: 10, x: 30, y: 15, color: rgb(0.85, 0.6, 0.4) });
      //   } catch (error) {
      //     //console.log("PDF_MERGE error-->", error);
      //   }
      // }
      let modifyBase64 = await pdfDoc.saveAsBase64();
      //console.log(("pdfDoc" + modifyBase64));
      resolve(modifyBase64);
    });
  }

  onCheckboxChange() {
    this.isChecked = true;
    if (this.isChecked) {
      this.buttonDisabled = !this.buttonDisabled;
    }
  }

  getEmpcode(empCode: any) {
    return empCode.replaceAll(/[^a-zA-Z0-9]/g, '');
  }
}
