import { Injectable } from '@angular/core';
import { ApiServiceService } from '../api-service/api-service.service';
import moment from 'moment';
import { StringConstantService } from '../../app-string/string-constant.service';
import { EncryptionService } from '../encryption/encryption.service';
import { LoanDataModel } from '../loan-data/loan-data-model';
import { LoanDataService } from '../loan-data/loan-data.service';

@Injectable({
  providedIn: 'root',
})
export class AvailLoanService {
  policyObj: LoanDataModel;

  constructor(
    private apiService: ApiServiceService,
    private loanDataService: LoanDataService,
    private encryptionService: EncryptionService,
    private stringsService: StringConstantService,
  ) {}

  validateLoanFromDigipa(policyNo: any, type: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "LoanValidationTracking_sc";
      var resultTag = serviceName + "Result";

      
      var requestBody = `
                       <BLN>${policyNo}</BLN>
                       <RET>${type}</RET>
                       <ARK>${this.apiService.get104AuthKey()}</ARK>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (
            response != "0" &&
            response != null &&
            response != "" &&
            response != undefined
          ) {
            response = this.apiService.xmlToJson(
              response,
              "GetPolicyDetailsResult",
            );
            console.log("apiiiresponse", response);

            resolve(response?.GetPolicyDetailsResult);
          } else {
            resolve("0");
          }
        });
    });
  }

  getLoanEnteredtDetails(proposalNo: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "InquiryLoanValuesRequest_sc";

      var resultTag = serviceName + "Result";
      var requestBody = `<BLN>${proposalNo}</BLN>
                       <ARK>${this.apiService.get104AuthKey()}</ARK>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );

