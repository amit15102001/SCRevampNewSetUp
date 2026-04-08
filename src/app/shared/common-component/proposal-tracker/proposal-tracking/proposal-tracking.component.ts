import { KeyValue } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { ProductDataService } from '../../../app-string/product-data.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { OtpVerificationService } from '../../../services/otp-verification/otp-verification.service';
import { ProposalTrackerService } from '../../../services/proposal-tracker/proposal-tracker.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { PolicyDispatchService } from '../policy-dispatch.service';
import { ProposalService } from '../proposal.service';
import { DocumentListService } from '../../documents-list/document-list.service';

@Component({
  selector: 'shared-proposal-tracking',
  standalone: false,
  templateUrl: './proposal-tracking.component.html',
  styleUrl: './proposal-tracking.component.scss',
})
export class ProposalTrackingComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent) displayPopupUp: DisplayPopUpComponent;
    @ViewChild('otpPopup') otpPopup!: any;

  @Input() proposalTrackerData: any;
  @Input() loginType: string;
  isLogin = false;
  activeTab: any = "";
  activeTabClasses: any = {};
  proposalData: any = {};
  productCode: any;
  otpSentMsg: any = "";
  productVideo: any = {
    isAvailable: false,
    url: "",
    isToDisplay: false,
  };

  received_status = "RECEIVED";
  pending_status = "PENDING";
  completed_status = "COMPLETED";
  issued_status = "ISSUED";
  dispatched_status = "DISPATCHED";
  generated_status = "GENERATED";
  pivcNotCompletedStatuses = [
    "PREPROPOSITION",
    "PRE-PROPOSITION",
    "PROPOSITION",
  ];

  source_1 = "SB!L!F@";
  completedIcon = "assets/Images/icon-completed.png";
  pendingIcon = "assets/Images/clock.png";
  exclaimationicon = "assets/Images/exclamation-mark.png";
  tpaCode: any = "";

  proposalTrackerStatus: any = {
    additionalDoc: {
      status: this.pending_status,
      additionalRequirements: {},
      isRequimentsAvailable: function () {
        return Object.keys(this.additionalRequirements).length > 0;
      },
      icon: function (
        pending_status: string,
        exclaimationicon: string,
        completedIcon: string,
      ) {
        return this.status == pending_status ? exclaimationicon : completedIcon;
      },
    },
    payment: {
      status: this.pending_status,
      icon: function (
        pending_status: string,
        exclaimationicon: string,
        completedIcon: string,
      ) {
        return this.status == pending_status ? exclaimationicon : completedIcon;
      },
      paymentData: [],
      shortageData: {
        url: "",
        isShortageAvailable: false,
      },
    },
    medical: {
      status: "",
      medicalRequirement: [],
      isMedicalRequirementAvailable: function () {
        return this.medicalRequirement?.length > 0;
      },
    },
    customerVerification: this.pending_status,
    issuance: {
      status: this.pending_status,
      icon: function (
        pending_status: string,
        exclaimationicon: string,
        completedIcon: string,
      ) {
        return this.status == pending_status ? exclaimationicon : completedIcon;
      },
    },
    policyDispatch: {
      status: this.pending_status,
      icon: function (
        pending_status: string,
        pendingIcon: string,
        completedIcon: string,
      ) {
        return this.status == pending_status ? pendingIcon : completedIcon;
      },
      dispatchDetails: [],
    },
    policyDocument: {
      status: this.pending_status,
      icon: function (
        pending_status: string,
        pendingIcon: string,
        completedIcon: string,
      ) {
        return this.status == pending_status ? pendingIcon : completedIcon;
      },
    },
  };
  METHOD_NAME_GET_PIVC_DETAILS = "getdetail_PIVC_sc";
  uinNumber: any = "";
  isWillingToScheduleAppointment: boolean = false;
  tpaId: any = "";
  appointmentDateId: any = "";
  appointmentTimeId: any = "";
  appointmentScheduleErrId: any = "";
  tpaArray: any = {
    "1": "dmd@healthindiatpa.com",
    "48": "cml.care@callmedilife.com",
    "50": "support.SBIL@callhealth.com",
    "9": "contact@healthassure.in",
    "7": "sbil@mdindia.com",
    "8": "sbispoc@medibuddy.in",
    "2": "jitesh.mhaskar@uhcindia.com",
  };
  otpGeneratedFor: any = "";
  inputData: any = {};
  productImageHeight: any = "";
  outputPIVC: any;

  constructor(
    private sessionStorageService: SessionStorageService,
    private otpVerificationService: OtpVerificationService,
    private apiService: ApiServiceService,
    public dateMethods: DateMethodsService,
    private stringConstants: StringConstantService,
    private apiNameListService: ServiceListService,
    private sendEmailService: SendMailService,
    private policyDispatchService: PolicyDispatchService,
    private documentsService: DocumentListService,
    public deviceService: DeviceVerificationService,
    public proposalTrackerService: ProposalTrackerService,
    public proposalService: ProposalService,
    private productsDataService: ProductDataService,
    private router: Router,
    private encryptionService:EncryptionService
  ) {}

  private onCompare(
    _left: KeyValue<any, any>,
    _right: KeyValue<any, any>,
  ): number {
    return -1;
  }

  ngOnInit(): void {
    this.isLogin = this.loginType == "post";

    this.proposalData = this.sessionStorageService.getProposalData(
      this.loginType,
    );
    if (this.proposalData?.PL_PROP_NUM?.trim() !== "") {
      this.productCode = this.proposalData.PL_PROP_NUM.slice(0, 2);

      this.toggleAccordion(""); // set all accordion toggle listeners
      this.pageLoadServiceLog(); // page load service log

      this.inputData = {
        proposalNumber: this.proposalData.PL_PROP_NUM,
        dob: this.proposalTrackerData.dob,
        policyNumber: this.proposalData.POLICYNUMBER,
      };

      if (this.loginType !== "post") this.getEmail();

      if(!this.proposalTrackerData.isChatBotLink)
      {
        this.getIssuanceStatus();
        this.getPaymentDetails();
        this.getPolicyDispatchStatus();
        this.getTPADetails();
      }
  
      this.getPIVCAndMedicalStatus();
      this.getRequiredDocumentList();
    } else {
      alert("Proposal Data Not Found!!");
      window.history.back();
    }
  }

  /* ******************* ON LOAD FUNCTIONS ******************** */

  // adjust height of product name & image div
  adjustHeight(productImgHeight: any, productNameHeight: any) {
    const maxHeight = Math.max(productImgHeight, productNameHeight);
    this.productImageHeight = maxHeight + "px";
  }

  // toggle accordion tabs
  toggleAccordion(tabName: any) {
    this.activeTab = this.activeTab == tabName ? "" : tabName;
    this.activeTabClasses = {
      personal: this.activeTab == "personal" ? "open" : "close active",
      payment: this.activeTab == "payment" ? "open" : "close active",
      customerVerification:
        this.activeTab == "customerVerification" ? "open" : "close active",
      additionalRequirements:
        this.activeTab == "additionalRequirements" ? "open" : "close active",
      medical: this.activeTab == "medical" ? "open" : "close active",
      policyIssuance:
        this.activeTab == "policyIssuance" ? "open" : "close active",
      policyDocumentDispatch:
        this.activeTab == "policyDocumentDispatch" ? "open" : "close active",
      policyDocument:
        this.activeTab == "policyDocument" ? "open" : "close active",
    };
  }

  pageLoadServiceLog() {
    this.apiService.callServiceHits(
      "proposalTrackingPage",
      this.proposalTrackerData.customerMobile +
        "_" +
        this.proposalData.PL_PROP_NUM,
      "",
    );
  }

  getEmail() {
    this.apiService
      .getUserEmail(
        "MobileNo",
        this.proposalTrackerData.customerMobile,
        this.loginType,
        this.proposalTrackerData.dob,
      )
      .then((resp: any) => {
        this.proposalTrackerData.customerEmail = resp.data;
      });
  }

  getIssuanceStatus() {
    if (
      this.proposalData.POLICYISSUEDATE !== undefined &&
      this.proposalData.POLICYISSUEDATE !== null &&
      this.proposalData.POLICYISSUEDATE !== ""
    ) {
      this.proposalTrackerStatus.issuance.status = this.issued_status;
    }
  }

  openShortageLink() {
  const url = this.proposalTrackerStatus?.payment?.shortageData?.url;
  if (url) {
    window.open(url, this.deviceService.getAnchorTarget());
  }
}

  // get PIVC & Medical status
  getPIVCAndMedicalStatus() {
    if (!this.isInforceProposal()) {
      this.getMedicalStatus(); // get medical status
      if (
        this.pivcNotCompletedStatuses.includes(
          this.proposalData.PROPSTATUS.toUpperCase(),
        )
      )
        this.validate("onLoad"); // get pivc status
    } else {
      this.proposalTrackerStatus.customerVerification = this.completed_status;
    }
  }

  getDocuments(category: any) {
    return category.value;
  }

  // get additional requirements
  getRequiredDocumentList() {
    const serviceName =
      this.apiNameListService.apiNameList.additionalRequirements;
    const resultTag = serviceName + "Result";
    var authkey = this.apiService.get104AuthKey();
    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <strProposalNo>${this.proposalData.PL_PROP_NUM}</strProposalNo>
                                <strAuthKey>${authkey}</strAuthKey>
                            </${serviceName}>`;

    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((data: any) => {
        data = data?.[resultTag];

        if (data == 0) {
          this.proposalTrackerStatus.additionalDoc.status =
            this.received_status;
        } else if (
          data.PolicyDetails !== undefined &&
          data.PolicyDetails !== null
        ) {
          data = data.PolicyDetails.Table;
          if (!Array.isArray(data)) data = [data];

          data = this.groupBy(data, "REQUIREMENTFLAG");
          for (let [key, value] of Object.entries(data)) {
            var objectKeyValue: any = value;
            if (key !== "MEDICAL") {
              var newDocList = new Array();
              for (let index = 0; index < objectKeyValue.length; index++) {
                const document = objectKeyValue[index];
                if (
                  !document.DESCRIPTION.toLowerCase().includes("piwc") &&
                  !document.DESCRIPTION.toLowerCase().includes("pivc") &&
                  !(
                    document.DESCRIPTION.toLowerCase() ==
                    "requirement awaited  reason(s)"
                  ) &&
                  !(
                    document.DESCRIPTION.toLowerCase() ==
                    "requirement awaited reason(s)"
                  )
                ) {
                  newDocList.push(document);
                }
              }
              if (newDocList.length > 0) {
                for (
                  let documentIndex = 0;
                  documentIndex < newDocList.length;
                  documentIndex++
                ) {
                  const documentBlock = newDocList[documentIndex];
                  if (
                    documentBlock !== undefined &&
                    documentBlock !== null &&
                    !documentBlock.DESCRIPTION.toLowerCase().includes("piwc") &&
                    !documentBlock.DESCRIPTION.toLowerCase().includes("pivc") &&
                    !(
                      documentBlock.DESCRIPTION.toLowerCase() ==
                      "requirement awaited  reason(s)"
                    ) &&
                    !(
                      documentBlock.DESCRIPTION.toLowerCase() ==
                      "requirement awaited reason(s)"
                    )
                  ) {
                    var category =
                      this.proposalTrackerStatus.additionalDoc
                        .additionalRequirements[key];
                    if (
                      category == undefined ||
                      category == null ||
                      !Array.isArray(category)
                    ) {
                      this.proposalTrackerStatus.additionalDoc.additionalRequirements[
                        key
                      ] = [documentBlock];
                    } else {
                      this.proposalTrackerStatus.additionalDoc.additionalRequirements[
                        key
                      ].push(documentBlock);
                    }
                  }
                }
                this.proposalTrackerStatus.additionalDoc.status =
                  this.pending_status;
              } else {
                this.proposalTrackerStatus.additionalDoc.status =
                  this.received_status;
              }
            }
          }
        }
      });
  }

  // Accepts the array and key
  groupBy: any = (array: any, key: any) => {
    // Return the end result
    return array.reduce((result: any, currentValue: any) => {
      // If an array already present for key, push it to the array. Else create an array and push the object
      (result[currentValue[key]] = result[currentValue[key]] || []).push(
        currentValue,
      );
      // Return the current iteration `result` value, this will be taken as next iteration `result` value and accumulate
      return result;
    }, {}); // empty object is the initial value for result object
  };

  downloadProposalForm(event: any) {
    window.open(
      "https://sbilposservices.sbilife.co.in/proposalpdf.aspx?prop=" +
        this.proposalData.PL_PROP_NUM,
      this.deviceService.getAnchorTarget(),
    );
  }

  isInforceProposal() {
    return (
      this.proposalData.PROPSTATUS.toLowerCase() == "inforce" ||
      this.proposalData.PROPSTATUS.toLowerCase() == "in force"
    );
  }

  getMedicalStatus() {
    const serviceName = this.apiNameListService.apiNameList.medicalRequirement;
    const resultTag = serviceName + "Result";
    var authkey = this.apiService.get104AuthKey();
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <strProposalNo>${this.proposalData.PL_PROP_NUM}</strProposalNo>
                                <strAuthKey>${authkey}</strAuthKey>
                            </${serviceName}>`;

              this.apiService.callServiceHits(
              serviceName,
              this.proposalData.PL_PROP_NUM,
              "",
            );

    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((data: any) => {
        data = data?.[resultTag];
        if (data == 0) {
        } else if (
          data.PolicyDetails !== undefined &&
          data.PolicyDetails !== null
        ) {
          data = data.PolicyDetails.Table;
          if (!Array.isArray(data)) data = [data];

          for (
            let documentIndex = 0;
            documentIndex < data.length;
            documentIndex++
          ) {
            const documentBlock = data[documentIndex];
            if (documentBlock !== undefined && documentBlock !== null) {
              this.proposalTrackerStatus.medical.medicalRequirement.push(
                documentBlock,
              );
            }
          }

          if (this.proposalTrackerStatus.medical.medicalRequirement.length > 0)
            this.proposalTrackerStatus.medical.status = this.pending_status;
        }
      });
  }

  getPaymentDetails() {
    var serviceName = this.isLogin
      ? this.apiNameListService.apiNameList.paymentDetails.post
      : this.apiNameListService.apiNameList.paymentDetails.pre;
    var resultTag = serviceName + "Result";
    var authkey = this.apiService.get104AuthKey();

    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strProposalNo>${
                              this.proposalData.PL_PROP_NUM
                            }</strProposalNo>
                            <strAuthKey>${authkey}</strAuthKey>
                            ${this.apiService.getSecurityParameters111(
                              this.dateMethods.dateDDShortMonthYYYYFromYYYYMMDD(
                                moment(
                                  this.proposalTrackerData.dob,
                                  "DD/MM/YYYY",
                                ).format("YYYY-MM-DD"),
                              ),
                              this.loginType,
                            )}
                        </${serviceName}>`;
    // the makepostrequest was POS before but now i made live because i got a feedabck that
    // in uat it is shwoing received and here pending so in uat it was makpostlive
    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((data: any) => {
        if (!this.isInforceProposal()) this.getShortage();
        data = data[resultTag];
        if (data == 0) {
          this.proposalTrackerStatus.payment.status = this.pending_status;
        } else if (
          data.PolicyDetails !== undefined &&
          data.PolicyDetails !== null
        ) {
          this.proposalTrackerStatus.payment.paymentData =
            data.PolicyDetails.Table;
          if (!Array.isArray(this.proposalTrackerStatus.payment.paymentData))
            this.proposalTrackerStatus.payment.paymentData = [
              this.proposalTrackerStatus.payment.paymentData,
            ];
          this.proposalTrackerStatus.payment.status = this.received_status;
        } else {
          this.proposalTrackerStatus.payment.status = this.pending_status;
        }
      });
  }

  getShortage() {
    var serviceName = this.apiNameListService.apiNameList.premiumShortage;
    var resultTag = serviceName + "Result";
    var authkey = this.apiService.get104AuthKey();
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <strProposalNo>${this.proposalData.PL_PROP_NUM}</strProposalNo>
                                <strSource>${this.source_1}</strSource>
                                <strAuthKey>${authkey}</strAuthKey>
                            </${serviceName}>`;
                            this.apiService.callServiceHits(
              serviceName,
              this.proposalData.PL_PROP_NUM,
              "",
            );
    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((data: any) => {
        const temp4 = data?.[resultTag];

        if (temp4 == 1) {
          // if (
          //     this.proposalTrackerStatus.payment.status ==
          //     this.received_status
          // ) {
          //     this.proposalTrackerStatus.payment.status =
          //         this.received_status;
          // } else {
          //     this.proposalTrackerStatus.payment.status =
          //         this.pending_status;
          // }
        } else {
          this.proposalTrackerStatus.payment.status = this.pending_status;
          if (typeof temp4 == "object" && temp4?.NewDataSet !== undefined) {
            var linkArr = [temp4.NewDataSet.Table[0]];
            this.proposalTrackerStatus.payment.shortageData = {
              url: linkArr[0]?.BITLY,
              isShortageAvailable: true,
            };
          } else if (typeof temp4 == "string") {
            this.proposalTrackerStatus.payment.shortageData = {
              url: temp4,
              isShortageAvailable: true,
            };
          }
        }
      });
  }

  getPolicyDispatchStatus() {
    if (!this.isPolicyGenerated(this.inputData.policyNumber)) return;

    this.policyDispatchService
      .getPolicyDispatchDetailsFromServer(
        this.inputData.policyNumber,
        String(
          this.dateMethods.dateDDShortMonthYYYYFromYYYYMMDD(
            moment(this.inputData.dob, "DD/MM/YYYY").format("YYYY-MM-DD"),
          ),
        ),
        this.loginType,
      )
      .then((response: any) => {
        if (response.status == 1 && response.data?.length > 0) {
          this.proposalTrackerStatus.policyDispatch.dispatchDetails =
            response.data;
          this.proposalTrackerStatus.policyDispatch.status =
            this.dispatched_status;
          this.proposalTrackerStatus.policyDocument.status =
            this.generated_status;
        }
      });
  }

  isPolicyGenerated(policyNumber: string) {
    if (
      policyNumber == undefined ||
      policyNumber == null ||
      policyNumber?.trim() == ""
    )
      return false;
    else return true;
  }

  getTPADetails() {
    var serviceName = this.apiNameListService.apiNameList.tpaDetails;
    var resultTag = serviceName + "Result";
    var authkey = this.apiService.get104AuthKey();
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                          <strProposalNo>${this.proposalData.PL_PROP_NUM}</strProposalNo>
                          <strAuthKey>${authkey}</strAuthKey>
                      </${serviceName}>`;

    this.apiService
      .makePostRequestPOS(serviceName, requestBody)
      .subscribe((data: any) => {
        data = data?.[resultTag];
        data = data?.NewDataSet?.Table;
        if (Array.isArray(data)) {
          data = data[0];
        }
        this.tpaCode = data?.TPATECHNICALID;
      });
  }

  validate(fnCalledFrom: any) {
    
    if (
      this.proposalTrackerStatus.customerVerification !== this.completed_status
    ) {
      var strUIN = "";
      var productDetails = {};
      this.productsDataService.allProductList.forEach((category: any) => {
        productDetails = category.products.filter((productObj: any) => {
          if (productObj.productCode == this.productCode) {
            strUIN = productObj.uinNumber;
            strUIN = strUIN?.replaceAll(" ", "");
            strUIN = strUIN.replace("UIN:", "");
            // this.uinNumber = strUIN.replace(")",'')
            this.uinNumber = strUIN;
            return productObj;
          }
        });
      });

      if (this.uinNumber !== "") {
        this.apiService
          .callServiceHits(this.METHOD_NAME_GET_PIVC_DETAILS, "", "")
          .then((resolve) => {
            this.getPIWCDetails(
              this.METHOD_NAME_GET_PIVC_DETAILS,
              fnCalledFrom,
            );
          })
          .catch((reject) => {});
      }
    }
  }

  getPIWCDetails(PIVC_FLAG: any, fnCalledFrom: any) {
    // this.proposalData.PL_PROP_NUM = '1KNB379988';
    var serviceName = "";
    var resultTag = "";
    var requestObject = "";
    var authkey = this.apiService.get104AuthKey();

    switch (PIVC_FLAG) {
      case this.METHOD_NAME_GET_PIVC_DETAILS:
        serviceName = this.isLogin
          ? this.apiNameListService.apiNameList.getDetailPIVCPost
          : this.apiNameListService.apiNameList.getDetailPIVCPre;
        resultTag = serviceName + "Result";

        requestObject = `<${serviceName} xmlns="http://tempuri.org/">
                                <PropNo>${
                                  this.proposalData.PL_PROP_NUM
                                }</PropNo>
                                <strAuthKey>${authkey}</strAuthKey>
                                ${this.apiService.getSecurityParameters(
                                  this.dateMethods.dateDDShortMonthYYYYFromYYYYMMDD(
                                    this.proposalTrackerData.dob,
                                  ),
                                  this.loginType,
                                )}
                            </${serviceName}>`;
        break;

      case "GETSTATUS":
        serviceName = "instaapi";
        resultTag = serviceName + "Result";
        requestObject = this.getPIVCStatusOrLinkRequestObject(
          this.uinNumber,
          "getPIVCLinkStatus",
          "",
        );
        break;

      case "GETLINK":
        serviceName = "instaapi";
        resultTag = serviceName + "Result";

        var strParse = this.outputPIVC.NewDataSet;
        strParse = strParse.Table;

        var CUSTOMER_NAME = strParse.CUSTOMER_NAME;
        CUSTOMER_NAME = CUSTOMER_NAME == undefined ? "" : CUSTOMER_NAME;

        var GENDER = strParse.GENDER;
        GENDER = GENDER == undefined ? "" : GENDER;

        var MOBILE_NUMBER = strParse.MOBILE_NUMBER;
        MOBILE_NUMBER = MOBILE_NUMBER == undefined ? "" : MOBILE_NUMBER;

        var DOB_PH = strParse.DOB_PH;
        DOB_PH = DOB_PH == undefined ? "" : DOB_PH;

        var SUM_ASSURED = strParse.SUM_ASSURED;
        SUM_ASSURED = SUM_ASSURED == undefined ? "" : SUM_ASSURED;

        var FREQUENCY = strParse.FREQUENCY;
        FREQUENCY = FREQUENCY == undefined ? "" : FREQUENCY;

        var PAYMENT_TERM = strParse.PAYMENT_TERM;
        PAYMENT_TERM = PAYMENT_TERM == undefined ? "" : PAYMENT_TERM;

        var BENEFIT_TERM = strParse.BENEFIT_TERM;
        BENEFIT_TERM = BENEFIT_TERM == undefined ? "" : BENEFIT_TERM;

        var PRODUCT = strParse.PRODUCT;
        PRODUCT = PRODUCT == undefined ? "" : PRODUCT;

        var PRODUCT_CATEGORY = strParse.PRODUCT_CATEGORY;
        PRODUCT_CATEGORY =
          PRODUCT_CATEGORY == undefined ? "" : PRODUCT_CATEGORY;

        var PLAN = strParse.NBD_PLAN_TYPE;
        PLAN = PLAN == undefined ? "" : PLAN;

        var RIDER1_SA = strParse.RIDER1_SA;
        RIDER1_SA = RIDER1_SA == undefined ? "" : RIDER1_SA;

        var RIDER1_TERM = strParse.RIDER1_TERM;
        RIDER1_TERM = RIDER1_TERM == undefined ? "" : RIDER1_TERM;

        var RIDER2_SA = strParse.RIDER2_SA;
        RIDER2_SA = RIDER2_SA == undefined ? "" : RIDER2_SA;

        var RIDER2_TERM = strParse.RIDER2_TERM;
        RIDER2_TERM = RIDER2_TERM == undefined ? "" : RIDER2_TERM;

        var RIDER3_SA = strParse.RIDER3_SA;
        RIDER3_SA = RIDER3_SA == undefined ? "" : RIDER3_SA;

        var RIDER3_TERM = strParse.RIDER3_TERM;
        RIDER3_TERM = RIDER3_TERM == undefined ? "" : RIDER3_TERM;

        var RIDER4_SA = strParse.RIDER4_SA;
        RIDER4_SA = RIDER4_SA == undefined ? "" : RIDER4_SA;

        var RIDER4_TERM = strParse.RIDER4_TERM;
        RIDER4_TERM = RIDER4_TERM == undefined ? "" : RIDER4_TERM;

        var MAILINGADDRESS1 = strParse.MAILINGADDRESS1;
        MAILINGADDRESS1 = MAILINGADDRESS1 == undefined ? "" : MAILINGADDRESS1;

        var MAILINGADDRESS2 = strParse.MAILINGADDRESS2;
        MAILINGADDRESS2 = MAILINGADDRESS2 == undefined ? "" : MAILINGADDRESS2;

        var MAILINGADDRESS3 = strParse.MAILINGADDRESS3;
        MAILINGADDRESS3 = MAILINGADDRESS3 == undefined ? "" : MAILINGADDRESS3;

        var MAILINGCITY = strParse.MAILINGCITY;
        MAILINGCITY = MAILINGCITY == undefined ? "" : MAILINGCITY;

        var MAILINGPINCODE = strParse.MAILINGPINCODE;
        MAILINGPINCODE = MAILINGPINCODE == undefined ? "" : MAILINGPINCODE;

        var MAILINGSTATE = strParse.MAILINGSTATE;
        MAILINGSTATE = MAILINGSTATE == undefined ? "" : MAILINGSTATE;

        var PERMANENTADDRESS1 = strParse.PERMANENTADDRESS1;
        PERMANENTADDRESS1 =
          PERMANENTADDRESS1 == undefined ? "" : PERMANENTADDRESS1;

        var PERMANENTADDRESS2 = strParse.PERMANENTADDRESS2;
        PERMANENTADDRESS2 =
          PERMANENTADDRESS2 == undefined ? "" : PERMANENTADDRESS2;

        var PERMANENTADDRESS3 = strParse.PERMANENTADDRESS3;
        PERMANENTADDRESS3 =
          PERMANENTADDRESS3 == undefined ? "" : PERMANENTADDRESS3;

        var PERMANENTCITY = strParse.PERMANENTCITY;
        PERMANENTCITY = PERMANENTCITY == undefined ? "" : PERMANENTCITY;

        var PERMANENTPINCODE = strParse.PERMANENTPINCODE;
        PERMANENTPINCODE =
          PERMANENTPINCODE == undefined ? "" : PERMANENTPINCODE;

        var PERMANENTSTATE = strParse.PERMANENTSTATE;
        PERMANENTSTATE = PERMANENTSTATE == undefined ? "" : PERMANENTSTATE;

        var EMAIL = strParse.EMAIL;
        EMAIL = EMAIL == undefined ? "" : EMAIL;

        var NOMINEE_NAME = strParse.NOMINEE_NAME;
        NOMINEE_NAME = NOMINEE_NAME == undefined ? "" : NOMINEE_NAME;

        var NOMINEE_RELATION = strParse.NOMINEE_RELATION;
        NOMINEE_RELATION =
          NOMINEE_RELATION == undefined ? "" : NOMINEE_RELATION;

        var PREFERED_LANG = strParse.PREFERED_LANG;
        PREFERED_LANG = PREFERED_LANG == undefined ? "" : PREFERED_LANG;

        var PROPOSER_OCCUPATION = strParse.PROPOSER_OCCUPATION;
        PROPOSER_OCCUPATION =
          PROPOSER_OCCUPATION == undefined ? "" : PROPOSER_OCCUPATION;

        var PREMIUM_AMOUNT = strParse.NBD_PREMIUM_AMT;
        PREMIUM_AMOUNT = PREMIUM_AMOUNT == undefined ? "" : PREMIUM_AMOUNT;

        var DISTRIBUTOR_ID = strParse.DISTRIBUTOR_ID;
        DISTRIBUTOR_ID = DISTRIBUTOR_ID == undefined ? "" : DISTRIBUTOR_ID;

        var CHANNEL_NAME = strParse.CHANNELNAME;
        CHANNEL_NAME = CHANNEL_NAME == undefined ? "" : CHANNEL_NAME;

        var PAYMENT_FREQUENCY = "",
          RIDER_NAME = "",
          POLICY_MATURITY_DATE = "",
          SOURCE = "",
          CASHIERING_BRANCH = "",
          ZONE = "",
          PREMIUM_POLICY_TYPE = PLAN,
          SALUTATION = "",
          REGION_NAME = "";

        var strBI4 = strParse.NBMD_BI_4;
        var strBI8 = strParse.NBMD_BI_8;

        strBI4 = Math.round(
          parseInt(strBI4 === "" || strBI4 == undefined ? "0" : strBI4),
        );
        strBI8 = Math.round(
          parseInt(strBI8 === "" || strBI8 == undefined ? "0" : strBI8),
        );

        //sbi_life_smart_bachat_code
        if (this.productCode === "2D") {
          if (RIDER1_SA !== null && RIDER1_SA != "") {
            RIDER_NAME =
              "Accidental Death and Total Permanent Disability Benefit";
          }
        }
        //sbi_life_smart_elite_code
        else if (this.productCode === "53") {
          if (RIDER1_SA !== null && RIDER1_SA !== "") {
            RIDER_NAME = "Accident Benefit";
          }
        }
        //sbi_life_smart_wealth_builder_code
        else if (this.productCode === "1K") {
          RIDER_NAME = "";
        }
        //sbi_life_smart_money_back_gold_code
        else if (this.productCode === "1N") {
          var str_rider_2_name = "";
          var str_rider_1_name = "";
          var str_rider_3_name = "";
          var str_rider_4_name = "";

          if (RIDER2_SA !== null && RIDER2_SA !== "") {
            str_rider_2_name =
              "SBI Life - Accidental Death Benefit (ADB) Rider (UIN: 111B015V02)";
          }
          if (RIDER1_SA !== null && RIDER1_SA !== "") {
            str_rider_1_name =
              "SBI Life - Preferred Term Rider (UIN: 111B014V02)";
          }
          if (RIDER3_SA != null && RIDER3_SA !== "") {
            str_rider_3_name =
              "SBI Life - Accidental Total and Permanent Disability Benefit Rider (UIN: 111B016V02)";
          }
          if (RIDER4_SA !== null && RIDER4_SA !== "") {
            str_rider_4_name =
              "SBI Life - Criti Care 13 Non - Linked Rider (UIN: 111B025V02)";
          }

          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }

          if (str_rider_3_name !== "") {
            str_rider_3_name = str_rider_3_name + ", ";
          }

          if (str_rider_4_name !== "") {
            str_rider_4_name = str_rider_4_name + ", ";
          }
          RIDER_NAME =
            str_rider_2_name +
            str_rider_1_name +
            str_rider_3_name +
            str_rider_4_name;
        }
        //sbi_life_smart_swadhan_plus_code
        else if (this.productCode === "1Z") {
          RIDER_NAME = "";
        }
        //sbi_life_smart_privilege_code
        else if (this.productCode === "2B") {
          RIDER_NAME = "";
        }
        //sbi_life_saral_maha_anand_code
        else if (this.productCode === "50") {
          if (RIDER1_SA != null && RIDER1_SA !== "") {
            RIDER_NAME = "Accidental Death Benefit Linked Rider";
          }
        }
        //sbi_life_smart_wealth_assure_code
        else if (this.productCode === "55") {
          if (RIDER1_SA != null && RIDER1_SA !== "") {
            RIDER_NAME = "Accidental Death Benefit option";
          }
        }
        //sbi_life_saral_pension_code
        else if (this.productCode === "2R") {
          if (RIDER1_SA != null && RIDER1_SA !== "") {
            RIDER_NAME = "Preferred Term Rider";
          }
        }
        //sbi_life_shubh_nivesh_code
        else if (this.productCode === "35") {
          var str_rider_2_name = "";
          var str_rider_1_name = "";
          var str_rider_3_name = "";

          if (RIDER1_SA != null && RIDER1_SA !== "") {
            str_rider_1_name = "Preferred Term Assurance Rider";
          }
          if (RIDER2_SA != null && RIDER2_SA !== "") {
            str_rider_2_name = "Accidental Death Benefit Rider";
          }
          if (RIDER3_SA != null && RIDER3_SA !== "") {
            str_rider_3_name =
              "Accidental Total and Permanent Disability Benefit Rider";
          }
          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }

          if (str_rider_3_name !== "") {
            str_rider_3_name = str_rider_3_name + ", ";
          }

          RIDER_NAME = str_rider_2_name + str_rider_1_name + str_rider_3_name;
        }
        //sbi_life_smart_income_protect_code
        else if (this.productCode === "1B") {
          var str_rider_1_name = "";
          var str_rider_2_name = "";
          var str_rider_3_name = "";
          var str_rider_4_name = "";

          if (RIDER1_SA != null && RIDER1_SA !== "") {
            str_rider_1_name = "Preferred Term Rider";
          }
          if (RIDER2_SA != null && RIDER2_SA !== "") {
            str_rider_2_name = "Accidental Death Benefit Rider";
          }
          if (RIDER3_SA != null && RIDER3_SA !== "") {
            str_rider_3_name =
              "Accidental Total and Permanent Disability Benefit Rider";
          }
          if (RIDER4_SA != null && RIDER4_SA !== "") {
            str_rider_4_name = "Criti Care 13 Non - Linked Rider";
          }
          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }

          if (str_rider_3_name !== "") {
            str_rider_3_name = str_rider_3_name + ", ";
          }
          if (str_rider_4_name !== "") {
            str_rider_4_name = str_rider_4_name + ", ";
          }
          RIDER_NAME =
            str_rider_2_name +
            str_rider_1_name +
            str_rider_3_name +
            str_rider_4_name;
        }
        //sbi_life_smart_women_advantage_code
        else if (this.productCode === "2C") {
          var str_rider_2_name = "";
          var str_rider_1_name = "";

          if (RIDER1_SA != null && RIDER1_SA !== "") {
            str_rider_1_name = "Critical Illness Benefit";
          }
          if (RIDER2_SA != null && RIDER2_SA !== "") {
            str_rider_2_name = "APC and CA  Option";
          }

          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }

          RIDER_NAME = str_rider_2_name + str_rider_1_name;
        }
        //sbi_life_saral_shield_code
        else if (this.productCode === "47") {
          var str_rider_2_name = "";
          var str_rider_1_name = "";

          if (RIDER1_SA != null && RIDER1_SA !== "") {
            str_rider_1_name = "Accidental Death Benefit Rider";
          }
          if (RIDER2_SA != null && RIDER2_SA !== "") {
            str_rider_2_name =
              "Accidental Total and Permanent Disability Benefit Rider";
          }

          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }
          RIDER_NAME = str_rider_2_name + str_rider_1_name;
        }
        //sbi_life_smart_shield_code
        else if (this.productCode === "45") {
          var str_rider_2_name = "";
          var str_rider_1_name = "";
          var str_rider_3_name = "";

          if (RIDER1_SA != null && RIDER1_SA !== "") {
            str_rider_1_name = "Accidental Death Benefit Rider";
          }
          if (RIDER2_SA != null && RIDER2_SA !== "") {
            str_rider_2_name =
              "Accidental Total and Permanent Disability Benefit Rider";
          }
          if (RIDER3_SA != null && RIDER3_SA !== "") {
            str_rider_3_name = "Criti Care 13 Non Linked Rider";
          }

          if (str_rider_2_name !== "") {
            str_rider_2_name = str_rider_2_name + ", ";
          }
          if (str_rider_1_name !== "") {
            str_rider_1_name = str_rider_1_name + ", ";
          }
          if (str_rider_3_name !== "") {
            str_rider_3_name = str_rider_1_name + ", ";
          }
          RIDER_NAME = str_rider_1_name + str_rider_2_name + str_rider_3_name;
        }

        if (CUSTOMER_NAME !== "") {
          var ProposerName_array = CUSTOMER_NAME.split(" ");
          SALUTATION = ProposerName_array[0];
        }

        var sbil_data =
          `<NewDataSet>` +
          `<Table>` +
          `<APP_SOURCE>SMARTADVISOR</APP_SOURCE>` +
          `<PROPOSAL_NUMBER>${this.proposalData.PL_PROP_NUM}</PROPOSAL_NUMBER>` +
          `<GENDER>${GENDER}</GENDER>` +
          `<CUSTOMER_NAME>${CUSTOMER_NAME}</CUSTOMER_NAME>` +
          `<MOBILE_NUMBER>${MOBILE_NUMBER}</MOBILE_NUMBER>` +
          `<DOB_PH>${DOB_PH}</DOB_PH>` +
          `<SUM_ASSURED>${SUM_ASSURED}</SUM_ASSURED>` +
          `<FREQUENCY>${FREQUENCY}</FREQUENCY>` +
          `<PAYMENT_TERM>${PAYMENT_TERM}</PAYMENT_TERM>` +
          `<BENEFIT_TERM>${BENEFIT_TERM}</BENEFIT_TERM>` +
          `<PRODUCT>${PRODUCT}</PRODUCT>` +
          `<PRODUCT_CATEGORY>${PRODUCT_CATEGORY}</PRODUCT_CATEGORY>` +
          `<PLAN>${PLAN}</PLAN>` +
          `<RIDER2_SA>${RIDER2_SA}</RIDER2_SA>` +
          `<RIDER2_TERM>${RIDER2_TERM}</RIDER2_TERM>` +
          `<MAILINGADDRESS1>${MAILINGADDRESS1}</MAILINGADDRESS1>` +
          `<MAILINGADDRESS2>${MAILINGADDRESS2}</MAILINGADDRESS2>` +
          `<MAILINGADDRESS3>${MAILINGADDRESS3}</MAILINGADDRESS3>` +
          `<MAILINGCITY>${MAILINGCITY}</MAILINGCITY>` +
          `<MAILINGPINCODE>${MAILINGPINCODE}</MAILINGPINCODE>` +
          `<MAILINGSTATE>${MAILINGSTATE}</MAILINGSTATE>` +
          `<PERMANENTADDRESS1>${PERMANENTADDRESS1}</PERMANENTADDRESS1>` +
          `<PERMANENTADDRESS2>${PERMANENTADDRESS2}</PERMANENTADDRESS2>` +
          `<PERMANENTADDRESS3>${PERMANENTADDRESS3}</PERMANENTADDRESS3>` +
          `<PERMANENTCITY>${PERMANENTCITY}</PERMANENTCITY>` +
          `<PERMANENTPINCODE>${PERMANENTPINCODE}</PERMANENTPINCODE>` +
          `<PERMANENTSTATE>${PERMANENTSTATE}</PERMANENTSTATE>` +
          `<EMAIL>${EMAIL}</EMAIL>` +
          `<NOMINEE_NAME>${NOMINEE_NAME}</NOMINEE_NAME>` +
          `<NOMINEE_RELATION>${NOMINEE_RELATION}</NOMINEE_RELATION>` +
          `<PREFERED_LANG>${PREFERED_LANG}</PREFERED_LANG>` +
          `<PROPOSER_OCCUPATION>${PROPOSER_OCCUPATION}</PROPOSER_OCCUPATION>` +
          `<SALUTATION>${SALUTATION}</SALUTATION>` +
          `<UIN_NO>${this.uinNumber}</UIN_NO>` +
          `<PREMIUM_AMOUNT>${PREMIUM_AMOUNT}</PREMIUM_AMOUNT>` +
          `<PAYMENT_FREQUENCY>${PAYMENT_FREQUENCY}</PAYMENT_FREQUENCY>` +
          `<RIDER_NAME>${RIDER_NAME}</RIDER_NAME>` +
          `<POLICY_MATURITY_DATE>${POLICY_MATURITY_DATE}</POLICY_MATURITY_DATE>` +
          `<BI_4>${strBI4}</BI_4>` +
          `<BI_8>${strBI8}</BI_8>` +
          `<DISTRIBUTOR_ID>${DISTRIBUTOR_ID}</DISTRIBUTOR_ID>` +
          `<CHANNEL_NAME>${CHANNEL_NAME}</CHANNEL_NAME>` +
          `<REGION_NAME>${REGION_NAME}</REGION_NAME>` +
          `<SOURCE>${SOURCE}</SOURCE>` +
          `<CASHIERING_BRANCH>${CASHIERING_BRANCH}</CASHIERING_BRANCH>` +
          `<ZONE>${ZONE}</ZONE>` +
          `<PREMIUM_POLICY_TYPE>${PREMIUM_POLICY_TYPE}</PREMIUM_POLICY_TYPE>` +
          `</Table>` +
          `</NewDataSet>`;
        sbil_data = this.apiService.escapeInputHTML(sbil_data);
        requestObject = this.getPIVCStatusOrLinkRequestObject(
          this.uinNumber,
          "getProposalPIVCLink",
          sbil_data,
        );

        break;
    }
    this.apiService.callServiceHits(
              serviceName,
              this.proposalData.PL_PROP_NUM,
              "",
            );

    this.apiService
      .makePostRequestPOS(serviceName, requestObject)
      .subscribe((response: any) => {
        // self.showLoader();
        if (PIVC_FLAG === this.METHOD_NAME_GET_PIVC_DETAILS) {
          var temp4 = response[resultTag];

          if (temp4 == 0) {
            this.proposalTrackerStatus.customerVerification =
              this.completed_status;
          }
          if (fnCalledFrom == "onLoad" && temp4 == 0) {
            return false;
          }
          if (temp4 == 0) {
            this.displayPopupUp.showPopUp("No Verification Pending.");
            return false;
          }

          this.outputPIVC = temp4;

          try {
            if (this.outputPIVC != "0") {
              //call get status service
              if (fnCalledFrom == "onLoad") {
                this.getPIWCDetails("GETSTATUS", fnCalledFrom);
              } else {
                this.getPIWCDetails("GETSTATUS", "");
              }
            } else {
              this.displayPopupUp.showPopUp(
                "This Proposal Number Dont have any details.",
              );
            }
            return false
          } catch (e) {
            // document.getElementById('linkTitle').innerHTML = "";
            // document.getElementById('linkBodyMsg').innerHTML = "No Verification Pending.";
            // showPopup();
          }
        } else {
          var jsonObj = JSON.parse(response?.[resultTag]);

          var PIVCLink_status = jsonObj.status;
          var PIVC_msg = jsonObj.msg;

          if (PIVCLink_status) {
            var PIVC_output = jsonObj.output;

            var json_output = PIVC_output;

            var completed_status_text = json_output?.completed_status_text;
            var pivc_completed_status = json_output?.completed_status;

            if (PIVC_FLAG === "GETSTATUS") {
              if (
                !pivc_completed_status ||
                completed_status_text === "Not Completed"
              ) {
                if (fnCalledFrom !== "onLoad") {
                  this.openGetLinkModal(
                    "You will now be redirected for completing the declaration and undergoing video based verification.",
                  );
                }
              } else if (pivc_completed_status) {
                this.outputPIVC = "";
                // this.productCode = '';
                // strUIN = '';
                this.proposalTrackerStatus = this.completed_status;
                if (fnCalledFrom !== "onLoad") {
                  this.displayPopupUp.showPopUp("PIVC Completed !!");
                }
              }
            } else if (PIVC_FLAG === "GETLINK") {
              try {
                PIVC_output = jsonObj.output;
                var short_url = json_output?.short_url;
                window.open(short_url, this.deviceService.getAnchorTarget());
              } catch (e) {
                // document.getElementById('linkTitle').innerHTML = "";
                // document.getElementById('linkBodyMsg').innerHTML = "No Verification Pending.";
                // showPopup();
              }
            }

            // alert(PIVC_msg);
            // document.getElementById('linkTitle').innerHTML = "";
            // document.getElementById('linkBodyMsg').innerHTML = PIVC_msg;
            // showPopup();
          } else if (PIVC_msg === "Invalid proposal number!") {
            if (fnCalledFrom !== "onLoad") {
              this.openGetLinkModal(
                "You will now be redirected for completing the declaration and undergoing video based verification.",
              );
            }
          } else {
            this.displayPopupUp.showPopUp(PIVC_msg);
          }
        }
        return true
      });
  }

  getPIVCStatusOrLinkRequestObject(
    strUIN: any,
    serviceName: any,
    sbilData: any,
  ) {
    return `<instaapi xmlns="http://tempuri.org/">
                <strInput>
                    {
                        "sbil_proposal_no": ${this.proposalData.PL_PROP_NUM},
                        "sbil_source":"SMARTADVISOR",
                        "sbil_uin_no": ${strUIN},
                        "sbil_data": "${sbilData == "" ? "" : sbilData}",
                        "sbil_environment":"P",
                        "SERVICE_NAME":${serviceName}
                    }
                </strInput>
            </instaapi>`;
  }

  openGetLinkModal(msg: any) {
    this.displayPopupUp.buttonName = "Schedule Now";
    this.displayPopupUp.showPopUp(
      `PIWC Process : ${this.proposalData.PL_PROP_NUM}</br></br>${msg}`,
      () => {
        this.getPIWCDetails("GETLINK", "");
      },
    );
  }

  /* ******************* ON CLICK FUNCTIONS ******************** */

  onClickPaymentTab() {
    if (this.activeTab == "payment") {
      this.apiService.callServiceHits(
        "proposalTrackingPage_paymentTab",
        this.proposalTrackerData.customerMobile +
          "_" +
          this.proposalData.PL_PROP_NUM,
        "",
      );
    }
  }

  onClickRequirementsTab() {
    if (this.activeTab == "additionalRequirements") {
      this.apiService.callServiceHits(
        "proposalTrackingPage_RequirementTab",
        this.proposalTrackerData.customerMobile +
          "_" +
          this.proposalData.PL_PROP_NUM,
        "",
      );
    }
  }

  onClickPolicyDispatchTab() {
    if (this.activeTab == "policyDocumentDispatch") {
      this.apiService.callServiceHits(
        "proposalTrackingPage_PolicyDispatchTab",
        this.proposalTrackerData.customerMobile +
          "_" +
          this.proposalData.PL_PROP_NUM,
        "",
      );
    }
  }

  onScheduleMedAppointment() {
    this.isWillingToScheduleAppointment = true;
  }

  generateOtp(otpGeneratedFor:any){
 this.otpPopup.openModal({
      logintype: this.loginType,
      otptype: 'global',
      policynumber: this.proposalData.POLICYNUMBER,
      dob: this.proposalTrackerData.dob,
      inputs:{
        mobileNumber:this.proposalTrackerData.customerMobile
      }
    })
    this.otpGeneratedFor = otpGeneratedFor;

  }

   onOTPSucess = (event: any) => {
    this.otpSentMsg = "";
    
    this.otpGeneratedFor = "";
  };

    onOtpResult(event: { success: boolean; otp?: string }) {
    if (event.success) {
//  this.otpGeneratedFor = "viewProposal";
      this.otpSentMsg = "";
    switch (this.otpGeneratedFor) {
      case "viewProposal":
        this.downloadProposalForm(event);
        break;

      case "policydocument":
        if (!this.isPolicyGenerated(this.inputData.policyNumber)) {
          this.displayPopupUp.showPopUp(
            "Policy has not been generated for your proposal yet.",
          );
          return;
        }
        this.documentsService
          .getPolicyDocDownload(this.inputData, this.loginType)
          .then((response: any) => {})
          .catch((err: any) => {
            this.displayPopupUp.showPopUp(err);
          });
        break;

      default:
        break;
    }
    this.otpGeneratedFor = "";

  
      // 
      // this.otpGeneratedFor = "policydocument";
      // switch (this.otpGeneratedFor) {
      //   case "policydocument":
      //     const inputData = {
      //       // proposalNumber: this.otpPopupUp.data.PL_PROP_NUM,
      //       dob:this.proposalTrackerData.dob,
      //       policyNumber:this.proposalData.POLICYNUMBER,
      //     };
      //     console.log(inputData,"inputData")
      //     this.documentsService
      //       .getPolicyDocDownload(inputData, this.loginType)
      //       .then((response: any) => {
             
      //       })
      //       .catch((err: any) => {
      //         this.displayPopupUp.showPopUp(err);
      //       });
      //     break;
  
      //   default:
      //     break;
      // }
    
    } else {
      console.log('OTP validation failed');
    }
  }


  generateOTP(otpPurpose: string) {
    this.otpVerificationService
      .generateOTPGlobal(
        this.proposalTrackerData.customerMobile,
        this.proposalTrackerData.customerEmail,
      )
      .then((response) => {
        if (response == 1) {
          this.otpSentMsg = this.stringConstants.getOTPSentMsg(
            this.proposalTrackerData.customerMobile,
            this.proposalTrackerData.customerEmail,
          );
          this.otpGeneratedFor = otpPurpose;
        } else if (response == 2) {
          this.displayPopupUp.showPopUp(
            this.stringConstants.mobileNotRegistered,
          );
        } else {
          this.displayPopupUp.showPopUp(this.stringConstants.serviceFailureMsg);
        }
      });
  }

  onOTPSucess1(event: any) {
    this.otpSentMsg = "";
    switch (this.otpGeneratedFor) {
      case "viewProposal":
        this.downloadProposalForm(event);
        break;

      case "policydocument":
        if (!this.isPolicyGenerated(this.inputData.policyNumber)) {
          this.displayPopupUp.showPopUp(
            "Policy has not been generated for your proposal yet.",
          );
          return;
        }
        this.documentsService
          .getPolicyDocDownload(this.inputData, this.loginType)
          .then((response: any) => {})
          .catch((err: any) => {
            this.displayPopupUp.showPopUp(err);
          });
        break;

      default:
        break;
    }
    this.otpGeneratedFor = "";
  }

  sendASPLink() {
    var serviceName = (
      this.apiNameListService.apiNameList.sendBitlyLink as any
    )?.[this.loginType];
    var resultTag = serviceName + "Result";

    this.apiService
      .callServiceHits(serviceName, this.proposalData.PL_PROP_NUM, "")
      .then((response) => {
        var authkey = this.apiService.get104AuthKey();
        let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strProposalNo>${
                                          this.proposalData.PL_PROP_NUM
                                        }</strProposalNo>
                                        <strMobile>${this.proposalTrackerData.customerMobile}</strMobile>
                                        <strAuthKey>${authkey}</strAuthKey>
                                        ${this.apiService.getSecurityParameters(
                                          this.proposalTrackerData.dob,
                                          this.loginType,
                                        )}
                                    </${serviceName}>`;

        this.apiService
          .makePostRequestPOS(`${serviceName}`, requestBody)
          .subscribe((data: any) => {
            if (data?.[resultTag] == 1) {
              this.displayPopupUp.showPopUp(
                "Link sent successfully to registered your mobile number",
              );
            } else {
              this.displayPopupUp.showPopUp(
                "Failed to send link. Try again later",
              );
            }
          });
      });
  }

  closeVideo() {
    this.productVideo.isToDisplay = false;
  }

  onProductVideoClick() {
    for (
      let categoryIndex = 0;
      categoryIndex < this.productsDataService.allProductList.length;
      categoryIndex++
    ) {
      var category = this.productsDataService.allProductList[categoryIndex];

      for (
        let productIndex = 0;
        productIndex < category.products.length;
        productIndex++
      ) {
        var product = category.products[productIndex];
        if (product.productCode == this.productCode) {
          if (
            product.videoLinkUrl !== undefined &&
            product.videoLinkUrl !== null &&
            product.videoLinkUrl !== ""
          ) {
            this.productVideo = {
              isAvailable: true,
              url: product.videoLinkUrl,
              isToDisplay: true,
            };
          } else {
            this.displayPopupUp.showPopUp(
              this.stringConstants.productVideoNotAvailable,
            );
          }
          break;
        }
      }
    }
    if (!this.productVideo.isAvailable) {
      this.displayPopupUp.showPopUp(
        this.stringConstants.productVideoNotAvailable,
      );
    }
  }

  validateAppointmentScheduleForm() {
    var tpa = this.tpaId;
    var date = this.appointmentDateId;
    if (date == "" || date == null || date == undefined) {
      this.appointmentScheduleErrId = "Select your preferred date and time";
      return false;
    }
    this.appointmentScheduleErrId = "";
    var time = this.appointmentTimeId;
    var time24HrsFormat: any = "";

    try {
      if (
        time.toLowerCase().includes("am") ||
        time.toLowerCase().includes("pm")
      ) {
        time24HrsFormat = Number(
          this.dateMethods.convert24HrsFormat(time).replace(":", "."),
        );
      } else {
        time24HrsFormat = Number(time.replace(":", "."));
        time = this.dateMethods.convert12HrsFormat(time);
      }
    } catch (error) {}

    if (time == "" || time24HrsFormat < "7.30" || time24HrsFormat > "19.30") {
      this.appointmentScheduleErrId = "Select time between 7:30AM to 7:30PM";
      return false;
    } else {
      try {
        var tpa = this.tpaArray[this.tpaCode];
        if (tpa !== undefined && tpa !== null && tpa !== "") {
          var holderName = `${this.proposalData.PR_FULL_NM}`;
          var holderDOB = this.proposalTrackerData.dob;
          
          var emailIds = this.encryptionService.rot47(
            "EA2>2?286>6?EoD3:=:76]4@]:?[56G6?5C2]A2?5J2oD3:=:76]4@]:?[E2?F;2]F<2C56oD3:=:76]4@]:?[592?2?;2J]<2C2?;6oD3:=:76]4@]:?[D9C66=2<D9>:]?2:CoD3:=:76]4@]:?",
          );
          this.sendEmailService
            .sendMailNew(
              "",
              "",
              emailIds,
              this.sendEmailService.sendMailConfig.medicalAppointment,
              this.proposalData.PL_PROP_NUM,
              holderName,
              holderDOB,
              this.proposalData.PL_PROP_NUM,
              date,
              time,
            )
            .then((data) => {
              if (data == 1) {
                this.displayPopupUp.showPopUp(
                  "Your request to schedule medical appointment has been submitted successfully",
                );
              } else {
                this.displayPopupUp.showPopUp(
                  "Failed to schedule your appointment. Kindly contact nearest SBI Life Branch.",
                );
              }
              this.isWillingToScheduleAppointment = false;
            });
        } else {
          this.displayPopupUp.showPopUp(this.stringConstants.serviceFailureMsg);
        }
      } catch (error) {}
    }
    return;
  }

  navigateToProposalsDocumentUpload() {
    const trackingPageRoute =
      this.loginType == "post"
        ? "/post/proposal-document-upload"
        : "/proposal-document-upload";
    this.router.navigate([trackingPageRoute]);
  }
}
function getPIVCStatusOrLinkRequestObject(
  strUIN: any,
  arg1: string,
  sbil_data: string,
): any {
  throw new Error("Function not implemented.");
}

