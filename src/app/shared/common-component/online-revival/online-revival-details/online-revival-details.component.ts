import { HttpClient } from "@angular/common/http";
import { Component, Input, OnInit, SimpleChanges, ViewChild } from "@angular/core";
import { ActivatedRoute, NavigationExtras, Router } from "@angular/router";
import moment from "moment";
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { SessionStorageService } from '../../../services/web-storage/session-storage.service';
import { DateMethodsService } from '../../../services/date-methods/date-methods.service';
import { EncryptionService } from '../../../services/encryption/encryption.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { ProductCodeService } from '../../../services/product-code/product-code.service';
import { DisplayPopUpComponent } from "../../../global-component/display-pop-up/display-pop-up.component";
import { RevivalService } from "../../../services/revival/revival.service";
import { PolicyDetailsService } from "../../../services/policy-details/policy-details.service";
import { catchError, of, firstValueFrom, concat, toArray } from "rxjs";
import { RevivalModel } from "./revival-model/revival-model";
import { RouteParamsService } from "../../../services/route-params/route-params.service";
import { PolicyInputWithDobComponent } from "../../../global-component/policy-input-with-dob/policy-input-with-dob.component";
@Component({
  selector: 'app-online-revival-details',
  standalone: false,
  templateUrl: './online-revival-details.component.html',
  styleUrl: './online-revival-details.component.scss',
})
export class OnlineRevivalDetailsComponent {

  @Input() policyDataSelected: any;
  @Input() loginType: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopupComponent: DisplayPopUpComponent;
  @ViewChild(PolicyInputWithDobComponent)
  PolicyInputWithDob!: PolicyInputWithDobComponent;
  lapsedPolicyList = new Array();
  productList: any;
  policyData: any;
  validProductCode: boolean = false;
  revivalQuatationDetails = new RevivalModel();
  uinno: any;
  revivalDues: any[] = [];
  quotationSchedule: any[] = [];
  moment = moment;
  hidescreenall: boolean = false;
  inputData: any;
  mobileDOB: { mobile: any; dob: any; };
  private payRenewalNavExtras!: NavigationExtras;
  constructor(
    private apiService: ApiServiceService,
    private serviceList: ServiceListService,
    private policyService: ApiServiceService,
    private sessionStorageService: SessionStorageService,
    private router: Router,
    private dateMethodService: DateMethodsService,
    private encryptionService: EncryptionService,
    private errorMsgListService: StringConstantService,
    private route: ActivatedRoute,
    private http: HttpClient,
    private productCodeService: ProductCodeService,
    private revivalService: RevivalService,
    private policydetailsevice: PolicyDetailsService,
    private routerParameterService: RouteParamsService,

  ) {

  }
  ngOnChanges() {

    console.log('this.policyDataSelected', this.policyDataSelected)
    if (this.policyDataSelected) {
      this.onClickRevivalQuotation(
        this.policyDataSelected.policyNumber,
        this.policyDataSelected.status,
        this.policyDataSelected.unpaidPremium
      );
    }
  }


  onClickRevivalQuotation(
    policyNumber: any,
    policyStatus: any,
    fup: any
  ) {

    const diffInDays = Math.abs(this.dateMethodService.getDiffInDays(moment(), fup));

    this.getProductJSONData(policyNumber);

    let customerDetails = this.sessionStorageService.getCustomerDetails();

    console.log(customerDetails, "<---customerDetails--->")

    console.log(diffInDays, "<---diffInDays--->")

    let customerDetailsDOB = this.sessionStorageService.getCustomerDOB();
    this.inputData = this.apiService.sharedinputData?.dob;

    // Priority: session DOB → input DOB
    const rawDob = customerDetailsDOB || this.inputData;

    // Normalize
    const finalDob = this.normalizeDob(rawDob);

    console.log("Raw DOB:", rawDob);
    console.log("Final DOB for API:", finalDob);

    if (!finalDob) {
      this.displayPopupComponent.showPopUp("Invalid Date of Birth");
      return;
    }



    // Use validProductCode condition
    if ((this.validProductCode && diffInDays <= 90) || (!this.validProductCode && diffInDays <= 180)) {
      const limit = this.validProductCode ? 90 : 180;
      sessionStorage.setItem(`isUnder${limit}_${policyNumber}`, "true");

      // this.payRenewalNavExtras = {
      //   state: { policy: policyNumber, isFormOr: false }
      // };
      let queryObj={ policy: policyNumber, isFormOr: false };
      console.log("queryObj",queryObj);
      
       this.payRenewalNavExtras = {
        state: {policyData:queryObj}
      };
      this.router.navigate(
        ["/post/pay-renewal"],
        this.payRenewalNavExtras
      );
      return
    }
    else {

      this.getRevivalQuatation(
        policyNumber,
        policyStatus,
        finalDob,
        "pre"
      );
    }
  }

