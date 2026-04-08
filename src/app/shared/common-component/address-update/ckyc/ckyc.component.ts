import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { AddressUpdateService } from '../address-update.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { CKycService } from './c-kyc.service';

@Component({
  selector: 'app-ckyc',
  standalone: false,
  templateUrl: './ckyc.component.html',
  styleUrl: './ckyc.component.scss',
})
export class CkycComponent implements OnInit {
  ArrayIDType = [
    { name: "Select Type", value: "Select Type" },
    { name: "Passport", value: "A" },
    { name: "Driving License", value: "D" },
    { name: "Pan Card", value: "C" },
    { name: "Aadhar Card", value: "E" },
    { name: "Voter s Identity Card", value: "B" },
    { name: "CKYC Number", value: "CKYC" }
  ];
  selectIDType = "Select Type";
  edtIDNumber = "";
  cb_delaration = "";
  holderName: any;
  holderDob: any;
  holderGender: any;
  errMsg = "";
  mobileNumber: any;
  email: any;
  ID_NO: any;
  isShowData = true;

  @Input() holderPersonalDetails: any;
  @Input() loginType: any;
  @Input() addressObj: any;
  @Output() errorMsg = new EventEmitter();

  constructor(
    private sessionStorageService: SessionStorageService,
    private stringConstantService: StringConstantService,
    public validationService: ValidationService,
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private addressUpdateService: AddressUpdateService,
    private CKycService: CKycService,
    private dateMethodServide: DateMethodsService,
    private encryptionService: EncryptionService
  ) { }

  @Output() ckycData = new EventEmitter<string>();

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  isOTPSent = false;
  isOTPVerified = false;

  ngOnInit(): void {
    if (this.loginType !== "post") {
      this.holderName =
        this.holderPersonalDetails.HOLDER_FIRSTNAME +
        " " +
        this.holderPersonalDetails.HOLDER_LASTNAME;
      this.holderDob = this.dateMethodServide.MMDDYYtoDDMMYYWithDashFormat(
        this.holderPersonalDetails.HOLDERPERSONDOB
      );

      this.holderGender = this.holderPersonalDetails.HOLDERPERSONGENDER;
    } else {
      this.holderName = this.sessionStorageService.getHolderName();
      //this.holderDob = this.dateMethodServide.MMDDYYtoDDMMYYWithDashFormat(this.sessionStorageService.getCustomerDOB());
      this.holderDob = this.sessionStorageService.getCustomerDOB();
      this.holderGender =
        this.sessionStorageService.getUserDetails().HOLDERPERSONGENDER;
      this.mobileNumber = this.sessionStorageService.getCustomerMobile();
      this.email = this.sessionStorageService.getCustomerEmail();
    }
  }
  onDocumentChange(doc: any) {
    this.isShowData = true;
    this.edtIDNumber = "";
    this.errMsg = "";
    this.ckycData.emit("");
  }
  checkIdNumber(e: any) {
    this.errMsg = "";
    let number = e.target.value;
    if (
      this.selectIDType == "C" ||
      this.selectIDType == "B" ||
      this.selectIDType == "P"
    ) {
      number = number.toUpperCase();
      number = number.slice(0, 10);
      return number;
    } else if (this.selectIDType == "E" && number.length >= 4) {
      return number.slice(0, 4);
    } else if (this.selectIDType == "CKYC" && number.length >= 14) {
      return number.slice(0, 14);
    } else if (this.selectIDType == "D" && number.length >= 15) {
      return number.slice(0, 15);
    } else if (this.selectIDType == "A" && number.length >= 8) {
      return number.slice(0, 8);
    }

    return number;
  }