          try {
            response = this.apiService.xmlToJson(response, "PolicyDetail");
            var listLoanQuote = new Array();
            if (response?.PolicyDetail !== undefined) {
              var quoteResponse = response?.PolicyDetail;
              if (
                quoteResponse == 0 ||
                quoteResponse == "" ||
                quoteResponse == undefined ||
                quoteResponse == null
              ) {
                // failure
                resolve({
                  status: 0,
                  data: this.stringsService.technicalFailureMsg,
                });
              } else {
                // failure
                var valError =
                  Object.keys(quoteResponse?.ERROR).length == 0
                    ? undefined
                    : quoteResponse?.ERROR;
                if (valError != undefined) {
                  resolve({
                    status: 0,
                    data: this.stringsService.technicalFailureMsg,
                  });
                } else {
                  // success - format data
                  var jsonArr = quoteResponse;
                  if (!Array.isArray(jsonArr)) jsonArr = [jsonArr];

                  for (var i = 0; i < jsonArr.length; i++) {
                    var MIR_POL_ID_BASE,
                      MIR_DVE_FFDT,
                      MIR_DV_OWN_CLI_NM,
                      MIR_SBSDRYCO_ID,
                      MIR_POL_CSTAT_CD,
                      MIR_DVPOLLOANCV_AMT,
                      MIR_DVLOANDSCNTF_CT,
                      MIR_DVLOANDSCNT_AMT,
                      MIR_DVLOANREPAY_AMT,
                      MIR_DVOSMPREM_AMT,
                      MIR_DVSURRLOAN_AMT,
                      MIR_DVMAXLOAN_AMT,
                      MIR_LNACCINT_AMT,
                      MIR_LNSUSP_AMT,
                      Table_MIRLOAN_AMTT,
                      Table_MIRLOANINTP_CTT,
                      Table_MIRLOANINTBILL_AMTT,
                      Table_MIRLOANAVB_AMTT,
                      Table_MIRINTDUE_AMTT,
                      Table_MIRLNHALFANNV_DTT,
                      Table_MIRLOAN_DTT,
                      Table_MIRLOANINTMAXP_CTT,
                      Table_MIRLOANINTYTD_AMTT,
                      Table_MIRINTDUE_DTT,
                      Table_MIRNXTINTDUE_AMTT,
                      Table_MIRLOANANNV_AMTT,
                      Table_MIRLOANPREVANNV_AMTT,
                      LSIR_RETURN_CD,
                      ERROR,
                      RESULT;

                    MIR_POL_ID_BASE = jsonArr[i].MIR_POL_ID_BASE;
                    if (
                      MIR_POL_ID_BASE == undefined ||
                      JSON.stringify(MIR_POL_ID_BASE) == "{}"
                    ) {
                      MIR_POL_ID_BASE = "-";
                    }

                    MIR_DVE_FFDT = jsonArr[i].MIR_DVE_FFDT;
                    if (
                      MIR_DVE_FFDT == undefined ||
                      JSON.stringify(MIR_DVE_FFDT) == "{}"
                    ) {
                      MIR_DVE_FFDT = "-";
                    }

                    MIR_DV_OWN_CLI_NM = jsonArr[i].MIR_DV_OWN_CLI_NM;
                    if (
                      MIR_DV_OWN_CLI_NM == undefined ||
                      JSON.stringify(MIR_DV_OWN_CLI_NM) == "{}"
                    ) {
                      MIR_DV_OWN_CLI_NM = "-";
                    }

                    MIR_SBSDRYCO_ID = jsonArr[i].MIR_SBSDRYCO_ID;
                    if (
                      MIR_SBSDRYCO_ID == undefined ||
                      JSON.stringify(MIR_SBSDRYCO_ID) == "{}"
                    ) {
                      MIR_SBSDRYCO_ID = "-";
                    }

                    MIR_POL_CSTAT_CD = jsonArr[i].MIR_POL_CSTAT_CD;
                    if (
                      MIR_POL_CSTAT_CD == undefined ||
                      JSON.stringify(MIR_POL_CSTAT_CD) == "{}"
                    ) {
                      MIR_POL_CSTAT_CD = "-";
                    }

                    MIR_DVPOLLOANCV_AMT = jsonArr[i].MIR_DVPOLLOANCV_AMT;
                    if (
                      MIR_DVPOLLOANCV_AMT == undefined ||
                      JSON.stringify(MIR_DVPOLLOANCV_AMT) == "{}"
                    ) {
                      MIR_DVPOLLOANCV_AMT = "-";
                    }

                    MIR_DVLOANDSCNTF_CT = jsonArr[i].MIR_DVLOANDSCNTF_CT;
                    if (
                      MIR_DVLOANDSCNTF_CT == undefined ||
                      JSON.stringify(MIR_DVLOANDSCNTF_CT) == "{}"
                    ) {
                      MIR_DVLOANDSCNTF_CT = "-";
                    }

                    MIR_DVLOANDSCNT_AMT = jsonArr[i].MIR_DVLOANDSCNT_AMT;
                    if (
                      MIR_DVLOANDSCNT_AMT == undefined ||
                      JSON.stringify(MIR_DVLOANDSCNT_AMT) == "{}"
                    ) {
                      MIR_DVLOANDSCNT_AMT = "-";
                    }

                    MIR_DVLOANREPAY_AMT = jsonArr[i].MIR_DVLOANREPAY_AMT;
                    if (
                      MIR_DVLOANREPAY_AMT == undefined ||
                      JSON.stringify(MIR_DVLOANREPAY_AMT) == "{}"
                    ) {
                      MIR_DVLOANREPAY_AMT = "-";
                    }

                    MIR_DVOSMPREM_AMT = jsonArr[i].MIR_DVOSMPREM_AMT;
                    if (
                      MIR_DVOSMPREM_AMT == undefined ||
                      JSON.stringify(MIR_DVOSMPREM_AMT) == "{}"
                    ) {
                      MIR_DVOSMPREM_AMT = "-";
                    }

                    MIR_DVSURRLOAN_AMT = jsonArr[i].MIR_DVSURRLOAN_AMT;
                    if (
                      MIR_DVSURRLOAN_AMT == undefined ||
                      JSON.stringify(MIR_DVSURRLOAN_AMT) == "{}"
                    ) {
                      MIR_DVSURRLOAN_AMT = "-";
                    }

                    MIR_DVMAXLOAN_AMT = jsonArr[i].MIR_DVMAXLOAN_AMT;
                    if (
                      MIR_DVMAXLOAN_AMT == undefined ||
                      JSON.stringify(MIR_DVMAXLOAN_AMT) == "{}"
                    ) {
                      MIR_DVMAXLOAN_AMT = "-";
                    }

                    MIR_LNACCINT_AMT = jsonArr[i].MIR_LNACCINT_AMT;
                    if (
                      MIR_LNACCINT_AMT == undefined ||
                      JSON.stringify(MIR_LNACCINT_AMT) == "{}"
                    ) {
                      MIR_LNACCINT_AMT = "-";
                    }

                    MIR_LNSUSP_AMT = jsonArr[i].MIR_LNSUSP_AMT;
                    if (
                      MIR_LNSUSP_AMT == undefined ||
                      JSON.stringify(MIR_LNSUSP_AMT) == "{}"
                    ) {
                      MIR_LNSUSP_AMT = "-";
                    }

                    Table_MIRLOAN_AMTT = jsonArr[i].Table_MIRLOAN_AMTT;
                    if (
                      Table_MIRLOAN_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOAN_AMTT) == "{}"
                    ) {
                      Table_MIRLOAN_AMTT = "-";
                    }

                    Table_MIRLOANINTP_CTT = jsonArr[i].Table_MIRLOANINTP_CTT;
                    if (
                      Table_MIRLOANINTP_CTT == undefined ||
                      JSON.stringify(Table_MIRLOANINTP_CTT) == "{}"
                    ) {
                      Table_MIRLOANINTP_CTT = "-";
                    }

                    Table_MIRLOANINTBILL_AMTT =
                      jsonArr[i].Table_MIRLOANINTBILL_AMTT;
                    if (
                      Table_MIRLOANINTBILL_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOANINTBILL_AMTT) == "{}"
                    ) {
                      Table_MIRLOANINTBILL_AMTT = "-";
                    }

                    Table_MIRLOANAVB_AMTT = jsonArr[i].Table_MIRLOANAVB_AMTT;
                    if (
                      Table_MIRLOANAVB_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOANAVB_AMTT) == "{}"
                    ) {
                      Table_MIRLOANAVB_AMTT = "-";
                    }

                    Table_MIRINTDUE_AMTT = jsonArr[i].Table_MIRINTDUE_AMTT;
                    if (
                      Table_MIRINTDUE_AMTT == undefined ||
                      JSON.stringify(Table_MIRINTDUE_AMTT) == "{}"
                    ) {
                      Table_MIRINTDUE_AMTT = "-";
                    }

                    Table_MIRLNHALFANNV_DTT =
                      jsonArr[i].Table_MIRLNHALFANNV_DTT;
                    if (
                      Table_MIRLNHALFANNV_DTT == undefined ||
                      JSON.stringify(Table_MIRLNHALFANNV_DTT) == "{}"
                    ) {
                      Table_MIRLNHALFANNV_DTT = "-";
                    }

                    Table_MIRLOAN_DTT = jsonArr[i].Table_MIRLOAN_DTT;
                    if (
                      Table_MIRLOAN_DTT == undefined ||
                      JSON.stringify(Table_MIRLOAN_DTT) == "{}"
                    ) {
                      Table_MIRLOAN_DTT = "-";
                    }

                    Table_MIRLOANINTMAXP_CTT =
                      jsonArr[i].Table_MIRLOANINTMAXP_CTT;
                    if (
                      Table_MIRLOANINTMAXP_CTT == undefined ||
                      JSON.stringify(Table_MIRLOANINTMAXP_CTT) == "{}"
                    ) {
                      Table_MIRLOANINTMAXP_CTT = "-";
                    }

                    Table_MIRLOANINTYTD_AMTT =
                      jsonArr[i].Table_MIRLOANINTYTD_AMTT;
                    if (
                      Table_MIRLOANINTYTD_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOANINTYTD_AMTT) == "{}"
                    ) {
                      Table_MIRLOANINTYTD_AMTT = "-";
                    }

                    Table_MIRINTDUE_DTT = jsonArr[i].Table_MIRINTDUE_DTT;
                    if (
                      Table_MIRINTDUE_DTT == undefined ||
                      JSON.stringify(Table_MIRINTDUE_DTT) == "{}"
                    ) {
                      Table_MIRINTDUE_DTT = "-";
                    }

                    Table_MIRNXTINTDUE_AMTT =
                      jsonArr[i].Table_MIRNXTINTDUE_AMTT;
                    if (
                      Table_MIRNXTINTDUE_AMTT == undefined ||
                      JSON.stringify(Table_MIRNXTINTDUE_AMTT) == "{}"
                    ) {
                      Table_MIRNXTINTDUE_AMTT = "-";
                    }

                    Table_MIRLOANANNV_AMTT = jsonArr[i].Table_MIRLOANANNV_AMTT;
                    if (
                      Table_MIRLOANANNV_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOANANNV_AMTT) == "{}"
                    ) {
                      Table_MIRLOANANNV_AMTT = "-";
                    }

