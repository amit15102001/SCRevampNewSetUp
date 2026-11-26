import {
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  Output,
  PLATFORM_ID,
  QueryList,
  ViewChild,
  ViewChildren,
  signal,
  Signal,
  effect,
  SimpleChanges,
} from "@angular/core";
import {
  FormGroup,
  FormControl,
  Validators,
  NgControl,
  AbstractControl,
} from "@angular/forms";
import { DghData } from "../dgh-data";
import { StringConstantService } from "../../../../app-string/string-constant.service";
import { ProductCodeService } from "../../../../services/product-code/product-code.service";
import moment from "moment";
import { ApiServiceService } from "../../../../services/api-service/api-service.service";
import { OnlineRevivalDeclarationService } from "../online-revival-declaration.service";
import { DisplayPopUpComponent } from "../../../../global-component/display-pop-up/display-pop-up.component";
import { ValidationService } from "../../../../services/validation-Service/validation.service";
import { BankBranchDetails } from "../../../../services/ifsc-code-details/bankbranch-details";
import { IfscCodeDetailsService } from "../../../../services/ifsc-code-details/ifsc-code-details.service";
import { isPlatformBrowser } from "@angular/common";
import * as faceapi from "face-api.js";
import { FaceExpressions } from 'face-api.js';
import { FileUploadService } from "../../../../services/file-upload-Service/file-upload.service";
import { Router } from '@angular/router';
import { BankAccountService } from "../../../../services/bank-account/bank-account.service";
import { FileProcessingService } from "../../../../services/file-processing/file-processing.service";
import { ENDPOINTS } from "../../../../utils/endpoints";
import { CryptoService } from "../../../../services/cypto-service/crypto.service";
import { environment } from "../../../../../../environments/environment";
@Component({
  selector: 'app-dgh-form',
  standalone: false,
  templateUrl: './dgh-form.component.html',
  styleUrl: './dgh-form.component.scss',
})
export class DghFormComponent {
  @Input() policyNo: any;
  @Input() selectedPolicy!: any;       // used for UI header
  @ViewChild('video', { static: false })
  video!: ElementRef<HTMLVideoElement>;
@ViewChild('fileInput') fileInput!: ElementRef;
  @ViewChild('canvas', { static: false })
  canvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('otpPopup') otpPopup!: any;
  @Output() dghSubmit = new EventEmitter<any>();
  @Input() showHumsfurForm: boolean = false;
  @ViewChild('declarationSection')
  declarationSection!: ElementRef;
   @Input() mobileDOB: any;
  policyNumber: any;
  loginType = 'post'
  proposalNo: any;
  startCamer = false;
  photoCaptured = false;
  lifeAssuredPhoto: string | undefined;
  showPhotoError = false;
  isOtpValidated = false;

  videoInput: any;
  stream: MediaStream | undefined;
  faceDetectionInterval: any;
  uploadedDocuments: any[] = [];
  isDisabled = true;
  expressions: any[] = [];
  resizedDetections: any;
  displaySize: any = { width: 225, height: 300 };

  isPhotoUploaded = false;
  showgenerateOTPbutton: boolean = false;
  showNriSection = false;
  isImpsVerified = false;
  showDocumentUpload = false;
  canGenerateOtp = false;
isExpanded = false;
bankDocStatus = '';
documentData = {
  base64: '',
  fileName: '',
  ext: '',
};
isBankDocumentUploaded = false;
fileUploadMobile:any;
customerIDupdt:any
HolderDOBupdt:any



  // isDevMock = true; 


  constructor(

    private stringsService: StringConstantService,
    private productCodeService: ProductCodeService,
    private apiService: ApiServiceService,
    private declarationService: OnlineRevivalDeclarationService,
    public validationService: ValidationService,
    public ifscService: IfscCodeDetailsService,
    private uploadFileService: FileUploadService,
     private fileProcessService: FileProcessingService,
    private router: Router,
    public bankAccountService: BankAccountService,
    private cs: CryptoService,
    @Inject(PLATFORM_ID) private _platform: Object,

  ) {

  }

  @Input() isLifeAssured: any;
  @Output() showHumsafar = new EventEmitter();
  @ViewChild(DisplayPopUpComponent) displayPopUpComponent!: DisplayPopUpComponent;
  dghData: DghData = new DghData();
  residenceCountryList: any;
  imps: boolean = false;

  email: any;
  mobile: any;
  ngOnChanges(changes: SimpleChanges) {
    
    if (changes['policyNo'] && changes['policyNo'].currentValue) {
      this.policyNumber = changes['policyNo'].currentValue;

      console.log('Policy in : ngOnChanges', this.policyNumber);

      this.getPolicyDetails(this.policyNumber);
      
      this.dghFormControl.inputProposalNumber.setValue(this.policyNumber);
    }
  }

