import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import moment from 'moment';
import { PDFDocument, rgb } from 'pdf-lib';
import { map } from 'rxjs';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { FileUploadService } from '../../../services/file-upload-Service/file-upload.service';
import { ValidationService } from '../../../services/validation-Service/validation.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { AbrRiderPdfService } from './abr-rider-pdf.service';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class AbrRiderDetailsService {
  constructor(
    private apiService: ApiServiceService,
    public validationService: ValidationService,
    private sessionStorageService: SessionStorageService,
    private encryptDecryptService: EncryptionService,
    private fileUploadService: FileUploadService,
    private AbrPdfService: AbrRiderPdfService,
  ) {}
  calculatePremium(apiName: any, requestBody: any) {
    return this.apiService.makePostRequestPOS(apiName, requestBody).pipe(
      map((res: any) => {
        try {
          console.log(res);
          return res.getPremiumAbrCalciResult.AbrPremiumService;
        } catch (err) {}
      }),
    );
  }

  generateABRRiderXML(
    policyRiderForm: any,
    policyDetails: any,
    premiumData: any,
    adbRiderCoverage: any,
    atpdRiderCoverage: any,
    baseCoverage: any,
    isEmandatePresent: any,
    isSTP: any,
    existingADBFaceAmount: any,
    existingAPPD_ATPDFaceAmount: any,
  ) {
    return new Promise(async (resolve, reject) => {
      const today = new Date();
      const holderdob = moment(policyDetails?.HOLDERPERSONDOB, 'MM-DD-YYYY');
      const LaDob = moment(policyDetails.LIFEASSUREDDOB, 'MM-DD-YYYY');
      // const referenceDate = moment(
      //   policyDetails?.dateOfCommencement,
      //   "DD-MMM-YYYY"
      // ).set("year", today.getFullYear());
      const todayMoment = moment(); // today
      let referenceDate = moment(
        policyDetails?.dateOfCommencement,
        'DD-MMM-YYYY',
      ).year(todayMoment.year());
      if (referenceDate.isBefore(todayMoment, 'day')) {
        referenceDate.add(1, 'year');
      }
      console.log(referenceDate.format('DD-MMM-YYYY'));
      const dob = moment(LaDob || holderdob, 'DD-MMM-YYYY');

      const age: any = referenceDate.diff(dob, 'years');
      let totalSumassured =
        parseFloat(policyDetails?.SUM_ASSURED || 0) +
        (policyRiderForm?.showADB
          ? parseFloat(policyRiderForm?.sumAmount || 0)
          : 0) +
        (policyRiderForm?.showATPD
          ? parseFloat(policyRiderForm?.sumAmountATPD || 0)
          : 0);
      const date = new Date(); // today
      date.setFullYear(
        date.getFullYear() + parseInt(policyDetails?.OutstandingPPT, 10),
      );
      const newEndRiderDate = date.toLocaleDateString('en-US');
      // const today = new Date();

      const docDate = new Date(policyDetails?.dateOfCommencement);
      // Set year to current year first
      docDate.setFullYear(today.getFullYear());
      // If the date has already passed this year, move to next year
      if (docDate < today) {
        docDate.setFullYear(today.getFullYear() + 1);
      }
      const basicTaxAmount =
        policyRiderForm?.GrossAmount - policyRiderForm?.PremiumAmount;
      const reasons = isSTP.reasons.join(',');
      // if (adbRiderCoverage?.SERIES_FLAG) {
      //   reject("Series flag not valid");
      // }
      let xmlstr = `<?xml version='1.0' encoding='utf-8'?>
                    <Detail>
                      <PL_PROP_NUM>${
                        policyDetails?.policyProposalNumber
                      }</PL_PROP_NUM>
                      <CVRG_ID>${baseCoverage?.CVRG_ID ?? 0}</CVRG_ID>
                      <BASE_SUM_ASSURED>${
                        policyDetails?.SUM_ASSURED || 0
                      }</BASE_SUM_ASSURED>
                      <BASE_PREMIUM>${(Number(policyDetails?.INST_PREM) || '0')
                        .toString()
                        .replace(/-/g, '')}</BASE_PREMIUM>
                      <TOTAL_PREMIUM>${
                        policyDetails.premiumAmountPayale ?? 0
                      }</TOTAL_PREMIUM>
                      <PR_PROD_CD>${
                        policyDetails?.PRODUCTTECHNICALID
                      }</PR_PROD_CD>
                      <POLICY_STATUS>${policyDetails?.STATUS}</POLICY_STATUS>
                      <PROCESS_FLG>${
                        policyRiderForm?.isSTP == 'Y'
                          ? isEmandatePresent
                            ? 'M'
                            : 'N'
                          : 'N'
                      }</PROCESS_FLG>
                      <AGE_ENTRY>${age}</AGE_ENTRY>
                      <FLAG_TRANS>N</FLAG_TRANS>
                      <REC_ADD_DT>${moment().format('MM/DD/YYYY')}</REC_ADD_DT>
                      <REC_UPDT_DT>${moment().format(
                        'MM/DD/YYYY',
                      )}</REC_UPDT_DT>
                      <SOURCE>BRN</SOURCE>
                      <SOURCE_ID>${policyDetails?.PL_SYS}</SOURCE_ID>
                      <SOURCE_UID>${
                        policyDetails?.SERVICEBRANCHOPS
                      }</SOURCE_UID>
                      <SA_MF>0</SA_MF>
                      <REMARKS>${
                        policyRiderForm?.isSTP == 'Y'
                          ? isEmandatePresent
                            ? 'Mandate Pending for process completion'
                            : 'Accepted- Awaiting Premium payment'
                          : 'In Progress'
                      }</REMARKS>
                      <PROPOSER_CLIENT_ID>${
                        policyDetails?.CUSTOMER_ID
                      }</PROPOSER_CLIENT_ID>
                      <LA_CLIENT_ID>${policyDetails?.CUSTOMER_ID}</LA_CLIENT_ID>
                      <LA_OCCUPATION>${
                        policyRiderForm?.occupationCategory || ''
                      }</LA_OCCUPATION>
                      <PROPOSER_OCCUPATION>${
                        policyRiderForm?.occupationCategory || ''
                      }</PROPOSER_OCCUPATION>
                      <LA_RESIDENT_STATUS>${
                        policyRiderForm?.nationality == '01' ? '01' : '02'
                      }</LA_RESIDENT_STATUS>
                      <LA_NATIONALITY>${
                        policyRiderForm?.nationality || ''
                      }</LA_NATIONALITY>
                      <LA_CURRENT_RESIDENT>${
                        policyRiderForm?.countryOfResidence || ''
                      }</LA_CURRENT_RESIDENT>
                      <MED_ANS_Q1>${
                        policyRiderForm?.insuranceHistory ? 'Y' : 'N'
                      }</MED_ANS_Q1>
                      <MED_ANS_Q2>${
                        policyRiderForm?.occupationalHazard ? 'Y' : 'N'
                      }</MED_ANS_Q2>
                      <MED_ANS_Q3>${
                        policyRiderForm?.hazardousActivity ? 'Y' : 'N'
                      }</MED_ANS_Q3>
                      <PREMIUM_RECEIVED>N</PREMIUM_RECEIVED>
                      <ANNIVERSARY>${moment(docDate).format(
                        'MM/DD/YYYY',
                      )}</ANNIVERSARY>
                      <RIDER_STP_NSTP_FLAG>${
                        policyRiderForm?.isSTP
                      }</RIDER_STP_NSTP_FLAG>
                      <TOTAL_SUMASSURED>${totalSumassured}</TOTAL_SUMASSURED>
                      <LA_DOB>${moment(
                        policyDetails?.HOLDERPERSONDOB,
                        'MM-DD-YYYY',
                      ).format('MM/DD/YYYY')}</LA_DOB>
                      <BASE_PPT_TERM>${
                        policyDetails?.PAYMENT_TERM
                      }</BASE_PPT_TERM>
                      <BASE_POLICY_TERM>${
                        policyDetails?.BENEFIT_TERM
                      }</BASE_POLICY_TERM>
                      <RIDER1_SUM_ASSURED>${
                        policyRiderForm?.showADB
                          ? policyRiderForm?.sumAmount
                          : 0
                      }</RIDER1_SUM_ASSURED>
                      <RIDER2_SUM_ASSURED>${
                        policyRiderForm?.showATPD
                          ? policyRiderForm?.sumAmountATPD
                          : 0
                      }</RIDER2_SUM_ASSURED>
                      <RIDER1_POLICY_TERM>${
                        policyRiderForm?.showADB
                          ? policyRiderForm?.adbpolicyTerm
                          : 0
                      }</RIDER1_POLICY_TERM>
                      <RIDER2_POLICY_TERM>${
                        policyRiderForm?.showATPD
                          ? policyRiderForm?.atpdpolicyTerm
                          : 0
                      }</RIDER2_POLICY_TERM>
                      <RIDER1_PPT_TERM>${
                        policyRiderForm?.showADB
                          ? policyDetails?.OutstandingPPT
                          : 0
                      }</RIDER1_PPT_TERM>
                      <RIDER2_PPT_TERM>${
                        policyRiderForm?.showATPD
                          ? policyDetails?.OutstandingPPT
                          : 0
                      }</RIDER2_PPT_TERM>
                      <RIDER1_START_DT>${
                        policyRiderForm?.showADB
                          ? moment().format('MM/DD/YYYY')
                          : ''
                      }</RIDER1_START_DT>
                      <RIDER2_START_DT>${
                        policyRiderForm?.showATPD
                          ? moment().format('MM/DD/YYYY')
                          : ''
                      }</RIDER2_START_DT>
                      <RIDER1_END_DT>${
                        policyRiderForm?.showADB ? newEndRiderDate : ''
                      }</RIDER1_END_DT>
                      <RIDER2_END_DT>${
                        policyRiderForm?.showATPD ? newEndRiderDate : ''
                      }</RIDER2_END_DT>
                      <RIDER1_PREMIUM>${
                        policyRiderForm?.showADB
                          ? parseFloat(
                              policyRiderForm?.ADBpremiumAmount.replace(
                                /,/g,
                                '',
                              ),
                            )
                          : 0
                      }</RIDER1_PREMIUM>
                      <RIDER2_PREMIUM>${
                        policyRiderForm?.showATPD
                          ? parseFloat(
                              policyRiderForm?.ATPDPremiumAmount.replace(
                                /,/g,
                                '',
                              ),
                            )
                          : 0
                      }</RIDER2_PREMIUM>
                      <CVRG_ID1>${
                        policyRiderForm?.showADB
                          ? (adbRiderCoverage?.CVRG_ID ?? 0)
                          : 0
                      }</CVRG_ID1>
                      <CVRG_ID2>${
                        policyRiderForm?.showATPD
                          ? (atpdRiderCoverage?.CVRG_ID ?? 0)
                          : 0
                      }</CVRG_ID2>
                      <PL_POL_NUM>${policyRiderForm.policyNumber}</PL_POL_NUM>
                      <MED_ANS_Q4>${
                        policyRiderForm.healthCondition ? 'Y' : 'N'
                      }</MED_ANS_Q4>
                      <SERIES_FLAG>${
                        adbRiderCoverage?.SERIES_FLAG ?? 0
                      }</SERIES_FLAG>
                      <PROPOSER_INSURED>Y</PROPOSER_INSURED>
                      <RIDER_COUNT>${
                        (policyRiderForm?.showADB ? 1 : 0) +
                        (policyRiderForm?.showATPD ? 1 : 0)
                      }</RIDER_COUNT>
                      <APPLICATION_DATE>${moment().format(
                        'MM/DD/YYYY',
                      )}</APPLICATION_DATE>
                    <RIDER1_SGST>${
                      (parseFloat(premiumData?.AdbRiderTax) || 0) / 2
                    }</RIDER1_SGST>
                      <RIDER1_CGST>${
                        (parseFloat(premiumData?.AdbRiderTax) || 0) / 2
                      }</RIDER1_CGST>
                      <RIDER1_IGST>0</RIDER1_IGST>
                      <RIDER2_SGST>${
                        (parseFloat(premiumData?.AppdRiderTax) || 0) / 2
                      }</RIDER2_SGST>
                      <RIDER2_CGST>${
                        (parseFloat(premiumData?.AppdRiderTax) || 0) / 2
                      }</RIDER2_CGST>
                      <RIDER2_IGST>0</RIDER2_IGST>
                      <FUP>${moment(
                        policyDetails.unpaidPremium,
                        'DD-MMM-YYYY',
                      ).format('MM/DD/YYYY')}</FUP>
                      <UNDERWRITING_DECISION_STATUS>${
                        policyRiderForm?.isSTP == 'Y'
                          ? isEmandatePresent
                            ? 'Mandate Pending for process completion'
                            : 'Accepted- Awaiting Premium payment'
                          : 'In Progress'
                      }</UNDERWRITING_DECISION_STATUS>
                      <PREMIUM_PAYING_FREQUENCY>${this.getFrenchFrequency(
                        policyDetails?.FREQUENCY.toLowerCase(),
                      )}</PREMIUM_PAYING_FREQUENCY>
                      <PC_BENEFIT_TM>${
                        policyDetails?.BENEFIT_TERM
                      }</PC_BENEFIT_TM>
                      <MED_ANS_Q1_DESC>${
                        policyRiderForm?.insuranceHistory
                          ? `${policyRiderForm?.insuranceHistoryDetails}`
                          : 'N'
                      }</MED_ANS_Q1_DESC>
                      <MED_ANS_Q2_DESC>${
                        policyRiderForm?.occupationalHazard
                          ? `${policyRiderForm?.occupationalHazardDetails}`
                          : 'N'
                      }</MED_ANS_Q2_DESC>
                      <MED_ANS_Q3_DESC>${
                        policyRiderForm?.hazardousActivity
                          ? `${policyRiderForm?.hazardousActivityDetails}`
                          : 'N'
                      }</MED_ANS_Q3_DESC>
                      <MED_ANS_Q4_DESC>${
                        policyRiderForm?.healthCondition
                          ? `${policyRiderForm?.healthConditionDetails}`
                          : 'N'
                      }</MED_ANS_Q4_DESC>
                      <IS_EXISTING_MANDATE>${
                        isEmandatePresent ? 'Y' : 'N'
                      }</IS_EXISTING_MANDATE>
                      <IS_NEW_MANDATE>N</IS_NEW_MANDATE>
                      <CHANNEL_TYPE>${policyDetails?.CHANNELTYPE}</CHANNEL_TYPE>
                      <PROPOSAL_CATEGORY>${
                        policyDetails?.policycategory
                      }</PROPOSAL_CATEGORY>
                      <OCCUPATION_CHANGE_FLAG>${
                        policyRiderForm?.occupationNew ? 'Y' : 'N'
                      }</OCCUPATION_CHANGE_FLAG>
                      <NATIONALITY_CHANGE_FLAG>${
                        policyRiderForm?.nationalityNew ? 'Y' : 'N'
                      }</NATIONALITY_CHANGE_FLAG>
                      <MANDATEMAX_AMOUNT>${
                        isEmandatePresent ? policyRiderForm?.mandateAmount : 0
                      }</MANDATEMAX_AMOUNT>
                      <BASIC_TAX_AMOUNT>${0}</BASIC_TAX_AMOUNT>
                      <AGENT_OWN_LIFE_FLAG>${
                        policyDetails?.AGENTOWNLIFEFLAG
                      }</AGENT_OWN_LIFE_FLAG>
                      <NATURE_OF_DUTIES>${
                        policyRiderForm?.natureOfDuties
                      }</NATURE_OF_DUTIES>
                      <STAFF_FLAG>${
                        policyDetails?.HOLDERSTAFFFLAG?.toUpperCase() == 'NO'
                          ? 'N'
                          : 'Y'
                      }</STAFF_FLAG>
                      <FORCE_NO>${
                        policyRiderForm?.defenceDetails?.employeeNo ?? ''
                      }</FORCE_NO>
                      <FORCE_NAME>${
                        policyRiderForm?.defenceDetails?.forceName ?? ''
                      }</FORCE_NAME>
                      <FORCE_DESIGNATION>${
                        policyRiderForm?.defenceDetails?.designation ?? ''
                      }</FORCE_DESIGNATION>
                      <POSTING_CITY>${
                        policyRiderForm?.defenceDetails?.postingCity ?? ''
                      }</POSTING_CITY>
                      <FORCE_STATE>${
                        policyRiderForm?.defenceDetails?.postingState ?? ''
                      }</FORCE_STATE>
                      <NSTP_RULE_FAILURE>${reasons}</NSTP_RULE_FAILURE>
                      <SALUTATION>${
                        policyDetails?.HOLDERPERSONGENDER?.toLowerCase() ===
                        'male'
                          ? 'MR.'
                          : 'MS.'
                      }</SALUTATION>
                      <FIRST_NAME>${
                        policyDetails?.HOLDER_FIRSTNAME ?? ''
                      }</FIRST_NAME>
                      <MIDDLE_NAME>${
                        policyDetails?.HOLDER_MIDDLENAME ?? ''
                      }</MIDDLE_NAME>
                      <LAST_NAME>${
                        policyDetails?.HOLDER_LASTNAME ?? ''
                      }</LAST_NAME>
                      <GENDER>${
                        policyDetails?.HOLDERPERSONGENDER?.toLowerCase() ===
                        'male'
                          ? 'M'
                          : policyDetails?.HOLDERPERSONGENDER?.toLowerCase() ===
                              'female'
                            ? 'F'
                            : 'T'
                      }</GENDER>
                      <QUALIFICATION>${
                        policyDetails.HOLDERQUALIFICATION ?? ''
                      }</QUALIFICATION>
                      <PROPOSER_NAME>${
                        policyDetails.POLICYHOLDER
                      }</PROPOSER_NAME>
                      <ADDRESS_LINE1>${
                        policyDetails.HOLDER_PERMANENT_ADDRESS1 ?? ''
                      }</ADDRESS_LINE1>
                      <ADDRESS_LINE2>${
                        policyDetails.HOLDER_PERMANENT_ADDRESS2 ?? ''
                      }</ADDRESS_LINE2>
                      <ADDRESS_LINE3>${
                        policyDetails.HOLDER_PERMANENT_ADDRESS3 ?? ''
                      }</ADDRESS_LINE3>
                      <DOC_DATE>${moment(
                        policyDetails?.dateOfCommencement,
                        'DD-MMM-YYYY',
                      ).format('MM/DD/YYYY')}</DOC_DATE>
                    <ACTIVE_FLAG>${
                      policyRiderForm?.isSTP == 'Y' ? 'Y' : 'N'
                    }</ACTIVE_FLAG>
                      <EMAILID>${policyDetails.HOLDER_EMAILID ?? ' '}</EMAILID>
                      <CONTACT_MOBILE>${
                        policyDetails.HOLDER_MOBILE ?? ' '
                      }</CONTACT_MOBILE>
                       <ADB_TOTAL_SA>${existingADBFaceAmount}</ADB_TOTAL_SA>
  <APPD_TOTAL_SA>${existingAPPD_ATPDFaceAmount}</APPD_TOTAL_SA>
                    </Detail>`;
      console.log('xmlstr', xmlstr);

      resolve(this.apiService.escapeInputHTML(xmlstr));
    });
  }

  getFrenchFrequency(frequency: string) {
    switch (frequency) {
      case 'single':
        return 'aucune';
      // break;

      case 'yearly':
        return 'ANNUELLE';
      // break;

      case 'half yearly':
        return 'SEMESTRIELLE';
      // break;

      case 'quarterly':
        return 'TRIMESTRIELLE';
      // break;

      case 'monthly':
        return 'MONTHLY';
      // break;

      default:
        // break;
        return ' ';
    }
  }

  updtABRPropstatus(proposalNo: any, activeFlag: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'updtABRPropstatus_sc_new';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strProposalNo>${proposalNo}</strProposalNo>
                                        <strFlag>${activeFlag}</strFlag>
                                        <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          resolve(apiResponse);
          //resolve(1);
        });
    });
  }

  getRiderDetails() {
    return new Promise((resolve) => {
      let serviceName = 'getABRdetail_cust_sc';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strCustID>${this.sessionStorageService.getCustomerId()}</strCustID>
                                         <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          resolve(apiResponse);
          //resolve(1);
        });
    });
  }

  submitRiderRequest = (xmlString: any) => {
    return new Promise((resolve) => {
      let serviceName = 'svabr_scr';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <BLN>${xmlString}</BLN>
                                         <ARK>${this.apiService.get104AuthKey()}</ARK>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          apiResponse = this.encryptDecryptService.decryptUsingAES256(
            response?.[resultTag],
          );
          resolve(apiResponse);
          //resolve(1);
        });
    });
  };

  getABRRiderRequest = (proposalNo: any) => {
    return new Promise((resolve) => {
      let serviceName = 'getABR_sc';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strProposalNo>${proposalNo}</strProposalNo>
                                         <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          resolve(apiResponse);
        });
    });
  };

  //DARSH Code
  getMandateAmt(policyno: any) {
    return new Promise((resolve) => {
      let serviceName = 'getMandateAmt_sc';
      let resultTag = serviceName + 'Result';
      let requestBody = '';
      // <strPolicyNo>28008792007</strPolicyNo>

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strPolicyNo>${policyno}</strPolicyNo>
                                         <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          resolve(apiResponse);
        });
    });
  }

  UpdateAbrStatusforProcessFlag(
    proposalNo: any,
    remarks: any,
    paymentStatus: any,
    UWStatus: any,
    isNewMandate: any,
    processFlag: any,
  ) {
    return new Promise((resolve) => {
      let serviceName = 'updtABRstatus_sc';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                        <strProposalNo>${proposalNo}</strProposalNo>
                                        <strRemarks>${remarks}</strRemarks>
                                        <strPaymentStatus>${paymentStatus}</strPaymentStatus>
                                        <strUWStatus>${UWStatus}</strUWStatus>
                                        <strISNewMandate>${isNewMandate}</strISNewMandate>
                                        <strProcessFlag>${processFlag}</strProcessFlag>
                                         <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                                    </${serviceName}>
                                `;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          resolve(apiResponse);
        });
    });
  }

  getABRCoverage = (
    productTechID: string,
    CoverageType: string,
    planType: string,
  ) => {
    return new Promise((resolve) => {
      let serviceName = 'getABRCvrg_sc_u';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                          <strProductTechID>${productTechID}</strProductTechID>
                          <strCvrgType>${CoverageType}</strCvrgType>
                          <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                            <strPlanType>${planType}</strPlanType>
                      </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          if (apiResponse == '0' || apiResponse == 0) resolve(apiResponse);
          else {
            resolve(apiResponse?.NewDataSet?.Table);
          }
        });
    });
  };

  getIngPlanID = (planId: string, getProductsCode: string) => {
    return new Promise((resolve) => {
      let serviceName = 'getIngPlanID';
      let resultTag = serviceName + 'Result';
      let requestBody = '';

      requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                          <strIngPlanID>${planId}</strIngPlanID>
                          <strProdCode>${getProductsCode}</strProdCode>
                            <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                      </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          let apiResponse = response?.[resultTag];
          if (apiResponse == '0' || apiResponse == 0) resolve(0);
          else {
            resolve(apiResponse?.NewDataSet?.Table);
          }
        });
    });
  };

  getProposalDetails_abr(clientID: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'getProposalDetails_abr';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                        <ClientId>${clientID}</ClientId>
                      </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (res) => {
          let apiResponse = res?.[resultTag];
          if (apiResponse) {
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }

  checkABRexist_sc(clientID: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'checkABRexist_sc';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strClientID>${clientID}</strClientID>
                            <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
                          </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (res) => {
          let apiResponse = res?.[resultTag];
          if (apiResponse) {
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }
  // getLFdetail_sc(proposal: any) {
  //   return new Promise((resolve, reject) => {
  //     let serviceName = 'getLFdetail_sc';
  //     let resultTag = serviceName + 'Result';
  //     let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                       <strProposalNo>${proposal}</strProposalNo>
  //                       <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
  //                     </${serviceName}>`;

  //     this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
  //       next: (res) => {
  //         let apiResponse = res?.[resultTag];
  //         if (apiResponse) {
  //           resolve(apiResponse);
  //         } else {
  //           reject(new Error('Empty or invalid response from API'));
  //         }
  //       },
  //       error: (err) => {
  //         reject(err);
  //       },
  //     });
  //   });
  // }
  // getpoldetailabr_sc(proposal: any) {
  //   return new Promise((resolve, reject) => {
  //     let serviceName = 'getpoldetailabr_sc';
  //     let resultTag = serviceName + 'Result';
  //     let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
  //                       <strProposalNo>${proposal}</strProposalNo>
  //                       <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey>
  //                     </${serviceName}>`;

  //     this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
  //       next: (res) => {
  //         let apiResponse = res?.[resultTag];
  //         if (apiResponse) {
  //           resolve(apiResponse);
  //         } else {
  //           reject(new Error('Empty or invalid response from API'));
  //         }
  //       },
  //       error: (err) => {
  //         reject(err);
  //       },
  //     });
  //   });
  // }
  getLFdetail_sc(proposal: any, loginType: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'getLFdetail_scr';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                        <BLN>${proposal}</BLN>
                        <ARK>${this.apiService.get104AuthKey()}</ARK>
                         ${this.apiService.getSecurityParameters('', loginType, true)}
                      </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (res) => {
          let apiResponse = this.encryptDecryptService.decryptUsingAES256(
            res?.[resultTag],
          );
          console.log(apiResponse);
          if (apiResponse) {
             apiResponse = this.apiService.xmlToJson(apiResponse, 'NewDataSet');
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }
  getpoldetailabr_sc(proposal: any, dob: any, loginType: any) {
    return new Promise((resolve, reject) => {
      let serviceName = 'getpoldetailabr_scr';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                        <BLN>${proposal}</BLN>
                        <ARK>${this.apiService.get104AuthKey()}</ARK>
                        ${this.apiService.getSecurityParameters('', loginType, true)}
                      </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (res) => {
          // let apiResponse = res?.[resultTag];
          let apiResponse = this.encryptDecryptService.decryptUsingAES256(
            res?.[resultTag],
          );
          console.log(apiResponse);
          if (apiResponse) {
            apiResponse = this.apiService.xmlToJson(apiResponse, 'NewDataSet');
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }


  getproductname(policyNumber: string, DOB?: string) {
    var formats = [
      'DD/MM/YYYY',
      'MM/DD/YYYY',
      'YYYY-MM-DD',
      'YYYY/MM/DD',
      'MMM DD, YYYY',
      'MM-DD-YYYY',
    ];
    var dob = moment(DOB, formats, true).isValid()
      ? moment(DOB, formats).format('MM/DD/YYYY')
      : 'Invalid Date';
    console.log('dddddd', DOB, dob);
    let serviceName = 'getProductDetail_sc';
    var resultTag = serviceName + 'Result';
    //  requestBody = "";
    const productCode = policyNumber.slice(0, 2);
    let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <strProductCode>${productCode}</strProductCode>
      <strAuthKey>${this.apiService.get104AuthKey()}</strAuthKey></${serviceName}>
                        `;
    return this.apiService.makePostRequestPOS(serviceName, requestBody).pipe(
      map((response: any) => {
        console.log('response', response);
        // return (response = response[resultTag].NewDataSet?.Table[0]);
        return response[resultTag]?.NewDataSet?.Table;
      }),
    );
  }
  async uploadPDFABR() {
    // var DocumentDataOfABR: any = sessionStorage.getItem("DocumentDataOfABR");
    // DocumentDataOfABR = JSON.parse(DocumentDataOfABR);
    // console.log("DocumentDataOfABR", DocumentDataOfABR);
    const { value: docValue } = await Preferences.get({
      key: 'DocumentDataOfABR',
    });
    if (!docValue) {
      console.error('DocumentDataOfABR not found in Preferences');
      throw new Error('DocumentDataOfABR not found');
    }
    const DocumentDataOfABR = JSON.parse(docValue);

    const uploadResult = await this.fileUploadService.uploadFilePayoutService(
      DocumentDataOfABR.base64,
      DocumentDataOfABR.fileName,
      DocumentDataOfABR.policydata,
       DocumentDataOfABR.custId,
      DocumentDataOfABR.mobileno,
      DocumentDataOfABR.ext,
      DocumentDataOfABR.loginType,
        moment(DocumentDataOfABR.dob, "MM-DD-YYYY").format("DD-MMM-YYYY"),
    );

    if (uploadResult == 1) {
      this.apiService.callServiceHits(
        'ABRPDFSucess',
        `${DocumentDataOfABR.policyProposalNumber}`,
        DocumentDataOfABR.policydata,
      );

      // const pdfstr = sessionStorage.getItem("PdfDataOfABR");
      const { value: pdfStr } = await Preferences.get({ key: 'PdfDataOfABR' });
      if (!pdfStr) {
        console.error('PdfDataOfABR not found in Preferences');
        throw new Error('PDF data not found in Preferences');
      }
      if (!pdfStr) {
        console.error('PDF data not found in sessionStorage');

        throw new Error('PDF data not found in sessionStorage');
      }

      const pdfDoc = await PDFDocument.load(pdfStr);

      const pages = pdfDoc.getPages(); // get all pages
      const formatted = moment().format('DD-MMM-YY hh:mma');
      console.log(formatted); // 👉 "12 Oct25 04:59pm"
      // Mask the mobile number (XXXXXX1234)
      let masked = 'X'.repeat(6) + DocumentDataOfABR?.mobileno.slice(6);
      let str2 = `Authenticated via otp shared on mobile number ${masked} for Rider Proposal no.${DocumentDataOfABR?.policyProposalNumber} on ${formatted}`;

      // Loop through every page and draw text
      for (const page of pages) {
        const { width } = page.getSize();

        page.drawText(str2, {
          size: 10,
          x: width - 580, // adjust for right alignment
          y: 40, // adjust for bottom margin
          color: rgb(0, 0, 0),
          lineHeight: 24,
        });
      }

      const modifyBase64 = await pdfDoc.saveAsBase64();
      console.log('DocumentDataOfABR', DocumentDataOfABR);

      this.AbrPdfService.downloadBase64Pdf(
        modifyBase64,
        `ABR-${DocumentDataOfABR.policyProposalNumber}.pdf`,
      );
    } else {
      this.apiService.callServiceHits(
        `ABRPDFFailedtoupload`,
        `${DocumentDataOfABR?.policyProposalNumber}`,
        DocumentDataOfABR.policyNumber,
      );
    }
  }

  getlinkABR(policyNo: string, DOB: string, amount: string) {
    return new Promise((resolve, reject) => {
      let serviceName = 'sndlnkabr_scr';
      let resultTag = serviceName + 'Result';
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                            <strDetIn>
                            <PNO>${policyNo}</PNO>
                            <DBO>${DOB}</DBO>
                            <AMT>${amount}</AMT>
                            <ARK>${this.apiService.get104AuthKey()}</ARK>
                            </strDetIn>
                          </${serviceName}>`;

      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe({
        next: (response) => {
          let apiResponse = this.encryptDecryptService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (apiResponse) {
            resolve(apiResponse);
          } else {
            reject(new Error('Empty or invalid response from API'));
          }
        },
        error: (err) => {
          reject(err);
        },
      });
    });
  }
}
