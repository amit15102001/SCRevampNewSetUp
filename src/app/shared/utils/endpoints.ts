export const ENDPOINTS = {
    AUTH: {
        TOKEN: 'token',
        GENERATE_OTP: 'SmartCare/GenerateOTP',
        VALIDATE_OTP: 'SmartCare/ValidateOTP',
        LOGOUT: 'SmartCare/LOGOUT',
        MPIN: 'SmartCare/MPINLogin',
        SET_MPIN: 'SmartCare/SaveMPINDetail',
        RequestMPINOTP:'SmartCare/RequestMPINOTP',
        ValidateMPINOTP:"SmartCare/ValidateMPINOTP",
        registerMpin:"SmartCare/registerMpin",
        NewMPINLogin:"SmartCare/NewMPINLogin",
         CheckAuth:"SmartCare/CheckAuth"
    },
    POST: {
        GetAllPolicyDetails: 'SmartCare/GetAllPolicyDetails',
        ChangeMPINDetail: 'SmartCare/ChangeMPINDetail',
        GetKAMSDetails: 'SmartCare/GetKAMSDetails',
        UploadFile_BankUpdate: 'SmartCare/UploadFile_BankUpdate',
        Generate_EKYC_OTP_For_AddressUpdate: 'SmartCare/Generate_EKYC_OTP_For_AddressUpdate',
        Validate_EKYC_OTP_AddressUpdate: 'SmartCare/Validate_EKYC_OTP_AddressUpdate',
        GenerateOTP_UpdtAddress: 'SmartCare/GenerateOTP_UpdtAddress',
        ValidateOTP_UpdtAddress: 'SmartCare/ValidateOTP_UpdtAddress',
        Common_GenerateOTP: 'SmartCare/Common_GenerateOTP',
        Common_ValidateOTP: 'SmartCare/Common_ValidateOTP',
        UpdateManualAddress: 'SmartCare/UpdateManualAddress',
        GetCOE_Details: 'SmartCare/GetCOE_Details',
        GenerateOTP_COE: 'SmartCare/GenerateOTP_COE',
        UploadServices_Image: 'SmartCare/UploadServices_Image',
        UploadServices_Video: 'SmartCare/UploadServices_Video',
        ContactInfoSendMailAPI: 'SmartCare/ContactInfoSendMailAPI',
        GET_POLICY_DETAIL: 'SmartCare/GetPolicyDetails',
        CheckAddressBankUpdateStatus: 'SmartCare/CheckAddressBankUpdateStatus',

    }

}