  ckycSubmit() {
   
    this.errMsg = "";
    
    if (this.selectIDType === "Select Type") {
      // this.errorMsg.emit(this.stringConstantService.pleaseSelectIdentity);
      this.popUpCall(this.stringConstantService.pleaseSelectIdentity);
    } else if (this.selectIDType == "C" && this.edtIDNumber.length != 10) {
      this.errMsg = "Kindly enter Valid PAN Number";
    } else if (this.selectIDType == "E" && this.edtIDNumber.length != 4) {
      this.errMsg = "Kindly enter Valid Adhar Number";
    } else if (this.selectIDType == "CKYC" && this.edtIDNumber.length != 14) {
      this.errMsg = "Kindly enter Valid CKYC Number";
    } else if (this.selectIDType == "D" && this.edtIDNumber.length != 15) {
      this.errMsg = "Kindly enter Valid Driving Licence Number";
    } else if (this.selectIDType == "A" && this.edtIDNumber.length != 8) {
      this.errMsg = "Kindly enter Valid Passport Number";
    } else if (this.selectIDType == "B" && this.edtIDNumber.length != 10) {
      this.errMsg = "Kindly enter Valid Voter Id Card  Number";
    } else if (!this.cb_delaration) {
      // this.errorMsg.emit(this.stringConstantService.pleaseAcceptDisclaimer);
      this.popUpCall(this.stringConstantService.pleaseAcceptDisclaimer);
    } else if (this.selectIDType == "P" && this.edtIDNumber.length != 10) {
      this.errMsg = "Kindly enter Valid Voter Id Card  Number";
    } else if (this.selectIDType === "CKYC") {
      
      this.CKycService.getcKYCDownloadDetail(
        this.edtIDNumber.toUpperCase(),
        this.holderDob,
        this.loginType
      ).then((response: any) => {
        this.getDownloadResponse(response);
      });
    } else {
      this.displayPopUpComponent.showPopUp(
        this.stringConstantService.serviceFailureMsg,
      );
      return
      //hardcode
    // var addressObj: any = {
    //   mobile: this.mobileNumber,
    //   email: this.email,
    //   addr1:'ad1rr',
    //   addr2:'ad2',
    //   addr3:'ad3',
    //   pinCode:'400708',
    //   name:'rammma',
     
    // };
    // if (addressObj) {
    //   this.isShowData = false;
    // }
    // this.ckycData.emit(addressObj);
    //hardcode
      let CKYC_NO = "",
        NAME = "",
        FATHERS_NAME = "",
        AGE = "",
        PHOTO = "",
        Gender = "";

      let serviceName = (this.serviceList.apiNameList.cKyc as any)?.[
        this.loginType
      ];
      let resultTag = serviceName + "Result";

      if (this.holderGender) {
        Gender = this.holderGender.charAt(0);
      }

      let str_holderName = "";
      if (this.holderName) {
        str_holderName = this.holderName
          .replace("Mr.", "")
          .replace("Ms.", "")
          .replace("Mrs.", "")
          .replace(".", "");
      }
      if (this.selectIDType === "E") {
        this.ID_NO =
          this.edtIDNumber.toUpperCase() +
          "|" +
          this.holderName.trim() +
          "|" +
          this.holderDob +
          "|" +
          Gender;
      }

      this.CKycService.getcKYCSearchDetail(
        this.selectIDType == "E" ? this.ID_NO : this.edtIDNumber.toUpperCase(),
        this.selectIDType,
        this.loginType
      ).then((response: any) => {
        let out = this.addressUpdateService.extractKYCResponseTagGlobal(
          response,
          resultTag
        );
        out = this.encryptionService.decryptUsingAES256(out);

        if (out && out != "{}") {
          let xmlOutput = this.apiService.unescapeHTML(JSON.parse(out)?.Output);
          let xmlError = this.apiService.unescapeHTML(JSON.parse(out)?.Error);
          if (xmlError) {
            // xmlError
            //   ? this.errorMsg.emit(xmlError)
            //   : this.errorMsg.emit(this.stringConstantService.errorInXML);
            xmlError
              ? this.popUpCall(xmlError)
              : this.popUpCall(this.stringConstantService.errorInXML);
            this.displayPopUpComponent.showPopUp(this.stringConstantService.pleaseSelectIdentity);
          } else {
            let PID_DATA_RESPONCE = this.apiService.xmlToJson(
              xmlOutput,
              "PID_DATA"
            );

            if (PID_DATA_RESPONCE) {
              if (
                this.selectIDType === "E" ||
                this.selectIDType === "D" ||
                this.selectIDType === "A"
              ) {
                AGE = PID_DATA_RESPONCE?.PID_DATA?.AGE;
                CKYC_NO = PID_DATA_RESPONCE?.PID_DATA?.CKYC_NO;
                NAME = PID_DATA_RESPONCE?.PID_DATA?.NAME;
                FATHERS_NAME = PID_DATA_RESPONCE?.PID_DATA?.FATHERS_NAME;
                PHOTO = PID_DATA_RESPONCE?.PID_DATA?.PHOTO;
              } else {
                AGE = PID_DATA_RESPONCE?.PID_DATA?.SearchResponsePID?.AGE;
                CKYC_NO =
                  PID_DATA_RESPONCE?.PID_DATA?.SearchResponsePID?.CKYC_NO;
                NAME = PID_DATA_RESPONCE?.PID_DATA?.SearchResponsePID?.NAME;
                FATHERS_NAME =
                  PID_DATA_RESPONCE?.PID_DATA?.SearchResponsePID?.FATHERS_NAME;
                PHOTO = PID_DATA_RESPONCE?.PID_DATA?.SearchResponsePID?.PHOTO;
              }
              this.CKycService.getcKYCDownloadDetail(
                CKYC_NO,
                this.holderDob,
                this.loginType
              ).then((response: any) => {
                this.getDownloadResponse(response);
              });
            } else {
              // this.errorMsg.emit(this.stringConstantService.errorInXML);
              this.popUpCall(this.stringConstantService.errorInXML)

            }
          }
        } else {
          this.errorMsg.emit(this.stringConstantService.errorInXML);
        }
      });
    }
  }

