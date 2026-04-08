import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { PayoutPdfService } from './payout-pdf.service';

@Injectable({
  providedIn: 'root',
})
export class LtrService {
  constructor(
    private apiService: ApiServiceService,
    private serviceListService: ServiceListService,
    private stringsService: StringConstantService,
    private payoutPdfService: PayoutPdfService
  ) {}
  countryNamesGlobal() {
    var countryList = [];
    // countryList.push("Select Country");
    countryList.push('Abidjan (West Africa)');
    countryList.push('Afghanistan');
    countryList.push('Akrotiri');
    countryList.push('Albania');
    countryList.push('Algeria');
    countryList.push('All Central and South American countries');
    countryList.push('American Samoa');
    countryList.push('Andorra');
    countryList.push('Angola');
    countryList.push('Anguilla');
    countryList.push('Antarctica');
    countryList.push('Antigua and Barbuda');
    countryList.push('Antigua, Barbuda');
    countryList.push('Argentina');
    countryList.push('Armenia');
    countryList.push('Aruba');
    countryList.push('Ashmore and Cartier Islands');
    countryList.push('Australia');
    countryList.push('Austria');
    countryList.push('Azerbaijan');
    countryList.push('Bahamas, The');
    countryList.push('Bahrain');
    countryList.push('Bangladesh - Dhaka');
    countryList.push('Bangladesh - Wardha');
    countryList.push('Barbados');
    countryList.push('Bassas da India');
    countryList.push('Belarus');
    countryList.push('Belgium');
    countryList.push('Belize');
    countryList.push('Benin');
    countryList.push('Bermuda');
    countryList.push('Bhutan - Shemgag');
    countryList.push('Bolivia');
    countryList.push('Bosnia and Herzegovina');
    countryList.push('Bosnia-Herzegovina');
    countryList.push('Botswana');
    countryList.push('Bouvet Island');
    countryList.push('Brazil');
    countryList.push('British Indian Ocean Territory');
    countryList.push('British Virgin Islands');
    countryList.push('Brunei');
    countryList.push('Bulgaria');
    countryList.push('Burkina Faso');
    countryList.push('Burma');
    countryList.push('Burundi');
    countryList.push('Cambodia');
    countryList.push('Cambodia (Kampuchea)');
    countryList.push('Cameroon');
    countryList.push('Canada');
    countryList.push('Canary Islands');
    countryList.push('Cape Verde');
    countryList.push('Cayman Islands');
    countryList.push('Central African Republic');
    countryList.push('Chad');
    countryList.push('Chile');
    countryList.push('China');
    countryList.push('Christmas Island');
    countryList.push('Clipperton Island');
    countryList.push('Cocos (Keeling) Islands');
    countryList.push('Colombia');
    countryList.push('Comoros');
    countryList.push('Congo');
    countryList.push('Congo, Democratic Republic of the');
    countryList.push('Congo, Republic of the');
    countryList.push('Cook Islands');
    countryList.push('Coral Sea Islands');
    countryList.push('Costa Rica');
    countryList.push('Cote dIvoire');
    countryList.push('Croatia');
    countryList.push('Cuba');
    countryList.push('Curacao');
    countryList.push('Cyprus');
    countryList.push('Czech Republic');
    countryList.push('Denmark');
    countryList.push('Dhekelia');
    countryList.push('Djibouti');
    countryList.push('Dominica');
    countryList.push('Dominican Republic');
    countryList.push('Ecuador');
    countryList.push('Egypt');
    countryList.push('El Salvador');
    countryList.push('Equatorial Guinea');
    countryList.push('Eritrea');
    countryList.push('Estonia');
    countryList.push('Ethiopia');
    countryList.push('Europa Island');
    countryList.push('Falkland Islands (Islas Malvinas)');
    countryList.push('Faroe Islands');
    countryList.push('Federated States of Micronesia');
    countryList.push('Fiji');
    countryList.push('Finland');
    countryList.push('France');
    countryList.push('French Guiana');
    countryList.push('French Polynesia');
    countryList.push('French Southern and Antarctic Lands');
    countryList.push('Gabon');
    countryList.push('Gambia');
    countryList.push('Gambia,The');
    countryList.push('Gaza Strip');
    countryList.push('Georgia');
    countryList.push('Germany');
    countryList.push('Ghana');
    countryList.push('Gibraltar');
    countryList.push('Glorioso Islands');
    countryList.push('Greece');
    countryList.push('Greenland');
    countryList.push('Grenada');
    countryList.push('Guadeloupe');
    countryList.push('Guam');
    countryList.push('Guatemala');
    countryList.push('Guernsey');
    countryList.push('Guinea');
    countryList.push('Guinea-Bissau');
    countryList.push('Guyana');
    countryList.push('Haiti');
    countryList.push('Heard Island and McDonald Islands');
    countryList.push('Holy See (Vatican City)');
    countryList.push('Honduras');
    countryList.push('Hong Kong');
    countryList.push('Hungary');
    countryList.push('Iceland');
    countryList.push('India');
    countryList.push('Indonesia');
    countryList.push('Indonesia - Jakarta');
    countryList.push('Indonesia - Purwakarta');
    countryList.push('Indonesia - Tangerang');
    countryList.push('Iran');
    countryList.push('Iraq');
    countryList.push('Ireland');
    countryList.push('Isle of Man');
    countryList.push('Israel');
    countryList.push('Italy');
    countryList.push('Ivory Coast');
    countryList.push('Jamaica');
    countryList.push('Jan Mayen');
    countryList.push('Japan');
    countryList.push('Jersey');
    countryList.push('Jordan');
    countryList.push('Jordon');
    countryList.push('Juan de Nova Island');
    countryList.push('Kazakhstan');
    countryList.push('Kenya');
    countryList.push('Kingdom Of Saudi Arabia');
    countryList.push('Kiribati');
    countryList.push('Korea, North');
    countryList.push('Krygystan');
    countryList.push('KSA - Al Alsa');
    countryList.push('KSA - Jeddah');
    countryList.push('KSA - Riyadh');
    countryList.push('Kuwait');
    countryList.push('Kyrgyzstan');
    countryList.push('Laos');
    countryList.push('Latvia');
    countryList.push('Lebanon');
    countryList.push('Lesotho');
    countryList.push('Liberia');
    countryList.push('Libya');
    countryList.push('Liechtenstein');
    countryList.push('Lithuania');
    countryList.push('Luxembourg');
    countryList.push('Macau');
    countryList.push('Macedonia');
    countryList.push('Madagascar');
    countryList.push('Malawi');
    countryList.push('Malaysia');
    countryList.push('Maldives');
    countryList.push('Mali');
    countryList.push('Malta');
    countryList.push('Marshall Islands');
    countryList.push('Martinique');
    countryList.push('Mauritania');
    countryList.push('Mauritius');
    countryList.push('Mayotte');
    countryList.push('Mexico');
    countryList.push('Micronesia Federated States of');
    countryList.push('Moldova');
    countryList.push('Monaco');
    countryList.push('Mongolia');
    countryList.push('Montserrat');
    countryList.push('Morocco');
    countryList.push('Mozambique');
    countryList.push('Myanmar');
    countryList.push('Namibia');
    countryList.push('Nauru');
    countryList.push('Navassa Island');
    countryList.push('Nepal');
    countryList.push('Netherlands (Holland)');
    countryList.push('Netherlands Antilles');
    countryList.push('New Caledonia');
    countryList.push('New Zealand');
    countryList.push('Nicaragua');
    countryList.push('Niger');
    countryList.push('Nigeria');
    countryList.push('Niue');
    countryList.push('Norfolk Island');
    countryList.push('North Korea');
    countryList.push('Northern Mariana Islands');
    countryList.push('Northern Parts of Cyprus');
    countryList.push('Norway');
    countryList.push('Oman');
    countryList.push('Pakistan');
    countryList.push('Palau');
    countryList.push('Palestine');
    countryList.push('Panama');
    countryList.push('Papua New Guinea');
    countryList.push('Paracel Islands');
    countryList.push('Paraguay');
    countryList.push('Peru');
    countryList.push('Philippines');
    countryList.push('Phillipines - Lucena City');
    countryList.push('Phillipines - Manila');
    countryList.push('Pitcairn Islands');
    countryList.push('Poland');
    countryList.push('Portugal');
    countryList.push('Puerto Rico');
    countryList.push('Qatar');
    countryList.push('Reunion');
    countryList.push('Romania');
    countryList.push('Russia');
    countryList.push('Russia - St. Petersbury');
    countryList.push('Russia - Valadivostok-Nerchinskay');
    countryList.push('Rwanda');
    countryList.push('Saint Helena');
    countryList.push('Saint Kitts and Nevis');
    countryList.push('Saint Lucia');
    countryList.push('Saint Pierre and Miquelon');
    countryList.push('Saint Vincent and the Grenadines');
    countryList.push('Samoa');
    countryList.push('San Marino');
    countryList.push('Sao Tome and Principe');
    countryList.push('Sao Tome Principe');
    countryList.push('Saudi Arabia');
    countryList.push('Senegal');
    countryList.push('Serbia');
    countryList.push('Serbia and Montenegro');
    countryList.push('Seychelles');
    countryList.push('Sierra Leone');
    countryList.push('Singapore');
    countryList.push('Slovakia');
    countryList.push('Slovenia');
    countryList.push('Solomon Islands');
    countryList.push('Somalia');
    countryList.push('South Africa');
    countryList.push('South Georgia and the South Sandwich Islands');
    countryList.push('South Korea');
    countryList.push('Spain');
    countryList.push('Spratly Islands');
    countryList.push('Sri Lanka');
    countryList.push('Sudan');
    countryList.push('Suriname');
    countryList.push('Svalbard');
    countryList.push('Swaziland');
    countryList.push('Sweden');
    countryList.push('Switzerland');
    countryList.push('Syria');
    countryList.push('Taiwan');
    countryList.push('Tajikistan');
    countryList.push('Tanzania');
    countryList.push('Thailand');
    countryList.push('Tibet');
    countryList.push('Timor-Leste');
    countryList.push('Togo');
    countryList.push('Tokelau');
    countryList.push('Tonga');
    countryList.push('Trinidad and Tobago');
    countryList.push('Tromelin Island');
    countryList.push('Tunisia');
    countryList.push('Turkey');
    countryList.push('Turkmenistan');
    countryList.push('Turks and Caicos Islands');
    countryList.push('Tuvalu');
    countryList.push('Uganda');
    countryList.push('Ukraine');
    countryList.push('United Arab Emirates(UAE)');
    countryList.push('United Kingdom (UK)');
    countryList.push('United States (USA)');
    countryList.push('Uruguay');
    countryList.push('Uzbekistan');
    countryList.push('Vanuatu');
    countryList.push('Venezuela');
    countryList.push('Vietnam - Danag City');
    countryList.push('Virgin Islands');
    countryList.push('Wake Island');
    countryList.push('Wallis and Futuna');
    countryList.push('Walmer South Africa');
    countryList.push('West Bank');
    countryList.push('Western Sahara');
    countryList.push('Yemen');
    countryList.push('Yugoslavia');
    countryList.push('Zaire');
    countryList.push('Zambia');
    countryList.push('Zimbabwe');
    return countryList;
  }

