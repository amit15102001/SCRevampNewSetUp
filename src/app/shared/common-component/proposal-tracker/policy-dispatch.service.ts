import { Injectable } from '@angular/core';
import { ServiceListService } from '../../app-string/service-list.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';

@Injectable({
  providedIn: 'root',
})
export class PolicyDispatchService {
  constructor(
    private apiServ: ApiServiceService,
    private servList: ServiceListService,
    private stringService: StringConstantService,
    private dateMethodsService: DateMethodsService,
  ) {}

  getPolicyDispatchDetailsFromServer(
    policyNo: string,
    dob: string,
    loginType: string,
  ) {
    return new Promise<any>((resolve, reject) => {
      const serviceName = (this.servList.apiNameList.policyDispatch as any)?.[
        loginType
      ];
      const resultTag = serviceName + "Result";
      const dispatchData = new Array();
      const csrfTokenValue = this.apiServ.get104AuthKey();
      // build SOAP request
      var body = `<${serviceName} xmlns="http://tempuri.org/">
                            <strPolicy>${policyNo}</strPolicy>
                            <strAuthKey>${csrfTokenValue}</strAuthKey>
                                ${this.apiServ.getSecurityParameters111("", loginType)}
                        </${serviceName}>`;
      this.apiServ
        .makePostRequestPOS(serviceName, body)
        .subscribe((response: any) => {
          try {
            if (response?.[resultTag] != "" && response?.[resultTag] != "0") {
              var errCode =
                response?.[resultTag]?.AllDispatchdetails?.ErrorDetails
                  ?.ErrorCode;
              const listPolicyDispatch = [];
              if (errCode == 0) {
                var saNodes = response?.[resultTag]?.AllDispatchdetails;
                if (saNodes != "") {
                  var count = saNodes?.AllDispatchValues;
                  if (!Array.isArray(count)) {
                    var temp = count;
                    count = new Array();
                    count.push(temp);
                  }

                  var output = "";
                  for (var i = 0; i < count.length; i++) {
                    var reportType = count[i].REPORT_TYPE
                      ? count[i].REPORT_TYPE
                      : "-";
                    var docType = count[i].DOC_TYPE ? count[i].DOC_TYPE : "-";
                    var proposalNumber = count[i].PROPOSALNO
                      ? count[i].PROPOSALNO
                      : "-";
                    var policyNumber = count[i].POLICYNO
                      ? count[i].POLICYNO
                      : "-";
                    var dispatchTo = count[i].DISPATCH_TO
                      ? count[i].DISPATCH_TO
                      : "-";
                    dispatchTo =
                      dispatchTo == undefined ? "" : count[i].DISPATCH_TO;
                    var dispatchThrough = count[i].DISPATCH_THROUGH
                      ? count[i].DISPATCH_THROUGH
                      : "-";
                    var awbno = count[i].AWBNO ? count[i].AWBNO : "-";

                    var despDate = count[i].DESP_DATE
                      ? count[i].DESP_DATE
                      : "-";

                    listPolicyDispatch.push({
                      reportType,
                      docType,
                      proposalNumber,
                      policyNumber,
                      dispatchTo,
                      dispatchThrough,
                      awbno,
                      despDate,
                    });
                  }

                  listPolicyDispatch.sort(function (a, b) {
                    var parts = a.despDate.split("/");
                    var key1 = new Date(parts[2], parts[1] - 1, parts[0]);

                    var partsB = b.despDate.split("/");
                    var key2 = new Date(partsB[2], partsB[1] - 1, partsB[0]);
                    if (key1 > key2) {
                      return -1;
                    } else if (key1 == key2) {
                      return 0;
                    } else {
                      return 1;
                    }
                  });

                  for (var j = 0; j < listPolicyDispatch.length; j++) {
                    var dispatchThrough = listPolicyDispatch[j].dispatchThrough;
                    dispatchThrough = dispatchThrough.trim().toLowerCase();
                    if (
                      dispatchThrough === "blue dart" ||
                      dispatchThrough === "bluedart" ||
                      dispatchThrough == "speed post" ||
                      dispatchThrough == "speedpost" ||
                      dispatchThrough == "ems speed post" ||
                      dispatchThrough == "ems speedpost"
                    ) {
                      dispatchData.push(listPolicyDispatch[j]);
                    }
                  }

                  resolve({ status: 1, data: dispatchData });
                }
              } else if (errCode == -1) {
                resolve("-1");
              } else if (errCode == 2) {
                resolve({
                  status: 0,
                  err: this.stringService.dispatchPendingErr,
                });
              } else {
                resolve({
                  status: 0,
                  err: this.stringService.dispatchPendingErr,
                });
              }
            } else if (response?.[resultTag] == 1) {
              resolve({
                status: 0,
                err: this.stringService.serviceFailureMsg,
              });
            } else {
              resolve({
                status: 0,
                err: this.stringService.serviceFailureMsg,
              });
            }
          } catch (err) {
            resolve({
              status: 0,
              err: this.stringService.serviceFailureMsg,
            });
          }
        });
    });
  }