  public dghForm = new FormGroup({
    inputProposalNumber: new FormControl("", [
      Validators.required,
      Validators.minLength(11),
    ]),
    name: new FormControl("", Validators.required),
    dob: new FormControl("", Validators.required),
    age: new FormControl("", Validators.required),
    gender: new FormControl("", Validators.required),
    occupation: new FormControl("", Validators.required),
    residenceStatus: new FormControl("", Validators.required),
    residenceCountry: new FormControl("", Validators.required),
    countryCode: new FormControl("", Validators.required),
    // mobileNo: new FormControl("", [Validators.required, Validators.min(10)]),
    mobileNo: new FormControl(
      "",
      [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]
    ),
    emailId: new FormControl(""),
    // height: new FormControl("", [Validators.required, Validators.min(132)]),
    // weight: new FormControl("", Validators.required),
    height: new FormControl("", [
      Validators.required,
      Validators.pattern(/^[0-9]+$/),
      Validators.min(132)
    ]),

    weight: new FormControl("", [
      Validators.required,
      Validators.pattern(/^[0-9]+$/)
    ]),

    cb_Good_health: new FormControl("Yes"),
    healthStatus: new FormControl(""),
    cb_Weight_Increase: new FormControl("No"),
    weightLossDetails: new FormControl(""),
    cb_Suffer_Illness: new FormControl("No"),
    illnessDetails: new FormControl(""),
    cb_Undergo_Surgery: new FormControl("No"),
    undergoSurgeryDetails: new FormControl(""),
    cb_Major_Investigation: new FormControl("No"),
    examinationDetails: new FormControl(""),
    cb_Multiple_Disease: new FormControl("No"),
    multipleDiseaseDetails: new FormControl(""),
    cb_Question5: new FormControl("No"),
    question5Details: new FormControl(""),
    cb_Question6: new FormControl("No"),
    question6Details: new FormControl(""),
    cb_Question7: new FormControl("No"),
    question7Details: new FormControl(""),
    cb_Question8A: new FormControl("No"),
    question8ADetails: new FormControl(""),
    question8BDetails: new FormControl(""),
    cb_Question8B: new FormControl("No"),
    cb_Question8C: new FormControl("No"),
    question8CDetails: new FormControl(""),
    cb_Question9: new FormControl("No"),
    question9Details: new FormControl(""),
    cb_Tobacco: new FormControl("No"),
    tobaccoPerDay: new FormControl(""),
    tobaccoYearsUsed: new FormControl(""),
    cb_Alcohol: new FormControl("No"),
    alcoholKind: new FormControl(""),



    alcoholYearsUsed: new FormControl(""),
    alcoholQuantity: new FormControl(""),
    cb_Narcotics: new FormControl("No"),
    drugType: new FormControl(""),
    drugsUsedYears: new FormControl(""),
    cb_Quit_Consumption: new FormControl("No"),
    consumptionQuitDetails: new FormControl(""),
    cb_pregnant: new FormControl("No"),
    pregnancyMonth: new FormControl(),
    cb_GynacProblem: new FormControl("No"),
    gynacProblemDetails: new FormControl(""),
    nri_nationality: new FormControl(""),
    nri_currentResidence: new FormControl(""),
    nri_residence_country_duration: new FormControl("No"),
    nri_residence_country_year: new FormControl(""),
    nri_residence_country_month: new FormControl(""),
    nri_currentResidence_addrss: new FormControl(""),
    dob1: new FormControl(""),
    dob4: new FormControl(""),
    nri_abroad_purpose: new FormControl(""),
    nri_Question7: new FormControl("No"),
    nri_employer_addrss: new FormControl(""),
    nri_employment_details: new FormControl(""),
    nri_Question10: new FormControl("No"),
    prominentPublicFunctions: new FormControl("SP"),
    nri_business_details: new FormControl(""),
    nri_mmonthly_income: new FormControl(""),
    nri_Question13: new FormControl("No"),
    nri_studyDetails: new FormControl(""),
    nri_Question14: new FormControl("No"),
    dob2: new FormControl(""),
    nri_Question15: new FormControl("No"),
    dob3: new FormControl(""),
    nri_Question16: new FormControl("No"),
    proposer_dob: new FormControl(""),
    nri_passport_no: new FormControl(""),
    txtdateDDMMYY: new FormControl(""),
    nri_placeOfIssue: new FormControl(""),
    propDOBId: new FormControl(""),
    nri_Question18: new FormControl("No"),
    bankAccType: new FormControl("RIA"),
    bankAccountNo: new FormControl("", [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(18),
      this.validateBankAccNo.bind(this),
    ]),

    ifscCode: new FormControl("", [
      Validators.required,
      this.validateIfscInputs.bind(this),
    ]),
    nri_bankName: new FormControl(""),
    nri_bankBranchName: new FormControl(""),
    premiumPayingType: new FormControl("Yes"),
    tested_positive: new FormControl("No"),
    test_details: new FormControl(""),
    is_hospitalised: new FormControl("No"),
    did_suffered: new FormControl("No"),
    // cb_Disclaimer: new FormControl(false),
    cb_Disclaimer: new FormControl(false, Validators.requiredTrue),

    bankDocType: new FormControl(""),
  });
  validateBankAccNo(control: AbstractControl) {
    if (
      control.value == undefined ||
      control.value == "" ||
      !control.value.toString().match(this.stringsService.positive_number_regex)
    ) {
      return { accErr: `Please enter valid account no.` };
    } else if (control.value.length < 5) {
      return { accErr: `Please enter valid account no.` };
    } else if (this.validationService.checkSameDigits(control.value)) {
      return { accErr: `Please enter valid account no` };
    } else return null;
  }
  validateIfscInputs(control: AbstractControl) {
    if (control.value.length != 11)
      return { invalidIfsc: "Please enter valid ifsc" };
    return null;
  }
  dataFromImps: any = {
    isdataavailable: false,
  };
  async ngOnInit() {
    
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as any;

    if (state?.policyNo) {
      
      this.policyNumber = state.policyNo;
      this.selectedPolicy = state.selectedPolicy;

      console.log('Policy received in state:', this.policyNumber);

      this.getPolicyDetails(this.policyNumber);
      this.dghFormControl.inputProposalNumber.setValue(this.policyNumber);
    }
    if (isPlatformBrowser(this._platform)) {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri('assets/models'),
        faceapi.nets.faceExpressionNet.loadFromUri('assets/models')
      ]);
    }

    
  this.dghForm.get('cb_Good_health')?.valueChanges.subscribe(value => {
    const healthCtrl = this.dghForm.get('healthStatus');

    if (value === 'No') {
      healthCtrl?.setValidators([Validators.required]);
    } else {
      healthCtrl?.clearValidators();
      healthCtrl?.setValue('');
    }

    healthCtrl?.updateValueAndValidity();
  });

   // Q1
  // this.applyYesNoRequired('cb_Good_health', 'healthStatus');

  // Q2
  this.applyYesNoRequired('cb_Weight_Increase', 'weightLossDetails');

  // Q3a
  this.applyYesNoRequired('cb_Suffer_Illness', 'illnessDetails');

  // Q3b
  this.applyYesNoRequired('cb_Undergo_Surgery', 'undergoSurgeryDetails');

  // Q3c
  this.applyYesNoRequired('cb_Major_Investigation', 'examinationDetails');

  // Q4
  this.applyYesNoRequired('cb_Multiple_Disease', 'multipleDiseaseDetails');

  // Q5
  this.applyYesNoRequired('cb_Question5', 'question5Details');

  // Q6
  this.applyYesNoRequired('cb_Question6', 'question6Details');

  // Q7
  this.applyYesNoRequired('cb_Question7', 'question7Details');

  // Q8a
  this.applyYesNoRequired('cb_Question8A', 'question8ADetails');

  // Q8b
  this.applyYesNoRequired('cb_Question8B', 'question8BDetails');

  // Q8c
  this.applyYesNoRequired('cb_Question8C', 'question8CDetails');

  // Q9
  this.applyYesNoRequired('cb_Question9', 'question9Details');

  // Tobacco
  this.applyYesNoRequired('cb_Tobacco', 'tobaccoPerDay');
  this.applyYesNoRequired('cb_Tobacco', 'tobaccoYearsUsed');

  // Alcohol
  this.applyYesNoRequired('cb_Alcohol', 'alcoholKind');
  this.applyYesNoRequired('cb_Alcohol', 'alcoholYearsUsed');
  this.applyYesNoRequired('cb_Alcohol', 'alcoholQuantity');

  // Narcotics
  this.applyYesNoRequired('cb_Narcotics', 'drugType');
  this.applyYesNoRequired('cb_Narcotics', 'drugsUsedYears');

  // Quit Consumption
  this.applyYesNoRequired('cb_Quit_Consumption', 'consumptionQuitDetails');
  this.applyYesNoRequired('tested_positive', 'test_details');
  // ---------- NRI CONDITIONAL QUESTIONS ----------

