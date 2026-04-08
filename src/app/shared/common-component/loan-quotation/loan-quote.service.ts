import { Injectable } from '@angular/core';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ServiceListService } from '../../app-string/service-list.service';

@Injectable({
  providedIn: 'root',
})
export class LoanQuoteService {
   constructor(
    private apiService: ApiServiceService,
    public stringsService: StringConstantService,
    private serviceListService: ServiceListService,
  ) {}

  getLoanQuotationFromServer(proposalNumber: any, loginType: string) {
    return new Promise<any>((resolve, reject) => {
      
      var serviceName = (
        this.serviceListService.apiNameList.loanQuote as any
      )?.[loginType];
      var resultTag = serviceName + "Result";

      var csrfTokenValue = this.apiService.get104AuthKey();

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strproposalNumber>${proposalNumber}</strproposalNumber>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                    ${this.apiService.getSecurityParameters("", loginType)}
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response) => {
          var listLoanQuote = new Array();

          try {
             if (response?.[resultTag] == `No loan is possible on this plan (policy ${proposalNumber}).` || response?.[resultTag] == `Policy record not found`) {
              console.log("herooo",response?.[resultTag])
              resolve({ status: 4,
                data: this.stringsService.noLoanPossible });
            }
            if (response?.[resultTag] !== undefined) {
              var quoteResponse = response?.[resultTag];
              if (
                quoteResponse == 0 ||
                quoteResponse == "" ||
                quoteResponse == undefined ||
                quoteResponse == null
              ) {
                // failure
                resolve({
                  status: 0,
                  data: this.stringsService.loanQuoteErrorMsg,
                });
              } 
              else {
                // failure
                var valError = quoteResponse.PolicyDetail.ScreenData;
                if (valError != undefined) {
                  resolve({
                    status: 0,
                    data: this.stringsService.loanQuoteErrorMsg,
                  });
                } 
            //     else if(quoteResponse.includes('No loan is possible on this plan')){
            //        resolve({
            //   status: 2,
            //   data: this.stringsService.noLoanPossible,
            // });

            //     }
                else {
                  // success - format data
                  var jsonArr = quoteResponse.PolicyDetail;
                   var jsonData = this.apiService.jsonToXml(
                    jsonArr,
                    "PolicyDetail",
                  );
                  if (!Array.isArray(jsonArr)) jsonArr = [jsonArr];

                  for (var i = 0; i < jsonArr.length; i++) {
                    var MIR_POL_ID,
                      MIR_DV_EFF_DT,
                      MIR_DV_USER_SESN_TIME,
                      MIR_DV_OWN_CLI_NM,
                      MIR_POL_EXT_ID,
                      MIR_ASSI_TYP_CD,
                      MIR_PLAN_ID,
                      MIR_DV_ASIGN_CLI_NM,
                      MIR_CSH_LOAN_DT,
                      MIR_INT_DUE_DT,
                      MIR_LST_INT_PD_DT,
                      MIR_DV_PAY_CLI_NM,
                      MIR_DV_POL_PAYO_AMT,
                      MIR_PRSN_ID,
                      MIR_POL_ACCU_PAYO_AMT,
                      MIR_PAN_ID,
                      MIR_DV_CA_CERT_AMT,
                      MIR_NRI_IND,
                      MIR_DV_POL_TDS_AMT,
                      MIR_NATNL_IND,
                      MIR_POL_TDS_RT,
                      MIR_POL_PRO_CD,
                      MIR_FORM15_GH_IND,
                      MIR_CVG_MAT_XPRY_DUR,
                      MIR_PREM_PMT_DUR,
                      MIR_DV_POL_YR,
                      MIR_DV_YRS_PREM_YR,
                      MIR_DV_OUTSTD_POL_YR,
                      MIR_DV_BON_SURR_FCT,
                      MIR_TOT_BASE_PREM,
                      MIR_TOT_RIDER_PREM,
                      MIR_DV_TOT_EXT_PREM,
                      MIR_DV_POL_TBON_AMT,
                      MIR_DV_POL_CSV_TBON_AMT,
                      MIR_DV_GSV,
                      MIR_DV_SSV,
                      MIR_DV_SSV_FCT,
                      MIR_SURR_CHG_PCT,
                      MIR_DV_SURR_CHRG_AMT,
                      MIR_LOCK_IN_END_DT,
                      MIR_DV_POL_CSV_AMT,
                      MIR_PDUP_SUM_ASRD,
                      MIR_POL_LOAN_CV_AMT,
                      MIR_DV_PRV_SHRTG,
                      MIR_OS_LOAN_AMT,
                      MIR_OS_CAP_INT_AMT,
                      MIR_OS_DUE_INT_AMT,
                      MIR_LOAN_PAY_AMT,
                      MIR_ACC_INT_AMT,
                      MIR_LOAN_DED_AMT,
                      MIR_NET_LOAN_PAY_AMT,
                      LSIR_RETURN_CD,
                      ERROR,
                      RESULT;

                    MIR_POL_ID = jsonArr[i].MIR_POL_ID;
                    if (
                      MIR_POL_ID == undefined ||
                      JSON.stringify(MIR_POL_ID) == "{}"
                    ) {
                      MIR_POL_ID = "-";
                    }

                    MIR_DV_EFF_DT = jsonArr[i].MIR_DV_EFF_DT;
                    if (
                      MIR_DV_EFF_DT == undefined ||
                      JSON.stringify(MIR_DV_EFF_DT) == "{}"
                    ) {
                      MIR_DV_EFF_DT = "-";
                    }

                    MIR_DV_USER_SESN_TIME = jsonArr[i].MIR_DV_USER_SESN_TIME;
                    if (
                      MIR_DV_USER_SESN_TIME == undefined ||
                      JSON.stringify(MIR_DV_USER_SESN_TIME) == "{}"
                    ) {
                      MIR_DV_USER_SESN_TIME = "-";
                    }

                    MIR_DV_OWN_CLI_NM = jsonArr[i].MIR_DV_OWN_CLI_NM;
                    if (
                      MIR_DV_OWN_CLI_NM == undefined ||
                      JSON.stringify(MIR_DV_OWN_CLI_NM) == "{}"
                    ) {
                      MIR_DV_OWN_CLI_NM = "-";
                    }

                    MIR_POL_EXT_ID = jsonArr[i].MIR_POL_EXT_ID;
                    if (
                      MIR_POL_EXT_ID == undefined ||
                      JSON.stringify(MIR_POL_EXT_ID) == "{}"
                    ) {
                      MIR_POL_EXT_ID = "-";
                    }

                    MIR_ASSI_TYP_CD = jsonArr[i].MIR_ASSI_TYP_CD;
                    if (
                      MIR_ASSI_TYP_CD == undefined ||
                      JSON.stringify(MIR_ASSI_TYP_CD) == "{}"
                    ) {
                      MIR_ASSI_TYP_CD = "-";
                    }

                    MIR_PLAN_ID = jsonArr[i].MIR_PLAN_ID;
                    if (
                      MIR_PLAN_ID == undefined ||
                      JSON.stringify(MIR_PLAN_ID) == "{}"
                    ) {
                      MIR_PLAN_ID = "-";
                    }

                    MIR_DV_ASIGN_CLI_NM = jsonArr[i].MIR_DV_ASIGN_CLI_NM;
                    if (
                      MIR_DV_ASIGN_CLI_NM == undefined ||
                      JSON.stringify(MIR_DV_ASIGN_CLI_NM) == "{}"
                    ) {
                      MIR_DV_ASIGN_CLI_NM = "-";
                    }

                    MIR_CSH_LOAN_DT = jsonArr[i].MIR_CSH_LOAN_DT;
                    if (
                      MIR_CSH_LOAN_DT == undefined ||
                      JSON.stringify(MIR_CSH_LOAN_DT) == "{}"
                    ) {
                      MIR_CSH_LOAN_DT = "-";
                    }

                    MIR_INT_DUE_DT = jsonArr[i].MIR_INT_DUE_DT;
                    if (
                      MIR_INT_DUE_DT == undefined ||
                      JSON.stringify(MIR_INT_DUE_DT) == "{}"
                    ) {
                      MIR_INT_DUE_DT = "-";
                    }

                    MIR_LST_INT_PD_DT = jsonArr[i].MIR_LST_INT_PD_DT;
                    if (
                      MIR_LST_INT_PD_DT == undefined ||
                      JSON.stringify(MIR_LST_INT_PD_DT) == "{}"
                    ) {
                      MIR_LST_INT_PD_DT = "-";
                    }

                    MIR_DV_PAY_CLI_NM = jsonArr[i].MIR_DV_PAY_CLI_NM;
                    if (
                      MIR_DV_PAY_CLI_NM == undefined ||
                      JSON.stringify(MIR_DV_PAY_CLI_NM) == "{}"
                    ) {
                      MIR_DV_PAY_CLI_NM = "-";
                    }

                    MIR_DV_POL_PAYO_AMT = jsonArr[i].MIR_DV_POL_PAYO_AMT;
                    if (
                      MIR_DV_POL_PAYO_AMT == undefined ||
                      JSON.stringify(MIR_DV_POL_PAYO_AMT) == "{}"
                    ) {
                      MIR_DV_POL_PAYO_AMT = "-";
                    }

                    MIR_PRSN_ID = jsonArr[i].MIR_PRSN_ID;
                    if (
                      MIR_PRSN_ID == undefined ||
                      JSON.stringify(MIR_PRSN_ID) == "{}"
                    ) {
                      MIR_PRSN_ID = "-";
                    }

                    MIR_POL_ACCU_PAYO_AMT = jsonArr[i].MIR_POL_ACCU_PAYO_AMT;
                    if (
                      MIR_POL_ACCU_PAYO_AMT == undefined ||
                      JSON.stringify(MIR_POL_ACCU_PAYO_AMT) == "{}"
                    ) {
                      MIR_POL_ACCU_PAYO_AMT = "-";
                    }

                    MIR_PAN_ID = jsonArr[i].MIR_PAN_ID;
                    if (
                      MIR_PAN_ID == undefined ||
                      JSON.stringify(MIR_PAN_ID) == "{}"
                    ) {
                      MIR_PAN_ID = "-";
                    }

                    MIR_DV_CA_CERT_AMT = jsonArr[i].MIR_DV_CA_CERT_AMT;
                    if (
                      MIR_DV_CA_CERT_AMT == undefined ||
                      JSON.stringify(MIR_DV_CA_CERT_AMT) == "{}"
                    ) {
                      MIR_DV_CA_CERT_AMT = "-";
                    }

                    MIR_NRI_IND = jsonArr[i].MIR_NRI_IND;
                    if (
                      MIR_NRI_IND == undefined ||
                      JSON.stringify(MIR_NRI_IND) == "{}"
                    ) {
                      MIR_NRI_IND = "-";
                    }

                    MIR_DV_POL_TDS_AMT = jsonArr[i].MIR_DV_POL_TDS_AMT;
                    if (
                      MIR_DV_POL_TDS_AMT == undefined ||
                      JSON.stringify(MIR_DV_POL_TDS_AMT) == "{}"
                    ) {
                      MIR_DV_POL_TDS_AMT = "-";
                    }

                    MIR_NATNL_IND = jsonArr[i].MIR_NATNL_IND;
                    if (
                      MIR_NATNL_IND == undefined ||
                      JSON.stringify(MIR_NATNL_IND) == "{}"
                    ) {
                      MIR_NATNL_IND = "-";
                    }

                    MIR_POL_TDS_RT = jsonArr[i].MIR_POL_TDS_RT;
                    if (
                      MIR_POL_TDS_RT == undefined ||
                      JSON.stringify(MIR_POL_TDS_RT) == "{}"
                    ) {
                      MIR_POL_TDS_RT = "-";
                    }

                    MIR_POL_PRO_CD = jsonArr[i].MIR_POL_PRO_CD;
                    if (
                      MIR_POL_PRO_CD == undefined ||
                      JSON.stringify(MIR_POL_PRO_CD) == "{}"
                    ) {
                      MIR_POL_PRO_CD = "-";
                    }

                    MIR_FORM15_GH_IND = jsonArr[i].MIR_FORM15_GH_IND;
                    if (
                      MIR_FORM15_GH_IND == undefined ||
                      JSON.stringify(MIR_FORM15_GH_IND) == "{}"
                    ) {
                      MIR_FORM15_GH_IND = "-";
                    }

                    MIR_CVG_MAT_XPRY_DUR = jsonArr[i].MIR_CVG_MAT_XPRY_DUR;
                    if (
                      MIR_CVG_MAT_XPRY_DUR == undefined ||
                      JSON.stringify(MIR_CVG_MAT_XPRY_DUR) == "{}"
                    ) {
                      MIR_CVG_MAT_XPRY_DUR = "-";
                    }

                    MIR_PREM_PMT_DUR = jsonArr[i].MIR_PREM_PMT_DUR;
                    if (
                      MIR_PREM_PMT_DUR == undefined ||
                      JSON.stringify(MIR_PREM_PMT_DUR) == "{}"
                    ) {
                      MIR_PREM_PMT_DUR = "-";
                    }

                    MIR_DV_POL_YR = jsonArr[i].MIR_DV_POL_YR;
                    if (
                      MIR_DV_POL_YR == undefined ||
                      JSON.stringify(MIR_DV_POL_YR) == "{}"
                    ) {
                      MIR_DV_POL_YR = "-";
                    }

                    MIR_DV_YRS_PREM_YR = jsonArr[i].MIR_DV_YRS_PREM_YR;
                    if (
                      MIR_DV_YRS_PREM_YR == undefined ||
                      JSON.stringify(MIR_DV_YRS_PREM_YR) == "{}"
                    ) {
                      MIR_DV_YRS_PREM_YR = "-";
                    }

                    MIR_DV_OUTSTD_POL_YR = jsonArr[i].MIR_DV_OUTSTD_POL_YR;
                    if (
                      MIR_DV_OUTSTD_POL_YR == undefined ||
                      JSON.stringify(MIR_DV_OUTSTD_POL_YR) == "{}"
                    ) {
                      MIR_DV_OUTSTD_POL_YR = "-";
                    }

                    MIR_DV_BON_SURR_FCT = jsonArr[i].MIR_DV_BON_SURR_FCT;
                    if (
                      MIR_DV_BON_SURR_FCT == undefined ||
                      JSON.stringify(MIR_DV_BON_SURR_FCT) == "{}"
                    ) {
                      MIR_DV_BON_SURR_FCT = "-";
                    }

                    MIR_TOT_BASE_PREM = jsonArr[i].MIR_TOT_BASE_PREM;
                    if (
                      MIR_TOT_BASE_PREM == undefined ||
                      JSON.stringify(MIR_TOT_BASE_PREM) == "{}"
                    ) {
                      MIR_TOT_BASE_PREM = "-";
                    }

                    MIR_TOT_RIDER_PREM = jsonArr[i].MIR_TOT_RIDER_PREM;
                    if (
                      MIR_TOT_RIDER_PREM == undefined ||
                      JSON.stringify(MIR_TOT_RIDER_PREM) == "{}"
                    ) {
                      MIR_TOT_RIDER_PREM = "-";
                    }

                    MIR_DV_TOT_EXT_PREM = jsonArr[i].MIR_DV_TOT_EXT_PREM;
                    if (
                      MIR_DV_TOT_EXT_PREM == undefined ||
                      JSON.stringify(MIR_DV_TOT_EXT_PREM) == "{}"
                    ) {
                      MIR_DV_TOT_EXT_PREM = "-";
                    }

                    MIR_DV_POL_TBON_AMT = jsonArr[i].MIR_DV_POL_TBON_AMT;
                    if (
                      MIR_DV_POL_TBON_AMT == undefined ||
                      JSON.stringify(MIR_DV_POL_TBON_AMT) == "{}"
                    ) {
                      MIR_DV_POL_TBON_AMT = "-";
                    }

                    MIR_DV_POL_CSV_TBON_AMT =
                      jsonArr[i].MIR_DV_POL_CSV_TBON_AMT;
                    if (
                      MIR_DV_POL_CSV_TBON_AMT == undefined ||
                      JSON.stringify(MIR_DV_POL_CSV_TBON_AMT) == "{}"
                    ) {
                      MIR_DV_POL_CSV_TBON_AMT = "-";
                    }

                    MIR_DV_GSV = jsonArr[i].MIR_DV_GSV;
                    if (
                      MIR_DV_GSV == undefined ||
                      JSON.stringify(MIR_DV_GSV) == "{}"
                    ) {
                      MIR_DV_GSV = "-";
                    }

                    MIR_DV_SSV = jsonArr[i].MIR_DV_SSV;
                    if (
                      MIR_DV_SSV == undefined ||
                      JSON.stringify(MIR_DV_SSV) == "{}"
                    ) {
                      MIR_DV_SSV = "-";
                    }

                    MIR_DV_SSV_FCT = jsonArr[i].MIR_DV_SSV_FCT;
                    if (
                      MIR_DV_SSV_FCT == undefined ||
                      JSON.stringify(MIR_DV_SSV_FCT) == "{}"
                    ) {
                      MIR_DV_SSV_FCT = "-";
                    }

                    MIR_SURR_CHG_PCT = jsonArr[i].MIR_SURR_CHG_PCT;
                    if (
                      MIR_SURR_CHG_PCT == undefined ||
                      JSON.stringify(MIR_SURR_CHG_PCT) == "{}"
                    ) {
                      MIR_SURR_CHG_PCT = "-";
                    }

                    MIR_DV_SURR_CHRG_AMT = jsonArr[i].MIR_DV_SURR_CHRG_AMT;
                    if (
                      MIR_DV_SURR_CHRG_AMT == undefined ||
                      JSON.stringify(MIR_DV_SURR_CHRG_AMT) == "{}"
                    ) {
                      MIR_DV_SURR_CHRG_AMT = "-";
                    }

                    MIR_LOCK_IN_END_DT = jsonArr[i].MIR_LOCK_IN_END_DT;
                    if (
                      MIR_LOCK_IN_END_DT == undefined ||
                      JSON.stringify(MIR_LOCK_IN_END_DT) == "{}"
                    ) {
                      MIR_LOCK_IN_END_DT = "-";
                    }

                    MIR_DV_POL_CSV_AMT = jsonArr[i].MIR_DV_POL_CSV_AMT;
                    if (
                      MIR_DV_POL_CSV_AMT == undefined ||
                      JSON.stringify(MIR_DV_POL_CSV_AMT) == "{}"
                    ) {
                      MIR_DV_POL_CSV_AMT = "-";
                    }

                    MIR_PDUP_SUM_ASRD = jsonArr[i].MIR_PDUP_SUM_ASRD;
                    if (
                      MIR_PDUP_SUM_ASRD == undefined ||
                      JSON.stringify(MIR_PDUP_SUM_ASRD) == "{}"
                    ) {
                      MIR_PDUP_SUM_ASRD = "-";
                    }

                    MIR_POL_LOAN_CV_AMT = jsonArr[i].MIR_POL_LOAN_CV_AMT;
                    if (
                      MIR_POL_LOAN_CV_AMT == undefined ||
                      JSON.stringify(MIR_POL_LOAN_CV_AMT) == "{}"
                    ) {
                      MIR_POL_LOAN_CV_AMT = "-";
                    }

                    MIR_DV_PRV_SHRTG = jsonArr[i].MIR_DV_PRV_SHRTG;
                    if (
                      MIR_DV_PRV_SHRTG == undefined ||
                      JSON.stringify(MIR_DV_PRV_SHRTG) == "{}"
                    ) {
                      MIR_DV_PRV_SHRTG = "-";
                    }

                    MIR_OS_LOAN_AMT = jsonArr[i].MIR_OS_LOAN_AMT;
                    if (
                      MIR_OS_LOAN_AMT == undefined ||
                      JSON.stringify(MIR_OS_LOAN_AMT) == "{}"
                    ) {
                      MIR_OS_LOAN_AMT = "-";
                    }

                    MIR_OS_CAP_INT_AMT = jsonArr[i].MIR_OS_CAP_INT_AMT;
                    if (
                      MIR_OS_CAP_INT_AMT == undefined ||
                      JSON.stringify(MIR_OS_CAP_INT_AMT) == "{}"
                    ) {
                      MIR_OS_CAP_INT_AMT = "-";
                    }

                    MIR_OS_DUE_INT_AMT = jsonArr[i].MIR_OS_DUE_INT_AMT;
                    if (
                      MIR_OS_DUE_INT_AMT == undefined ||
                      JSON.stringify(MIR_OS_DUE_INT_AMT) == "{}"
                    ) {
                      MIR_OS_DUE_INT_AMT = "-";
                    }
                    MIR_LOAN_PAY_AMT = jsonArr[i].MIR_LOAN_PAY_AMT;
                    if (
                      MIR_LOAN_PAY_AMT == undefined ||
                      JSON.stringify(MIR_LOAN_PAY_AMT) == "{}"
                    ) {
                      MIR_LOAN_PAY_AMT = "-";
                    }

                    MIR_ACC_INT_AMT = jsonArr[i].MIR_ACC_INT_AMT;
                    if (
                      MIR_ACC_INT_AMT == undefined ||
                      JSON.stringify(MIR_ACC_INT_AMT) == "{}"
                    ) {
                      MIR_ACC_INT_AMT = "-";
                    }

                    MIR_LOAN_DED_AMT = jsonArr[i].MIR_LOAN_DED_AMT;
                    if (
                      MIR_LOAN_DED_AMT == undefined ||
                      JSON.stringify(MIR_LOAN_DED_AMT) == "{}"
                    ) {
                      MIR_LOAN_DED_AMT = "-";
                    }

                    MIR_NET_LOAN_PAY_AMT = jsonArr[i].MIR_NET_LOAN_PAY_AMT;
                    if (
                      MIR_NET_LOAN_PAY_AMT == undefined ||
                      JSON.stringify(MIR_NET_LOAN_PAY_AMT) == "{}"
                    ) {
                      MIR_NET_LOAN_PAY_AMT = "-";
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
                      MIR_POL_ID,
                      MIR_DV_EFF_DT,
                      MIR_DV_USER_SESN_TIME,
                      MIR_DV_OWN_CLI_NM,
                      MIR_POL_EXT_ID,
                      MIR_ASSI_TYP_CD,
                      MIR_PLAN_ID,
                      MIR_DV_ASIGN_CLI_NM,
                      MIR_CSH_LOAN_DT,
                      MIR_INT_DUE_DT,
                      MIR_LST_INT_PD_DT,
                      MIR_DV_PAY_CLI_NM,
                      MIR_DV_POL_PAYO_AMT,
                      MIR_PRSN_ID,
                      MIR_POL_ACCU_PAYO_AMT,
                      MIR_PAN_ID,
                      MIR_DV_CA_CERT_AMT,
                      MIR_NRI_IND,
                      MIR_DV_POL_TDS_AMT,
                      MIR_NATNL_IND,
                      MIR_POL_TDS_RT,
                      MIR_POL_PRO_CD,
                      MIR_FORM15_GH_IND,
                      MIR_CVG_MAT_XPRY_DUR,
                      MIR_PREM_PMT_DUR,
                      MIR_DV_POL_YR,
                      MIR_DV_YRS_PREM_YR,
                      MIR_DV_OUTSTD_POL_YR,
                      MIR_DV_BON_SURR_FCT,
                      MIR_TOT_BASE_PREM,
                      MIR_TOT_RIDER_PREM,
                      MIR_DV_TOT_EXT_PREM,
                      MIR_DV_POL_TBON_AMT,
                      MIR_DV_POL_CSV_TBON_AMT,
                      MIR_DV_GSV,
                      MIR_DV_SSV,
                      MIR_DV_SSV_FCT,
                      MIR_SURR_CHG_PCT,
                      MIR_DV_SURR_CHRG_AMT,
                      MIR_LOCK_IN_END_DT,
                      MIR_DV_POL_CSV_AMT,
                      MIR_PDUP_SUM_ASRD,
                      MIR_POL_LOAN_CV_AMT,
                      MIR_DV_PRV_SHRTG,
                      MIR_OS_LOAN_AMT,
                      MIR_OS_CAP_INT_AMT,
                      MIR_OS_DUE_INT_AMT,
                      MIR_LOAN_PAY_AMT,
                      MIR_ACC_INT_AMT,
                      MIR_LOAN_DED_AMT,
                      MIR_NET_LOAN_PAY_AMT,
                      LSIR_RETURN_CD,
                      ERROR,
                      RESULT,
                    });
                  }
                    sessionStorage.setItem("inquiryLoanQuote", jsonData);
                  resolve({ status: 1, data: listLoanQuote });
                }
              }
            } else {
              // failure
              resolve({
                status: 0,
                data: this.stringsService.technicalFailureMsg,
              });
            }
          } catch (error) {
            // code crashed

            resolve({
              status: 0,
              data: this.stringsService.technicalFailureMsg,
            });
          }
        });
    });
  }
  
}
