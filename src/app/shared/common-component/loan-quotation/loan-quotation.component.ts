import { ChangeDetectorRef, Component, EventEmitter, Input, NgZone, OnChanges, OnInit, Output, SimpleChanges, ViewChild, } from "@angular/core";
import { StringConstantService } from "../../app-string/string-constant.service";
import { LoanQuoteService } from "./loan-quote.service";
import { catchError, concat, firstValueFrom, of, toArray } from "rxjs";
import { DisplayPopUpComponent } from "../../global-component/display-pop-up/display-pop-up.component";
import { DateMethodsService } from "../../services/date-methods/date-methods.service";
import { SessionStorageService } from "../../services/web-storage/session-storage.service";
import { PolicyDetailsService } from "../../services/policy-details/policy-details.service";
import { RouteParamsService } from "../../services/route-params/route-params.service";

@Component({
  selector: "shared-loan-quotation",
  templateUrl: "./loan-quotation.component.html",
  styleUrls: ["./loan-quotation.component.scss"],
  standalone: false
})
export class LoanQuotationComponent implements OnInit, OnChanges {
  @Input() proposalNumber: any;
  @Input() proposalDate: any;
  @Input() loginType: any;
  @Input() inputData: any;
  quotationData: any = {
    isQuotationAvailable: false,
    data: [],
  };
  isLoading: boolean = true;

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  policyBasicDetails: any;
  uinno: any;
  productname: any;
  loanData: any;

  constructor(
    private loanQuoteService: LoanQuoteService,
    public stringConstants: StringConstantService,
    public dateMethods: DateMethodsService,
    private sessionStorageService: SessionStorageService,
    private policydetailsevice: PolicyDetailsService,
    private routeparamservice: RouteParamsService

  ) { }

  ngOnInit(): void {
    //  this.callLoanQuotationAPI();
  }



  ngOnChanges(changes: SimpleChanges): void {

    // Run logic when inputData changes
    if (changes['inputData'] && changes['inputData'].currentValue) {

      const newData = changes['inputData'].currentValue;
      console.log("inputData changed:", newData);
      this.loanData=newData;

      // Extract proposalNumber from inputData
      this.proposalNumber = newData.proposalNumber;  // <-- adjust key name
      // this.proposalDate   = newData.proposalDate; 
      this.loginType = newData.loginType;

      // Now call same API
      this.callLoanQuotationAPI();
    }

    // still keep this if you want to handle direct proposalNumber changes
    if (changes['proposalNumber'] &&
      changes['proposalNumber'].currentValue !== changes['proposalNumber'].previousValue) {

      this.callLoanQuotationAPI();
    }
  }

  async callLoanQuotationAPI() {
    this.resetAll();

    console.log("this.proposalNumber, this.loginType", this.proposalNumber, this.loginType);

    try {
      this.isLoading = true;
      const response: any = await this.loanQuoteService
        .getLoanQuotationFromServer(this.proposalNumber, this.loginType);

      this.isLoading = false;
      console.log("res", response);
      if (response != 0 || response != undefined || response != null) {
        if (response.status == 1) {
          this.quotationData = {
            isQuotationAvailable: true,
            data: response.data,
          };
          console.log(this.quotationData.data,"data")

          if (response?.data[0]?.MIR_POL_EXT_ID) {
            let policies = this.sessionStorageService.getUserPolicies();

            policies = policies.filter(
              (p: any) => p.policyNumber == response.data[0].MIR_POL_EXT_ID
            );

            this.policyBasicDetails = policies?.[0];
            this.uinno = this.policyBasicDetails?.policyuin;
            this.productname = this.policyBasicDetails?.productName;

            if (!this.policyBasicDetails) {
              const uin$ = this.policydetailsevice
                .getPolicyUIN(response.data[0].MIR_POL_EXT_ID, this.proposalDate, "")
                .pipe(catchError(() => of(null)));

              const results = await firstValueFrom(
                concat(uin$).pipe(toArray(), catchError(() => of([null])))
              );

              this.uinno = results[0]?.CustDls?.Table?.UIN;
            }
          }



        } else if (response.status == 4) {
          this.displayPopUpComponent.showPopUp(response.data);
        } else {
          this.displayPopUpComponent.showPopUp(response.data);


        }
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringConstants.noRecordFound);
      }




    } catch (err) {
      console.log("ERR", err);
      this.displayPopUpComponent.showPopUp(this.stringConstants.technicalFailureMsg, this.routeparamservice.redirectToPostLoginHome);
    }
  }




  resetAll() {
    this.quotationData = {
      isQuotationAvailable: false,
      data: [],
    };
  }


}