this.applyYesNoRequired(
  'nri_residence_country_duration',
  'dob1'
);
this.applyYesNoRequired(
  'nri_residence_country_duration',
  'dob4'
);

this.applyYesNoRequired(
  'nri_Question10',
  'prominentPublicFunctions'
);

this.applyYesNoRequired(
  'nri_Question13',
  'nri_studyDetails'
);

this.applyYesNoRequired(
  'nri_Question14',
  'dob2'
);

this.applyYesNoRequired(
  'nri_Question15',
  'dob3'
);

this.applyYesNoRequired(
  'nri_Question16',
  'proposer_dob'
);
this.applyYesNoRequired('cb_GynacProblem', 'gynacProblemDetails');
this.applyYesNoRequired('cb_pregnant', 'pregnancyMonth');



   
    this.dghForm.get('gender')?.valueChanges.subscribe(gender => {
      if (gender === 'male') {
        // Reset female-only fields
        this.dghForm.patchValue({
          cb_pregnant: 'No',
          pregnancyMonth: '',
          cb_GynacProblem: 'No',
          gynacProblemDetails: ''
        });

        // Clear validators
        this.dghForm.get('pregnancyMonth')?.clearValidators();
        this.dghForm.get('gynacProblemDetails')?.clearValidators();

        this.dghForm.get('pregnancyMonth')?.updateValueAndValidity();
        this.dghForm.get('gynacProblemDetails')?.updateValueAndValidity();
      }
    });

    // this.policyNumber = sessionStorage.getItem('loginBy');
    // comment
    this.policyNumber = sessionStorage.getItem('policyNumber') ?? this.policyNumber;  
    
    console.log('the policy from session is', this.policyNumber)
    
    this.getPolicyDetails(this.policyNumber);
    this.dghFormControl.inputProposalNumber.setValue(this.policyNumber);
    this.dghFormControl.countryCode.setValue('+91');
    //  Default to Resident Indian
    this.dghFormControl.residenceStatus.setValue('RI', { emitEvent: false });
    this.showNriSection = false;

    // India only
    this.attachCountries(false);
    this.dghFormControl.residenceCountry.clearValidators();
    this.dghFormControl.residenceCountry.setValue('297');
    this.dghFormControl.residenceCountry.updateValueAndValidity();

    this.dghForm.get('residenceStatus')?.valueChanges.subscribe(status => {
      this.showNriSection = status === 'NRI';
        const nriRequiredFields = [
    'nri_nationality',
    'nri_currentResidence',
    'nri_currentResidence_addrss',
    'nri_abroad_purpose',
    'nri_employer_addrss',
    'nri_employment_details',
    'nri_business_details',
    'nri_mmonthly_income',
    'nri_passport_no',
    'nri_placeOfIssue',
    'txtdateDDMMYY',
    'propDOBId'
  ];
      if (status === 'RI') {
        this.showNriSection = false;
        // RI → India only
        this.attachCountries(false);
        this.dghFormControl.residenceCountry.clearValidators();
        this.dghFormControl.residenceCountry.setValue('297');
            nriRequiredFields.forEach(field => {
      const ctrl = this.dghForm.get(field);
      ctrl?.clearValidators();
      ctrl?.setValue('');
      ctrl?.markAsPristine();
      ctrl?.markAsUntouched();
      ctrl?.updateValueAndValidity();
    });
      } else {
        this.showNriSection = true;
          //  APPLY REQUIRED + SHOW ERRORS
    nriRequiredFields.forEach(field => {
      const ctrl = this.dghForm.get(field);
      ctrl?.setValidators([Validators.required]);
      ctrl?.markAsTouched();
      ctrl?.markAsDirty();
      ctrl?.updateValueAndValidity();
    });
        // NRI → All countries
        this.attachCountries(true);
        this.dghFormControl.residenceCountry.setValidators(Validators.required);
        this.dghFormControl.residenceCountry.setValue('');
      }

      this.dghFormControl.residenceCountry.updateValueAndValidity();
    });

  }
  branchDetails?: BankBranchDetails;
  validateIfsc() {
    if (this.dghForm.controls.ifscCode.value?.length == 11) {
      this.branchDetails = new BankBranchDetails();
      this.ifscService
        .getIFSCCodeDetailsGlobal(this.dghForm.value.ifscCode)
        .then((ifscResponse: any) => {
          if (ifscResponse == "" || ifscResponse == 0)
            // this.popupMsg.emit(this.stringsService.enteredValidIFSCCode);
            this.displayPopUpComponent.showPopUp(this.stringsService.enteredValidIFSCCode);
          if (!ifscResponse?.isIFSCValid) {
            // this.popupMsg.emit(this.stringsService.enteredValidIFSCCode);
            this.displayPopUpComponent.showPopUp(this.stringsService.enteredValidIFSCCode);
          } else {
            this.branchDetails = ifscResponse;
          }
        });
    }
  }

  get dghFormControl() {
    return this.dghForm.controls;
  }

  get canEnableSubmit(): boolean {
    // Normal policies → keep old behaviour
    if (!this.showHumsfurForm) {
      return true;
    }

    // HUMSAFAR
    // Life Assured 1 → keep old behaviour
    if (this.isLifeAssured) {
      return true;
    }

    // HUMSAFAR + SPOUSE → STRICT validation
    return (
      this.dghForm.valid &&
      !!this.dghFormControl.cb_Disclaimer.value &&
      !!this.lifeAssuredPhoto &&
      this.isPhotoUploaded &&
      this.isOtpValidated
    );
  }

  attachCountriesORIGINAL(isResidentIndividual: any) {
    this.dghFormControl.residenceCountry.setValue("");
    let filteredCountries = [];
    if (isResidentIndividual) {
      filteredCountries = this.dghData.countryList;
    } else {
      filteredCountries = this.dghData.countryList.filter(function (obj) {
        return obj.value == 297;
      });
    }

    let sortedCountries = this.getSortedCountries(filteredCountries, "title");
    this.residenceCountryList = [];
    for (let i = 0; i < sortedCountries.length; i++) {
      this.residenceCountryList.push(sortedCountries[i]);
    }
  }
  attachCountries(isResidentIndividual: boolean) {
    let filteredCountries = [];

    if (isResidentIndividual) {
      filteredCountries = this.dghData.countryList;
      this.dghFormControl.residenceCountry.setValue(""); // NRI → user selects
    } else {
      filteredCountries = this.dghData.countryList.filter(
        obj => obj.value == 297
      );
      this.dghFormControl.residenceCountry.setValue('297'); // RI → auto India
    }

    this.residenceCountryList = this.getSortedCountries(
      filteredCountries,
      "title"
    );
  }


  getSortedCountries(list: any, key: any) {
    list.sort(function (a: any, b: any) {
      if (a[key] < b[key]) {
        return -1;
      }
      if (a[key] > b[key]) {
        return 1;
      }
      return 0;
    });
    return list;
  }

  async getPolicyDetails(policy: any) {
    
    if (this.productCodeService.getProductCode(policy) == "1W")
      this.showHumsafar.emit({
        policy: policy,
        imps: this.imps,
        impDetails: this.dataFromImps,
      });
    let disableInput = () => {
      this.dghFormControl.name.value != ""
        ? this.dghFormControl.name.disable()
        : "";
      this.dghFormControl.age.value != ""
        ? this.dghFormControl.age.disable()
        : "";
      this.dghFormControl.dob.value != ""
        ? this.dghFormControl.dob.disable()
        : "";
      this.dghFormControl.gender.value != ""
        ? this.dghFormControl.gender.disable()
        : "";
      // this.dghFormControl.mobileNo.value != ""
      //   ? this.dghFormControl.mobileNo.disable()
      //   : "";
      
    };
    const result: any = await this.apiService.getUserEmailUpdt(
      "PolicyData",
      this.policyNumber,
      this.loginType,
    );
    
    this.proposalNo = result?.otherData.POLICYPROPOSALNUMBER;
    this.customerIDupdt = result?.otherData.HOLDERID;
    this.HolderDOBupdt = result?.otherData.HOLDERPERSONDOB;


    const loginType = this.apiService.fromCampaign ? 'pre' : this.loginType;
    this.declarationService
      // .getPolicyDetails(policy, loginType)
      this.declarationService
      .getPolicyDetails(
        policy,
        loginType,
        this.mobileDOB?.dob,
        this.mobileDOB?.mobile,
      )
      .then((response: any) => {
        
        if (response?.NewDataSet != undefined) {
          response = Array.isArray(response?.NewDataSet?.Table)
            ? response?.NewDataSet?.Table[0]
            : response?.NewDataSet?.Table;
          if (this.isLifeAssured) {
            
            if (this.productCodeService.getProductCode(policy) == "1W") {
              
              this.dghFormControl.name.setValue(
                response?.NAME ? response?.NAME : "",
              );
              console.log('dob 1 is ', response?.HOLDERPERSONDOB)
              console.log(moment(response?.HOLDERPERSONDOB, "DD-MM-YYYY").format(
                "YYYY-MM-DD",
              ))
              
              this.dghFormControl.dob.setValue(
                response?.HOLDERPERSONDOB
                  ? moment(response?.HOLDERPERSONDOB, "DD-MM-YYYY").format(
                    "YYYY-MM-DD",
                  )
                  : "",
              );

              this.dghFormControl.age.setValue(
                response?.AGE ? response?.AGE : "",
              );
              this.dghFormControl.gender.setValue(
                response?.GENDER
                  ? response?.GENDER.toString().toLowerCase()
                  : "",
              );
            }
            else {
              
              this.dghFormControl.name.setValue(
                response?.LIFEASSUREDNAME ? response?.LIFEASSUREDNAME : "",
              );
              console.log('dob 1 is ', response?.HOLDERPERSONDOB)
              console.log(moment(response?.HOLDERPERSONDOB, "DD-MM-YYYY").format(
                "YYYY-MM-DD",
              ))
              
              this.dghFormControl.dob.setValue(
                response?.LIFEASSUREDDOB
                  ? moment(response?.LIFEASSUREDDOB, "DD-MM-YYYY").format(
                    "YYYY-MM-DD",
                  )
                  : "",
              );
              this.dghFormControl.age.setValue(
                response?.LA_AGE ? response?.LA_AGE : "",
              );
              this.dghFormControl.gender.setValue(
                response?.LIFEASSUREDGENDER
                  ? response?.LIFEASSUREDGENDER.toString().toLowerCase()
                  : "",
              );
            }
          }
          else {
            
            this.dghFormControl.name.setValue(
              JSON.stringify(response?.LIFEASSUREDNAME_2) == "{}"
                ? ""
                : response?.LIFEASSUREDNAME_2,
            );
            this.dghFormControl.dob.setValue(
              response?.LIFEASSUREDDOB_2
                ? moment(response?.LIFEASSUREDDOB_2, "DD-MM-YYYY").format(
                  "YYYY-MM-DD",
                )
                : "",
            );
            this.dghFormControl.age.setValue(
              response?.LIFEASSURED_AGE ? response?.LIFEASSURED_AGE : "",
            );
            this.handleAgeForHumsafar()
            this.dghFormControl.gender.setValue(
              response?.LIFEASSUREDGENDDER_2
                ? response?.LIFEASSUREDGENDDER_2.toString().toLowerCase()
                : response?.GENDER.toString().toLowerCase() == "male"
                  ? "female"
                  : "male",
            );
          }
          
          this.dghFormControl.mobileNo.setValue(
            response?.MOBILE ? response?.MOBILE : "",
          );
          disableInput();
          this.dghFormControl.emailId.setValue(
            response?.EMAILID ? response?.EMAILID : "",
          );
          this.email = response?.EMAILID ? response?.EMAILID : "";
          this.mobile = response?.MOBILE ? response?.MOBILE : "";
          // this.proposalNo = this.mobileDob.proposalNumber
          //   ? this.mobileDob.proposalNumber
          //   : "";
        } else if (response == 0) {
          this.displayPopUpComponent.showPopUp(this.stringsService.policyNotEligibleMsg);
        }
this.fileUploadMobile=response.MOBILE;
        console.log("Full Response", response);
        console.log("Table Data", response?.NewDataSet?.Table);
        console.log("NAME", response?.NAME);
        console.log("DOB", response?.HOLDERPERSONDOB);
        console.log("LA DOB", response?.LIFEASSUREDDOB);
      })
      .catch((error) => {
        this.displayPopUpComponent.showPopUp(this.stringsService.serviceFailureMsg);
      });
  }
  startCamera() {
    this.expressions = [];
    this.lifeAssuredPhoto = undefined;
    this.photoCaptured = false;

    if (!isPlatformBrowser(this._platform)) return;

    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      this.stream = stream;

      // 1️⃣ FIRST render video element
      this.startCamer = true;

      // 2️⃣ WAIT for Angular to render <video>
      setTimeout(() => {
        const video = this.video.nativeElement;
        video.srcObject = stream;
        video.muted = true;
        video.playsInline = true;
        video.play();

        // 3️⃣ Start face detection ONLY after video plays
        video.onloadedmetadata = () => {
          this.detectFaces();
        };
      });
    }).catch(err => {
      console.error(err);
      this.displayPopUpComponent.showPopUp('Not able to access camera, please check your site permission');
    });
  }


  async uploadPhoto() {
    if (!this.lifeAssuredPhoto) {
      this.showPhotoError = true;
      return;
    }

    const base64Photo = this.lifeAssuredPhoto.replace(
      'data:image/jpeg;base64,',
      ''
    );

    const fileName = `${this.proposalNo}_PHOTO_01.jpeg`;
    
    console.log('the values are', base64Photo, fileName, this.policyNumber,)

    this.uploadFileService
      .uploadFileSMRT(base64Photo, fileName, this.policyNumber, '')
      .then((res: any) => {
        if (res === '1') {
          this.isPhotoUploaded = true;
          // this.displayPopUpComponent.showPopUp('Photo uploaded successfully');
          

          this.showgenerateOTPbutton = true
        } else {
          this.displayPopUpComponent.showPopUp(
            'Failed to upload Photo for Declaration of Good Health'
          );
        }
      })
      .catch(() => {
        this.displayPopUpComponent.showPopUp(
          'Photo upload failed. Please try again.'
        );
      });
  }

  deletePhoto() {
    this.lifeAssuredPhoto = undefined;
    this.photoCaptured = false;
    this.showgenerateOTPbutton = false
    this.isPhotoUploaded = false
  }
  private hasExpressionChanged(
    current: any,
    previous: any
  ): boolean {
    if (!current || !previous) return true;

    const threshold = 0.000001;
    return (
      Math.abs(current.happy - previous.happy) > threshold ||
      Math.abs(current.sad - previous.sad) > threshold ||
      Math.abs(current.neutral - previous.neutral) > threshold
    );
  }
  async capturePhoto() {
    clearInterval(this.faceDetectionInterval);

    try {
      const ctx = this.canvas.nativeElement.getContext(
        '2d',
        { willReadFrequently: true }
      )!;
      ctx.drawImage(
        this.video.nativeElement,
        0,
        0,
        320,
        240
      );

      // Stop camera
      this.stream?.getTracks().forEach(track => track.stop());
      this.startCamer = false;

      this.lifeAssuredPhoto =
        this.canvas.nativeElement.toDataURL('image/jpeg');
      this.photoCaptured = true;
      this.showPhotoError = false;

      // Convert captured image → Face API check
      const base64Response = await fetch(this.lifeAssuredPhoto);
      const blob = await base64Response.blob();
      const img = await faceapi.bufferToImage(blob);

      const detections = await faceapi
        .detectAllFaces(
          img,
          new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.5 })
        )
        .withFaceExpressions();

      //  No face
      if (!detections || detections.length === 0) {
        this.displayPopUpComponent.showPopUp(
          'No face detected. Please capture a clear photo.'
        );
        this.deletePhoto();
        return;
      }

      //  Multiple faces
      if (detections.length > 1) {
        this.displayPopUpComponent.showPopUp(
          'Multiple faces detected. Please capture only one face.'
        );
        this.deletePhoto();
        return;
      }

      //  Liveness check
      const expressionChanged = this.hasExpressionChanged(
        this.expressions[0],
        detections[0].expressions
      );

      if (!expressionChanged) {
        this.displayPopUpComponent.showPopUp(
          'Liveliness not detected. Please re-capture your photo.'
        );
        this.deletePhoto();
        return;
      }

    } catch (error) {
      console.error(error);
      this.displayPopUpComponent.showPopUp(
        'Error capturing photo. Please try again.'
      );
      this.deletePhoto();
    }
    this.uploadPhoto();
  }
  detectFaces() {
    if (this.faceDetectionInterval) {
      clearInterval(this.faceDetectionInterval);
    }

    this.faceDetectionInterval = setInterval(async () => {
      if (!this.video?.nativeElement) return;

      const detections = await faceapi
        .detectAllFaces(
          this.video.nativeElement,
          new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.5 })
        )
        .withFaceExpressions();

      // Must be exactly ONE face
      if (detections.length === 1) {
        this.isDisabled = false;
        this.expressions[0] = detections[0].expressions;
      } else {
        this.isDisabled = true;
        this.expressions = [];
      }
    }, 700);
  }


 


