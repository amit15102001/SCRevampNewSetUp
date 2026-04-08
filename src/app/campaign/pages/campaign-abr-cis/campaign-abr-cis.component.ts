import { Component, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import moment from 'moment';
import { PDFDocument, rgb } from 'pdf-lib';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { PolicyInputWithDobComponent } from '../../../shared/global-component/policy-input-with-dob/policy-input-with-dob.component';
import { ApiServiceService } from '../../../shared/services/api-service/api-service.service';
import { FileUploadService } from '../../../shared/services/file-upload-Service/file-upload.service';
import { PdfServiceService } from '../../../shared/services/pdf-service/pdf-service.service';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { CampaignAbrCisService } from './campaign-abr-cis.service';

@Component({
  selector: 'app-campaign-abr-cis',
  standalone: false,
  templateUrl: './campaign-abr-cis.component.html',
  styleUrl: './campaign-abr-cis.component.scss',
})
export class CampaignAbrCisComponent {
 @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  paramPolicy: any;
  paramEmpCode: any;
  paramDob: any;
  DOB!: string;
  constructor(
    public strConst: StringConstantService,
    // private documentListService: DocumentsListService,
    private pdfservice: PdfServiceService,
    // private groupService: GroupCisService,
    private fileUploadService: FileUploadService,
    private validationService: ValidationService,
    private router: Router,
    private route: ActivatedRoute,
    private campaignService: CampaignAbrCisService,
    private apiService: ApiServiceService,
    // private customerInformationSheetService: CustomerInformationSheetServiceService,
  ) {}
  public isDownloadable: boolean = false;
  moment = moment;
  showMobileField: boolean = false;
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

  onclickDownloadButton() {
  
    const formValue = this.PolicyInputWithDob.getData();
    console.log(formValue);
    // console.log(this.groupCisForm.valid);

    if (formValue.policyNumber && formValue.dob) {
      // const empcode = this.getEmpcode(formValue.employeeCode);
      const formattedDob = moment(formValue.dob, 'DD/MM/YYYY').format(
        'YYYY-MM-DD',
      );

      const policyObj = {
        policyNumber: formValue.policyNumber,
        // policyNumber: '3F793476408', ///sss
        dob: moment(formValue.dob).format('YYYY-MM-DD'),
        policypipe: formValue.policyNumber + '_CIS_RIDER',
        policyNumberd: formValue.policyNumber + '_CIS_RIDER',
        // policyNumberd: '3F793476408' + "_GCIS_" + empcode,  ///sss
      };
      this.apiService
        .getUserEmail('PolicyNo', policyObj.policyNumber, 'open', formattedDob)
        .then((result: any) => {
          // if (result?.data != undefined || result?.data != null) {
          this.campaignService
            .getPolicyDocDownload(policyObj, 'open', true, true)
            .then((result: any) => {
              if (result?.pdf64) {
                // this.policyDocBase64 = result.pdf64;
                // this.pdfservice.downloadPDF(
                //   result.pdf64,
                //   `${policyObj.policyNumberd}`,
                // );

                this.campaignService
                  .saveCIS(policyObj.policyNumber)
                  .then((response: any) => {
                    if (response == 1) {
                      this.consent = true;
                      this.policyDocBase64 = result.pdf64;
                      this.pdfservice.downloadPDF(
                        result.pdf64,
                        `${policyObj.policyNumberd}`,
                      );
                      // this.consent = true;
                    } else if (response == 2) {
                      this.displayPopUpComponent.showPopUp(
                        'Consent Already Exist.',
                        this.redirectToParent,
                      );
                    } else {
                      this.displayPopUpComponent.showPopUp(
                        this.strConst.serviceFailureMsg,
                      );
                    }
                  });
              } else {
                this.displayPopUpComponent.showPopUp(
                  'Data not found',
                  this.redirectToParent(),
                );
              }
            })
            .catch((err: any) => {
              this.displayPopUpComponent.showPopUp(err);
            });
          // }
          // else if (result?.status == 0) {
          //   this.displayPopUpComponent.showPopUp("Data not found.");
          // }
        });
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
    // const formValue = this.groupCisForm.getRawValue();
    // const empcode = this.getEmpcode(formValue.employeeCode);
    
    const formValue = this.PolicyInputWithDob.getData();;
    console.log(formValue);
    const policyObj = {
      policyNumber: formValue.policyNumber + '_CIS_RIDER',
      dob: formValue.dob,
      policypipe: formValue.policyNumber + '_CIS_RIDER',
    };

    var policyNo = this.showLanguageDrpdwn
      ? this.paramPolicy + '|' + this.selectedLang
      : this.paramPolicy;

    this.selectedLang = event.target.value;

    if (this.selectedLang === 'English') {
      this.campaignService
        .getPolicyDocDownload(policyObj, 'open', true, true)
        .then((result: any) => {
          if (result?.pdf64) {
            this.policyDocBase64 = result.pdf64;
            this.campaignService
              .saveCisConcern(policyNo)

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
              `${policyObj.policyNumber}`,
            );
            this.displayPopUpComponent.showPopUp('CIS not available');
          }
        })
        .catch((err: any) => {
          this.displayPopUpComponent.showPopUp(err);
        });
    }
  }

  redirectToParent() {
    console.log('redirect');
    this.router.navigate(['/campaign/abr-cis']);
    this.consent = false;
    this.isChecked = false;
    this.isDownloadable = false;
  }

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

  uploadAcknowledgeAgain = (res: any, fileName: any) => {
    //try uploading file if it is failed
    // const formValue = this.groupCisForm.getRawValue();
    const inputData = this.PolicyInputWithDob.getData();
    console.log(inputData);
    const formValue = inputData;
    console.log(formValue);
    this.fileUploadService
      .uploadFileSCGroups(
        res,
        fileName,
        // this.groupCisForm.value.masterPolicyNumber,
        formValue.policyNumber,
        this.getEmpcode(this.paramEmpCode),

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

  submit() {
    const inputData = this.PolicyInputWithDob.getData();
    console.log(inputData);
    const formValue = inputData;
    console.log(formValue);
    // const formValue = this.groupCisForm.getRawValue();
    if (this.selectedLang != 'Select Language') {
      var policyNo = this.showLanguageDrpdwn
        ? this.paramPolicy + '|' + this.selectedLang
        : this.paramPolicy;
      this.campaignService.saveCIS(policyNo).then((result) => {
        if (result == 1) {
          this.ModifyPDF(this.policyDocBase64).then((res) => {
            // this.pdfservice.downloadPDF(res, "pdfchanged")
            if (res) {
              const fileName = `${formValue.policyNumber}_CIS_RIDER_.pdf`;
              this.fileUploadService
                .uploadFileSMRT(res, fileName, '', '')
                .then((response) => {
                  if (response == 1)
                    this.displayPopUpComponent.showPopUp(
                      'We appreciate your time and Thank you for the acknowledgement',
                      this.redirectToParent(),
                    );
                  else
                    this.displayPopUpComponent.showPopUp(
                      'Failed to upload acknowledgement,try again.',
                      this.redirectToParent(),
                    );
                });
            }
          });
        } else if (result == 2) {
          this.displayPopUpComponent.showPopUp(
            'Consent Already Exist.',
            this.redirectToParent(),
          );
        } else {
          this.displayPopUpComponent.showPopUp(
            this.strConst.serviceFailureMsg,
            this.redirectToParent(),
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
