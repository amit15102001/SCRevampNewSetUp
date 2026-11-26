import { Component, OnInit, ViewChild } from '@angular/core';


import { Router } from '@angular/router';
import { NomineeAppointeeModel } from './nominee-appointee-model/nominee-appointee-model';
import { NomineeServiceService } from './nominee-service.service';
import { DateMethodsService } from '../../../../shared/services/date-methods/date-methods.service';
import { RouteParamsService } from '../../../../shared/services/route-params/route-params.service';
import { DisplayPopUpComponent } from '../../../../shared/global-component/display-pop-up/display-pop-up.component';
import { BasePostComponent } from '../../base-post/base-post.component';


@Component({
  selector: 'app-nominee-details',
  standalone: false,
  templateUrl: './nominee-details.component.html',
  styleUrl: './nominee-details.component.scss',
})
export class NomineeDetailsComponent extends BasePostComponent implements OnInit {

    @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;
  selectedPolicy: any;
  policyNumber: any;
  inputData: any;
  policyWiseNomineeAppointees: any = {};
  policyDetails: any;
  constructor(
    private nomineeService: NomineeServiceService,
    private dateMethodsService: DateMethodsService,
    private routeParamsService: RouteParamsService,
    private route: Router,
  ) {
    super();
  }
  onPolicySelect(policy: any) {
    console.log(policy);

    console.log(this.policyNumber)
    this.selectedPolicy = policy.policyNumber;
    this.policyNumber = policy.policyNumber;
    console.log(this.policyNumber)
    this.inputData = {
      proposalNumber: policy.policyProposalNumber,
      policyNumber: this.policyNumber,
      loginType: "post",
    }
      this.getNomineeAppointeeData();
  }   
   override ngOnInit(): void {
    console.log(this.loginType)
    this.loginType = this.loginType
      this.routeParamsService.getPolicyNumFromURL("policy").then((response) => {
        console.log(response)
        if (response != "" && response != undefined && response !== null) {
          this.policyNumber =response;
          // this.policyDropDownComponent.policyNumberSelectId = response; // policy number found in query params
        }
      });
      this.getNomineeAppointeeData();
    }

    getNomineeAppointeeData() {
      debugger
      this.nomineeService.getNomineeAppointeeDetails(this.loginType)
        .then((nomineeResponse: any) => {
          nomineeResponse = nomineeResponse?.NewDataSet?.Table;
          try {
            var policyNumOfNomineesAppointees: any = {};
            if (!Array.isArray(nomineeResponse))
              nomineeResponse = [nomineeResponse];
            for (var i = 0; i < nomineeResponse.length; i++) {
              const record: any = nomineeResponse[i];
              const type = record?.TYPE;
              var POLICYNUMBER;
              POLICYNUMBER = record?.POLICYNUMBER;
              if (POLICYNUMBER == undefined) {
                POLICYNUMBER = "";
              }
              var policyData = policyNumOfNomineesAppointees[POLICYNUMBER];
              if (
                policyData == undefined ||
                policyData == null ||
                policyData == ""
              ) {
                policyNumOfNomineesAppointees[POLICYNUMBER] = {
                  nominees: [],
                  appointees: [],
                };
              }
              if (type == "Nominee") {
                let nomineesOfThisPolicy =
                  policyNumOfNomineesAppointees[POLICYNUMBER]?.nominees;
                if (!Array.isArray(nomineesOfThisPolicy)) {
                  nomineesOfThisPolicy = new Array();
                  policyNumOfNomineesAppointees[POLICYNUMBER] = new Array();
                }
                var nomineesRecord = new NomineeAppointeeModel(
                  record.ADDRESS,
                  record.DOB,
                  record.MOBILE_NUMBER,
                  record.NOMINEE_APPOINTEE_NAME,
                  record.RELATIONSHIP,
                  record.SHAREPERCENT,
                  record.EMAILID,
                  this.dateMethodsService,
                );
                nomineesOfThisPolicy.push(nomineesRecord);
                policyNumOfNomineesAppointees[POLICYNUMBER].nominees = nomineesOfThisPolicy;
              } else {
                var appointeesRecord = new NomineeAppointeeModel(
                  "",
                  "",
                  record.MOBILE_NUMBER,
                  record.NOMINEE_APPOINTEE_NAME,
                  record.RELATIONSHIP,
                  "",
                  record.EMAILID,
                  "",
                );
                let appointeesOfThisPolicy = policyNumOfNomineesAppointees[POLICYNUMBER]?.appointees;
                if (!Array.isArray(appointeesOfThisPolicy)) {
                  appointeesOfThisPolicy = new Array();
                  policyNumOfNomineesAppointees[POLICYNUMBER] = new Array();
                }
                appointeesOfThisPolicy.push(appointeesRecord);
                policyNumOfNomineesAppointees[POLICYNUMBER].appointees = appointeesOfThisPolicy;
              }
            }
            debugger

            this.policyWiseNomineeAppointees = policyNumOfNomineesAppointees;
                        console.log(policyNumOfNomineesAppointees,"policyWiseNomineeAppointees",   this.policyWiseNomineeAppointees )

          } catch (err) {
            console.log(err);
          }
        });
    }

    nextAction(){
      this.route.navigate(["/post"]);
    }
  }