private openOtpModal() {
  this.otpPopup.openModal({
    logintype: 'post',
    otptype: 'global',
  });
}

generateOTP = () => {

  //  STEP 1: Mandatory validation
  if (this.dghForm.invalid) {
    this.dghForm.markAllAsTouched();
     if (!this.dghFormControl.cb_Disclaimer.value) {
      this.displayPopUpComponent.showPopUp(
        'Please accept the declaration before generating OTP.'
      );

      // this.scrollToDeclaration();
      return;
    }

    this.displayPopUpComponent.showPopUp(
      'Please complete all mandatory fields before generating OTP.'
    );

    //  STEP 2: Scroll to first invalid field
    this.scrollToFirstInvalidControl();
    return;
  }

  //  STEP 3: Mobile availability
  if (!this.mobile) {
    this.displayPopUpComponent.showPopUp(
      this.stringsService.mobileNotRegistered
    );
    return;
  }

  //  STEP 4: IMPS / Bank verification
  // if (!this.isImpsVerified && !this.showDocumentUpload) {
  //   this.initiateIMPS();
  //   return;
  // }

  // STEP 4: IMPS / Bank verification

// If IMPS not verified
if (!this.isImpsVerified) {

  // If document upload is required but NOT uploaded
  if (this.showDocumentUpload && !this.isBankDocumentUploaded) {
    this.displayPopUpComponent.showPopUp(
      'Please upload bank document before generating OTP.'
    );
    return;
  }

  // If document upload not required → run IMPS
  if (!this.showDocumentUpload) {
    this.initiateIMPS();
    return;
  }
}

  //  STEP 5: Open OTP modal
  this.openOtpModal();
};





  onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
      this.isOtpValidated = true;
      console.log('OTP validated successfully:', event.otp);
      // AUTO SUBMIT AFTER OTP SUCCESS
      this.onSubmit();

    } else {
      console.log('OTP validation failed');
      this.isOtpValidated = false;
    }
  }


  async onSubmit() {

    console.log('SUBMIT PAYLOAD ', this.dghForm.getRawValue());
    console.log(' VALIDATION CHECKS');
    console.log('Form invalid:', this.dghForm.invalid);
    console.log('Disclaimer checked:', this.dghFormControl.cb_Disclaimer.value);
    console.log('Photo present:', !!this.lifeAssuredPhoto);
    console.log('Photo uploaded:', this.isPhotoUploaded);
    console.log('OTP validated:', this.isOtpValidated);
    if (this.dghForm.invalid) {
      console.group(' INVALID FORM CONTROLS');
      Object.keys(this.dghForm.controls).forEach(key => {
        const control = this.dghForm.get(key);
        if (control?.invalid) {
          console.log(key, control.errors, control.value);
        }
      });
      console.groupEnd();
    }


    if (
      this.dghForm.invalid ||
      !this.dghFormControl.cb_Disclaimer.value ||
      !this.lifeAssuredPhoto ||
      !this.isPhotoUploaded ||
      !this.isOtpValidated
    ) {
      this.displayPopUpComponent.showPopUp(
        'Please complete all mandatory fields, upload photo and validate OTP.'
      );
      this.dghForm.markAllAsTouched();
      return;
    }
    try {
      console.log('SUBMIT PAYLOAD ', this.dghForm.getRawValue());

      // 1️ SAME API AS OLD TS
      const result: any = await this.apiService.getUserEmail(
        'PolicyData',
        this.policyNumber,
        this.loginType,
        this.dghFormControl.dob.value!
      );

      this.proposalNo = result?.otherData?.POLICYPROPOSALNUMBER;
      console.log('AGENTOWNLIFEFLAG:', result.otherData?.AGENTOWNLIFEFLAG);
      console.log('Entered Mobile:', this.dghFormControl.mobileNo.value);
      // 2️ SAME AGENT CHECK
      // comment starts
      if (
        result.otherData?.AGENTOWNLIFEFLAG !== 'Y' &&
        result.otherData?.AGENTOWNLIFEFLAG !== undefined
      ) {
        const isAgentsNumber =
          await this.declarationService.isAgentNumber(
            this.dghFormControl.mobileNo.value!
          );
        console.log('Is Agent Number:', isAgentsNumber);
        if (isAgentsNumber) {
          this.displayPopUpComponent.showPopUp(
            'Registered mobile number does not belong to customer.'
          );
          this.dghFormControl.mobileNo.enable();
          this.dghFormControl.mobileNo.setValue('');
          return;
        }
      }

      // comment ends

      // 3️ FINAL SUCCESS (THIS IS THE END)
      const submitPayload = {
        status: true,
        data: this.dghForm.getRawValue(),
        proposalNo: this.proposalNo,
        lifeAssuredPhoto: this.lifeAssuredPhoto,
        kampsData: this.dataFromImps,
      };

      console.log('FINAL SUBMIT DATA', submitPayload);
      this.dghSubmit.emit(submitPayload);
      //  Emit / navigate / next screen
      // this.submitEvent.emit(submitPayload);

    } catch (err) {
      console.error(err);
      this.displayPopUpComponent.showPopUp(
        'Something went wrong. Please try again.'
      );
    }
  }




  private handleAgeForHumsafar(): void {
    // HUMSAFAR + SPOUSE
    if (this.showHumsfurForm && !this.isLifeAssured) {
      const ageCtrl = this.dghFormControl.age;

      ageCtrl.clearValidators();
      ageCtrl.disable();
      ageCtrl.updateValueAndValidity({ emitEvent: false });
    }
  }