                    Table_MIRLOANPREVANNV_AMTT =
                      jsonArr[i].Table_MIRLOANPREVANNV_AMTT;
                    if (
                      Table_MIRLOANPREVANNV_AMTT == undefined ||
                      JSON.stringify(Table_MIRLOANPREVANNV_AMTT) == "{}"
                    ) {
                      Table_MIRLOANPREVANNV_AMTT = "-";
                    }

                    LSIR_RETURN_CD = jsonArr[i].LSIR_RETURN_CD;
                    if (
                      LSIR_RETURN_CD == undefined ||
                      JSON.stringify(LSIR_RETURN_CD) == "{}"
                    ) {
                      LSIR_RETURN_CD = "-";
                    }

                    ERROR = jsonArr[i].ERROR;
                    if (ERROR == undefined || JSON.stringify(ERROR) == "{}") {
                      ERROR = "-";
                    }

                    RESULT = jsonArr[i].RESULT;
                    if (RESULT == undefined || JSON.stringify(RESULT) == "{}") {
                      RESULT = "-";
                    }

                    listLoanQuote.push({
                      MIR_POL_ID_BASE,
                      MIR_DVE_FFDT,
                      MIR_DV_OWN_CLI_NM,
                      MIR_SBSDRYCO_ID,
                      MIR_POL_CSTAT_CD,
                      MIR_DVPOLLOANCV_AMT,
                      MIR_DVLOANDSCNTF_CT,
                      MIR_DVLOANDSCNT_AMT,
                      MIR_DVLOANREPAY_AMT,
                      MIR_DVOSMPREM_AMT,
                      MIR_DVSURRLOAN_AMT,
                      MIR_DVMAXLOAN_AMT,
                      MIR_LNACCINT_AMT,
                      MIR_LNSUSP_AMT,
                      Table_MIRLOAN_AMTT,
                      Table_MIRLOANINTP_CTT,
                      Table_MIRLOANINTBILL_AMTT,
                      Table_MIRLOANAVB_AMTT,
                      Table_MIRINTDUE_AMTT,
                      Table_MIRLNHALFANNV_DTT,
                      Table_MIRLOAN_DTT,
                      Table_MIRLOANINTMAXP_CTT,
                      Table_MIRLOANINTYTD_AMTT,
                      Table_MIRINTDUE_DTT,
                      Table_MIRNXTINTDUE_AMTT,
                      Table_MIRLOANANNV_AMTT,
                      Table_MIRLOANPREVANNV_AMTT,
                      LSIR_RETURN_CD,
                      ERROR,
                      RESULT,
                    });
                  }
                  resolve({ status: 1, data: listLoanQuote });
                }
              }
            } else {
              // failure
              resolve({
                status: 0,
                data: response,
              });
            }
          } catch (error) {
            // code crashed

            resolve({
              status: 0,
              data: response,
            });
          }
        });
    });
  }

  getSetLoanStatus(
    stage: any,
    loanObj: LoanDataModel,
    isGetLoanStatus: boolean = false,
  ) {
    return new Promise((resolve, reject) => {
      let inquiryLoanQuote =
        !isGetLoanStatus && stage == ""
          ? sessionStorage.getItem("inquiryLoanQuote")
          : "";

      // Validate if inquiryLoanQuote is required but missing
      if (
        !isGetLoanStatus &&
        stage == "" &&
        (!inquiryLoanQuote || inquiryLoanQuote.trim() === "")
      ) {
        resolve("NO_QUOTE"); // Just resolve without popup
        return;
      }

      var serviceName = "svInstaLoanDashboardStatus_sc";

      var resultTag = serviceName + "Result";
      var requestBody = `<PLN>${loanObj?.policy?.policyNumber}</PLN>
                     <CID>${loanObj?.policy?.custId}</CID>
                     <INT>${isGetLoanStatus ? "" : stage == "" ? loanObj.loanDetails?.interestRate : ""}</INT>
                     <LMT>${isGetLoanStatus ? "" : stage == "" ? loanObj.loanDetails?.loanAmount : ""}</LMT>
                     <BAC>${isGetLoanStatus ? "" : stage == "1" ? loanObj.bankDetails?.formValues.bankAccNo : ""}</BAC>
                     <IFC>${isGetLoanStatus ? "" : stage == "1" ? loanObj.bankDetails?.formValues.bankIFSCCode : ""}</IFC>
                     <BHN>${isGetLoanStatus ? "" : stage == "1" ? loanObj.bankDetails?.impsDetails.bene_name : ""}</BHN>
                     <IMP>${isGetLoanStatus ? "" : stage == "1" ? (loanObj.bankDetails?.isImps == true ? "Y" : "N") : ""}</IMP>
                     <BAU>${isGetLoanStatus ? "" : stage == "1" ? (loanObj.bankDetails?.isBankDocUpload == true ? "Y" : "N") : ""}</BAU>
                     <WTN>${isGetLoanStatus ? "" : stage == "2" ? loanObj.witnessDetails?.formValues?.name : ""}</WTN>
                     <WTE>${isGetLoanStatus ? "" : stage == "2" ? loanObj.witnessDetails?.formValues?.email : ""}</WTE>
                     <WTM>${isGetLoanStatus ? "" : stage == "2" ? loanObj.witnessDetails?.formValues?.mobile : ""}</WTM>
                     <IBC>${isGetLoanStatus ? "" : stage == "1" ? (loanObj.bankDetails?.isBAckAccountConfirmed ? "Y" : "N") : ""}</IBC>
                     <IPS>${isGetLoanStatus ? "" : stage == "3" ? (loanObj.isPolicyHolderSignied?.isPHSigned ? "Y" : "N") : ""}</IPS>
                     <IWS>${isGetLoanStatus ? "" : stage == "4" ? (loanObj.isWitnessSigned ? "Y" : "N") : ""}</IWS>
                     <IAP>${isGetLoanStatus ? "" : stage == "5" ? (loanObj.isAppliationInProgress ? "Y" : "N") : ""}</IAP>
                     <ILD>${isGetLoanStatus ? "" : stage == "6" ? (loanObj.isDisbursed ? "Y" : "N") : ""}</ILD>
                     <CDT>${isGetLoanStatus ? "" : moment().format("YYYY-MM-DD HH:mm:ss Z")}</CDT>
                     <ARK>${this.apiService.get104AuthKey()}</ARK>
                     <GET>${isGetLoanStatus ? "GET" : ""}</GET>
                     <PDI>${isGetLoanStatus ? "" : stage == "3" ? loanObj.isPolicyHolderSignied?.esignPHDocId : ""}</PDI>
                     <WDI>${isGetLoanStatus ? "" : stage == "4" ? loanObj.isPolicyHolderSignied : ""}</WDI>
                     <STG>${isGetLoanStatus ? "" : stage}</STG>
                     <DIL>${isGetLoanStatus ? "" : this.encryptionService.encryptUsingAES256(JSON.stringify(loanObj))}</DIL>
                    <DPR>${isGetLoanStatus ? "" : stage == "3" ? this.encryptionService.encryptUsingAES256(sessionStorage.getItem("digipayXML")) : ""}</DPR>
                    <ACT>${isGetLoanStatus ? "" : stage == "1" ? loanObj.bankDetails?.formValues.bankAccType : ""}</ACT>
                    <LOANQUOT_REQUEST>${isGetLoanStatus ? "" : stage == "" ? this.encryptionService.encryptUsingAES256(inquiryLoanQuote) : ""}</LOANQUOT_REQUEST>
                     `;
      // <DPR>${isGetLoanStatus ? '' : stage == '3' ? this.encryptionService.encryptUsingAES256(loanObj.digiPayObjPush?.digipayLoanRequestXML) : ''}</DPR>

      console.log(
        requestBody,
        requestBody.length,
        "svInstaLoanDashboardStatus_sc",
      );
      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response: any) => {
          console.log("resssss", response, response.length);
           if(this.apiService.FromCampaign){
           this.apiService.callServiceHits(
            "InstaLoanFromCampaign",
           loanObj?.policy?.policyNumber,
            "",
          );
        }else{
          this.apiService.callServiceHits(
            "InstaLoanFromPost",
           loanObj?.policy?.policyNumber,
            "",
          );
        }

          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          console.log("resssss2", response, response.length);

          if (response == 0 || response == "" || response == undefined) {
            resolve("0");
          } else {
            response = this.apiService.xmlToJson(response, "Table");
            if (
              response?.Table?.DETAIL != "" &&
              response?.Table?.DETAIL != undefined &&
              response?.Table?.DETAIL != null
            ) {
              try {
                let loanObjDetail = this.encryptionService.decryptUsingAES256(
                  response?.Table?.DETAIL,
                );
                loanObjDetail =
                  loanObjDetail != "" &&
                  loanObjDetail != null &&
                  loanObjDetail != undefined
                    ? JSON.parse(loanObjDetail)
                    : "";
                response.Table.DETAIL = loanObjDetail;
              } catch (error) {
                resolve("0");
              }
            }
            resolve(response);
          }
        },
        (error) => {
          console.log("errer", error);
        },
      );
    });
  }

  pushLoanDetailsToDigiPay(policyObj: LoanDataModel) {
    return new Promise((resolve, reject) => {
      var serviceName = "generateLoanDigipay_sc";
      var resultTag = serviceName + "Result";

      var requestBody = `<PNM>${policyObj.policy?.policyNumber}</PNM>
                      <CLI>${policyObj.policy?.custId}</CLI>
                      <RET>Digi Loan</RET>
                      <MLA>${policyObj.loanDetails?.maximumLoanAmount}</MLA>
                      <ALA>${policyObj.loanDetails?.loanAmount}</ALA>
                      <MNO>${policyObj.policy?.mobileNo}</MNO>
                      <EIL>${policyObj.policy?.email}</EIL>
                      <RUD>${policyObj.ruleDecision?.isStp ? "NSTP" : "NSTP"}</RUD>
                      <NTR>${policyObj.ruleDecision?.isStp ? "test" : policyObj.ruleDecision?.nstpRemark}</NTR>
                      <BNN>${policyObj.bankDetails?.impsDetails.bene_name ?? ""}</BNN>
                      <BAN>${policyObj.bankDetails?.formValues.bankAccNo}</BAN>
                      <IFC>${policyObj.bankDetails?.formValues.bankIFSCCode}</IFC>
                      <BNK>${policyObj.bankDetails?.bankName ?? ""}</BNK>
                      <BRN>${policyObj.bankDetails?.branchName ?? ""}</BRN>
                      <PAT>EFT</PAT>
                      <IAH>${policyObj.bankDetails?.impsDetails.bank_acct_name ?? ""}</IAH>
                      <NMP>${policyObj.bankDetails?.nameMismatchedPercent}</NMP>
                      <PYS>${policyObj.bankDetails?.impsDetails.paymt_status}</PYS>
                      <PEC>${policyObj.bankDetails?.impsDetails.paymt_err_code}</PEC>
                      <PED>${policyObj.bankDetails?.impsDetails.paymt_err_desc}</PED>
                      <TXD>${policyObj.bankDetails?.impsDetails.paymt_date}</TXD>
                      <RTP>Name Matched with Policy Holder</RTP>
                      <PMT>${policyObj.bankDetails?.impsDetails.paymt_amt}</PMT>
                      <MCR>${policyObj.bankDetails?.micrNo}</MCR>
                        <PRP>${policyObj.policy?.strproposalNumber}</PRP>
                      <ARK>${this.apiService.get104AuthKey()}</ARK>`;

      console.log(requestBody);
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (response != "0" && response != "" && response != undefined) {
            resolve(JSON.parse(response));
          } else resolve("0");
        });
      // resolve('1')
    });
  }

  getLoanDisbursementDetails(policyData: any) {
    return new Promise((resolve, reject) => {
      var serviceName = "gtlndisbdt";

      var resultTag = serviceName + "Result";
      var requestBody = `<BLN>${policyData.policyNumber}</BLN>
                       <ARK>${this.apiService.get104AuthKey()}</ARK>
                        <ACN>${policyData.ackNo}</ACN>`;

      console.log(requestBody, requestBody.length, "gtlndisbdt");
      this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response: any) => {
          console.log("resssss", response, response.length);

          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          console.log("resssss2", response, response.length);

          if (response == 0 || response == "" || response == undefined) {
            resolve("0");
          } else {
            resolve(response);
          }
        },
        (error) => {
          console.log("errer", error);
        },
      );
    });
  }

  public getDigipayLoanRequestXML(): string {
    var policyObj = this.loanDataService.getSavedData();

    if (
      Number(policyObj.loanDetails?.loanAmount) < 100000 &&
      policyObj.bankDetails?.isImps &&
      Number(policyObj.bankDetails.nameMismatchedPercent) >= 80 &&
      !policyObj.exsistingLoanDetails?.isExsistingLoan
    ) {
      this.loanDataService.saveData({
        ruleDecision: {
          isStp: false, //we have to change it to true and remove this remark
          nstpRemark: "Insta Loan cases for review",
        },
      });
    } else {
      let nstpRemark = "";

      if (Number(policyObj.loanDetails?.loanAmount) > 100000) {
        nstpRemark += "Loan Amount More than 1,00,000 ";
      }

      if (
        policyObj.bankDetails?.isImps ||
        Number(policyObj.bankDetails?.nameMismatchedPercent) < 80
      ) {
        nstpRemark += "Imps Fail/ NameMatching less than 80% ";
      }

      if (policyObj.exsistingLoanDetails?.isExsistingLoan) {
        nstpRemark += "Additional Loan";
      }
      this.loanDataService.saveData({
        ruleDecision: {
          isStp: false,
          nstpRemark: nstpRemark,
        },
      });
    }
    policyObj = this.loanDataService.getSavedData();

    const requestBody = JSON.stringify(
      `
      <APD>
  <PNM>${policyObj.policy?.policyNumber}</PNM>
  <CLI>${policyObj.policy?.custId}</CLI>
  <RET>Digi Loan</RET>
  <MLA>${policyObj.loanDetails?.maximumLoanAmount}</MLA>
  <ALA>${policyObj.loanDetails?.loanAmount}</ALA>
  <MNO>${policyObj.policy?.mobileNo}</MNO>
  <EIL>${policyObj.policy?.email}</EIL>
  <RUD>${policyObj.ruleDecision?.isStp ? "STP" : "NSTP"}</RUD>
  <NTR>${policyObj.ruleDecision?.isStp ? "" : policyObj.ruleDecision?.nstpRemark}</NTR>
  <BNN>${policyObj.bankDetails?.impsDetails.bene_name ?? ""}</BNN>
  <BAN>${policyObj.bankDetails?.formValues.bankAccNo}</BAN>
  <IFC>${policyObj.bankDetails?.formValues.bankIFSCCode}</IFC>
  <BNK>${policyObj.bankDetails?.bankName ?? ""}</BNK>
  <BRN>${policyObj.bankDetails?.branchName ?? ""}</BRN>
  <PAT>EFT</PAT>
  <IAH>${policyObj.bankDetails?.impsDetails.bank_acct_name ?? ""}</IAH>
  <NMP>${policyObj.bankDetails?.nameMismatchedPercent}</NMP>
  <PYS>${policyObj.bankDetails?.impsDetails.paymt_status}</PYS>
  <PEC>${policyObj.bankDetails?.impsDetails.paymt_err_code}</PEC>
  <PED>${policyObj.bankDetails?.impsDetails.paymt_err_desc}</PED>
  <TXD>${policyObj.bankDetails?.impsDetails.paymt_date}</TXD>
  <RTP>Name Matched with Policy Holder</RTP>
  <PMT>${policyObj.bankDetails?.impsDetails.paymt_amt}</PMT>
  <MCR>${policyObj.bankDetails?.micrNo}</MCR>
  <PRP>${policyObj.policy?.strproposalNumber}</PRP>
  <ARK>${this.apiService.get104AuthKey()}</ARK>
  <ACT>${policyObj.bankDetails?.formValues.bankAccType}</ACT>
  </APD>
  
    `.replace(/\s*\n\s*/g, ""),
    );

    return requestBody;
  }
}
