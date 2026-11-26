import { Injectable } from "@angular/core";
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from "@angular/common/http";
// import { EncryptionService } from "../services/encryption/encryption.service";
import { BehaviorSubject, catchError, finalize, Observable, switchMap, tap } from "rxjs";
// import { ApiServiceService } from "../services/api-service/api-service.service";
import { EncryptionService } from "../../services/encryption/encryption.service";
import { environment } from "../../../../environments/environment";
import { ApiServiceService } from "../../services/api-service/api-service.service";
import { ENDPOINTS } from "../../utils/endpoints";
import { Router } from "@angular/router";
import { EMPTY } from 'rxjs';

@Injectable()
export class EncryptDecryptAuthInterceptor implements HttpInterceptor {
  // TOKEN_BLOCK_TIME: any = 4.5 * 60 * 1000;
  // TOKEN_BLOCK_TIME: number = 4 * 60 * 1000 + 55 * 1000; // 4 min 55 sec = 295000 ms
  // private tokenInProgress = false;

  private tokenSubject = new BehaviorSubject<boolean>(false);
  private tokenInProgress = false;
  TOKEN_BLOCK_TIME = 4 * 60 * 1000 + 55 * 1000; // 4m 55s
  constructor(
    private encryptDecryptService: EncryptionService,
    private apiservice: ApiServiceService,
    private router: Router
  ) { }

  IncludeURL = [
    "saveeDGH_smrt_scr",
    "getKAMS_detail_scr",
    "saveSmartCareServiceHits_sc_u",
    "getInfoDetail",
    "getInfoPlcDetail",
    "getforgetdetail",
    "getCustomerID_scr",
    "getemailid_scr",
    "mlcomm_scr_u",
    "validateOTP_easyacess_scr",
    "GetFundValue_scr",
    "GetFundValue_sc",
    "GetRedirectdetailsING_scr",
    "saveCustProfileChreq_scr_u",
    "getPolicyDocument_scr",
    "GenerateOTP_EasyAccess_EMAIL_scr_u",
    "checkPanCardNo_smrt_scr",
    "getdpnupDetail",
    "cKYC_cl_scr",
    "sendmail_scr_sc_updt",
    "getPolicyDocument_sc_newscrpre_updt",
    "getRPreceipt_newscrpre_updt",
    "getTDSdoc_sc_newscrpre_updt",
    "getPPCPDF_sc_newscrpre_updt",
    "ccr_scr",
    "geteIAdetail_scr",
    "svquycomp_scr",
    "getUnclaimedDetail",
    "validatePIN_New_care_u",
    "getPDCdetail",
    "getPOD_scr",
    "checkNP_scr",
    "getnr_scr",
    "eMandateDeactive_sc",
    "getMSG_scr",
    "getrpr_scr",
    "esgn_scr",
    "chkintmb",
    "showNomineeAppointeeDtls_sc", // nominee-update
    "sndlnk_scr", //multiple-payments
    "getrvlst_scr",
    "gtesgnpd_scr", // nominee Esign updated status
    "bkdetail_updt_scr",
    "inqlnval_scr",
    "esgnsts_scr",
    "getemidupDetail",
    "checkEL_scr",
    "plcard_scr", //benefit Calender
    "mst_scr", //benefit Calender
    "bnftsts_scr", //benefit Calender
    "sscsvht",
    "getLoanRPreceipt_newscrpre_updt",
    "getpddetail_scr",
    "chkwht_scr",
    "gtmobcmp",
    "getBankAccDetail_scr",
    "bkdetail_updt_scr_uc",
    "gtgidt",
    "getPolicyDetail_smrt_sc_scr",
    //  "getABR_sc",
    "getunitst_scr_newscrpre_updt",
    "svabr_scr",
    "LoanValidationTracking_sc",
    "InquiryLoanValuesRequest_sc",
    "svInstaLoanDashboardStatus_sc",
    "gtlndisbdt",
    "esgnsts_scr",
    "esndem_scr",
    "esgn_scr",
    "getPayoutDetail_sc_scr",
    "getPaymentHistory_sc_scr",
    "geteMandateProposalStatus_scr",
    "PolicyHitUpdate_sc_scr",
    "GetPremiumDetailsHotPayment_scr",
    "getpoldetailabr_scr",
    "getSRdetail_scr",
    "getLFdetail_scr",
    "UploadFilePayout_sc_scr"
  ];