async initiateIMPS() {

const strRequest: any = {
  policynumber: this.policyNumber,
  mobilenumber: this.dghFormControl.mobileNo.value,
  bankname: this.branchDetails?.bn_NAME ?? '',
  bankaccountumber: this.dghFormControl.bankAccountNo.value,
  ifcscode: this.dghFormControl.ifscCode.value,
  accounttype: this.dghFormControl.bankAccType.value,
};


  const uniqueLoaderId = String(Math.random());
  this.apiService.showLoader(uniqueLoaderId);

  try {
    // 🔹 STEP 1: TOKEN API
    const tokenRes: any = await this.apiService
      .post(ENDPOINTS.AUTH.TOKEN, null)
      .toPromise();

    let lastUnderscoreIndex = tokenRes.token.lastIndexOf('_');
    let encryptedToken = '';
    let datePart = '';

    if (lastUnderscoreIndex !== -1) {
      encryptedToken = tokenRes.token.substring(0, lastUnderscoreIndex);
      datePart = tokenRes.token.substring(lastUnderscoreIndex + 1);
    }

    this.apiService.setToken(encryptedToken);
    this.apiService.setDateTime(datePart);

    // 🔹 STEP 2: IMPS API
    const res: any = await this.apiService
      .post(ENDPOINTS.POST.GetKAMSDetails, strRequest)
      .toPromise();

    const decrypted = this.cs.decryptKey(
      res.response,
      environment.key,
      environment.iv
    );

    const response = JSON.parse(decrypted);

    //  STEP 3: KEEP OLD SUCCESS / FAILURE LOGIC EXACTLY SAME
    if (
      response?.paymt_status === 'S' &&
      response?.paymt_err_desc?.toUpperCase() === 'SUCCESS'
    ) 
    // if (
    //   true
    // )
    {

      //  IMPS success (OLD FLAGS PRESERVED)
      this.isImpsVerified = true;
      this.canGenerateOtp = true;
      this.showDocumentUpload = false;
      this.showgenerateOTPbutton = true;

      this.openOtpModal();

    } else {

      //  IMPS failed → fallback
      this.isImpsVerified = false;
      this.canGenerateOtp = false;
      this.showDocumentUpload = true;

      this.displayPopUpComponent.showPopUp(
        'Bank verification failed. Please upload bank document.'
      );
    }

  } catch (e) {

    console.error(e);

    this.isImpsVerified = false;
    this.canGenerateOtp = false;
    this.showDocumentUpload = true;

    this.displayPopUpComponent.showPopUp(
      'IMPS verification failed. Please upload bank document.'
    );

  } finally {
    this.apiService.hideLoader(uniqueLoaderId);
  }
}