  getProductJSONData(policyNumber: any) {
    try {
      console.log("[getProductJSONData] Started for policyNumber:", policyNumber);

      // Fetch policy data
      this.policyData = this.sessionStorageService.getUserPolicies()?.find((res: any) => res.policyNumber == policyNumber);

      if (!this.policyData) {
        console.error("No policy found for policyNumber:", policyNumber);
        return;
      }

      console.log("[Policy Data]", this.policyData);

      // Static product JSON
      const res: any = {
        "Product_Code": [
          "1Y-01",
          "2Q-01",
          "45-07",
          "2N-01",
          "2T-01",
          "2Q-02",
          "3F-01",
          "3D-01",
          "3C-01",
          "3K-01",
          "2N-02",
          "45-08",
          "3F-02",
          "3D-02"
        ]
      };

      this.productList = res?.Product_Code || [];

      // Fetch product code
      const productCode = this.productCodeService.getProductCode(policyNumber);
      this.policyData.productCode = productCode;

      // Proceed only for lapse policies
      if (this.policyData?.status.toLowerCase().includes("lapse")) {

        const policyUin = this.policyData.policyuin;
        if (!productCode || !policyUin) {
          console.warn("Missing productCode or policyUin in policyData.");
          return;
        }

        // Extract version from policy UIN
        const versionMatch = policyUin.match(/V(\d+)$/);
        const finalVersionOutput = versionMatch?.[1] ?? null;
        if (!finalVersionOutput) {
          console.warn("Could not extract version from policyUin:", policyUin);
          return;
        }

        // Match with Product list
        const match = this.productList?.find((code: string) => {
          const [codePrefix, codeSuffix] = code.split("-");
          return codePrefix === productCode && parseInt(finalVersionOutput) >= parseInt(codeSuffix);
        });

        if (match) {
          console.log("[MATCH FOUND] Product Code:", match);
          this.validProductCode = true;
        } else {
          console.error("[NO MATCH FOUND] ProductCode:", productCode, "| Version:", finalVersionOutput);
          this.validProductCode = false;
        }
      } else {
        console.log("Policy is not in lapse status, skipping product match check.");
      }

      console.log("[getProductJSONData] Execution completed successfully.");
    } catch (error) {
      console.error("[Error in getProductJSONData]:", error);
    }
  }



  getRevivalQuatation(
    policyNumber: any,
    policyStatus: any,
    dob: any,
    loginType: any,
  ) {
    this.loginType = loginType;

    console.log('dob is', dob)

    this.revivalService
      // 1. Get revival quatation
      .getRevivalQuatationGlobal(policyNumber, dob, loginType)
      .then(async (response: any) => {
        response = response.NewDataSet;
        if (response !== "" && response !== undefined) {
          if (
            response.ErrorCode !== undefined &&
            response.ErrorCode !== null &&
            response.ErrorDescription !== null
          ) {
            this.displayPopupComponent.showPopUp(response.ErrorDescription);
          } else {
            if (
              // 2. Check policy allowed for renewal
              this.revivalService.productsCompulsoryAllowedForRenewal.includes(
                this.productCodeService.getProductCode(policyNumber),
              )
            ) {
              console.log("vbnm");
              
               let queryObj={ policy: policyNumber, isFormOr: false };
      console.log("queryObj",queryObj);
      
       this.payRenewalNavExtras = {
        state: {policyData:queryObj}
      };
      this.router.navigate(
        ["/post/pay-renewal"],
        this.payRenewalNavExtras
      );
      return
              // this.navigateToPayRenewal(policyNumber, dob);   Uncomment later
              // this.router.navigate(["/postLogin/pay-renewal"]);
            } else {
              console.log("AHHHHH", policyNumber, dob);

              const uin$ = this.policydetailsevice
                .getPolicyUIN(policyNumber, dob, "")!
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
              this.uinno = results[0]?.CustDls?.Table?.UIN;
              console.log("response.RevivalQuotation", response.RevivalQuotation);
              this.revivalQuatationDetails = new RevivalModel(
                response.RevivalQuotation.pd_age,
                response.RevivalQuotation.pd_dob,
                response.RevivalQuotation.pd_first_name,
                response.RevivalQuotation.pd_last_name,
                JSON.stringify(response.RevivalQuotation.pd_middle_name) == "{}"
                  ? ""
                  : response.RevivalQuotation.pd_middle_name,
                response.RevivalQuotation.pl_ci_extra,
                response.RevivalQuotation.pl_commencement_date,
                response.RevivalQuotation.pl_emr_extra,
                response.RevivalQuotation.pl_fup_dt,
                response.RevivalQuotation.pl_inst_premium,
                response.RevivalQuotation.pl_mode,
                response.RevivalQuotation.pl_physical_extra,
                response.RevivalQuotation.pl_polno_s,
                response.RevivalQuotation.pl_product_s,
                response.RevivalQuotation.pl_sumnp,
                response.RevivalQuotation.pl_term_n,
                policyStatus,
              );
              this.assignQuatationScheduleDetails(response.QuotationSchedule);
              this.assignRevivalDuesDetails(response.RevivalDues);

            }
          }
        } else {

          this.displayPopupComponent.showPopUp(
            this.errorMsgListService.serviceFailureMsg,
            // this.routerParameterService.redirectToPostLoginHome,
          );
          this.revivalQuatationDetails = new RevivalModel();
        }
      })
      .catch((error) => {

        this.displayPopupComponent.showPopUp(
          this.errorMsgListService.technicalFailureMsg,
          // this.routerParameterService.redirectToPostLoginHome,
        );
        this.revivalQuatationDetails = new RevivalModel();
      });
  }

