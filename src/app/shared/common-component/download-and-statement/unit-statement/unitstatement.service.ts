import { formatDate } from '@angular/common';
import { EventEmitter, Injectable, Output } from '@angular/core';
import moment from 'moment';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { PdfServiceService } from '../../../services/pdf-service/pdf-service.service';
import { DeviceVerificationService } from '../../../services/device-verification/device-verification.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { Capacitor } from '@capacitor/core';
import { PolicyDocumentSerService } from '../policy-document/policy-document-ser.service';
import { PolicyDetailsService } from '../../../services/policy-details/policy-details.service';

@Injectable({
  providedIn: 'root',
})
export class UnitstatementService {
  @Output() errorEvent = new EventEmitter();
  @Output() OTPEvent = new EventEmitter();
  @Output() getInputEvent = new EventEmitter();

  constructor(
    private apiService: ApiServiceService,
    private stringsService: StringConstantService,
    private servListService: ServiceListService,
    private dateService: DateMethodsService,
    private pdfService: PdfServiceService,
    private deviceService: DeviceVerificationService,
    private sendMailService: SendMailService,
    private encryptionService: EncryptionService,
    private policyDetailsService: PolicyDetailsService
  ) { }

  openStatement(data: string) {
    window.open(data, this.deviceService.getAnchorTarget());
  }

  generateBody(link: any, documentName: any) {
    var body;
    if (link == "") {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find attached details of the ${documentName} generated for reference.
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    } else {
      body = `Dear Sir/Madam, Greetings from SBI Life. Please find link for ${documentName} generated for reference .\n ${link}
             In case of further queries, kindly call our toll free number 1800 267 9090. We would be happy to clarify your doubts and guide you. Regards, SBI Life Insurance Note:This is an electronic message. Please do not reply to this email.`;
    }
    return body;
  }

  generateUnitStatement(
    fromDate: any,
    toDate: any,
    policy: any,
    isSendOnMail: boolean = false,
    email: string = "",
    dob: any,
    mobile: any,
  ) {

    return new Promise((resolve, reject) => {
      let fromFormatDate = moment(fromDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
      let toFormatDate = moment(toDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
      let dobformate = moment(dob).format("MM-DD-yyyy");
      const policyPipe = this.encryptionService.encryptUsingAES256(
        `${policy}|${fromFormatDate}|${toFormatDate}|${dobformate}|${mobile}`,
      );
      let unitStatementUrl = `https://sbilposservices.sbilife.co.in/unitstatementscru.aspx?pol=${policyPipe}`;
      console.log("unitStatementUrl", unitStatementUrl)
      // var unitStatementUrl = `https://sbiluatposservices.sbilife.co.in/unitstatementscr.aspx?pol=${policyPipe}`;
      // this.openStatement(unitStatementUrl);
      if (isSendOnMail) {
        dob = moment(dob).format("MM/DD/YYYY")

        this.sendMailService
          .sendMail("", "", email, "US", unitStatementUrl, policy, dob)
          .then((response) => {
            if (response == "1")
              resolve(this.stringsService.sendStatementOnEmailSuccess(email));
            else
              resolve(
                "Failed to send Unit Statement on email. Kindly try again later.",
              );
          });
      } else this.openStatement(unitStatementUrl);
    });
  }
  generateUnitStatement2(fromDate: any,
    toDate: any,
    policyPipe: any, isSendOnMail?: boolean) {
    fromDate = moment(fromDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
    toDate = moment(toDate, "DD/MM/yyyy").format("DD-MMM-yyyy");
    return new Promise((resolve, reject) => {
      const serviceName = (this.servListService.apiNameList.getUnit as any);
      const resultTag = serviceName + "Result";
      const requestBody = `<BLN>${policyPipe}</BLN>
      <ARK>${this.apiService.get104AuthKey()}</ARK>
      <SDT>${fromDate}</SDT>
      <EDT>${toDate}</EDT>`;
      console.log(requestBody);
      this.apiService
        .makePostRequestLive(serviceName, requestBody)
        .subscribe((data) => {
          data = this.encryptionService.decryptUsingAES256(data?.[resultTag]);
          if (data == "0") {
            reject("Failed to receive Unit statement");
          }
          else if (data == "2") {
            reject(this.stringsService.unitStatementExcErr);
          } else {
            if (!isSendOnMail) this.openStatement('https://viewreports.sbilife.co.in/fpr/CSSUnitStatement.aspx?pqr=npXgKcZjUaAmdr8OrskI3w==&ftd=+O7kMxiwSYZIcCEoeLU3cw==&tdt=wamaotlzNOvCQ6tSZt5J9A==');
            // resolve('https://viewreports.sbilife.co.in/fpr/CSSUnitStatement.aspx?pqr=npXgKcZjUaAmdr8OrskI3w==&ftd=+O7kMxiwSYZIcCEoeLU3cw==&tdt=wamaotlzNOvCQ6tSZt5J9A==');
            resolve(data);
          }
        });
    });
  }

  getPolicyDetails(inputData: any) {
    return new Promise((resolve, reject) => {
      this.deviceService;
      this.policyDetailsService
        .showPolDet_scService(
          inputData.policyNumber,
          inputData.dob,
          inputData.loginType,
        )
        .then((response: any) => {
          resolve(response);
        });
    });
  }

}