private onImpsFailure(errorMsg?: string) {
  this.showDocumentUpload = true;
  this.showgenerateOTPbutton = false;

  this.displayPopUpComponent.showPopUp(
    errorMsg ??
    'Failed to verify bank account. Please upload bank document.'
  );
}

onDOCSelection(base64Data: string, fileName: string, extension: string) {
  this.bankDocStatus = 'Captured';

  this.documentData = {
    base64: base64Data,
    fileName,
    ext: extension,
  };

  const finalFileName =
    `${this.dghFormControl.inputProposalNumber.value}_BKST_01.${extension}`;

  const loginType = this.apiService.fromCampaign ? 'pre' : 'post';

  this.uploadFileService
    .uploadFilePayoutService(
      this.documentData.base64,
      finalFileName,
      this.dghFormControl.inputProposalNumber.value,
       this.customerIDupdt,
      this.fileUploadMobile,
      extension,
      loginType,
      // ""
       moment(this.HolderDOBupdt, "MM-DD-YYYY").format("DD-MMM-YYYY")
    )
    .then((res: any) => {
      if (res == 1) {
        
        this.bankDocStatus = 'Uploaded';
        this.showgenerateOTPbutton = true;

        // this.isBankDocumentUploaded = true;
          this.uploadedDocuments.push({
          fileName: fileName
        });
        this.displayPopUpComponent.showPopUp(
          'Bank document uploaded successfully'
        );
      } else {
        
        this.displayPopUpComponent.showPopUp('File upload failed');
      }
    })
    .catch(err => {
      
      console.error(err);
      this.displayPopUpComponent.showPopUp('File upload failed');
    });
}