  getDownloadResponse(response: any) {
    let serviceName = (this.serviceList.apiNameList.cKyc as any)?.[
      this.loginType
    ];
    let resultTag = serviceName + "Result";
    let out = this.addressUpdateService.extractKYCResponseTagGlobal(
      response,
      resultTag
    );

    out = this.encryptionService.decryptUsingAES256(out);
    if (out && out != "{}" && out != "") {
      let xmlOutput = this.apiService.unescapeHTML(JSON.parse(out)?.Output);
      let xmlError = this.apiService.unescapeHTML(JSON.parse(out)?.Error);
      if (xmlError) {
        if (
          xmlError.includes(
            "Authentication Failed: Date of birth entered does not match with the date of birth stated in the CKYC"
          )
        )
          xmlError = "Please Enter Policy Holder's ID proof.";
        // xmlError
        //   ? this.errorMsg.emit(xmlError)
        //   : this.errorMsg.emit(this.stringConstantService.errorInXML);
        xmlError
          ? this.popUpCall(xmlError)
          : this.popUpCall(this.stringConstantService.errorInXML);
      } else {
        let cKYCDetails = this.apiService.xmlToJson(xmlOutput, "PID_DATA");

        this.mobileNumber =
          JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOB_NUM) == "{}"
            ? ""
            : cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOB_NUM;
        this.email =
          JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.EMAIL) == "{}"
            ? ""
            : cKYCDetails.PID_DATA.PERSONAL_DETAILS.EMAIL;
        
        if (this.addressObj.addrType == "02") {
          var addressObj: any = {
            mobile:
              JSON.stringify(this.mobileNumber) == "{}"
                ? ""
                : this.mobileNumber,
            email: JSON.stringify(this.email) == "{}" ? "" : this.email,
            addr1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1,
            addr2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2,
            addr3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3,
            pinCode:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN,
            name:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.FNAME) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.FNAME,
            gender:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.GENDER) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.GENDER,
            dob:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.DOB) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.DOB,
            fatherName:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.FATHER_FNAME
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.FATHER_FNAME,
            motherName:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOTHER_FNAME
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOTHER_FNAME,
            addPR1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1,
            addPR2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2,
            addPR3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3,
            cityPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_CITY) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_CITY,
            distPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_DIST) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_DIST,
            statePR:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_STATE
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_STATE,
            countryPR:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_COUNTRY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_COUNTRY,
            pinPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN,
            addCO1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1,
            addCO2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2,
            addCO3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3,
            cityCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_CITY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_CITY,
            distCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_DIST
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_DIST,
            stateCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_STATE
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_STATE,
            countryCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_COUNTRY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_COUNTRY,
            pinCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN,
            addrType: this.addressObj.addrType,
            Type: this.selectIDType,
            edtIDNumber: this.edtIDNumber,
            photo:
              JSON.stringify(
                cKYCDetails.PID_DATA.IMAGE_DETAILS.IMAGE[0].IMAGE_DATA
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.IMAGE_DETAILS.IMAGE[0].IMAGE_DATA
          };
        } else {
          var addressObj: any = {
            mobile: this.mobileNumber,
            email: this.email,
            addr1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1,
            addr2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2,
            addr3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3,
            pinCode:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN,
            name:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.FNAME) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.FNAME,
            gender:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.GENDER) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.GENDER,
            dob:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.DOB) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.DOB,
            fatherName:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.FATHER_FNAME
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.FATHER_FNAME,
            motherName:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOTHER_FNAME
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.MOTHER_FNAME,
            addPR1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE1,
            addPR2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE2,
            addPR3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_LINE3,
            cityPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_CITY) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_CITY,
            distPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_DIST) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_DIST,
            statePR:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_STATE
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_STATE,
            countryPR:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_COUNTRY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_COUNTRY,
            pinPR:
              JSON.stringify(cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN) ==
                "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.PERM_PIN,
            addCO1:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE1,
            addCO2:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE2,
            addCO3:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_LINE3,
            cityCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_CITY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_CITY,
            distCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_DIST
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_DIST,
            ststeCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_STATE
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_STATE,
            countryCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_COUNTRY
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_COUNTRY,
            pinCO:
              JSON.stringify(
                cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.PERSONAL_DETAILS.CORRES_PIN,
            addrType: this.addressObj.addrType,
            Type: this.selectIDType,
            edtIDNumber: this.edtIDNumber,
            photo:
              JSON.stringify(
                cKYCDetails.PID_DATA.IMAGE_DETAILS.IMAGE[0].IMAGE_DATA
              ) == "{}"
                ? ""
                : cKYCDetails.PID_DATA.IMAGE_DETAILS.IMAGE[0].IMAGE_DATA
          };
        }
        if (addressObj) {
          this.isShowData = false;
        }
        this.ckycData.emit(addressObj);
      }
    } else {
      // this.errorMsg.emit(this.stringConstantService.errorInXML);
      this.popUpCall(this.stringConstantService.errorInXML)
    }
  }

  popUpCall(txt: any) {
    this.displayPopUpComponent.showPopUp(txt);
  }
}
