import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiceListService {
  apiService: any;
  constructor() {}

  apiNameList = {
    // get captcha for APIs
    getAPICaptcha: 'FillCapcha_sc',
    ///sssprod
    getUnit: 'getunitst_scr_newscrpre_updt',
    // getUnit: 'getunitst_scr_newscrpre_updtv1',
    // get email from mobile/policy/customer id number
    // get mobile & email from policy number
    // get mobile, email & other other policy data from policy number
    getRPR: {
      // open: "getrpr_scr_newscrpre_updt",
      ///sssprod
      pre: 'getrpr_scr_newscrpre_updt',
      // pre: 'getrpr_scr_newscrpre_updtv1',
      post: 'getRPreceipt_newscr',
    },
    getEmailId: {
      // post:'getemailid_sc_newscr',
      // open:'getemailid_sc',
      // pre: 'getemailid_sc',
      close: 'getemailid_scr',
    },

    getUIN: 'getpddetail_scr',

    getUINnew: 'getProductDetail_sc',
    // for mobile no
    gtmobcmp: 'gtmobcmp',

    // get all policies of customer from customer id
    getAllPolicies: {
      post: 'showAllPolicyDtls_scr_updated',
      pre: 'showAllPolicyDtls',
      open: 'showAllPolicyDtls',
      campaign: 'shpoldo_scr',
    },

    // get policy details from policy number
    getPolicyDetails: {
      open: 'showPolicyDtls_sc',
      post: 'showPolicyDtls_scr',
      pre: 'showPolicyDtls_sc_newscrpre',
    },
    getAlternateMode: {
      post: 'getAlternatmode_newscr',
      pre: 'getAlternatmode_sc',
      open: 'getAlternatmode_sc',
    },

    getPolicyDetails2: {
      post: 'showPolDet_sc_newscr',
      pre: 'showPolDet_sc_e',
    },

    // ----------------- Start of Emandate -------------- //

    getPolicyDetailsForEMandateFromGUID: 'geteMandateDetail_cl_sc',

    // geteMandateProposalStatus: 'geteMandateProposalStatus_sc',
    geteMandateProposalStatus: {
      pre: 'geteMandateProposalStatus_scr',
      post: 'geteMandateProposalStatus_sc',
    },

    getAccountDetails: 'getAccDetail_sc',

    //e-mandate deactivate
    eMandateDeactive: {
      open: 'eMandateDeactive_sc',
      post: 'eMandateDeactive_sc',
    },

    // ----------------- End of Emandate -------------- //

    // getNominees: 'getPolicyDetailCust_scr',
    getNomineeAppointeeDetails: {
      open: 'showNomineeAppointeeDtls_sc',
      post: 'showNomineeAppointeeDtls_scr',
    },
    updateNominee: 'nomineeupdate_sc',
    saveNominee: 'saveNominee',
    nomineeUpdate: 'updateNominee',

    getPoliciesForFundRedirection: {
      post: 'GetFundValueDetails_sc_newscr',
      pre: 'GetFundValueDetails_sc',
      open: 'GetFundValueDetails_sc',
    },
    getFundsForFundRedirection: {
      post: 'GetRedirectdetailsING_sc_newscr',
      pre: 'GetRedirectdetailsING_scr',
      open: 'GetRedirectdetailsING_scr',
      campaign: 'GetRedirectdetailsING_sc',
    },
    updateFrequency: 'UpdateFrequency',

    // demat remat
    dematRemat: {
      post: 'DematRemat_sc',
      pre: 'DematRemat_sc',
      open: 'DematRemat_sc',
    },

    getCOEDetails: {
      post: 'getCOEDetail_sc_newscr',
      pre: 'getCOEDetail_sc_newscrpre',
      open: 'getCOEDetail_sc',
    },

    getDetailPIVCPost: 'getdetail_PIVC_sc_newscr',
    getDetailPIVCPre: 'getdetail_PIVC_sc_newscrpre',
    sendBitlyLink: {
      post: 'sendBitlyAlternet_sc_newscr',
      pre: 'sendBitlyAlternet_sc',
      open: 'sendBitlyAlternet_sc',
    },

    getRevivalQuote: {
      open: 'getRevival_Quotation_sc',
      post: 'getRevival_Quotation_sc_newscr',
      pre: 'getRevival_Quotation_sc_e',
    },

    // Pay Renewal API
    // getGuid_sc: "getGuid_sc",
    getGuid_sc: 'gtgidt',
    // getPremiumDetail: {
    //   post: 'GetPremiumDetailCSS_sc_newscr',
    //   pre: 'GetPremiumDetailsHotPayment_sc',
    //   chatbot: "GetPremiumDetailsHotPayment_css_sc"
    // },
    getPremiumDetail: {
      post: 'GetPremiumDetailCSS_sc_newscr',
      //sssprod
      // pre: "GetPremiumDetailsHotPayment_scr",
      //sssprod
      pre: 'GetPremiumDetailsHotPayment_sc',
      campaign: 'GetPremiumDetailsHotPayment_sc',
      chatbot: 'GetPremiumDetailsHotPayment_css_sc',
    },

    checkpaymentStatus: {
      open: 'checkRpPaymentStatus_sc',
      post: 'checkRpPaymentStatus_sc_newscr',
      pre: 'checkRpPaymentStatus_sc_newscrpre',
    },

    updateFundRedirection: 'UpdateFundRedirection_u_sc',

    checkPANExistsOpen: 'checkPanReq_sc',
    checkPANExistsPost: 'checkPanReq_sc_newscr',
    checkPANExistsPre: 'checkPanReq_sc_newscrpre',

    getMobileOpen: 'getMobile_sc',
    getMobilePost: 'getMobile_sc_newscr',
    getMobilePre: 'getMobile_sc_newscrpre',

    // home & personal details
    getHolderDetails: {
      // post: 'getPolicyDetailCust_sc_u_updated',
      post: 'getPDCdetail',
      pre: 'getPolicyDetailCust_sc_newscrpre',
      open: 'getPolicyDetailCust_sc_scr',
      campaign: 'getPolicyDetailCust_sc',
    },
    //Personal Detail
    saveFamilyHistory: 'saveFamilyHistoryDetail_sc',
    getFamilyHistory: {
      post: 'getFamilyHistoryDetail_sc_newscr',
      open: 'getFamilyHistoryDetail_sc',
    },

    //Address Update

    updateAddress: 'UpdateAddress_sc',
    // aadhaarMasking: 'AadhaarMasking_OCR_U_sc',
    aadhaarMasking: 'AadhaarMasking',
    getCityState: 'getCityState_scr',

    //preferred update debit date
    getPolicyHitDayFup: {
      post: 'GetPolicyHitDay_f_sc_newscr',
      pre: 'GetPolicyHitDay_f_sc',
      open: 'GetPolicyHitDay_f_sc',
    },
    getCurrentDebitDate: {
      post: 'GetPolicyHitday_sc_newscr',
      pre: 'GetPolicyHitday_sc',
      open: 'GetPolicyHitday_sc',
    },
    // getUpdatedHitPolicy: 'PolicyHitUpdate_sc',
    getUpdatedHitPolicy: 'PolicyHitUpdate_sc_scr',

    //Bank account update
    uploadFilePayout: {
      // pre: 'UploadFilePayout_sc',
      // open: 'UploadFilePayout_sc',
      // post: 'UploadFile_sc_newscr',
      pre: 'UploadFilePayout_sc_scr',
      open: 'UploadFilePayout_sc_scr',
      post: 'UploadFilePayout_sc_newscr',
    },
    saveRequest: 'saveRequest_sc',

    getIFSCCodeDetails: 'getIFSCdtls_rinnraksha',

    getKamsApi: {
      post: 'getKAMS_detail_scr',
      pre: 'getKAMS_detail_sc',
      open: 'getKAMS_detail_sc',
    },

    serviceName: 'getMSG_scr',

    //KYC
    cKyc: {
      // open:'cKYC_cl_sc',
      open: 'cKYC_cl_scr',
      // post: "cKYC_cl_sc_newscr",
      post: 'cKYC_cl_scr',
    },
    generateOTPeKYC: {
      open: 'ekyc_cl_u_sc',
      post: 'ekyc_cl_u_sc_newscr',
      // post: "ekyc_cl_u_sc",
    },
    ekycDemography: {
      open: 'ekyc_cl_demography_sc',
      // post: "ekyc_cl_demography_sc_newscr",
      post: 'ekyc_cl_demography_sc',
    },
    sendSMS: {
      open: 'sendsms_ekyc_sc',
      post: 'sendsms_ekyc_sc_newscr',
    },

    //update pan

    getCustDetails: {
      post: 'getCust_Detail_sc_newscr',
      // pre: 'getCust_Detail_sc',
      open: 'getCust_Detail_scr',
    },
    // checkPanNum: 'checkPanCardNo_smrt_sc',
    checkPanNum: 'checkPanCardNo_smrt_scr',
    nameMatching: 'NameMatching_sc',
    saveCustProfile: 'saveCustProfileChreq_scr_u',
    // saveCustProfile: 'saveCustProfileChreq_scr',

    //signUp

    getCustID: 'getCustomerID_scr',
    // getCustID: 'getCustomerID_sc',

    generateOTPAPIs: {
      // open: 'GenerateOTP_EasyAccess_sc',
      core: 'GenerateOTP_EasyAccess_sc_reg_updt',
      login: 'GenerateOTP_EasyAccess_sc_login_updt',
      coe: 'GenerateOTP_EasyAccess_sc_coe_updt',
      sahara: 'GenerateOTP_EasyAccess_sc_reg_updt_sh',
    },

    validateOTPAPIs: {
      validateOTP: 'validateOTP_easyacess_scr',
      // validateOTPCOE: 'validateOTP_easyacess_sc',
      valOTPReg: 'validateOTP_easyacess_',
    },

    //set-pin
    savePIN: 'savePINdetail_new_sc',
    // forgetOTP: 'forgetOTP_easyacess_sc',
    forgetOTP: 'getforgetdetail',

    // ---------------- Start of proposalTracker --------------- //

    getAllProposals: {
      post: 'getProposalStatus_SC_newscr',
      pre: 'getProposalStatus__SC',
    },

    additionalRequirements: 'getReqirementDtls_sc',

    paymentDetails: {
      post: 'getPaymentDetail_sc_newscr',
      pre: 'getPaymentDetail_sc_newscrpre',
    },

    medicalRequirement: 'getMedReq_cust_sc',

    premiumShortage: 'getShortageReq_sc',

    tpaDetails: 'getTPADetail_sc',

    //policy dispatch
    policyDispatch: {
      open: 'getPolicyDispatchStatus_sc',
      post: 'getPolicyDispatchStatus_sc_newscr',
      pre: 'getPolicyDispatchStatus_sc_newscrpre',
    },

    //Track Consignment on policy dispatch details
    getDispatchTrackDetails: 'getDispatchTrackDetail_sc',

    // ---------------- End of proposalTracker --------------- //

    appRating: 'saveAppRating_sc',
    // saveFeedback:'saveFeedbackCRM_sc',
    saveFeedback: {
      open: 'svquycomp_scr_chat',
      pre: 'svquycomp_scr_chat',
      post: 'svquycomp_scr',
    },

    //? Added by:- harshal patil
    //change mpin
    resetPIN: 'resetPIN_ea_sc',

    //premium holiday
    premiumHoliday: 'PremiumHoliday',

    //statements post
    //? grouped common services with different types Harshal 2.0
    PPC: {
      //    pre: 'getPPCPDF_sc_newscrpre',
      // pre: 'getPPCPDF_sc_newscrpre_u',
      ///sssprod
      pre: 'getPPCPDF_sc_newscrpre_updt',
      // pre: 'getPPCPDF_sc_newscrpre_updtv1',
      post: 'getPPCPDF_sc_newscr',
      // open: 'getPPCPDF_sc',
    },

    TDS: {
      // pre: 'getTDSdoc_sc_newscrpre',
      // pre: 'getTDSdoc_sc_newscrpre_u',
      pre: 'getTDSdoc_sc_newscrpre_updt',
      post: 'getTDSdoc_sc_newscr',
      // open: 'getTDSdoc_sc',
    },

    RPR: {
      // pre: 'getRPreceipt_newscrpre',
      // pre:'getRPreceipt_newscrpre_u',
      pre: 'getRPreceipt_newscrpre_updt',
      post: 'getRPreceipt_newscr',
      // open: 'getRPreceipt_newscrpre',
    },

    policyDocument: {
      open: 'getPolicyDocument_scr',
      post: 'getPolicyDocument_sc_newscr',
      // pre: 'getPolicyDocument_sc_newscrpre_u',
      ///sssprod
      pre: 'getPolicyDocument_sc_newscrpre_updt',
      // pre: 'getPolicyDocument_sc_newscrpre_updtv1',
      campaign: 'getPolicyDocument_sc',
    },

    claimTracker: {
      post: 'getClaimStatus_sc_newscr',
      pre: 'getClaimStatus_sc_newscrpre',
      open: 'getClaimStatus_sc',
    },

    claimTrackerprod: {
      post: 'getClaimStatus_sc_newscr',
      open: 'getClaimStatus_sc',
      pre: 'getClaimStatus_sc_newscrpre_scr',
      chatbot: 'getClaimStatus_sc_upc',
    },
    verifyPolicy: 'verifyPolicy_scr',

    // frequency change
    getQuotationDetail: {
      post: 'GetQuotationdetail_newscr_updt',
      pre: 'GetQuotationdetail',
      open: 'GetQuotationdetail',
    },
    inquiryModelPrem: {
      post: 'InquiryModelPremium_SC_newscr',
      pre: 'InquiryModelPremium_SC',
      open: 'InquiryModelPremium_SC',
    },
    uploadfile: 'UploadFile_SMRT_sc',

    //DOwnload BI PDF
    biPDF: 'getBIpdf_sc',

    //Call advisor existing policy
    sendMail: {
      // open: 'sendmail_scr_sc',
      // new: 'sendmail_scr_sc_u',
      new: 'sendmail_scr_sc_updt',
    },

    // sendMailOld: 'sendmail_scr_sc',
    sendMailOld: 'mlcomm_scr_u',

    //Soujanya
    // getPolicyDetailsmrtsc: {
    //   post: 'getPolicyDetail_smrt_sc_newscr',
    //   pre: 'getPolicyDetail_smrt_sc',
    // },

    // Added by Sanidhya
    getPolicyDetailsmrtsc: {
      post: 'getPolicyDetail_smrt_sc_newscr',
      // pre: "getPolicyDetail_smrt_sc",
      pre: 'getPolicyDetail_smrt_sc_scr',
    },

    getdhghDetails: 'getdghdetail_sc',
    isAgentNumber: 'chkintmb',
    uploadfile_SMRT: 'UploadFile_SMRT_sc',
    saveDGH_smart: 'saveeDGH_smrt_scr',
    GetRevivalQuotation: 'getRevival_Quotation_sc_e',
    METHOD_GET_COE_DETAILS: 'getCOEDetail_sc',
    METHOD_UPLOAD_COE_FILES: 'UploadFileCOE_sc',
    METHOD_SYNC_COE_DETAILS: 'saveCOE_detail_sc',

    // referAFriend: "sendSMSFriend_SC_sc",
    referAFriend: 'sendSMSFriend_SC',

    fundvalueINGENIUM: {
      post: 'getFundValue_sc_newscr',
      pre: 'getFundValue_sc',
      open: 'getFundValue_sc',
    },

    fundvalueINDIGO: {
      post: 'getFundValueIND_sc_newscr',
      pre: 'getFundValueIND_sc',
      open: 'getFundValueIND_sc',
    },

    policyLocator: {
      post: 'policylocator_sc_newscr',
      pre: 'policylocator_sc',
      open: 'policylocator_sc',
    },

    getBonus: {
      post: 'getBonus_sc_newscr',
      pre: 'getBonus_sc',
      open: 'getBonus_sc',
    },

    loanQuote: {
      post: 'InquiryLoanQuoteRequest_SC_newscr',
      open: 'InquiryLoanQuoteRequest_SC',
    },

    srStatus: {
      post: 'getSRstatus_sc_newscr',
      pre: 'getSRstatus_sc',
      open: 'getSRstatus_sc',
    },

    getPWQuote: {
      post: 'getPartialWithdraw_sc_newscr',
      pre: 'getPartialWithdraw_sc',
      open: 'getPartialWithdraw_sc',
    },

    getExistingBankAccountDtls: {
      open: 'getBankAccDetail_scr',
      post: 'getBankAccDetail_sc',
    },

    updatebankAccountReq: {
      post: 'bkdetail_updt_scr',
      open: 'bkdetail_updt_scr_uc',
    },

    // update Email
    // generateOTPOnNewEmail: 'GenerateOTP_EasyAccess_EMAIL',
    generateOTPOnNewEmailUPDT: 'GenerateOTP_EasyAccess_EMAIL_scr_u',

    // Address Update
    saveAddress_Bank_PAN_update: 'saveRequest_sc',
    addressUpdateInINGINIUM: 'UpdateAddress_sc',
    updateRequestInINGINIUM: 'updateRequest_sc',

    //login
    authMyPolicyUser: 'authMyPolicyUser_scr_u',
    validateMPIN: 'validatePIN_New_care_u',
    validateOTP: 'validateOTP_New_care',
    whatsappOptIn: 'whatsupoptin_scr_newscr',
    GTMCode: 'saveGTMcode_sc',
    getInfoPlcDetail: 'getInfoPlcDetail',

    // ----------- Switch Fund APIs ------------ //

    getPoliciesForFundSwitch: {
      post: 'getFundValueDetail_sc_newscr',
      pre: 'getFundValueDetail_sc',
      open: 'getFundValueDetail_sc',
    },
    checkAssignPresent: {
      post: 'CheckAssignPresent_sc_newscr',
      pre: 'CheckAssignPresent_sc',
      open: 'CheckAssignPresent_sc',
    },
    checkNominee: 'checkNominee',
    getAssigneName: {
      post: 'GetAssigneName_sc_newscr',
      pre: 'GetAssigneName_sc',
      open: 'GetAssigneName_sc',
    },
    getFundValue: {
      post: 'GetFundValue_sc_newscr',
      pre: 'GetFundValue_scr',
      open: 'GetFundValue_scr',
      campaign: 'GetFundValue_sc',
    },
    getFundDetails: {
      post: 'getFundDetails_sc_newscr',
      pre: 'getFundDetails_sc',
      open: 'getFundDetails_sc',
    },
    switchValidation: {
      post: 'switchValidation_sc_newscr',
      pre: 'switchValidation_sc',
      open: 'switchValidation_sc',
    },
    switchFund: 'switchFund_sc',
    // Fund Switch APIs End

    // LTR Apis
    getHolderDataForLTR: 'getPolicyDet_EA_sc', // to get required holder data
    savePayoutRequest: 'savePayout_detail_sc',

    //added by soujanya
    needAnalysis: 'getNeedAnalysis',
    savePlanner: 'savePlanner_sc',
    paymentHistory: {
      post: 'getPaymentHistory_sc_newscr',
      // open: 'getPaymentHistory_sc',
      open: 'getPaymentHistory_sc_scr',
    },
    payoutDetails: {
      post: 'getPayoutDetail_sc_newscr',
      // open: 'getPayoutDetail_sc',
      open: 'getPayoutDetail_sc_scr',
    },

    // subscribe for whatsapp
    whatsupoptin: {
      post: 'whatsupoptin_scr_newscr',
      pre: 'whatsupoptin_scr',
      open: 'whatsupoptin_scr',
    },

    whatsuppstatuscheck: 'chkwht_scr',

    //csi
    saveCisConcern: 'saveCISconcern_detail_sc',
    saveCisDetail: 'saveCIS_detail_sc',

    ckycCreationRequest: {
      post: 'ccr_scr',
      open: 'ccr_sc',
    },

    geteIAdetail: {
      post: 'geteIAdetail_scr',
      open: 'geteIAdetail_sc',
    },
    // ccr: 'ccr_sc',
    ccr: {
      open: 'ccr_sc',
      post: 'ccr_scr',
    },
    getRvlstScr: 'getrvlst_scr',

    // new API

      isDuplicationMobile: {
      open: "checkMobileNumber_sc",
      post: "checkMobileNumber_scr"
    },

      isekyc_UpdateMobileAadharlinked: {
      open: "ekyc_UpdateMobile_sc",
      post: "ekyc_UpdateMobile"
    },

    updateEmail: 'getemidupDetail',
    checkEmail: 'checkEL_scr',
    //Products
    //? Harshal
    moneyBackGold: 'getPremiumSmartMoneyBackGold',
    smartIncomeProtect: 'getPremiumSmartIncomeProtect',
    smartChamp: 'getPremiumSmartChamp',
    smartMoneyBackSaver: 'getPremiumSmartMoneyBackSaver',
    // saralPension: "getPremiumSaralPensionNext",
    saralPension: 'getPremiumSaralPensionNext',
    smartPlatinaAdvantage: 'getPremiumSmartPlatinaAdvantage',
    wealthBuilder: 'getPremiumSmartWealthBuilder',
    smartInsureWealthPlus: 'getPremiumSmartInsureWealthPlus',
    smartPowerInsurance: 'getPremiumSmartPowerInsurance',
    eShieldNext: 'getPremiumeShieldNext2',
    saralInsureWealthPlus: 'getPremiumSaralInsuretWealthPlus',
    smartPrivilege: 'getPremiumSmartPrivilege',
    lifetimeSaver: 'getSmartLifetimeSaver2',

    //? Soujanya
    smartBachat: 'getPremiumSmartBachat',
    smartScholar: 'getPremiumSmartScholar',
    smartSwadhanPlus: 'getPremiumSmartSwadhanPlus2',
    newSmartSamridhi: 'getPremiumNewSmartSamriddhi5',
    smartPlatinaPlus: 'getPremiumSmartPlatinaPlus6',
    rinnRaksha: 'getPremiumRinnRakshaNew',
    smartPlatinaAssure: 'getPremiumSmartPlatinaAssure8',
    saralSwadhanPlus: 'getPremiumSaralSwadhanPlus',
    smartShieldPremier: 'getPremiumSmartShieldPremeire',

    //Darsh
    smartMoneyBackPlus: 'getPremiumSmartMoneyBackPlus',
    //? Pratiksha
    smartWealthAssure: 'getPremiumSmartWealthAssure',
    retireSmartPlus: 'getPremiumRetireSmartPlus',
    shubhNivesh: 'getPremiumShubhNivesh',
    smartFutureChoice: 'getPremiumSmartFutureChoices',
    smartHumsafar: 'getPremiumSmartHumsafar',
    smartPrivilegePlus: 'getPremiumSmartPrivilege',
    //Anjali
    // smartPrivilegePlus: "getPremiumSmartPrivilege2",
    //? Randeep
    saralJeevanBima: 'getSaralJeevanBima',
    saralJeevanBimaResult: 'getSaralJeevanBimaResult',
    smartShieldNew: 'getPremiumSmartShieldNew',
    smartShieldNewResult: 'getPremiumSmartShieldNewResult',
    sampoornCancerSuraksha: 'getPremiumSampoornCancerSuraksha',
    smartMoneyPlanner: 'getPremiumSmartMoneyPlanner',
    saralRetirementSaver: 'getPremiumSaralPension',
    // smartAnnuityPlus: "getPremiumSmartAnnuityPlus2",
    smartAnnuityPlus: 'getPremiumSmartAnnuityPlus',

    smartElite: 'getPremiumSmartElite',
    // smartEliteplus: "getPremiumSmartElite2",
    smartEliteplus: 'getPremiumSmartElite3',
    retireSmart: 'getPremiumRetireSmart',

    //new product add by amit
    smartShieldplus: 'getSmartShieldPlus',

    saralSwadhanSupreme: 'getPremiumSaralSwadhanSupreme2',

    //vijay
    // saralSwadhanSupreme: "getPremiumSaralSwadhanSupreme2",
    validateLinkPara: 'validatelinkpara_sc_chat',
    smartBachatPlus: 'getPremiumSmartBachatPlus',

    //jyoti
    smartSwadhanSupreme: 'getPremiumSmartSwadhanSupreme2',

    //Priyanka
    smartFortuneBuilder: 'getPremiumSmartFortuneWealthBuilder',
    // smartFortuneBuilder: "getPremiumSmartWealthBuilder2",
    smartPlatinaSupreme: 'getPremSmartPlatinaSupreme3',
    smartPlatinaYoungAchiever: 'getPremiumSmartPlatinaYoung2',
    smartFutureStar: 'getPremiumSmartFuture',
    smartDreamBuilder: 'getPremiumSmartDreamBuilder',
    onlineLoanRepayment: 'inqlnval_scr',
    saveCisConcernAbr: 'saveCISconcern_detail_sc_abr',
    saveCisDetailAbr: 'saveCIS_detail_sc_abr',
    abrRiderPremiumCal: 'getPremiumAbrCalci',
  };
}