deleteDocument(index: number) {

  this.uploadedDocuments.splice(index, 1);

  this.bankDocStatus = '';
  this.isBankDocumentUploaded = false;

  this.documentData = {
    base64: '',
    fileName: '',
    ext: ''
  };

  // Reset dropdown
  this.dghFormControl.bankDocType.setValue('');

  // Clear file input
  if (this.fileInput) {
    this.fileInput.nativeElement.value = '';
  }
}
deleteDocumentW(index: number) {

  this.uploadedDocuments.splice(index, 1);

  // Reset status
  this.bankDocStatus = '';

  // Reset upload flag
  this.isBankDocumentUploaded = false;

  //  Reset document data so Upload button disables
  this.documentData = {
    base64: '',
    fileName: '',
    ext: ''
  };

  // Clear file input
  if (this.fileInput) {
    this.fileInput.nativeElement.value = '';
  }
}

onBrowseDocument1(event: any) {
  
  const file =
    event.dataTransfer?.files?.[0] ||
    event.target?.files?.[0];

  if (!file) {
    this.displayPopUpComponent.showPopUp(
      this.stringsService.selctDoc
    );
    return;
  }

  const fileName = file.name;

  // Allow only Image / PDF
  if (
    !this.fileProcessService.isImageFileByFileType(file) &&
    !this.fileProcessService.isPDFFile(file)
  ) {
    this.displayPopUpComponent.showPopUp(
      this.stringsService.fileTypeAllowedMsg
    );
    return;
  }

  this.fileProcessService
    .getFileExtension(fileName)
    .then((extension: any) => {

      // IMAGE FLOW
      if (this.fileProcessService.isImageFileByFileType(file)) {
        this.fileProcessService
          .compressFile(file)
          .then((compressedBase64: any) => {
            this.onDOCSelection(
              compressedBase64,
              fileName,
              extension
            );
            this.canGenerateOtp = true;
            this.openOtpModal();
          })
          .catch(() => {
            // fallback → normal base64
            this.fileProcessService
              .getBase64(file)
              .then((base64: any) => {
                this.onDOCSelection(
                  base64,
                  fileName,
                  extension
                );
              });
          });
      }

      // PDF FLOW
      else {
        if (!this.fileProcessService.validateFileSize(file)) {
          this.displayPopUpComponent.showPopUp(
            this.stringsService.fileSizeExceededErr
          );
          return;
        }

        this.fileProcessService
          .getBase64(file)
          .then((base64: any) => {
            this.onDOCSelection(
              base64,
              fileName,
              extension
            );
            this.canGenerateOtp = true;
            this.openOtpModal();  
          });
      }
    });
}
onBrowseDocument(event: any) {
  const file =
    event.dataTransfer?.files?.[0] ||
    event.target?.files?.[0];

  if (!file) {
    this.displayPopUpComponent.showPopUp(
      this.stringsService.selctDoc
    );
    return;
  }

  const fileName = file.name;

  if (
    !this.fileProcessService.isImageFileByFileType(file) &&
    !this.fileProcessService.isPDFFile(file)
  ) {
    this.displayPopUpComponent.showPopUp(
      this.stringsService.fileTypeAllowedMsg
    );
    return;
  }

  this.fileProcessService
    .getFileExtension(fileName)
    .then((extension: any) => {

      if (this.fileProcessService.isImageFileByFileType(file)) {
        this.fileProcessService.compressFile(file).then((compressedBase64: any) => {

          // ONLY STORE DATA
          this.documentData = {
            base64: compressedBase64,
            fileName,
            ext: extension,
          };

          // this.bankDocStatus = 'Ready to Upload';
          this.uploadBankDocument();

        });
      } else {

        if (!this.fileProcessService.validateFileSize(file)) {
          this.displayPopUpComponent.showPopUp(
            this.stringsService.fileSizeExceededErr
          );
          return;
        }

        this.fileProcessService.getBase64(file).then((base64: any) => {

          // ONLY STORE DATA
          this.documentData = {
            base64,
            fileName,
            ext: extension,
          };

          // this.bankDocStatus = 'Ready to Upload';
          this.uploadBankDocument();
        });
      }
    });
}
  private scrollToFirstInvalidControl(): void {
  setTimeout(() => {
    const firstInvalidControl: HTMLElement | null =
      document.querySelector(
        '.ng-invalid[formcontrolname]'
      );

    if (firstInvalidControl) {
      firstInvalidControl.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      // Optional: focus for accessibility
      firstInvalidControl.focus();
    }
  }, 100);
}

