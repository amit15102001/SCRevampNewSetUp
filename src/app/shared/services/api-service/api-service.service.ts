import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from "@angular/common/http";
import { map, catchError, throwError, Subject, Observable, of } from 'rxjs';
import * as converter from "xml-js";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { LocalStorageService } from "../web-storage/local-storage.service";
import { EncryptionService } from "../encryption/encryption.service";
import moment from "moment";
import { ServiceListService } from "../../app-string/service-list.service";
import { CryptoService } from '../cypto-service/crypto.service';
import { environment } from '../../../../environments/environment';
import { TokenGenerator } from '../../utils/token-generator.util';

@Injectable({
  providedIn: "root",
})
export class ApiServiceService {
  isCampaignPage = false;
  isFeedBackShow: boolean = false;
  loggedoutCustomerMobile = "";
  isMarquee = false;
  private token!: string;
  private dateTime!: string;
  showyesNoswitch: boolean = true
  fromCampaign: boolean = false
  public sharedinputData: any
  generate!: () => string;
  public FromCampaign: boolean = false;
  public policyNumberForKams: any;
  public custIdforCamp: any;
  public emailCamp: any;
  public custMobileNumber: any;
  public praposalNumberForCamp: any;
  public custDobforCamp: any;
  public currentPAN: any;
  public fullname: any;
  public sharedOTp: any;
  public loanAmtCamp: any;
  public HolderPolicy: any;
   public sharedcustIDupload:any

  // fromCampaign:boolean=false
  Chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  baseUrlLive = "https://sbiluatposservices.sbilife.co.in/service.asmx?wsdl/";
  baseUrlproduction = "https://sbilposservices.sbilife.co.in/service.asmx?wsdl/";
  baseUrlPosuat = "https://sbiluatposservices.sbilife.co.in/SmartCare_PosService/service.asmx?wsdl/";

  ///sssprod
  // baseUrlLive = "https://smartcareservices.sbilife.co.in/SmartCareServicesCUG/service.asmx?wsdl/";
  // baseUrlproduction = "https://smartcareservices.sbilife.co.in/SmartCareServicesCUG/service.asmx?wsdl/";
  // baseUrlPosuat = "https://smartcareservices.sbilife.co.in/SmartCareServicesCUG/service.asmx?wsdl/";
  ///sssprod

  requestOptions: Object = {
    headers: new HttpHeaders().append("Content-Type", "text/xml"),
    responseType: "text",
  };
  correlationId: any;

  constructor(
    private http: HttpClient,
    private sessionStorageService: SessionStorageService,
    private localStorageService: LocalStorageService,
    private encryptionService: EncryptionService,
    private serviceListService: ServiceListService,
    private route: Router,
    private cs: CryptoService
  ) { }

  private openPopup = new Subject();
  public openPopupObservable = this.openPopup.asObservable();
  public hideMainHeader = new Subject();
  public hideHeaderObservable = this.hideMainHeader.asObservable();

  // ------------------------ REST API's ------------------------------