  getServiceRequestPersonalDetailsGlobal(policyNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName =
        this.serviceListService.apiNameList.getHolderDataForLTR;
      const resultTag = serviceName + 'Result';
      var authkey = this.apiService.get104AuthKey();
      let requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strPolicyNumber>${policyNumber}</strPolicyNumber>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          resolve(response?.[resultTag]);
        });
    });
  }

  saveLTRRequest(
    serviceRequest: any,
    livePhotoBase64: string,
    documentsSubmittedList: string
  ) {
    return new Promise((resolve, reject) => {
      const payoutType = serviceRequest.PAYOUT_TYPE;
      const serviceType = payoutType?.replaceAll('_', ' ');
      const policyNumber = serviceRequest.policyNumber;

      const serviceName = this.serviceListService.apiNameList.savePayoutRequest;
      const resultTag = serviceName + 'Result';
      const authkey = this.apiService.get104AuthKey();
      const serviceRequestXML =
        this.generateXMLForServiceRequest(serviceRequest);
      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <xmlStr>${serviceRequestXML}</xmlStr>
                                    <strAuthKey>${authkey}</strAuthKey>
                                </${serviceName}>`;

      this.apiService.callServiceHits(
        `${serviceName}_${payoutType?.replaceAll(' ', '_')}`,
        policyNumber,
        ''
      );
      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((response: any) => {
          var serviceResp = response?.[resultTag];
          if (serviceResp == '1') {
            if (response.status == '1') {
              let serviceRequestObj = this.apiService.xmlToJson(
                serviceRequestXML,
                'DATA'
              );
              serviceRequestObj = serviceRequestObj.DATA;
              this.payoutPdfService.createServiceRequestPDF(
                serviceRequestObj,
                livePhotoBase64,
                documentsSubmittedList
              );
            }
            resolve({
              status: '1',
              msg: `We have received your request for ${serviceType} from policy number ${policyNumber}, and the same shall be processed subject to verification within 15 days. Communication will be sent to your registered email ID/ Mobile number.`,
            });
          } else {
            reject({
              status: '0',
              msg: this.stringsService.technicalFailureMsg,
            });
          }
        });
    });
  }

  generateXMLForServiceRequest(serviceRequest: any) {
    var serviceRequestSyncData = '';
    serviceRequestSyncData += '<DATA>';
    serviceRequestSyncData +=
      '<POLICY_NUMBER>' + serviceRequest.policyNumber + '</POLICY_NUMBER>';
    serviceRequestSyncData +=
      '<MOBILE_NO>' + serviceRequest.MOBILE_NO + '</MOBILE_NO>';
    serviceRequestSyncData +=
      '<EMAIL_ID>' + serviceRequest.EMAIL_ID + '</EMAIL_ID>';
    serviceRequestSyncData +=
      '<PAYOUT_TYPE>' +
      serviceRequest.PAYOUT_TYPE?.replaceAll('_', ' ') +
      '</PAYOUT_TYPE>';
    serviceRequestSyncData +=
      '<RESIDENTIAL_STATUS>' +
      serviceRequest.ResidentialStatus +
      '</RESIDENTIAL_STATUS>';
    serviceRequestSyncData += '<PARTIAL_AMOUNT></PARTIAL_AMOUNT>';
    serviceRequestSyncData +=
      '<POLICYHOLDER_NAME>' +
      serviceRequest.POLICYHOLDER_NAME +
      '</POLICYHOLDER_NAME>';
    serviceRequestSyncData +=
      '<BANKACCOUNT_NUMBER>' +
      serviceRequest.ACNumber +
      '</BANKACCOUNT_NUMBER>';
    serviceRequestSyncData +=
      '<IFSC_CODE>' + serviceRequest.IFSCCOde + '</IFSC_CODE>';
    serviceRequestSyncData += '<SOURCE>Smart Care PWA</SOURCE>';
    serviceRequestSyncData += '<TYPE>data</TYPE>';

    const dateObj = new Date();
    const month = dateObj.getMonth() + 1;

    var monthStr = '';
    if (month < 10) {
      monthStr = '0' + month;
    } else {
      monthStr = month.toString();
    }
    const day = String(dateObj.getDate()).padStart(2, '0');
    const year = dateObj.getFullYear();
    const output = monthStr + '/' + day + '/' + year;

    serviceRequestSyncData += '<CREATED_DATE>' + output + '</CREATED_DATE>';
    serviceRequestSyncData += '<POLICYHOLDER_NEW_NAME></POLICYHOLDER_NEW_NAME>';

    serviceRequestSyncData +=
      '<BANK_NAME>' + serviceRequest.BA_NAME + '</BANK_NAME>';
    serviceRequestSyncData +=
      '<BRANCH_NAME>' + serviceRequest.BR_NAME + '</BRANCH_NAME>';
    serviceRequestSyncData +=
      '<RESIDENCE_COUNTRY>' +
      serviceRequest.countryName +
      '</RESIDENCE_COUNTRY>';
    serviceRequestSyncData += '<CANCELLATION_REASON></CANCELLATION_REASON>';
    serviceRequestSyncData += '<FLC_REASON></FLC_REASON>';
    serviceRequestSyncData += '</DATA>';
    let escapedHTML = serviceRequestSyncData
      .replace(/&/g, '&amp;')
      .replace(/>/g, '&gt;')
      .replace(/</g, '&lt;')
      .replace(/"/g, '&quot;');
    return escapedHTML;
  }
}