showGenericError(controlName: string): boolean {
  const ctrl = this.dghForm.get(controlName);
  if (!ctrl) return false;

  return ctrl.invalid && (ctrl.touched || ctrl.dirty);
}

private applyYesNoRequired1(
  triggerCtrlName: string,
  targetCtrlName: string,
  requiredValue: string = 'Yes'
): void {
  const triggerCtrl = this.dghForm.get(triggerCtrlName);
  const targetCtrl = this.dghForm.get(targetCtrlName);

  if (!triggerCtrl || !targetCtrl) return;

  triggerCtrl.valueChanges.subscribe(value => {
    if (value === requiredValue) {
      targetCtrl.setValidators([Validators.required]);
    } else {
      targetCtrl.clearValidators();
      targetCtrl.setValue('');
      targetCtrl.markAsPristine();
      targetCtrl.markAsUntouched();
    }
    targetCtrl.updateValueAndValidity();
  });
}
private applyYesNoRequired(
  triggerCtrlName: string,
  targetCtrlName: string,
  requiredValue: string = 'Yes'
): void {
  const triggerCtrl = this.dghForm.get(triggerCtrlName);
  const targetCtrl = this.dghForm.get(targetCtrlName);

  if (!triggerCtrl || !targetCtrl) return;

  triggerCtrl.valueChanges.subscribe(value => {
    if (value === requiredValue) {
      targetCtrl.setValidators([Validators.required]);

      //  FORCE ERROR TO SHOW IMMEDIATELY
      // targetCtrl.markAsTouched();
      // targetCtrl.markAsDirty();

    } else {
      targetCtrl.clearValidators();
      targetCtrl.setValue('');
      targetCtrl.markAsPristine();
      targetCtrl.markAsUntouched();
    }

    targetCtrl.updateValueAndValidity();
  });
}
toggleContent() {
  this.isExpanded = !this.isExpanded;
}
private scrollToDeclaration(): void {
  setTimeout(() => {
    this.declarationSection?.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });

    // Optional highlight
    this.declarationSection.nativeElement.classList.add('highlight-error');

    setTimeout(() => {
      this.declarationSection.nativeElement.classList.remove('highlight-error');
    }, 2000);

  }, 100);
}
allowLettersOnly(event: KeyboardEvent) {
  const charCode = event.key;
  const regex = /^[A-Za-z\s]$/;

  if (!regex.test(charCode)) {
    event.preventDefault();
  }
}

uploadBankDocument() {

  if (!this.documentData.base64) {
    this.displayPopUpComponent.showPopUp("Please select document first");
    return;
  }

  const finalFileName =
    `${this.dghFormControl.inputProposalNumber.value}_BKST_01.${this.documentData.ext}`;

  const loginType = this.apiService.fromCampaign ? 'pre' : 'post';

  this.uploadFileService
    .uploadFilePayoutService(
      this.documentData.base64,
      finalFileName,
      this.dghFormControl.inputProposalNumber.value,
      this.customerIDupdt,
      this.fileUploadMobile,
      this.documentData.ext,
      loginType,
      moment(this.HolderDOBupdt, "MM-DD-YYYY").format("DD-MMM-YYYY")
    )
    .then((res: any) => {

      if (res == 1) {

        this.bankDocStatus = 'Uploaded';

        this.uploadedDocuments.push({
          fileName: this.documentData.fileName
        });

        this.showgenerateOTPbutton = true;
        this.isBankDocumentUploaded = true;
        this.displayPopUpComponent.showPopUp(
          'Bank document uploaded successfully'
        );

      } else {

        this.displayPopUpComponent.showPopUp('File upload failed');

      }
    })
    .catch(() => {
      this.displayPopUpComponent.showPopUp('File upload failed');
    });
}

triggerFileInput() {
  if (!this.dghFormControl.bankDocType.value) {
    this.displayPopUpComponent.showPopUp('Please select document type first');
    return;
  }
  this.fileInput.nativeElement.click();
}
}
