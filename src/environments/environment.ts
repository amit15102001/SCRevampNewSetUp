export const environment = {
  production: false,
  D: "9nS7oR2p",
  K: "sc8wP;zg",
  eKey: "Sbilife@1234",
  generateKey:
    'KyFa8QSyK4Vc4SlY2Hvmzkllz6hbMVuwvEh4PS6ush7YTD0y5elLJkbfBYSB800m',
  xGatewayKey:
    'XG92FsQZ1tVJphnRcoK7E8uAwYxTPNmvLgUkWbqfDi3sMJzHa0BLn9t5YeCdXxGO',
  // baseUrl: "http://172.17.112.54:8080/SmartCareAPI/api/",
  baseUrl: "https://sbiluatposservices.sbilife.co.in/SmartCareRestAPI/api/",
  // baseUrl: "https://sbiluatposservices.sbilife.co.in/SmartCareRevampPosService/service.asmx?wsdl/",
  key: 'b14ca5898a4e4133bbce2ea2315a1916', // Must be 16 bytes
  iv: String.fromCharCode(...new Array(16).fill(0)), // 16 zero bytes
  t_hValue: 'e9813e48d9807057334b813ba352bcbd7799cbd3f97b802f964473f9be402037',
  a_hValue: 'a4780034d63103e15a0ae459a40f1dd605faa381e6d5b8a334896e812b8c8616',
  excludedEndpoints: [
    '/token'
  ],

  excludedEndpointsForInterceptor: [
    '/token',
    'SmartCare/GenerateOTP',
    'SmartCare/ValidateOTP',
    'SmartCare/LOGOUT',
    'SmartCare/GetAllPolicyDetails',
    'SmartCare/MPINLogin',
    'SmartCare/SaveMPINDetail',
    'SmartCare/ChangeMPINDetail',
    'SmartCare/Generate_EKYC_OTP_For_AddressUpdate',
    'SmartCare/Validate_EKYC_OTP_AddressUpdate',
    'SmartCare/GenerateOTP_UpdtAddress',
    'SmartCare/ValidateOTP_UpdtAddress',
    'SmartCare/Common_GenerateOTP',
    'SmartCare/Common_ValidateOTP',
    'SmartCare/UpdateManualAddress',
    'SmartCare/GetKAMSDetails',
    'SmartCare/UploadFile_BankUpdate',
    'SmartCare/GetPolicyDetails',
    'SmartCare/GetCOE_Details',
    'SmartCare/GenerateOTP_COE',
    'SmartCare/UploadServices_Image',
    'SmartCare/UploadServices_Video',
    'SmartCare/CheckAddressBankUpdateStatus',
    'SmartCare/CheckAuth'
  ]
};