  intercept(req: HttpRequest<any>, next: HttpHandler) {

    // 🚫 Skip token API completely
    if (this.isTokenApi(req)) {
      return next.handle(req);
    }

    const shouldExclude = environment.excludedEndpointsForInterceptor
      .some(endpoint => req.url.includes(endpoint));

    const now = Date.now();
    const lastTokenTime = Number(sessionStorage.getItem('lastTokenTime') || 0);
    const isExpired = (now - lastTokenTime) > this.TOKEN_BLOCK_TIME;

    // 🔐 If token still valid → proceed normally
    if (!isExpired && !this.tokenInProgress) {

      const processedReq = shouldExclude ? req : this.handleEncryption(req);
      const finalReq = this.attachAuthHeader(processedReq);

      return next.handle(finalReq);
    }

    // 🔄 Token expired → refresh once
    if (!this.tokenInProgress) {

      this.tokenInProgress = true;

      return this.apiservice.post(ENDPOINTS.AUTH.TOKEN, null).pipe(

        tap((token: any) => {
          console.log('token getting called')
          let lastUnderscoreIndex = token.token.lastIndexOf('_');
          let encryptedToken = '';
          let datePart = '';

          if (lastUnderscoreIndex !== -1) {
            encryptedToken = token.token.substring(0, lastUnderscoreIndex);
            datePart = token.token.substring(lastUnderscoreIndex + 1);
          }

          sessionStorage.setItem('token', encryptedToken);
          sessionStorage.setItem('datePart', datePart);
          sessionStorage.setItem('lastTokenTime', Date.now().toString());

          this.apiservice.setToken(encryptedToken);
          this.apiservice.setDateTime(datePart);
        }),

        switchMap(() => {

          const processedReq = shouldExclude ? req : this.handleEncryption(req);
          const finalReq = this.attachAuthHeader(processedReq);

          return next.handle(finalReq);
        }),

        finalize(() => {
          this.tokenInProgress = false;
        })
      );
    }

    // ⏳ If refresh already in progress → wait until done
    const processedReq = shouldExclude ? req : this.handleEncryption(req);
    const finalReq = this.attachAuthHeader(processedReq);

    return next.handle(finalReq);
  }



  extractResponseTagGlobal(escapeHTML: any, TagToRead: string) {
    let endTagToRead = `</${TagToRead}>`;
    let startTagToRead = `<${TagToRead} xmlns="http://tempuri.org/">`;

    let xml = escapeHTML.replace(startTagToRead, "");
    xml = xml.replace(endTagToRead, "");
    xml = `<strDetIn>${xml}</strDetIn>`;
    return xml;
  }

  private handleEncryption(req: HttpRequest<any>): HttpRequest<any> {

    let exludeFound = this.IncludeURL.filter(element =>
      !req.url.includes("showNomineeAppointeeDtls_scr") &&
      !req.url.includes("GetFundValue_sc_newscr") &&
      req.url.includes(element)
    );

    if (exludeFound && exludeFound.length > 0) {

      // 🔐 GET encryption
      if (req.method === "GET" && req.url.includes("?")) {
        const encryptedURL =
          req.url.substring(0, req.url.indexOf("?") + 1) +
          this.encryptDecryptService.encryptUsingAES256(
            req.url.substring(req.url.indexOf("?") + 1)
          );

        return req.clone({ url: encryptedURL });
      }

      // 🔐 POST encryption
      if (req.method === "POST" && req.body) {

        let serviceName = req.url
          .replace(this.apiservice.baseUrlLive, "")
          .replace(this.apiservice.baseUrlproduction, "")
          .replace(this.apiservice.baseUrlPosuat, "");

        const body = this.extractResponseTagGlobal(req.body, serviceName);

        return req.clone({
          body: this.apiservice.createSOAPBody(
            `<${serviceName} xmlns="http://tempuri.org/">
            <strDetail>${this.encryptDecryptService.encryptUsingAES256(body)}</strDetail>
          </${serviceName}>`
          )
        });
      }
    }

    // default SOAP wrapping
    return req.clone({
      body: this.apiservice.createSOAPBody(req.body)
    });
  }


  private processRequest(req: HttpRequest<any>): HttpRequest<any> {

    let exludeFound = this.IncludeURL.filter(element =>
      !req.url.includes("showNomineeAppointeeDtls_scr") &&
      req.url.includes(element)
    );

    if (exludeFound && exludeFound.length > 0) {

      if (req.method === "GET") {
        if (req.url.indexOf("?") > 0) {
          const encryptedURL =
            req.url.substr(0, req.url.indexOf("?") + 1) +
            this.encryptDecryptService.encryptUsingAES256(
              req.url.substr(req.url.indexOf("?") + 1)
            );

          return req.clone({ url: encryptedURL });
        }
        return req;
      }

      if (req.method === "POST" && req.body) {
        let serviceName = req.url
          .replace(this.apiservice.baseUrlLive, "")
          .replace(this.apiservice.baseUrlproduction, "")
          .replace(this.apiservice.baseUrlPosuat, "");

        const body = this.extractResponseTagGlobal(req.body, serviceName);

        return req.clone({
          body: this.apiservice.createSOAPBody(
            `<${serviceName} xmlns="http://tempuri.org/">
            <strDetail>${this.encryptDecryptService.encryptUsingAES256(body)}</strDetail>
          </${serviceName}>`
          )
        });
      }
    }

    return req.clone({
      body: this.apiservice.createSOAPBody(req.body)
    });
  }

  private isTokenApi(req: HttpRequest<any>): boolean {
    return req.url.includes(ENDPOINTS.AUTH.TOKEN);
  }

  private attachAuthHeader(req: HttpRequest<any>): HttpRequest<any> {
    const token = sessionStorage.getItem('token');

    if (!token) return req;

    return req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
}
