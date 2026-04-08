import { Component, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
import { PDFDocument, rgb } from 'pdf-lib';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { FileUploadService } from '../../../shared/services/file-upload-Service/file-upload.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { ProductCodeService } from '../../../shared/services/product-code/product-code.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { CampaignAbrRiderDocService } from './campaign-abr-rider-doc.service';

@Component({
  selector: 'app-campaign-abr-rider-doc',
  standalone: false,
  templateUrl: './campaign-abr-rider-doc.component.html',
  styleUrl: './campaign-abr-rider-doc.component.scss',
})
export class CampaignAbrRiderDocComponent {
 @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;

  isMobile = 'text';
  moment = moment;
  isChecked = false;
  buttonDisabled = true;
  policyObj: {
    policyNumber: any;
    dob: any;
    loginType: string;
  };
  gCode: any;
  paramPolicy: any;
  paramEmpCode: any;
  paramDob: any;
  showMobileField: boolean = false;
  DOB!: string;
  onCheckboxChange() {
    this.isChecked = true;
    if (this.isChecked) {
      this.buttonDisabled = !this.buttonDisabled;
    }
  }

  inputObj: any = {};
  dob = new FormControl('');
  isFormDisabled: boolean = false;
  policyNumber: any;
  userMobile: any;
  userEmail: any;
  isOTPSent: boolean = false;
  isOTPVerified: boolean = false;
  dobErrMsg: string = '';
  consent = false;
  policyDocBase64: any;
  proposalNumber: any;
  isLanguage: boolean = false;
  showLanguageDrpdwn: boolean = false;
  selectedLang: string = '';
  public isDownloadable: boolean = false;
  listOfLanguages: string[] = [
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
  ];
  // public groupCisForm = new FormGroup({
  //   policyNumber: new FormControl('', Validators.required),
  //   // employeeCode: new FormControl("", Validators.required),
  //   dob: new FormControl('', Validators.required),
  // });

  @ViewChild(PolicyInputWithDobComponent)
  policyInputDobComponent: PolicyInputWithDobComponent;

  constructor(
    public strConst: StringConstantService,
    private apiService: ApiServiceService,
    // private documentListService: DocumentsListService,
    private route: ActivatedRoute,
    private router: Router,
    // private customerInformationSheetService: CustomerInformationSheetService,
    private fileUploadService: FileUploadService,
    private pdfservice: PdfServiceService,
    private productCodeService: ProductCodeService,
    private CampaignAbrRiderDocSer: CampaignAbrRiderDocService,
    private validationService: ValidationService,
  ) {
    // super();
  }

  ngOnInit(): void {
    // Patch form...

    this.route.queryParams.subscribe((params: any) => {
      const policy = params['policy'];
      const empCode = params['empCode'];
      const dob = params['dob'];
      this.gCode = params['GCODE'];

      this.paramPolicy = policy;
      this.paramEmpCode = empCode;
      this.paramDob = dob;

      // if (policy) {
      //   this.groupCisForm.patchValue({
      //     policyNumber: policy,
      //     // employeeCode: empCode,
      //     dob: dob,
      //   });

      //   this.groupCisForm.get('policyNumber')?.disable();
      //   this.groupCisForm.get('employeeCode')?.disable();
      //   this.groupCisForm.get('dob')?.disable();
      //   this.isDownloadable = true;
      // }
    });
  }

  onInputDOB() {
    if (
      this.dob == undefined ||
      this.dob == null ||
      this.dob?.value!.trim() == '' ||
      moment().isSameOrBefore(this.dob.value)
    ) {
      this.dobErrMsg = moment().isSameOrBefore(this.dob.value)
        ? this.strConst.validDate
        : this.strConst.noDOBErr;
    } else {
      this.dobErrMsg = '';
    }
  }
  // get selected policy number if user has came from campaign page
  getDataFromRoute() {
    this.route.queryParams.subscribe((params: any) => {
      if (params.policyNo != undefined && params.policyNo != null) {
        let policyNumber = params.policyNo;
        if (
          policyNumber != '' &&
          policyNumber != undefined &&
          policyNumber !== null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
          this.isFormDisabled = true;
        }
      } else if (params.policyobj != undefined && params.policyobj != null) {
        let policyNumber = params.policyobj;

        if (
          policyNumber != '' &&
          policyNumber != undefined &&
          policyNumber != null
        ) {
          this.policyNumber = policyNumber; // policy number found in query params
          this.isFormDisabled = true;
          let inputData = {
            policyNumber: policyNumber,
          };
          this.CampaignAbrRiderDocSer.getPolicyDocDownload(
            inputData,
            // "campaign",
            false,
          );
        }
      }
    });
  }
  onCheckOfLanguage(event: any) {
    let isBoxChecked = event.target.checked;
    if (isBoxChecked) {
      this.showLanguageDrpdwn = true;
    } else {
      this.showLanguageDrpdwn = false;
    }
  }

  onSelectoflanguage(event: any) {
    this.policyObj.policyNumber = this.policyObj.policyNumber;
    this.selectedLang = event.target.value;
    if (this.selectedLang == 'English') {
      this.getDocDownload().then((response) => {
        if (response) {
          this.pdfservice.downloadPDF(
            this.policyDocBase64,
            `${this.policyObj.policyNumber}_RIDER`,
          );
          this.displayPopUpComponent.showPopUp(
            `Your Customer Information Sheet in the preferred ${this.selectedLang} language has been downloaded successfully.`,
          );
        } else {
          this.displayPopUpComponent.showPopUp('Document Not Found');
        }
      });
    } else {
    }
  }

  // get selected policy number if user has came from campaign page

  onclickDownloadButton() {
    // const formValues = this.groupCisForm.getRawValue(); // get disabled values too
    const formValues = this.PolicyInputWithDob.getData();
    console.log(formValues);
    if (formValues.policyNumber && formValues.dob) {
      const policyNumber = formValues.policyNumber;
      // console.lo
      // const dob = moment(formValues.dob, 'DD/MM/YYYY').format('YYYY-MM-DD');
      const dob = formValues.dob;
      
      this.apiService
        .getUserEmail('PolicyNo', policyNumber, 'open', dob)
        .then((result: any) => {
          this.policyObj = {
            policyNumber: policyNumber,
            dob: dob,
            loginType: 'open',
          };
          console.log(result);
          this.isOTPVerified = true;
          this.isOTPSent = false;
          this.getDocDownload().then((response) => {
            if (response) {
              this.CampaignAbrRiderDocSer.saveCIS(
                this.policyObj.policyNumber,
              ).then((response: any) => {
                if (response == 1) {
                  this.pdfservice.downloadPDF(
                    this.policyDocBase64,
                    `${this.policyObj.policyNumber}_RIDER`,
                  );
                  this.consent = true;
                } else if (response == 2) {
                  this.displayPopUpComponent.showPopUp(
                    'Consent Already Exist.',
                    this.reFresh,
                  );
                } else {
                  this.displayPopUpComponent.showPopUp(
                    this.strConst.serviceFailureMsg,
                  );
                }
              });
            } else {
              this.displayPopUpComponent.showPopUp('Data not found');
            }
          });
        });
    }
  }

  getDocDownload() {
    return new Promise((resolve, reject) => {
      this.CampaignAbrRiderDocSer.getPolicyDocDownload(
        this.policyObj,
        // this.openLoginType,
        true,
      )
        .then((result: any) => {
          if (result.pdf64 && typeof result.pdf64 !== 'undefined') {
            this.policyDocBase64 = result.pdf64;
            resolve(true);
          } else {
            resolve(false);
            throw Error('some error');
          }
        })
        .catch((err: any) => {
          this.displayPopUpComponent.showPopUp(err);
        });
    });
  }

  async ModifyPDF(pdfstr: string) {
    return new Promise<string>(async (resolve, reject) => {
      const pdfDoc = await PDFDocument.load(pdfstr);
      const pages = pdfDoc.getPageCount();

      if (pages) {
        const page = pdfDoc.getPage(pages - 1);
        const form = pdfDoc.getForm();

        let str = `I acknowledge the CIS and confirm of having it read and noted the details mentioned in Customer Information Sheet (CIS).`;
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
      let modifyBase64 = await pdfDoc.saveAsBase64();
      resolve(modifyBase64);
    });
  }

  validateMasterPolicyNo(e: any, maxlength: any) {
    let policy = e.target.value;
    if (policy?.length <= maxlength)
      return this.validationService.alphanumericOnly(e);
    else return policy.slice(0, maxlength);
  }

  submitOLD() {
    if (this.showLanguageDrpdwn && this.selectedLang == '') {
      this.displayPopUpComponent.showPopUp(
        'Please select your preferred language for CIS',
      );
      return;
    }
    let policyNo = this.showLanguageDrpdwn
      ? this.policyObj.policyNumber + '|' + this.selectedLang
      : this.policyObj.policyNumber;
    this.CampaignAbrRiderDocSer
      .saveCisConcern(policyNo)
      .then((result) => {
        if (result == 1) {
          if (this.policyDocBase64 !== undefined) {
            this.ModifyPDF(this.policyDocBase64).then((res) => {
              this.apiService
                .getUserEmail(
                  'PolicyData',
                  this.policyObj.policyNumber,
                  // this.preLoginType,
                  'pre',
                  this.policyObj.dob,
                )
                .then((data: any) => {
                  if (res) {
                    let fileName = `${data?.otherData?.POLICYPROPOSALNUMBER}_CIS_OTHERS_01.pdf`;
                    this.fileUploadService
                      .uploadFileSMRT(res, fileName, '', '')
                      .then((response) => {
                        if (response == 1)
                          this.displayPopUpComponent.showPopUp(
                            'We appreciate your time and Thank you for the acknowledgement',
                            this.reFresh,
                          );
                        else
                          this.displayPopUpComponent.showPopUp(
                            this.strConst.failedUploadDoc,
                            this.reFresh,
                          );
                      });
                  }
                });
            });
          } else {
            this.displayPopUpComponent.showPopUp(
              this.strConst.serviceFailureMsg,
              this.reFresh,
            );
          }
        } else if (result == 2) {
          this.displayPopUpComponent.showPopUp(
            'Consent Already Exist.',
            this.reFresh,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.strConst.serviceFailureMsg,
            this.reFresh,
          );
        }
      });
  }
  reFresh = () => {
    this.inputObj = {};
    this.router.navigate(['/campaign/abr-rider-doc']);
    this.isFormDisabled = false;
    this.isOTPSent = false;
    this.isOTPVerified = false;
    this.dobErrMsg = '';
    this.consent = false;
    this.policyDocBase64 = '';
    this.policyInputDobComponent.clearData();
  };

  submit() {
    const formValue = this.PolicyInputWithDob.getData();
    if (this.selectedLang != 'Select Language') {
      var policyNo = this.showLanguageDrpdwn
        ? this.paramPolicy + '|' + this.selectedLang
        : this.paramPolicy;
      this.CampaignAbrRiderDocSer.saveCIS(policyNo).then((result) => {
        if (result == 1) {
          this.ModifyPDF(this.policyDocBase64).then((res) => {
            if (res) {
              const fileName = `${formValue.policyNumber}_RIDER_.pdf`;
              this.fileUploadService
                .uploadFileSMRT(res, fileName, '', '')
                .then((response) => {
                  if (response == 1)
                    this.displayPopUpComponent.showPopUp(
                      'We appreciate your time and Thank you for the acknowledgement',
                      this.reFresh,
                    );
                  else
                    this.displayPopUpComponent.showPopUp(
                      'Failed to upload acknowledgement,try again.',
                      this.reFresh,
                    );
                });
            }
          });
        } else if (result == 2) {
          this.displayPopUpComponent.showPopUp(
            'Consent Already Exist.',
            this.reFresh,
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.strConst.serviceFailureMsg,
            this.reFresh,
          );
        }
      });
    } else {
      this.displayPopUpComponent.showPopUp(
        'Please Select Language and then Submit.',
      );
    }
  }
}
