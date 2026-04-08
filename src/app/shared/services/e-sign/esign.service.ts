import { Injectable } from '@angular/core';
import { EncryptionService } from '../encryption/encryption.service';
import { SessionStorageService } from '../web-storage/session-storage.service';
import { ApiServiceService } from '../api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class EsignService{
  constructor(
    private apiService: ApiServiceService,
    private encryptionSevice: EncryptionService,
    private sessionStorageService: SessionStorageService,
  ) {}

  getEsignLink(policyObj: any) {
    return new Promise((resolve) => {
      var Request: any;
       //sanidhya campaign loan 24/11/25
       if(this.apiService.FromCampaign){
         var name = this.apiService.fullname.trim().replace(/^[^a-zA-Z]+/, '').split(/\s+/)[0];
      var email:any = this.apiService.emailCamp
      var mobile :any= this.apiService.custMobileNumber
      }else{
      var details= this.sessionStorageService.getCustomerDetails();
   var name = details?.HOLDER_FIRSTNAME
    var fname = details?.HOLDER_FIRSTNAME
        var lname = details?.HOLDER_LASTNAME //HOLDER_LASTNAME

        const cleanName = (name: any) => {
          return name
            .replace(/^[^a-zA-Z]+/, '')
            .replace(/\./g, '')      // remove all dots
            .replace(/\s+/g, '')     // remove all spaces
            .trim();
        };
        fname = cleanName(fname);
        lname = cleanName(lname);
        if (fname.length < 3) {
          fname = `${fname} ${lname}`
          console.log(fname, "if",);
        } else if ((fname + " " + lname).length >= 20) {
          fname = fname
          console.log(fname, "elseif");
        }
        else {
          fname = fname
          console.log(fname, "else");
        }
     console.log(name.HOLDER_FIRSTNAME )
var email :any= this.sessionStorageService.getCustomerEmail();
      var mobile :any= this.sessionStorageService.getCustomerMobile();
      }   
         if (policyObj.isNominee) {
        Request = {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "false",
          isSignAllPages: "true",
          module: "Nominee",
          appointee: policyObj?.appointee,
          pdf: policyObj.pdf,
          email: policyObj?.witnessDetails?.formValues?.email,
          MobileNo: policyObj?.witnessDetails?.formValues?.mobile,
          Firstname: policyObj?.witnessDetails?.formValues?.fname,
          LastName: policyObj?.witnessDetails?.formValues?.lname,
        };
      } else if (policyObj.isRider) {
        Request = {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "false",
          isSignAllPages: "true",
          module: "Rider",
          pdf: policyObj.pdf,
          email: "komal.mahale@nusummit.com",
          MobileNo: "9769443223",
          Firstname: "Komal",
          LastName: "mahale",
        };
      } else {
         ///sss change 16/10/25 
        var loanpdf = sessionStorage.getItem("loanPDF") ?? "";
        var Request: any = {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "true",
          isSignAllPages: "false",
          module: "Loan",
          pdf: loanpdf,
          // Sign1: {
          //   email: email,
          //   MobileNo: mobile,
          //    Firstname: fname.replace(/^\s*\.\s*/g, '').trim(),
          //   LastName: "",
          // },
          Sign1: {
            email: "komal.mahale@nusummit.com",
            MobileNo: '9769443223',
             Firstname: 'Komal',
            LastName: "mahale",
          },
          Sign2: {
            email: policyObj.witnessDetails?.formValues?.email,
            MobileNo: policyObj.witnessDetails?.formValues?.mobile,
            Firstname: policyObj.witnessDetails?.formValues?.name.replace(/^\s*\.\s*/g, '').replace(/\s*\.\s*/g, ' ').trim().replace(/\s+/g, ' '),
            LastName: "",
          },
        };
      }

      var serviceName = "esgn_scr";
      this.apiService.callServiceHits(serviceName, Request.ProposalNo, "");
      var request = `<BLN>${JSON.stringify(Request)}</BLN>
               <ARK>${this.apiService.get104AuthKey()}</ARK>`;

      this.apiService
        .makePostRequestPOS(serviceName, request)
        .subscribe((response: any) => {
          response = this.encryptionSevice.decryptUsingAES256(
            response?.esgn_scrResult,
          );
          if (response != "0" && response != null && response != undefined) {
            response = JSON.parse(response);
            this.apiService.callServiceHits(
              "EsignLinkCreationLogs",
              "SUCCESS|" + Request.PolicyNo,
              Request.PolicyNo,
            );
              if(this.apiService.FromCampaign){
 this.apiService.callServiceHits(
              "InstaLoanFromCampaign",
              "SUCCESS|" + Request.PolicyNo,
              Request.PolicyNo,
            );
            }

          } else response = "0";
          this.apiService.callServiceHits(
            "EsignLinkCreationLogs",
            "FAILURE|" + Request.PolicyNo,
            Request.PolicyNo,
          );
           if(this.apiService.FromCampaign){
           this.apiService.callServiceHits(
            "InstaLoanFromCampaign",
            "FAILURE|" + Request.PolicyNo,
            Request.PolicyNo,
          );
        }

          resolve(response);
        });
    });
  }

  getEsignStatus(docId: any) {
    return new Promise((resolve) => {
      var serviceName = "esgnsts_scr";
      var xmlStrig = {
        Docid: docId.toString(),
      };
      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiService.get104AuthKey()}</ARK>`;

      this.apiService
        .makePostRequestPOS(serviceName, request)
        .subscribe((response: any) => {
          response = this.encryptionSevice.decryptUsingAES256(
            response.esgnsts_scrResult,
          );
          if (response != "" && response != undefined) {
            response = JSON.parse(response);
            resolve(response);
          } else {
            resolve({
              success: "failed",
              status: "0",
            });
          }
        });
    });
  }

  getEsignStatusPDF(docId: any) {
    return new Promise((resolve) => {
      var serviceName = "gtesgnpd_scr";
      var xmlStrig = {
        Docid: docId.toString(),
      };

      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiService.get104AuthKey()}</ARK>`;

      this.apiService
        .makePostRequestPOS(serviceName, request)
        .subscribe((response: any) => {
          response = this.encryptionSevice.decryptUsingAES256(
            response.gtesgnpd_scrResult,
          );
          if (response != "" && response != undefined) {
            response = JSON.parse(response);
            resolve(response);
          } else {
            resolve({
              success: "failed",
              status: "0",
            });
          }
        });
    });
  }

  getResentEsignLink(docId: any) {
    return new Promise((resolve) => {
      var serviceName = "esndem_scr";
      var xmlStrig = {
        Docid: docId.toString(),
      };
      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiService.get104AuthKey()}</ARK>`;

      this.apiService
        .makePostRequestPOS(serviceName, request)
        .subscribe((response: any) => {
          response = this.encryptionSevice.decryptUsingAES256(
            response.esndem_scrResult,
          );
          if (response != "" && response != undefined) {
            response = JSON.parse(response);
            resolve(response);
          }
        });
      // resolve('')
    });
  }
}
