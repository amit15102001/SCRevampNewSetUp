import {
  Component,
  Output,
  EventEmitter,
  Input,
  OnChanges,
  SimpleChanges,
  OnInit,
  ViewChild,
} from "@angular/core";
import { ClaimStatusService } from "./claim-status.service";
import { StringConstantService } from "../../app-string/string-constant.service";
import { DisplayPopUpComponent } from "../../global-component/display-pop-up/display-pop-up.component";
import { ClaimStatusModel } from "./claim-status-model/claim-status-model";
import { RouteParamsService } from "../../services/route-params/route-params.service";

@Component({
  selector: 'shared-claim-status',
  standalone: false,
  templateUrl: './claim-status.component.html',
  styleUrl: './claim-status.component.scss',
})
export class ClaimStatusComponent implements OnChanges, OnInit {
  @Input() inputData: any;
  claimStatusData: ClaimStatusModel[] = [];

  claimStatus = "";
  isClaimStatus = false;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent!: DisplayPopUpComponent;

  constructor(
    private claimStatusServ: ClaimStatusService,
    private stringService: StringConstantService,
    private routeparamservice: RouteParamsService
  ) { }

  ngOnInit() { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['inputData']?.currentValue) {
      this.claimStatusData = []; // 1. reset status
      this.retreiveClaim(); // 2. fetch claim status
    }

    // if (
    //   (this.inputData?.loginType == "post" &&
    //     changes?.["inputData"]?.currentValue?.policyNumber !==
    //     changes?.["inputData"]?.previousValue?.policyNumber) ||
    //   (this.inputData?.loginType == "pre" &&
    //     changes?.["inputData"]?.currentValue?.dob !==
    //     changes?.["inputData"]?.previousValue?.dob)
    // ) {
    //   this.claimStatusData = []; // 1. reset status
    //   this.retreiveClaim(); // 2. fetch claim status
    // }
  }

  retreiveClaim() {
    this.claimStatusServ
      .getClaimStatus(this.inputData)
      .then((claimResult: any) => {
        try {
          if (claimResult != undefined || claimResult != null) {
            if (claimResult == 0) {
              // failure occured
              this.displayPopUpComponent.showPopUp(
                this.stringService.claimTrackerFailure, this.routeparamservice.redirectToPostLoginHome
              );
            } else {
              // success
              var data = claimResult?.NewDataSet?.Table;
              var claimArr = new Array();
              Array.isArray(data) ? (claimArr = data) : claimArr.push(data);

              claimArr.forEach((claimObj: any, index) => {
                this.claimStatusData.push(
                  new ClaimStatusModel(
                    claimObj.POLICY_NUMBER,
                    claimObj.CUSTOMER_NAME,
                    claimObj.STATUS,
                  ),
                );
              });
            }
          } else {
            this.displayPopUpComponent.showPopUp(
              this.stringService.noRecordFound, this.routeparamservice.redirectToPostLoginHome
            );
          }

        } catch (error) {
          this.displayPopUpComponent.showPopUp(
            this.stringService.technicalFailureMsg, this.routeparamservice.redirectToPostLoginHome
          );
        }
      })
      .catch((err) => { });
  }

}