  generateCorrelationId(): string {
    sessionStorage.removeItem('correlationId');
    return 'xxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.floor(Math.random() * 10); // 0–9 only
      const v = c === 'x' ? r : (r % 4 + 8);
      return v.toString(); // base 10 → only numbers
    });
  }

  getHeders() {
    const customeToken = TokenGenerator.generateCustomeToken();

    const token = this.cs.encryptKey(customeToken, environment.key, environment.iv);
    return {
      headers: new HttpHeaders({
        "Content-Type": "application/json",
        "Auth_Token": token,

      })
    }
  }

  getPostHeaders() {
    const tokenDate = TokenGenerator.generateTokenDate();
    this.correlationId = this.generateCorrelationId();
    const encCorrelationID = this.encryptionService.encryptUsingAES256(
      this.correlationId
    );
    sessionStorage.setItem('correlationId', encCorrelationID);
    console.log(encCorrelationID, "correlationId")
    return {
      headers: new HttpHeaders({
        "Content-Type": "application/json",
        "HashValue": tokenDate,
        responseType: 'text',
        'X-Correlation-ID': this.correlationId,
      })
    }
  }

  getPostHeadersFormData() {
    const tokenDate = TokenGenerator.generateTokenDate();
    return {
      headers: new HttpHeaders({
        "HashValue": tokenDate,
      })
    }
  }
  get<T>(endpoint: string, params?: any, headers?: any): Observable<any> {
    let httpParms = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        httpParms = httpParms.set(key, params[key]);
      });
    }
    return this.http.get<T>(`${environment.baseUrl}${endpoint}`, params);
  }

  // post<T>(endpoint: string, body: any): Observable<any> {
  //   let headers;

  //   if (endpoint == 'token') {
  //     headers = this.getHeders();
  //   } else {
  //     headers = this.getPostHeaders();
  //   }
  //   return this.http.post<T>(`${environment.baseUrl}${endpoint}`, { strRequest: this.encryptData(body) }, headers);
  // }

  ///sssprod

  post<T>(endpoint: string, body: any): Observable<any> {
    let headers;

    if (endpoint == 'token') {
      headers = this.getHeders();
    } else {
      headers = this.getPostHeaders();
    }

    if (endpoint == 'token') {
      return this.http.post<T>(`${environment.baseUrl}${endpoint}`, { strRequest: this.encryptData(body) }, headers);

    } else {

      return this.http.post<T>(`${environment.baseUrl}${endpoint}`, { strRequest: this.encryptData(body) }, {
        ...headers,               // 👈 keep your headers
        observe: 'response'       // 👈 IMPORTANT
      }).pipe(map((res: HttpResponse<any>) => {
        let decryptedData: any = this.cs.decryptKey(
          res?.body?.response,
          environment.key,
          environment.iv
        );
        console.log(decryptedData, "decrypteddatafromAPI")
        if (typeof decryptedData === 'string') {
          decryptedData = JSON.parse(decryptedData);
        }
        console.log(typeof decryptedData, decryptedData);
        const parsedData = decryptedData?.Desc?.[0];
        console.log(parsedData, "ALLparsedDataBE");

        const correlationIdfromBE = decryptedData?.Desc?.[0]?.x_correlation_id;
        console.log(correlationIdfromBE, "correlationIdBE");
        console.log(this.correlationId, "correlationIdFE");
        if (correlationIdfromBE == "" || correlationIdfromBE == null || correlationIdfromBE == undefined) {
          console.error("NO CORRELATIONID FOUND");
        }

        if (this.correlationId != correlationIdfromBE) {
          this.badRequest()
        }
        return res.body;
      }));
    }
  }

  ///sssprod

  badRequest() {
    alert("Bad request");
    localStorage.clear();
    sessionStorage.clear();

    window.location.reload();
    this.route.navigate(['/']);
  }



  postFormData<T>(
    endpoint: string,
    encryptedBody: any,
    file: File
  ): Observable<T> {

    const fd = new FormData();
    fd.append("strRequest", this.encryptData(encryptedBody));
    fd.append("file", file);

    let headers = this.getPostHeadersFormData();
    // headers = headers.delete('Content-Type');

    return this.http.post<T>(
      `${environment.baseUrl}${endpoint}`,
      fd,
      { headers: headers.headers }
    );
  }

  postForm<T>(
    endpoint: string,
    formData: FormData
  ): Observable<T> {

    const headers = this.getPostHeadersFormData();

    return this.http.post<T>(
      `${environment.baseUrl}${endpoint}`,
      formData,
      { headers: headers.headers }
    );
  }

  setToken(token: any) {
    this.token = token
  }

  getToken() {
    this.token = String(sessionStorage.getItem('token'));
    return this.token;
  }

  setDateTime(dateTime: any) {
    this.dateTime = dateTime
  }

  getDateTime() {
    this.dateTime = String(sessionStorage.getItem('datePart'));
    console.log(this.dateTime);
    const dt = this.cs.decryptKey(this.dateTime, environment.key, environment.iv);
    return this.dateTime;
  }

  private encryptData(data: any) {
    let encryptData = this.cs.encryptKey(data, environment.key, environment.iv);
    return encryptData;
  }

  public encryptDataFormData(data: any) {
    let encryptData = this.cs.encryptKey(data, environment.key, environment.iv);
    return encryptData;
  }

  // ------------------ Loader ------------------ //

  // showLoader(id: string, show: boolean = true) {
  //   return new Promise((resolve) => {
  //     // 1. Select the div element using the id property
  //     const domBody = document.getElementsByTagName("body");
  //     // 2. Create a new <p></p> element programmatically
  //     const loaderDiv = document.createElement("div");
  //     // 3. Add the text content
  //     loaderDiv.className = "loader";
  //     loaderDiv.id = id;
  //     loaderDiv.style.display = show ? "block" : "none";
  //     // 4. Append the p element to the div element
  //     domBody[0]?.prepend(loaderDiv);
  //     resolve(loaderDiv);
  //   });
  // }
  // showLoader(id: string, show: boolean = true) {
  //   return new Promise((resolve) => {
  //     // 1. Select the div element using the id property
  //     const domBody = document.getElementsByTagName("body");
  //     // 2. Create a new <p></p> element programmatically
  //     const loaderDiv = document.createElement("div");
  //     // 3. Add the text content
  //     loaderDiv.className = "loader";
  //     loaderDiv.id = id;
  //     loaderDiv.style.display = show ? "flex" : "none";
  //     domBody[0]?.prepend(loaderDiv);
  //     // 4. Append the p element to the div element
  //     const loaderText = document.createElement("p");
  //     loaderText.textContent =
  //       "Request is in process please don't exit or press back"; // You can change this to any text
  //     loaderDiv.appendChild(loaderText);
  //     resolve(loaderDiv);
  //   });
  // }
  showLoader(id: string, show: boolean = true) {
    return new Promise((resolve) => {
      const domBody = document.getElementsByTagName("body");

      // MAIN DIV
      const loaderDiv = document.createElement("div");
      loaderDiv.className = "loader";
      loaderDiv.id = id;
      loaderDiv.style.display = show ? "flex" : "none";

      // Make loader responsive (added styles)
      loaderDiv.style.position = "fixed";
      loaderDiv.style.top = "0";
      loaderDiv.style.left = "0";
      loaderDiv.style.width = "100vw";
      loaderDiv.style.height = "100vh";
      loaderDiv.style.background = "rgba(0,0,0,0.15)";
      loaderDiv.style.zIndex = "99999";
      loaderDiv.style.flexDirection = "column";
      loaderDiv.style.justifyContent = "center";
      loaderDiv.style.alignItems = "center";

      // ADD SPINNER WRAPPER DIV
      const spinnerWrapper = document.createElement("div");
      spinnerWrapper.style.marginBottom = "15px";

      // Spinner element
      const spinner = document.createElement("div");
      spinner.style.width = "60px";
      spinner.style.height = "60px";
      spinner.style.border = "6px solid #ccc";
      spinner.style.borderTop = "6px solid #2a2076";
      spinner.style.borderRadius = "50%";
      spinner.style.animation = "spinLoader 1s linear infinite";

      spinnerWrapper.appendChild(spinner);
      loaderDiv.appendChild(spinnerWrapper);

      // Add keyframes only once
      if (!document.getElementById("spinLoaderCSS")) {
        const style = document.createElement("style");
        style.id = "spinLoaderCSS";
        style.innerHTML = `
        @keyframes spinLoader {
          to { transform: rotate(360deg); }
        }
      `;
        document.head.appendChild(style);
      }

      // TEXT WRAPPER DIV
      const textWrapper = document.createElement("div");
      textWrapper.style.textAlign = "center";
      textWrapper.style.maxWidth = "90vw";

      const loaderText = document.createElement("p");
      loaderText.textContent =
        "Request is in process please don't exit or press back";
      loaderText.style.margin = "0";
      loaderText.style.color = "#fff";
      loaderText.style.fontSize = "16px";
      loaderText.style.fontWeight = "500";

      textWrapper.appendChild(loaderText);
      loaderDiv.appendChild(textWrapper);

      domBody[0]?.prepend(loaderDiv);

      resolve(loaderDiv);
    });
  }

  hideLoader(id: string) {
    const loaderElement = document.getElementById(id);
    loaderElement?.remove();
  }
  // --------------- Loader END ---------------- //

  //----------------------POST API ---------------------------//
  callServiceHits(MethodName: any, serviceInput: any, serviceType: any) {
    return new Promise((resolve, reject) => {
      // var self = this;
      var authkey = this.get104AuthKey();

      // let requestBody = `<saveSmartCareServiceHits_sc_u xmlns="http://tempuri.org/">
      //                               <SEN>${MethodName}</SEN>
      //                               <SRU>${serviceInput}</SRU>
      //                               <SCO>SmartCare</SCO>
      //                               <ARK>${authkey}</ARK>
      //                           </saveSmartCareServiceHits_sc_u>`;
      let requestBody = `<sscsvht xmlns="http://tempuri.org/"> <CUI>${MethodName}</CUI>
                              <BLN>${serviceInput}</BLN>
                              <SRC>SmartCare</SRC>
                              <ARK>${authkey}</ARK>
                              <PLN>${serviceType}</PLN>
                              </sscsvht>`;
      this.makePostRequestPOS("sscsvht", requestBody).subscribe((response) => {
        resolve("Success");
      });
    });
  }

  validateOTPAndProceed = (OTP: any, mobile: any, type: string) => {
    var serviceName = "validateOTP_New_care";
    this.callServiceHits(serviceName, mobile, "MyPolicy");
    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                <strOTP>${OTP}</strOTP>
                                <MOBILE_NO>${mobile}</MOBILE_NO>
                                <strCapcha></strCapcha>
                                <strType>${type}</strType>
                            </${serviceName}>`;

    return this.makePostRequestPOS(serviceName, requestBody);
  };

  makeGetRequest(url: string) {
    return new Promise((resolve, reject) => {
      return this.http.get(url, { responseType: "text" }).subscribe((data) => {
        resolve(data);
      });
    });
  }

  showPopup() {
    this.openPopup.next(false);
  }

  hidePopup() {
    this.openPopup.next(true);
  }

  makePostRequest(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true,
  ) {
    if (!window.navigator.onLine) {
      this.showPopup();
      return new Observable<any>();
    }
    // else{
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);
    let tag = requestName + "Result";
    return this.http
      .post(this.baseUrlLive + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          try {
            let result = this.xmlToJson(xmlString, tag);
            this.hideLoader(uniqueLoaderId);
            return result;
          } catch (error) {
            this.hideLoader(uniqueLoaderId);
            return {
              tag: "",
            };
          }
        }),
        catchError((err) => {
          console.warn("INT ERR:", err);
          this.hideLoader(uniqueLoaderId);
          return of({ tag: "" });

          // return err;
        }),
      );
    // }
  }

  makePostRequestproductionforwhatsupp(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true,
  ) {
    if (!window.navigator.onLine) {
      this.showPopup();
      return new Observable<any>();
    }
    // else{
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);
    let tag = requestName + "Result";
    return this.http
      .post(this.baseUrlproduction + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          try {
            let result = this.xmlToJson(xmlString, tag);
            this.hideLoader(uniqueLoaderId);
            return result;
          } catch (error) {
            this.hideLoader(uniqueLoaderId);
            return {
              tag: "",
            };
          }
        }),
        catchError((err) => {
          console.warn("INT ERR:", err);
          return err;
        }),
      );
    // }
  }

  makePostRequestPOS(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true
  ) {
    if (!window.navigator.onLine) {
      this.showPopup();
      return new Observable<any>();
    }
    // else{
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);
    let tag = requestName + "Result";
    return this.http
      .post(this.baseUrlPosuat + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          try {
            let result = this.xmlToJson(xmlString, tag);
            this.hideLoader(uniqueLoaderId);
            return result;
          } catch (error) {
            this.hideLoader(uniqueLoaderId);
            return {
              tag: "",
            };
          }
        }),
        catchError((err) => {
          console.warn("INT ERR:", err);
          this.hideLoader(uniqueLoaderId);
          return of({ tag: "" });

          // return err;
        }),
        //   console.warn("INT ERR:", err);
        //   return err;
        // })
      );
    // }
  }

  getUserDetails(type: any, code: any, loginType: string, dob?: string) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.getInfoPlcDetail;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.get104AuthKey();
      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      <strDetIn>
      <BLN>${csrfTokenValue}</BLN>
      <ARK>${moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY")}</ARK>
      <BDS>${code + "|" + type}</BDS>
      </strDetIn>
      
      
      </${serviceName}>`;

      this.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          try {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            if (response !== undefined && response !== "") {
              response = this.xmlToJson(response, "CustDls");
              if (response?.CustDls?.Table !== undefined) {
                var data = response?.CustDls?.Table;
                if (Array.isArray(data)) {
                  data = data[0];
                }
                var userEmail = data?.EMAILID ? data?.EMAILID : "";
                resolve({
                  status: 1,
                  data: userEmail,
                  mobile: data?.CONTACT_MOBILE,
                  otherData: data,
                });
              }
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
        (error) => {
          console.log("", error);
          resolve({ status: 0 });
        },
      );
    });
  }
  getUserDetailsMobile(dob: string, mobileNumber: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.gtmobcmp;
      const resultTag = serviceName + "Result";
      const csrfTokenValue = this.get104AuthKey();

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <MBL>${mobileNumber}</MBL>
        <DBL>${moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY")}</DBL>
        <ARK>${csrfTokenValue}</ARK>
      </${serviceName}>`;

      this.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          try {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            response = this.xmlToJson(response, "NewDataSet");

            if (response?.NewDataSet?.Table !== undefined) {
              let dataList = response.NewDataSet.Table;

              if (!Array.isArray(dataList)) {
                dataList = [dataList];
              }

              const firstEmail = dataList[0]?.EMAILID || "";

              resolve({
                status: 1,
                data: firstEmail,
                mobile: mobileNumber,
                otherData: dataList,
              });
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
        (error) => {
          resolve({ status: 0 });
        },
      );
    });
  }
  getUserDetailsMobileNew(dob: string, mobileNumber: any) {
    console.log(dob, mobileNumber);
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.gtmobcmp;
      const resultTag = serviceName + "Result";
      const csrfTokenValue = this.get104AuthKey();

      const requestBody = `<${serviceName} xmlns="http://tempuri.org/">
        <MBL>${mobileNumber}</MBL>
        <DBL>${moment(dob, ["YYYY-MM-DD", "DD/MM/YYYY"]).format("MM/DD/YYYY")}</DBL>
        <ARK>${csrfTokenValue}</ARK>
      </${serviceName}>`;
      console.log(requestBody)

      this.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          try {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            response = this.xmlToJson(response, "NewDataSet");

            if (response?.NewDataSet?.Table !== undefined) {
              let dataList = response.NewDataSet.Table;

              if (!Array.isArray(dataList)) {
                dataList = [dataList];
              }

              const firstEmail = dataList[0]?.EMAILID || "";

              resolve({
                status: 1,
                data: firstEmail,
                mobile: mobileNumber,
                otherData: dataList,
              });
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
        (error) => {
          resolve({ status: 0 });
        },
      );
    });
  }

  makePostRequestLive(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true,
  ) {
    if (!window.navigator.onLine) {
      this.showPopup();
      return new Observable<any>();
    }
    // else{
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);
    let tag = requestName + "Result";

    return this.http
      .post(this.baseUrlproduction + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          try {
            let result = this.xmlToJson(xmlString, tag);
            this.hideLoader(uniqueLoaderId);
            return result;
          } catch (error) {
            this.hideLoader(uniqueLoaderId);
            return {
              tag: "",
            };
          }
        }),
        catchError((err) => {
          console.warn("INT ERR:", err);
          this.hideLoader(uniqueLoaderId);
          return err;
        }),
      );
    // }
  }
  //----------------------SOAP BODY--------------------------------//

  createSOAPBody(raw: string) {
    return `<?xml version="1.0" encoding="utf-8"?>
                <soap12:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap12="http://schemas.xmlsoap.org/soap/envelope/">
                    <soap12:Body>${raw}</soap12:Body>
                </soap12:Envelope>`;
  }
  // ----------------XML to JSON converter----------------------//

  xmlToJson(xmlData: any, tag: string) {
    var removeJsonTextAttribute = function (value: any, parentElement: any) {
      try {
        const parentOfParent = parentElement._parent;
        const pOpKeys = Object.keys(parentElement._parent);
        const keyNo = pOpKeys.length;
        const keyName = pOpKeys[keyNo - 1];
        const arrOfKey = parentElement._parent[keyName];
        const arrOfKeyLen = arrOfKey.length;
        if (arrOfKeyLen > 0) {
          const arr = arrOfKey;
          const arrIndex = arrOfKey.length - 1;
          arr[arrIndex] = value;
        } else {
          parentElement._parent[keyName] = value;
        }
      } catch (e) { }
    };

    var options = {
      compact: true,
      trim: true,
      ignoreDeclaration: true,
      ignoreInstruction: true,
      ignoreAttributes: true,
      ignoreComment: true,
      ignoreCdata: true,
      ignoreDoctype: true,
      textFn: removeJsonTextAttribute,
    };

    // let result = converter.xml2json(this.extractResponseTagGlobal(this.unescapeHTML(xmlData), tag), options);
    let result = converter.xml2json(
      this.extractResponseTagGlobal(this.unescapeHTML(xmlData), tag),
      options,
    );

    const JSONData = JSON.parse(result);

    return JSONData;
  }

  jsonToXml(jsonData: any, rootTag: string): string {
    const options = {
      compact: true,
      ignoreComment: true,
      spaces: 4,
    };

    // Wrap in root tag if needed
    const wrapped: any = {
      [rootTag]: jsonData,
    };

    try {
      return converter.json2xml(wrapped, options);
    } catch (error) {
      console.log("Error converting JSON to XML:", error);
      return "";
    }
  }

  makePostRequestWithXMLOutput(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true,
  ) {
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);

    return this.http
      .post(this.baseUrlproduction + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          this.hideLoader(uniqueLoaderId);
          return xmlString;
        }),
        catchError((err) => {
          //console.warn('INT ERR:', err);
          return err;
        }),
      );
  }

  makePostRequestProd(
    requestName: String,
    rawBody: any,
    isWithLoader: boolean = true,
  ) {
    if (!window.navigator.onLine) {
      this.showPopup();
      return new Observable<any>();
    }
    // else{
    const uniqueLoaderId = String(Math.random());
    // alert(`${uniqueLoaderId}_${requestName}`);
    if (isWithLoader) this.showLoader(uniqueLoaderId);
    let tag = requestName + "Result";
    return this.http
      .post(this.baseUrlproduction + requestName, rawBody, this.requestOptions)
      .pipe(
        map((xmlString: any) => {
          try {
            let result = this.xmlToJson(xmlString, tag);
            this.hideLoader(uniqueLoaderId);
            return result;
          } catch (error) {
            this.hideLoader(uniqueLoaderId);
            return {
              tag: "",
            };
          }
        }),
        catchError((err) => {
          this.hideLoader(uniqueLoaderId);
          console.warn("INT ERR:", err);
          return err;
        }),
      );
    // }
  }

  escapeInputHTML(unEscapeHTML: any) {
    return unEscapeHTML
      .replace(/&/g, "&amp;")
      .replace(/>/g, "&gt;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  unescapeHTML(escapeHTML: any) {
    return escapeHTML.replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  }

  unescapeHTMLComplete(escapeHTML: any) {
    return escapeHTML
      .replace(/&/g, "&amp;")
      .replace(/>/g, "&gt;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  extractResponseTagGlobal(escapeHTML: any, TagToRead: string) {
    let endTagToRead = `</${TagToRead}>`;
    let startTagToRead = `<${TagToRead}>`;

    return escapeHTML.substr(
      escapeHTML.indexOf(startTagToRead),
      escapeHTML.length -
      escapeHTML.indexOf(startTagToRead) -
      (escapeHTML.length - escapeHTML.indexOf(endTagToRead)) +
      endTagToRead.length,
    );
  }

  getUserEmailUpdt(type: any, code: any, loginType: string) {
    return new Promise((resolve, reject) => {
      var csrfTokenValue = this.get104AuthKey();
      var serviceName = this.serviceListService.apiNameList.getEmailId.close;
      var resultTag = serviceName + "Result";

      var sr = `<${serviceName} xmlns="http://tempuri.org/">
      
                            <BLN>${type}</BLN>
                            <ARK>${code}</ARK>
                            <BDS>${csrfTokenValue}</BDS>
                            
                        </${serviceName}>`;
      this.makePostRequestPOS(serviceName, sr).subscribe(
        (response) => {
          try {
            response = this.encryptionService.decryptUsingAES256(
              response?.[resultTag],
            );
            if (response !== undefined && response !== "") {
              response = this.xmlToJson(response, "CustDls");
              if (response?.CustDls?.Table !== undefined) {
                var data = response?.CustDls?.Table;
                if (Array.isArray(data)) {
                  data = data[0];
                }
                var userEmail = data?.EMAILID;
                resolve({
                  status: 1,
                  data: userEmail,
                  mobile: data?.CONTACT_MOBILE,
                  otherData: data,
                });
              }
            } else {
              resolve({ status: 0 });
            }
          } catch (error) {
            resolve({ status: 0 });
          }
        },
      );
    });
  }

  getUserEmailNew(type: string, code: string, dob?: string): Observable<any> {
    const serviceName = this.serviceListService.apiNameList.getInfoPlcDetail;
    const resultTag = serviceName + "Result";
    var csrfTokenValue = this.get104AuthKey();
    // build SOAP request
    var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
      <BLN>${csrfTokenValue}</BLN>
      <ARK>${moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY")}</ARK>
      <BDS>${code + "|" + type}</BDS>
      
      </${serviceName}>`;

    return this.makePostRequestPOS(serviceName, requestBody).pipe(
      map((response) => {
        try {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (response !== undefined && response !== "") {
            response = this.xmlToJson(response, "CustDls");
            if (response?.CustDls?.Table !== undefined) {
              var data = response?.CustDls?.Table;
              if (Array.isArray(data)) {
                data = data[0];
              }
              var userEmail = data?.EMAILID;
              return {
                status: 1,
                data: userEmail,
                mobile: data?.CONTACT_MOBILE,
                otherData: data,
              };
            }
            return { status: 0 };
          } else {
            return { status: 0 };
          }
        } catch (error) {
          return { status: 0 };
        }
      }),
    );
  }

  getUserEmail(type: any, code: any, loginType: string, dob?: string) {
    console.log("getUserEmaildob", dob);

    const formattedDob =
      moment(dob, [
        "MM-DD-YYYY",
        "DD-MM-YYYY",
        "YYYY-MM-DD",
        "DD/MM/YYYY",
        "MM/DD/YYYY"
      ], false).format("MM/DD/YYYY") === "Invalid date"
        ? dob
        : moment(dob, [
          "MM-DD-YYYY",
          "DD-MM-YYYY",
          "YYYY-MM-DD",
          "DD/MM/YYYY",
          "MM/DD/YYYY"
        ], false).format("MM/DD/YYYY");

    return new Promise((resolve) => {
      const serviceName = this.serviceListService.apiNameList.getInfoPlcDetail;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.get104AuthKey();
      // build SOAP request
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
      
      <BLN>${csrfTokenValue}</BLN>
  <ARK>${formattedDob}</ARK>
      <BDS>${code + "|" + type}</BDS>
      
      </${serviceName}>`;
      // <ARK>${moment(dob, "YYYY-MM-DD").format("MM/DD/YYYY")}</ARK>

      this.makePostRequestPOS(serviceName, requestBody).subscribe((response) => {
        console.log("getUserEmailresponse", response, dob);

        try {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          if (response !== undefined && response !== "") {
            response = this.xmlToJson(response, "CustDls");
            if (response?.CustDls?.Table !== undefined) {
              var data = response?.CustDls?.Table;
              if (Array.isArray(data)) {
                data = data[0];
              }
              var userEmail = data?.EMAILID;
              resolve({
                status: 1,
                data: userEmail,
                mobile: data?.CONTACT_MOBILE,
                otherData: data,
              });
            }
          } else {
            resolve({ status: 0 });
          }
        } catch (error) {
          resolve({ status: 0 });
        }
      });
    });
  }

  getIsLogin() {
    if (
      sessionStorage["sessionID"]?.trim() == "" ||
      sessionStorage["sessionID"] == undefined ||
      sessionStorage["sessionID"] == null ||
      sessionStorage["sessionID"] == "null"
    ) {
      return false;
    }
    return true;
  }

  // getSecurityParameters(
  //   dob: any,
  //   loginTyp: any = "",
  //   isEnccrypted: boolean = false,
  // ) {
  //   if (loginTyp == "open" || loginTyp == "campaign") {
  //     return "";
  //   } else if (loginTyp == "pre") {
  //     return `<strDOB>${dob}</strDOB>`;
  //   } else if (this.getIsLogin()) {
  //     var loginType = this.sessionStorageService.getLoginType();
  //     // loginType = loginType == "O" ? "TP" : loginType;

  //     var creds = this.getCreds();

  //     // loginType == "TP" ? creds = creds.substr(0, creds.indexOf('|')) : '';
  //     if (isEnccrypted) {
  //       return `<AKY>${loginType}</AKY>
  //       <AYT>${creds}</AYT>`;
  //     } else {
  //       return `<strAuthKey1>${loginType}</strAuthKey1>
  //       <strAuthKey2>${creds}</strAuthKey2>`;
  //     }
  //   }
  //   return "";
  // }

  getSecurityParameters(
    dob: any,
    loginTyp: any = "",
    isEnccrypted: boolean = false,
  ) {
    if (loginTyp == "open" || loginTyp == "campaign") {
      return "";
    } else if (loginTyp == "pre") {
      return `<strDOB>${dob}</strDOB>`;
    } else if (this.getIsLogin()) {
      var loginType = this.sessionStorageService.getLoginType();
      // loginType = loginType == "O" ? "TP" : loginType;
      if (loginType == "M") {
        var creds = this.getCreds();
      } else {

        var creds = this.getCreds111();
      }

      // loginType == "TP" ? creds = creds.substr(0, creds.indexOf('|')) : '';
      if (isEnccrypted) {
        return `<AKY>${loginType}</AKY>
        <AYT>${creds}</AYT>`;
      } else {
        return `<strAuthKey1>${loginType}</strAuthKey1>
        <strAuthKey2>${creds}</strAuthKey2>`;
      }
    }
    return "";
  }

  getSecurityParameters111(
    dob: any,
    loginTyp: any = "",
    isEnccrypted: boolean = false,
  ) {
    if (loginTyp == "open" || loginTyp == "campaign") {
      return "";
    } else if (loginTyp == "pre") {
      return `<strDOB>${dob}</strDOB>`;
    } else if (this.getIsLogin()) {
      var loginType = this.sessionStorageService.getLoginType();
      // loginType = loginType == "O" ? "TP" : loginType;
      if (loginType == "M") {
        var creds = this.getCreds();
      } else {

        var creds = this.getCreds111();
      }

      // loginType == "TP" ? creds = creds.substr(0, creds.indexOf('|')) : '';
      if (isEnccrypted) {
        return `<AKY>${loginType}</AKY>
        <AYT>${creds}</AYT>`;
      } else {
        return `<strAuthKey1>${loginType}</strAuthKey1>
        <strAuthKey2>${creds}</strAuthKey2>`;
      }
    }
    return "";
  }
  // getSecurityParameters111(
  //   dob: any,
  //   loginTyp: any = "",
  //   isEnccrypted: boolean = false,
  // ) {
  //   if (loginTyp == "open" || loginTyp == "campaign") {
  //     return "";
  //   } else if (loginTyp == "pre") {
  //     return `<strDOB>${dob}</strDOB>`;
  //   } else if (this.getIsLogin()) {
  //     var loginType = this.sessionStorageService.getLoginType();
  //     // loginType = loginType == "O" ? "TP" : loginType;

  //     let creds;
  //      creds = this.getCreds111();
  //     // loginType == "TP" ? creds = creds.substr(0, creds.indexOf('|')) : '';
  //     if (isEnccrypted) {
  //       return `<AKY>${loginType}</AKY>
  //       <AYT>${creds}</AYT>`;
  //     } else {
  //       return `<strAuthKey1>${loginType}</strAuthKey1>
  //       <strAuthKey2>${creds}</strAuthKey2>`;
  //     }
  //   }
  //   return "";
  // }

  getCreds() {
    const creds = this.sessionStorageService.getCreds();
    var sessionID = this.sessionStorageService.getSessionID();
    return this.encryptionService.decryptData(
      creds ? creds : "",
      sessionID ? sessionID : "",
    );
  }

  getCreds111() {
    const creds = this.sessionStorageService.getCreds111();
    var sessionID = this.sessionStorageService.getSessionID();
    return this.encryptionService.decryptData(
      creds ? creds : "",
      sessionID ? sessionID : "",
    );
  }

  IDGenerator() {
    let length = 8;
    let timestamp = +new Date();
    var _getRandomInt = function (min: number, max: number) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    // this.generate = function () {
    var ts = timestamp.toString();
    var parts = ts.split("").reverse();
    var id = "";
    for (var i = 0; i < length; ++i) {
      var index = _getRandomInt(0, parts.length - 1);
      id += parts[index];
    }
    return id;
    // };
  }

  returnFormVariable(id: any) {
    return document.getElementById(id);
  }

  numberWithCommas(x: any) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  getCaptcha(custId: any) {
    return new Promise((resolve, reject) => {
      const serviceName = this.serviceListService.apiNameList.getAPICaptcha;
      const resultTag = serviceName + "Result";
      var csrfTokenValue = this.get104AuthKey();

      var requestBody = `<${serviceName} xmlns="http://tempuri.org/">
                                    <strCode>${custId}</strCode>
                                    <strAuthKey>${csrfTokenValue}</strAuthKey>
                                </${serviceName}>`;

      this.makePostRequestPOS(serviceName, requestBody).subscribe(
        (response) => {
          resolve(response?.[resultTag]);
        },
        (error) => {
          reject();
        },
      );
    });
  }

  getLostFromHere() {
    try {
      var mobile = this.sessionStorageService.getCustomerMobile();
      var profilephotos = localStorage.getItem("profilePhotos");
      var quickLinksServices = localStorage.getItem("quickLinksServices");
      var serverPKs = localStorage.getItem("serverPKs");
      var lastLoginTimes: any = this.localStorageService.getLastLoginTimes();

      var sessionID = this.sessionStorageService.getSessionID();

      // let getAutoDebitPolicyDate: { key: string; value: string }[] = [];
      // for (let i = 0; i < localStorage.length; i++) {
      //   const autoDebitkey = localStorage.key(i);
      //   if (autoDebitkey && autoDebitkey?.includes("lastPolicyCallDate")) {
      //     const value = localStorage.getItem(autoDebitkey);
      //     if (value !== null) {
      //       getAutoDebitPolicyDate.push({ key: autoDebitkey, value: value });
      //     }
      //   }
      // }

      this.sessionStorageService.clearAllSessionStorage();
      this.localStorageService.clearAllLocalStorage();

      this.sessionStorageService.setSessionId(sessionID);
      this.sessionStorageService.setCustomerMobile(mobile);
      localStorage.setItem("profilePhotos", profilephotos ? profilephotos : "");
      localStorage.setItem("quickLinksServices", String(quickLinksServices));
      localStorage.setItem("serverPKs", String(serverPKs));
      this.localStorageService.setLastLoginTimes(lastLoginTimes);

      // getAutoDebitPolicyDate.forEach((item) => {
      //   console.log(item);
      //   localStorage.setItem(item.key, item.value);
      // });
    } catch (error) {
      console.error(error);
    }
    this.route.navigate(["/pre"], { queryParams: { logout: true } });
  }

  xml2json(xml: {
    children: { length: number; item: (arg0: number) => any };
    textContent: {};
  }) {
    try {
      var obj: any = {};
      if (xml.children.length > 0) {
        for (var i = 0; i < xml.children.length; i++) {
          var item = xml.children.item(i);
          var nodeName = item.nodeName;
          if (typeof obj[nodeName] == "undefined") {
            obj[nodeName] = this.xml2json(item);
          } else {
            if (typeof obj[nodeName].push == "undefined") {
              var old = obj[nodeName];
              obj[nodeName] = [];
              obj[nodeName].push(old);
            }
            obj[nodeName].push(this.xml2json(item));
          }
        }
      } else {
        obj = xml.textContent;
      }
      return obj;
    } catch (e) { }
  }

  get104AuthKey() {
    let encryptAuthKeyGlobal = (pin: any) => {
      var result = "",
        resultPost = "";
      if (pin == "1") {
        pin = "1234";
      } else {
        pin = "5678";
      }
      if (/^\d{4}$/.test(pin)) {
        for (var i = 12; i > 0; --i) {
          if (i == 10) {
            resultPost += pin[2];
            result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
          } else if (i == 8) {
            result += pin[0];
            resultPost +=
              this.Chars[Math.floor(Math.random() * this.Chars.length)];
          } else if (i == 5) {
            resultPost += pin[3];
            result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
          } else if (i == 3) {
            result += pin[1];
            resultPost +=
              this.Chars[Math.floor(Math.random() * this.Chars.length)];
          } else {
            result += this.Chars[Math.floor(Math.random() * this.Chars.length)];
            resultPost +=
              this.Chars[Math.floor(Math.random() * this.Chars.length)];
          }
        }
      }

      result += resultPost;
      result = result.substring(0, result.length - 4);
      return result;
    };

    let generateHashPasswordGlobal = () => {
      let pswdCrypto = (s: any) => {
        var chrsz = 8;
        var hexcase = 0;

        function safe_add(x: any, y: any) {
          var lsw = (x & 0xffff) + (y & 0xffff);
          var msw = (x >> 16) + (y >> 16) + (lsw >> 16);
          return (msw << 16) | (lsw & 0xffff);
        }

        function S(X: any, n: any) {
          return (X >>> n) | (X << (32 - n));
        }
        function R(X: any, n: any) {
          return X >>> n;
        }
        function Ch(x: any, y: any, z: any) {
          return (x & y) ^ (~x & z);
        }
        function Maj(x: any, y: any, z: any) {
          return (x & y) ^ (x & z) ^ (y & z);
        }
        function Sigma0256(x: any) {
          return S(x, 2) ^ S(x, 13) ^ S(x, 22);
        }
        function Sigma1256(x: any) {
          return S(x, 6) ^ S(x, 11) ^ S(x, 25);
        }
        function Gamma0256(x: any) {
          return S(x, 7) ^ S(x, 18) ^ R(x, 3);
        }
        function Gamma1256(x: any) {
          return S(x, 17) ^ S(x, 19) ^ R(x, 10);
        }

        function core_sha256(m: any, l: any) {
          var K = new Array(
            0x428a2f98,
            0x71374491,
            0xb5c0fbcf,
            0xe9b5dba5,
            0x3956c25b,
            0x59f111f1,
            0x923f82a4,
            0xab1c5ed5,
            0xd807aa98,
            0x12835b01,
            0x243185be,
            0x550c7dc3,
            0x72be5d74,
            0x80deb1fe,
            0x9bdc06a7,
            0xc19bf174,
            0xe49b69c1,
            0xefbe4786,
            0xfc19dc6,
            0x240ca1cc,
            0x2de92c6f,
            0x4a7484aa,
            0x5cb0a9dc,
            0x76f988da,
            0x983e5152,
            0xa831c66d,
            0xb00327c8,
            0xbf597fc7,
            0xc6e00bf3,
            0xd5a79147,
            0x6ca6351,
            0x14292967,
            0x27b70a85,
            0x2e1b2138,
            0x4d2c6dfc,
            0x53380d13,
            0x650a7354,
            0x766a0abb,
            0x81c2c92e,
            0x92722c85,
            0xa2bfe8a1,
            0xa81a664b,
            0xc24b8b70,
            0xc76c51a3,
            0xd192e819,
            0xd6990624,
            0xf40e3585,
            0x106aa070,
            0x19a4c116,
            0x1e376c08,
            0x2748774c,
            0x34b0bcb5,
            0x391c0cb3,
            0x4ed8aa4a,
            0x5b9cca4f,
            0x682e6ff3,
            0x748f82ee,
            0x78a5636f,
            0x84c87814,
            0x8cc70208,
            0x90befffa,
            0xa4506ceb,
            0xbef9a3f7,
            0xc67178f2,
          );
          var HASH = new Array(
            0x6a09e667,
            0xbb67ae85,
            0x3c6ef372,
            0xa54ff53a,
            0x510e527f,
            0x9b05688c,
            0x1f83d9ab,
            0x5be0cd19,
          );
          var W = new Array(64);
          var a, b, c, d, e, f, g, h, i, j;
          var T1, T2;

          m[l >> 5] |= 0x80 << (24 - (l % 32));
          m[(((l + 64) >> 9) << 4) + 15] = l;

          for (var i: any = 0; i < m.length; i += 16) {
            a = HASH[0];
            b = HASH[1];
            c = HASH[2];
            d = HASH[3];
            e = HASH[4];
            f = HASH[5];
            g = HASH[6];
            h = HASH[7];

            for (var j: any = 0; j < 64; j++) {
              if (j < 16) {
                // W[j] = m[j + i];
                W[j] = m[j];
              } else
                W[j] = safe_add(
                  safe_add(
                    safe_add(Gamma1256(W[j - 2]), W[j - 7]),
                    Gamma0256(W[j - 15]),
                  ),
                  W[j - 16],
                );

              T1 = safe_add(
                safe_add(
                  safe_add(safe_add(h, Sigma1256(e)), Ch(e, f, g)),
                  K[j],
                ),
                W[j],
              );
              T2 = safe_add(Sigma0256(a), Maj(a, b, c));

              h = g;
              g = f;
              f = e;
              e = safe_add(d, T1);
              d = c;
              c = b;
              b = a;
              a = safe_add(T1, T2);
            }

            HASH[0] = safe_add(a, HASH[0]);
            HASH[1] = safe_add(b, HASH[1]);
            HASH[2] = safe_add(c, HASH[2]);
            HASH[3] = safe_add(d, HASH[3]);
            HASH[4] = safe_add(e, HASH[4]);
            HASH[5] = safe_add(f, HASH[5]);
            HASH[6] = safe_add(g, HASH[6]);
            HASH[7] = safe_add(h, HASH[7]);
          }
          return HASH;
        }

        function str2binb(str: any) {
          var characters = str.length;
          var textLen = characters * 8;

          var padLength = 512 - ((textLen + 65) % 512);
          var messageLength = (textLen + 65 + padLength) / 32;

          var bin = Array(messageLength);

          var mask = (1 << chrsz) - 1;
          for (var i = 0; i < str.length * chrsz; i += chrsz) {
            bin[i >> 5] |=
              (str.charCodeAt(i / chrsz) & mask) << (24 - (i % 32));
          }
          return bin;
        }

        function Utf8Encode(string: any) {
          string = string.replace(/\r\n/g, "\n");
          var utftext = "";

          for (var n = 0; n < string.length; n++) {
            var c = string.charCodeAt(n);

            if (c < 128) {
              utftext += String.fromCharCode(c);
            } else if (c > 127 && c < 2048) {
              utftext += String.fromCharCode((c >> 6) | 192);
              utftext += String.fromCharCode((c & 63) | 128);
            } else {
              utftext += String.fromCharCode((c >> 12) | 224);
              utftext += String.fromCharCode(((c >> 6) & 63) | 128);
              utftext += String.fromCharCode((c & 63) | 128);
            }
          }

          return utftext;
        }
        function binb2hex(binarray: any) {
          var hex_tab = hexcase ? "0123456789ABCDEF" : "0123456789abcdef";
          var str = "";
          for (var i = 0; i < binarray.length * 4; i++) {
            str +=
              hex_tab.charAt(
                (binarray[i >> 2] >> ((3 - (i % 4)) * 8 + 4)) & 0xf,
              ) +
              hex_tab.charAt((binarray[i >> 2] >> ((3 - (i % 4)) * 8)) & 0xf);
          }

          return str;
        }

        s = Utf8Encode(s);
        return binb2hex(core_sha256(str2binb(s), s.length * chrsz));
      };
      return pswdCrypto("1234");
    };

    return (
      encryptAuthKeyGlobal("1") +
      generateHashPasswordGlobal() +
      encryptAuthKeyGlobal("2")
    );
  }

  formatAmount(amount: any) {
    return new Intl.NumberFormat("en-IN").format(amount);
  }

  notAuthorizeUserLog(serviceName: string, xmlResponse: any) {
    return new Promise((resolve, reject) => {
      // this.getLostFromHere();
      const failureServiceName = serviceName + "_f";
      if (confirm("Not Authorized User!!") == true) {
        this.makePostRequestPOS(
          failureServiceName,
          JSON.stringify(xmlResponse),
        ).subscribe(() => {
          this.getLostFromHere();
          resolve(0);
        });
      } else {
        this.makePostRequestPOS(
          failureServiceName,
          JSON.stringify(xmlResponse),
        ).subscribe(() => {
          this.getLostFromHere();
          resolve(0);
        });
      }
    });
  }

  // ********* Unused functions *********

  // navigationKey = "navigatingFrom";
  // nav_home_prelogin = "home-prelogin";
  // nav_home_postlogin = "home-postlogin";
  // rightProfileMenu(pos: number) {
  //   var backDots = "";
  //   var menuProfileInnerhtml = "";

  //   var navKey = sessionStorage.getItem(this.navigationKey);

  //   if (navKey === this.nav_home_postlogin) {
  //     for (var i = 0; i < pos; i++) {
  //       backDots = backDots + "../";
  //     }
  //     menuProfileInnerhtml = `<div class="overlay"></div>
  //      <div class="profilemenumain">
  //         <div class="profilemenu">   
  //             <div class="header">
  //                 <div class="profileUserImage"><img id="profilePhotoId" src="${backDots}images/user-icon.png" alt="">
  //                     <div class="camera">
  //                           <label onclick="onCameraClick(event)">
  //                               <img src="${backDots}images/svgicons/icon-camera.png" class="capturePhoto"  alt=""/>
  //                           </label>
  //                     </div>
  //                 </div>
  //                 <div class="editPhotoSection" style="display: none;" id="editPhotoDivId">
  //                   <div class="edit-options" id="uploadPicId">
  //                       <label for="cameraInput" >
  //                           <img src="${backDots}images/svgicons/icon-upload-doc.png" id="item-img" alt=""/>
  //                       </label>
  //                       <input type="file" capture="camera" accept="image/*" id="cameraInput" name="cameraInput" hidden>
  //                   </div>
  //                   <div class="edit-options" id="removePicId" onclick="onRemovePhoto()">
  //                       <img src="${backDots}images/delete.png" id="item-img" alt="" />
  //                   </div>
  //               </div>
  //                 <h2 id="userNameHeaderId"><br>
  //                     <span></span></h2>
  //             </div>
  //             <div class="menu">
  //                 <ul>
  //                     <!-- href="personal-details/personal-details.html" -->
  //                     <li><a href="${backDots}home/personal-details/personal-details.html"><i class="icon1"></i>Personal Details</a></li>
  //                     <li><a href="${backDots}home/Nominee-Details/Nominee-Details.html"><i class="icon4"></i>Nominee Details</a></li>
  //                     <li><a href="${backDots}login/login-with-mpin.html"><i class="icon5"></i>Change Login PIN</a></li>
  //                     <li><a href="${backDots}appReferral/appReferral.html"><i class="icon6"></i>Refer a Friend or a Family member</a></li>
  //                 </ul>
  //             </div>
  //             <div class="logoutbtn"><a onclick="logoutSmartCare('0')">Logout</a></div>
  //         </div>
  //     </div></div>`;
  //     var test = this.returnFormVariable("profileDynamicDivId") as HTMLElement;
  //     test.innerHTML = menuProfileInnerhtml;

  //     $(function () {
  //       $(".overlay").click(function (e) {
  //         $(".overlay ").fadeOut();
  //         $(".profilemenumain ").animate({
  //           right: "-355px",
  //         });
  //         // document.getElementById("editPhotoDivId").style.display = "none";
  //         $("editPhotoDivId").css("display", "none");
  //       });

  //       $(".profileupdate ").click(function (e) {
  //         $(".overlay ").fadeIn();
  //         $(".profilemenumain ").show();
  //         $(".profilemenumain ").animate({
  //           right: "0",
  //         });
  //       });
  //     });

  //     this.linkProfilePhoto();
  //     // this.showUserProfile();
  //   }
  // }

  linkProfilePhoto() {
    let bannerPhoto: any;
    try {
      var storage = localStorage.getItem("profilePhotos");
      var dataImage = JSON.parse(storage ? storage : "");
      if (dataImage !== undefined && dataImage !== null && dataImage !== "") {
        var bannerImg = document.querySelector(".UserImage > img");
        if (
          bannerImg !== undefined &&
          bannerImg !== null &&
          dataImage !== undefined &&
          dataImage !== null &&
          dataImage !== ""
        ) {
          bannerPhoto = `data:image/${dataImage.fileExtension};base64,${dataImage[this.sessionStorageService.getCustomerMobile()].base64
            }`;
        }
        if (
          document.getElementById("profilePhotoId") !== undefined &&
          document.getElementById("profilePhotoId") !== null
        ) {
          // document.getElementById('profilePhotoId').src = this.bannerPhoto;
        }
        return {
          bannerPhoto: bannerPhoto,
        };
      }
    } catch (e) { }
    return {
      bannerPhoto: bannerPhoto,
    };
  }

  getDate(date: any) {
    var arrDate = date.split("-");
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    //dd/mm/yy

    if (arrDate != null) {
      var index;
      if (arrDate[1] != null) {
        //index = monthNames.indexOf(arrDate[1]);
        return new Date(arrDate[2], arrDate[1] - 1, arrDate[0], 0, 0, 0, 0);
      } else {
        return new Date(arrDate[2], arrDate[1] - 1, arrDate[0], 0, 0, 0, 0);
        //return arrDate[0] + "-" + arrDate[1] + "-" + arrDate[2];
      }
    }
    return;
  }

  getDifferenceDays(coeEndDate: any) {
    let coe_end_date: any = this.getDate(coeEndDate);
    var today = new Date().setHours(0, 0, 0);

    try {
      var ONE_DAY = 1000 * 60 * 60 * 24;

      var date1_ms = coe_end_date.getTime();
      var date2_ms = today;
      var difference_ms = date1_ms - date2_ms;
      var days = Math.round(difference_ms / ONE_DAY);

      return days;
    } catch (error) {
      // alerttextParaId.innerHTML = "Please try again later.";
      // popupOkButtonDivId.innerHTML = `<a class="btn-default pulse submit" onclick="closePopup()">OK</a>`
      // showPopup();
    }
    return 0;
  }

  gracePeriod(node: {
    PREMIUMFUP: any;
    FREQUENCY: any;
    PREMIUMGROSSAMOUNT: any;
    POLICYNUMBER: any;
  }) {
    var dueDate = node.PREMIUMFUP;
    var frequency = node.FREQUENCY;
    var premiumGrossAmount = node.PREMIUMGROSSAMOUNT;
    var PolicyNo = node.POLICYNUMBER;
    // CommonForAllProd cfap=new CommonForAllProd();
    // SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy");
    // var c = Calendar.getInstance();
    // var today = (new Date()).setHours(0,0,0);
    var days;
    var message = "";
    try {
      // Date currentDate=sdf.parse(sdf.format(c.getTime()));
      // //Setting the date to the given date
      // Date dueDate1= sdf.parse(dueDate);

      days = this.getDifferenceDays(dueDate);
      //    System.out.println(" days : "+days);
      //Number of Days to add

      if (
        (frequency === "Yearly" ||
          frequency === "Half Yearly" ||
          frequency === "Quarterly") &&
        days >= -30 &&
        days <= 30
      ) {
        if (days > -30 && days <= 0)
          message =
            "Renewal Premium of Rs." +
            premiumGrossAmount +
            " for your SBI Life policy " +
            PolicyNo +
            " is due on " +
            dueDate +
            ". Pl ignore if already paid.";
        else if (days > 0 && days < 30)
          message =
            "Renewal Premium of Rs." +
            premiumGrossAmount +
            " for your SBI Life policy " +
            PolicyNo +
            " was due on " +
            dueDate +
            ". Pl ignore if already paid.";
        //return true;
      } else if (frequency === "Monthly" && days >= -15 && days <= 15) {
        if (days > -15 && days <= 0)
          message =
            "Renewal Premium of Rs." +
            premiumGrossAmount +
            " for your SBI Life policy " +
            PolicyNo +
            " is due on " +
            dueDate +
            ". Pl ignore if already paid.";
        else if (days > 0 && days < 15)
          message =
            "Renewal Premium of Rs." +
            premiumGrossAmount +
            " for your SBI Life policy " +
            PolicyNo +
            " was due on " +
            dueDate +
            ". Pl ignore if already paid.";
        // return true;
      }
    } catch (error) { }
    return message;
  }

  getMsgString(serviceName: any) {
    return new Promise((resolve, reject) => {
      var key = serviceName;
      var source = "Smart Care";
      var service = "getMSG_scr";
      const resultTag = service + "Result";
      var csrfTokenValue = this.get104AuthKey();
      var requestBody = `<${service} xmlns="http://tempuri.org/">
    <BLN>${source}</BLN>
    <ARK>${key}</ARK>
    <AKY>${csrfTokenValue}</AKY>
    </${service}>`;

      this.makePostRequestPOS(service, requestBody).subscribe(
        (response) => {
          response = this.encryptionService.decryptUsingAES256(
            response?.[resultTag],
          );
          response = this.xmlToJson(response, "PolicyData");
          if (response?.PolicyData?.Table !== undefined) {
            var data = response?.PolicyData?.Table;
            if (Array.isArray(data)) {
              data = data[0];
            }
          }

          resolve(data);
        },
        (error) => {
          reject();
        },
      );
    });
  }


  // new function
  closeModalManually() {
    const modal = document.getElementById("otpModal");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
    }

    // Remove dark overlay manually
    const backdrops = document.getElementsByClassName("modal-backdrop");
    while (backdrops.length > 0) {
      backdrops[0].parentNode?.removeChild(backdrops[0]);
    }

    // Remove body lock styles
    document.body.classList.remove('modal-open');
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }
}