  assignQuatationScheduleDetails(response: any) {
    if (response != undefined && response != null && response != "") {
      if (!Array.isArray(response)) this.quotationSchedule = [response];
      else this.quotationSchedule = response;
    }
  }

  assignRevivalDuesDetails(response: any) {
    if (response != undefined && response != null && response != "") {
      if (!Array.isArray(response)) this.revivalDues = [response];
      else this.revivalDues = response;
    }
  }
  async onApplyForRevival() {


    if (this.apiService.fromCampaign) {

      const isValid = await this.onClickRevivalQuotationMData();
    if (!isValid) return;

    const navigationExtras: NavigationExtras = {
      state: {
        policyNo: this.revivalQuatationDetails.polno_s,
        selectedPolicy: this.policyDataSelected,
        mobileDOB: this.mobileDOB
      }
    };
      console.log('AAA', this.policyDataSelected)
      this.router.navigate(
        ["/campaign/online-revival-declaration"],
        navigationExtras
      );
    }
     else {
      sessionStorage.setItem(
          "revivalPremPaymentAmt_" + this.revivalQuatationDetails.polno_s,
          this.encryptionService
            .encryptData(this.quotationSchedule[0].net_amount, this.revivalQuatationDetails.polno_s)
            .toString(),
        );
      const navigationExtras: NavigationExtras = {
        state: {
          policyNo: this.revivalQuatationDetails.polno_s,
          selectedPolicy: this.policyDataSelected   // optional
        }
      };
      console.log('AAA', this.policyDataSelected)
      this.router.navigate(
        ['/post/online-revival-declaration'],
        navigationExtras
      );
    }
  }

  resetRevivalData() {
    this.revivalQuatationDetails = new RevivalModel();
    this.quotationSchedule = [];
    this.revivalDues = [];
    this.validProductCode = false;
    this.uinno = null;
  }

  private normalizeDob(dob: string): string | null {
    if (!dob) return null;

    const formats = ["DD-MM-YYYY", "YYYY-MM-DD"];

    const parsed = moment(dob, formats, true);

    return parsed.isValid() ? parsed.format("MM/DD/YYYY") : null;
  }

  async onClickRevivalQuotationMData(): Promise<boolean> {
  try {
    const response: any = await this.apiService.getUserEmail(
      'PolicyData',
      this.policyDataSelected.policyNumber,
      'pre',
      this.policyDataSelected.DOB
    );

    let dob = response?.otherData?.HOLDERPERSONDOB;

    if (dob && dob.trim() !== "") {
      this.mobileDOB = {
        mobile: response.mobile,
        dob: dob,
      };
      return true;
    } else {
      this.displayPopupComponent.showPopUp(
        this.errorMsgListService.checkPolicyNoandDOB
      );
      return false;
    }

  } catch (error) {
    this.displayPopupComponent.showPopUp(
      this.errorMsgListService.technicalFailureMsg
    );
    return false;
  }
}

}
