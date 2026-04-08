import { Component, OnInit, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { ValidationService } from '../../../shared/services/validation-Service/validation.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { SessionStorageService } from '../../../shared/services/web-storage/session-storage.service';
import { BasePostComponent } from '../../../post/pages/base-post/base-post.component';
import { Location } from "@angular/common";
import { ServiceRequestModel } from './service-request-model/service-request-model';
import { ServiceRequestService } from './service-request.service';

@Component({
  selector: 'app-service-request',
  standalone: false,
  templateUrl: './service-request.component.html',
  styleUrl: './service-request.component.scss',
})
export class ServiceRequestComponent extends BasePostComponent
  implements OnInit {
  pageName = "SR Status";
  srNumber = "";
  srData: ServiceRequestModel = new ServiceRequestModel();

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  constructor(
    public validationService: ValidationService,
    private stringsService: StringConstantService,
    private srService: ServiceRequestService,
    private location: Location,
    private sessionStorageService: SessionStorageService
  ) {
    super();
  }

  override ngOnInit(): void {
    // const state: any = this.location.getState();
    // this.srNumber = state?.srNo;
    // if (this.srNumber != undefined) {
    //   this.onClickGetStatus(this.srNumber);
    // }
  }
  onSrInput(event: any) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, '').slice(0, 8);
    this.srNumber = input.value;
  }
  onClickGetStatus(SRNumber: any) {
    console.log(SRNumber, "Srno.....");
    // validate input - sr should be alphanumeric
    if (
      SRNumber == "" ||
      !this.validationService.alphanumericValidation(SRNumber)
    ) {
      setTimeout(() => {
        this.displayPopUpComponent.showPopUp(this.stringsService.inCorrectSRN);
      }, 1000);
      return;
    }
    this.srData = new ServiceRequestModel(); // clear previous data
    this.getSRstatus_sc(SRNumber.trim()); // fetch SRbdata
  }

  //---------------------------Api call----------------------------//
  async getSRstatus_sc(SRNumber: any) {
    this.srService
      .getSRStatus(SRNumber, this.loginType)
      .then((srResponse: any) => {
        console.log(srResponse, "srRespnse;");
        try {
          if (srResponse == 0) {
            // failure
            this.displayPopUpComponent.showPopUp(
              this.stringsService.serviceFailureMsg
            );
          } else {
            // success
            let srStatusData = srResponse?.NewDataSet?.QueryResults;
            let strPolicy = this.sessionStorageService.getUserPolicies();

            strPolicy = strPolicy.filter((policy: any) => policy.policyNumber == srStatusData.RELATEDTONAME);
            console.log("strPolicystrPolicy", strPolicy)
            // if (strPolicy.length != 0) {
            //   this.srData = new ServiceRequestModel(
            //     true,
            //     SRNumber,
            //     srStatusData.RELATEDTONAME,
            //     srStatusData.STATUSCODE,
            //     srStatusData.SUBJECT,
            //     srStatusData.CREATEDON,
            //     srStatusData.CLOSEDATE,
            //     srStatusData.RELATEDTOID,
            //     srStatusData.RELATEDTOTYPEID,
            //     srStatusData.STATUSCODEID,
            //     srStatusData.ROWNUMBER,
            //     srStatusData.Key

            //   );
            if (strPolicy.length != 0) {

              let mappedStatus = "";

              if (
                srStatusData.STATUSCODE == "Invalid" ||
                srStatusData.STATUSCODE == "Request Rejected"
              ) {
                mappedStatus = "Rejected";
              }
              else if (
                srStatusData.STATUSCODE == "Resolved" ||
                srStatusData.STATUSCODE == "Request Process" ||
                srStatusData.STATUSCODE == "Request Processed" ||
                srStatusData.STATUSCODE == "Closed"
              ) {
                mappedStatus = "Processed";
              }
              else if (srStatusData.STATUSCODE == "Requirement Raised - External") {
                mappedStatus = "Requirement Raised";
              }
              else {
                mappedStatus = "In Process";
              }

              this.srData = new ServiceRequestModel(
                true,
                SRNumber,
                srStatusData.RELATEDTONAME,
                mappedStatus,   // <-- mapped status used here
                srStatusData.SUBJECT,
                srStatusData.CREATEDON,
                srStatusData.CLOSEDATE,
                srStatusData.RELATEDTOID,
                srStatusData.RELATEDTOTYPEID,
                srStatusData.STATUSCODEID,
                srStatusData.ROWNUMBER,
                srStatusData.Key
              );

            } else {
              this.displayPopUpComponent.showPopUp("No Data Found");
            }


          }
        } catch (error) {
          // code crashed
          this.displayPopUpComponent.showPopUp(
            "No Data Found"
            // this.stringsService.serviceFailureMsg
          );
        }
      });
  }
}