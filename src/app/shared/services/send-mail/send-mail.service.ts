import { Injectable } from "@angular/core";
// import { ServiceListService } from "src/app/app-string/service-list.service";
import { ApiServiceService } from "../api-service/api-service.service";
import { EncryptionService } from "../encryption/encryption.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class SendMailService {
  sendMailConfig: any = {
    requestACallback: "callback",
    medicalAppointment: "appointment",
    planners: "planner",
    biQuote: "bi",
    coe: "COE",
  };

  constructor(
    private apiService: ApiServiceService,
    private apiNameService: ServiceListService,
    private encryptionService: EncryptionService,
  ) {}
  sendMailPost(
    attachment: any,
    fileName: any,
    email: any,
    type: any,
    para1: any,
    para2: any,
    para3: any,
    para4: any,
    para5: any,
    para6: any,
    para7: any,
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = "sendmail_scr_sc_updt";
      const resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <strDetIn>  
        <BLN>${attachment ? attachment : ""}</BLN>
                  <ARK>${fileName ? fileName : ""}</ARK>
                  <ELM>${email ? email : ""}</ELM>
                  <PAR1>${para1 ? para1 : ""}</PAR1>
                  <PAR2>${para2 ? para2 : ""}</PAR2>
                  <PAR3>${para3 ? para3 : ""}</PAR3>
                  <PAR4>${para4 ? para4 : ""}</PAR4>
                  <PAR5>${para5 ? para5 : ""}</PAR5>
                  <PAR6>${para6 ? para6 : ""}</PAR6>
                  <PAR7>${para7 ? para7 : ""}</PAR7>
                  <TPY>${type ? type : ""}</TPY>
                  <AKY>${authkey}</AKY>
                    </strDetIn>      
                      </${serviceName}>`;
      // showLoader();
      console.log(requestBody);

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          // hideLoader();
          data = this.encryptionService.decryptUsingAES256(data?.[resultTag]);
          resolve(data);
        });
    });
  }

  sendMailNew(
    attachment: any,
    fileName: any,
    email: any,
    type: any,
    para1: any,
    para2: any,
    para3: any,
    para4: any,
    para5: any,
    para6: any,
    isAdvisor: boolean = false,
  ) {
    return new Promise((resolve, reject) => {
      const serviceName = this.apiNameService.apiNameList.sendMail.new;
      const resultTag = serviceName + "Result";

      var authkey = this.apiService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
            
                              <BLN>${attachment ? attachment : ""}</BLN>
                              <ARK>${fileName ? fileName : ""}</ARK>
                              <ELM>${email ? email : ""}</ELM>
                              <PAR1>${para1 ? para1 : ""}</PAR1>
                              <PAR2>${para2 ? para2 : ""}</PAR2>
                              <PAR3>${para3 ? para3 : ""}</PAR3>
                              <PAR4>${para4 ? para4 : ""}</PAR4>
                              <PAR5>${para5 ? para5 : ""}</PAR5>
                              <PAR6>${para6 ? para6 : ""}</PAR6>
                              <TPY>${type ? type : ""}</TPY>
                              <AKY>${authkey}</AKY>
                              
                          </${serviceName}>`;
      // showLoader();

      isAdvisor
        ? this.apiService
            .makePostRequestLive(serviceName, requestBody)
            .subscribe((data: any) => {
              // hideLoader();
              data = this.encryptionService.decryptUsingAES256(
                data?.[resultTag],
              );
              resolve(data);
            })
        : resolve(1);
    });
  }

  sendMail(
    attachment: any,
    fileName: any,
    email: any,
    type: any,
    link: any,
    policyNo: any,
    dob: any,
  ) {
    console.log(attachment,
    fileName,
    email,
    type,
    link,
    policyNo,
    dob,)
    return new Promise((resolve, reject) => {
      const serviceName = this.apiNameService.apiNameList.sendMailOld;
      const resultTag = serviceName + "Result";
      var emailPipe = email + "|" + policyNo + "|" + dob;
      //  alert(emailPipe)
      var authkey = this.apiService.get104AuthKey();
      var requestBody = `
        <${serviceName} xmlns="http://tempuri.org/">
    
            <BLN>${attachment ? attachment : ""}</BLN>
            <ARK>${fileName ? fileName : ""}</ARK>
            <BDS>${emailPipe ? emailPipe : ""}</BDS>
            <MSB>${type ? type : ""}</MSB>
            <AKY>${authkey}</AKY>
            <LNK>${link ? link : ""}</LNK>
            
        </${serviceName}>`;

      this.apiService
        .makePostRequestPOS(serviceName, requestBody)
        .subscribe((data: any) => {
          // hideLoader();
          data = this.encryptionService.decryptUsingAES256(data?.[resultTag]);
          // data = data?.[resultTag];
          resolve(data);
        });
    });
  }
}