  getConsignmentDetailsFromServer(awbNo: any, loginType: any) {
    return new Promise<any>((resolve, reject) => {
      var url = `https://clip.sbilife.co.in/IndiapostApi/api/IndiaPostData/GetData/${awbNo}`;

      this.apiServ.makeGetRequest(url).then((response: any) => {
        try {
          response = JSON.parse(response);
          response = JSON.parse(response);

          try {
            if (
              response !== undefined ||
              (response !== null && response?.trim() !== "")
            ) {
              let trackingList = response;
              if (!Array.isArray(trackingList)) trackingList = [trackingList];
              trackingList = trackingList.reverse();
              var trackingArray = new Array();
              for (var i = 0; i < trackingList.length; i++) {
                trackingArray.push({
                  INVOICENO: trackingList[i].INVOICENO,
                  ARTICLENUMBER: trackingList[i].ARTICLENUMBER,
                  ARTICLETYPE: trackingList[i].ARTICLETYPE,
                  BOOKINGDATE: this.dateMethodsService.dateFormatUsingSlice(
                    trackingList[i].BOOKINGDATE,
                  ),
                  BOOKINGTIME: trackingList[i].BOOKINGTIME,
                  BOOKINGOFFICEFACILITYID:
                    trackingList[i].BOOKINGOFFICEFACILITYID,
                  BOOKINGOFFICENAME: trackingList[i].BOOKINGOFFICENAME,
                  BOOKINGPIN: trackingList[i].BOOKINGPIN,
                  SENDERADDRESSCITY: trackingList[i].SENDERADDRESSCITY,
                  DESTINATIONOFFICEFACILITYID:
                    trackingList[i].DESTINATIONOFFICEFACILITYID,
                  DESTINATIONOFFICENAME: trackingList[i].DESTINATIONOFFICENAME,
                  DESTINATIONPIN: trackingList[i].DESTINATIONPIN,
                  DESTINATIONCITY: trackingList[i].DESTINATIONCITY,
                  DESTINATIONCOUNTRY: trackingList[i].DESTINATIONCOUNTRY,
                  RECEIVERNAME: trackingList[i].RECEIVERNAME,
                  NONDELREASON: trackingList[i].NONDELREASON,
                  LINEITEM: trackingList[i].LINEITEM,
                  WEIGHTVALUE: trackingList[i].WEIGHTVALUE,
                  TARIFF: trackingList[i].TARIFF,
                  CODAMOUNT: trackingList[i].CODAMOUNT,
                  BOOKINGTYPE: trackingList[i].BOOKINGTYPE,
                  CONTRACTNUMBER: trackingList[i].CONTRACTNUMBER,
                  EVENTCODE: trackingList[i].EVENTCODE,
                  EVENTDESCRIPTION: trackingList[i].EVENTDESCRIPTION,
                  EVENTOFFICEFACILTYID: trackingList[i].EVENTOFFICEFACILTYID,
                  EVENTDATE: this.dateMethodsService.dateFormatUsingSlice(
                    trackingList[i].EVENTDATE,
                  ),
                  EVENTTIME: this.dateMethodsService.formatTime(
                    trackingList[i].EVENTTIME,
                  ),
                  EVENTOFFICENAME: trackingList[i].EVENTOFFICENAME,
                });
              }
              resolve(trackingArray);
            } else if (response == 0) {
              resolve(0);
            } else {
              resolve(0);
            }
          } catch (err) {
            resolve(0);
          }
        } catch (error) {
          resolve(0);
        }
      });
    });
  }
}
  

