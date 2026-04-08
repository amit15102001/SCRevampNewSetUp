import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { Router } from "@angular/router";

import { catchError, concat, firstValueFrom, of, toArray } from "rxjs";
import { PolicyDetailsService } from "../../../services/policy-details/policy-details.service";
import { SessionStorageService } from "../../../services/web-storage/session-storage.service";
import { ProductCodeService } from "../../../services/product-code/product-code.service";
import { PolicyDispatchService } from "../policy-dispatch.service";
import { DisplayPopUpComponent } from "../../../global-component/display-pop-up/display-pop-up.component";
import { RouteParamsService } from "../../../services/route-params/route-params.service";

@Component({
  selector: 'proposal-card',
  standalone: false,
  templateUrl: './proposal-card.component.html',
  styleUrl: './proposal-card.component.scss',
})
export class ProposalCardComponent implements OnInit  {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @Input() personalData: any;
  @Input() proposalData: any;
  @Output() onDownloadPolicyDoc = new EventEmitter();
  productCode: string = "";
  uinno: string;
  productName: string;
  consignmentDetails: any = {
    isConsignmentDetailsAvailable: false,
    data: [],
  };
  listPolicyDispatch: any = new Array();
  awbnNo: any;
  showPolicyDisptachDet: boolean =false;

  constructor(
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private productCodeService: ProductCodeService,
    private policydetailsevice: PolicyDetailsService,
    private policyDispatchService: PolicyDispatchService,
    private routeParamsService: RouteParamsService,
  ) {}

  async ngOnInit(): Promise<void> {
    console.log("proposalData", this.proposalData);
    this.productCode = this.productCodeService.getProductCode(
      this.proposalData?.POLICYPROPOSALNUMBER,
    );
    // var productImage = `../images/${product_code}.png`;

    const productDetails = this.sessionStorageService.getProductNameandUIN(
      this.proposalData?.POLICYNUMBER,
    );

    if (productDetails) {
      this.uinno = productDetails.uinno;
      this.productName = productDetails.productname;

      console.log("UIN:", this.uinno);
      console.log("Product Name:", this.productName);
    } else {
      console.log("inputdata", this.personalData);

      const uin$ = this.policydetailsevice
        .getPolicyUIN(
          this.proposalData?.POLICYNUMBER,
          this.personalData.dob,
          "",
        )!
        .pipe(
          catchError((error) => {
            console.error("Error fetching UIN:", error);
            return of(null); // Or a specific error object
          }),
        );

      const results = await firstValueFrom(
        concat(uin$).pipe(
          toArray(),
          catchError((error) => {
            console.error("Error in one of the Observables:", error);
            return of([null, null]); // Or handle as needed
          }),
        ),
      );
      console.log("resilt", results, results[0]?.CustDls?.Table?.UIN);
      this.productName = results[0]?.CustDls?.Table?.PRODUCTNAME;
      this.uinno = results[0]?.CustDls?.Table?.UIN;
    }
  }

  getDisplayStatus(proposalStatus: string) {
    var status = proposalStatus.toUpperCase();
    var undeReviewProposalStatuses = [
      "UNDERWRITING",
      "UNDERWRITTEN",
      "PREPROPOSITION",
      "PRE-PROPOSITION",
      "PROPOSITION",
    ];
    if (undeReviewProposalStatuses.includes(status)) return "Under Review";
    else if (status == "PENDING REQUIREMENTS")
      return "Additional info/ Medicals";
    return proposalStatus;
  }

  isInforceProposal(proposalStatus: string) {
    var status = proposalStatus.toUpperCase();
    return status.toUpperCase() == "INFORCE" ||
      status.toUpperCase() == "IN FORCE"
      ? true
      : false;
  }

  onClickViewDetails() {
    
    this.sessionStorageService.setProposalData(
      this.proposalData,
      this.personalData.loginType,
    );

    const trackingPageRoute =
      this.personalData.loginType == "post"
        ? "/post/proposal-tracking"
        : "/proposal-tracking";
    this.router.navigate([trackingPageRoute]);
  }
  

  redirectToPropDispatchStatus() {
    if (
      this.proposalData?.POLICYNUMBER !== undefined &&
      this.proposalData?.POLICYNUMBER !== null &&
      this.proposalData?.POLICYNUMBER?.trim() !== ""
    ) {
  
      this.getPolicyDispatchDetails();
      this.sessionStorageService.setProposalNoForPolicyDispatch(
        this.proposalData.POLICYPROPOSALNUMBER,
      );
      // const dispatchRoute =
      //   this.personalData.loginType == "post"
      //     ? "/post/policy-dispatch"
      //     : "/pre/policy-dispatch";
      // this.router.navigate([dispatchRoute]);
    } else {
      this.routeParamsService.redirectToHome();
    }
   
   
  }

 

  getPolicyDispatchDetails() {
    this.listPolicyDispatch = [];
    this.consignmentDetails = {
      isConsignmentDetailsAvailable: false,
      data: [],
    };
    this.policyDispatchService
      .getPolicyDispatchDetailsFromServer(
        this.proposalData?.POLICYNUMBER,
        this.personalData.dob,
        this.personalData.loginType,
      )
      .then((response: any) => {
        if (response == -1) {
          this.displayPopUpComponent.showPopUp("Unable to process the request");
          return false;
        } else if (response.status == 1) {
          this.showPolicyDisptachDet=true;
          this.listPolicyDispatch = response.data;
          this.awbnNo = this.listPolicyDispatch?.[0].awbno;
          return true;
        } else {
             this.showPolicyDisptachDet=false;
          this.displayPopUpComponent.showPopUp(response.err);
          return false;
        }
      });
  }

}
