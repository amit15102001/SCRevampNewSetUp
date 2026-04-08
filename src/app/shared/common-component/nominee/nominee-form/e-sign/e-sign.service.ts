import { Injectable } from "@angular/core";
import { ApiServiceService } from "../../../../services/api-service/api-service.service";
import { EncryptionService } from "../../../../services/encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class ESignService {

  constructor(
    private apiServie: ApiServiceService,
    private encryptionSevice: EncryptionService,
  ) { }

  getEsignLink(policyObj: any) {
    return new Promise((resolve, reject) => {
      var Request;
      if (policyObj.isNominee) {
        Request =
        {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "false",
          isSignAllPages: 'true',
          module: "Nominee",
          appointee: policyObj?.appointee,
          pdf: policyObj.pdf,
          email: 'komal.mahale@nusummit.com',
          MobileNo: '9769443223',
          Firstname: 'Komal',
          LastName: "mahale"
        }
      } else if (policyObj.isRider) {
        Request =
        {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "false",
          isSignAllPages: 'true',
          module: "Rider",
          pdf: policyObj.pdf,
          email: 'komal.mahale@nusummit.com',
          MobileNo: '9769443223',
          Firstname: 'Komal',
          LastName: "mahale"
        }
      } else {
        var loanpdf = sessionStorage.getItem('loanPDF') ?? ''
        Request =
        {
          ProposalNo: policyObj.policy?.policyNumber,
          Quotation: policyObj.policy?.policyNumber,
          PolicyNo: policyObj.policy?.policyNumber,
          source: "SMARTCARE",
          isSequentialSign: "true",
          isSignAllPages: 'false',
          module: "Loan",
          pdf: loanpdf,
          Sign1: {
            email: 'komal.mahale@nusummit.com',
            MobileNo: '9769443223',
            Firstname: 'Komal',
            LastName: "mahale",
          },
          Sign2: {
            email: policyObj.witnessDetails?.formValues?.email,
            MobileNo: policyObj.witnessDetails?.formValues?.mobile,
            Firstname: policyObj.witnessDetails?.formValues?.name,
            LastName: "",
          }
        }
      }

      var serviceName = 'esgn_scr'
      this.apiServie.callServiceHits(serviceName, Request.ProposalNo, "");
      var request = `<BLN>${JSON.stringify(Request)}</BLN>
               <ARK>${this.apiServie.get104AuthKey()}</ARK>`

      this.apiServie.makePostRequestPOS(serviceName, request).subscribe((response: any) => {
        // var response = 'yeFXfLKb3iMCCmGNp8gG8EBdqRULPiL7l9EidtXnLGb9CikjV1J3yaQDlpzQVukOwiXQt0QMopWIhoSwzU9olnW6h3IJgu/L/oOUfbHO8AYZNjTYnxh0RmpGMYJhKtcT7rVY1dIXdS+PEOIiYR7nvujdsc5bHzG+Md66YbbcNJfO4glvIYpBnNmRpYPuvItJNFlPmYYDCwu03gSk8tzcguU8IemW+50FETEXg5M8vngxMS9SZRQOSDVkANjvldA20bYRJHEA7BuyKXX/zviWaqPOtgNhMxcgZ9s5Dj6Mqln9SJNT0ybLv8zs0F6PkwUY+fAsQSQ9FJW6BAqUzFB/G/4P+X9xJZTgrlFpiHbjUT8lcN4E281y5bsBZ9sBfDJzCI3ASsAeuzSYYxY8+clZzAaPAMRJT4cl7iaszKfbu4k5KtlixmK5o8kAVMe6FOMfuCNHCV8C/YAeMp8LZJViVg=='
        response = this.encryptionSevice.decryptUsingAES256(response?.esgn_scrResult)
        if (response != '0' && response != null && response != undefined) {
          response = JSON.parse(response)
        }
        else response = '0'
        resolve(response)
      })
    })
  }

  getEsignStatus(docId: any) {
    return new Promise((resolve, reject) => {
      var serviceName = 'esgnsts_scr'
      var xmlStrig = {
        Docid: docId.toString()
      }
      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiServie.get104AuthKey()}</ARK>`

      this.apiServie.makePostRequestPOS(serviceName, request).subscribe((response: any) => {
        response = this.encryptionSevice.decryptUsingAES256(response.esgnsts_scrResult)
        if (response != '' && response != undefined) {
          response = JSON.parse(response)
          resolve(response)
        }
        else {
          resolve({
            success: 'failed',
            status: "0"
          })
        }
      })
    })

  }

  getEsignStatusPDF(docId: any) {
    return new Promise((resolve, reject) => {
      var serviceName = 'gtesgnpd_scr'
      var xmlStrig = {
        Docid: docId.toString()
      }

      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiServie.get104AuthKey()}</ARK>`

      this.apiServie.makePostRequestPOS(serviceName, request).subscribe((response: any) => {
        response = this.encryptionSevice.decryptUsingAES256(response.gtesgnpd_scrResult)
        if (response != '' && response != undefined) {
          response = JSON.parse(response)
          resolve(response)
        }
        else {
          resolve({
            success: 'failed',
            status: "0"
          })
        }
      })
    })
  }

  getResentEsignLink(docId: any) {
    return new Promise((resolve, reject) => {
      var serviceName = 'esndem_scr'
      var xmlStrig = {
        Docid: docId.toString()
      }
      var request = `<BLN>${JSON.stringify(xmlStrig)}</BLN>
                 <ARK>${this.apiServie.get104AuthKey()}</ARK>`

      this.apiServie.makePostRequestPOS(serviceName, request).subscribe((response: any) => {
        response = this.encryptionSevice.decryptUsingAES256(response.esndem_scrResult)
        if (response != '' && response != undefined) {
          response = JSON.parse(response)
          resolve(response)
        }
      })
      // resolve('')
    })

  }
}
