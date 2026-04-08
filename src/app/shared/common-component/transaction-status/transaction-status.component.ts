import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { RevivalService } from '../../services/revival/revival.service';
import { ValidationService } from '../../services/validation-Service/validation.service';
import { AbrRiderDetailsService } from '../abr-rider-details/service/abr-rider-details.service';
import { AbrRiderStatusService } from '../abr-rider-details/service/abr-rider-status.service';
import { DocumentListService } from '../documents-list/document-list.service';
import { AbrRiderEligibiltyService } from '../abr-rider-details/service/abr-rider-eligibilty.service';

@Component({
  selector: 'shared-transaction-status',
  standalone: false,
  templateUrl: './transaction-status.component.html',
  styleUrl: './transaction-status.component.scss',
})
export class TransactionStatusComponent {
  constructor(
    private router: Router,
    public validationService: ValidationService,
    private revivalService: RevivalService,
    private documentService: DocumentListService,
    private encryptDecryptService: EncryptionService,
    private abrRidereleigibility: AbrRiderEligibiltyService,
    private abrRiderStatusService: AbrRiderStatusService,
    private abrRiderService: AbrRiderDetailsService,
  ) {}
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  userDetails: any;
  RiderDetails: any;
  requireMentType: "loan" | "rider" = "loan"; // default
  TXN_STATUS: string = "";
  TXN_ID: string = "";
  paymentStatusSucess: boolean = false;
  paymentStatusfailed: boolean = false;
  parsed: any;
    isMandate: boolean = false;

  ngOnInit(): void {
    // const route = sessionStorage.getItem("sessionID")
    //   ? "/z/transaction-status"
    //   : "/pre/transaction-status";
    // this.router.navigate([route], { replaceUrl: true });
    // console.log(route);
    this.userDetails = sessionStorage.getItem("UserLoanDetails");
    this.RiderDetails = sessionStorage.getItem("payableAmount");
    this.RiderDetails = this.encryptDecryptService.decryptUsingAES256(
      this.RiderDetails,
    );
    // if (route == "/post/transaction-status" && this.userDetails) {
    //   return;
    // } else if (this.userDetails) {
    //   sessionStorage.removeItem("UserLoanDetails"); // Clear it after first use
    //   this.parsed = JSON.parse(this.userDetails);
    //   console.log("Session data:", this.parsed);
    //   this.openAndCheckWindow();
    // }

    if (this.userDetails) {
      this.requireMentType = "loan";
      sessionStorage.removeItem("UserLoanDetails"); // Clear it after first use
      this.parsed = JSON.parse(this.userDetails);
      this.openAndCheckWindow();
    } else {
      this.requireMentType = "rider";
      // sessionStorage.removeItem('payableAmount'); // Clear it after first use
      this.parsed = JSON.parse(this.RiderDetails);
      console.log(this.parsed);
      this.openAndCheckWindow();
    }
  }

  openAndCheckWindow() {
    console.log(
      this.parsed.policyNumber,
      moment(this.parsed.dob).format("DD-MMM-YYYY"),
      this.parsed.loginType
    );
    this.revivalService
      .getRPPaymentStatusGlobal(
        this.parsed.policyNumber,
        moment(this.requireMentType == "rider" ? this.parsed?.policyDetails?.HOLDERPERSONDOB : this.parsed.dob).format("DD-MMM-YYYY"),
        this.parsed.loginType
      )
      .then(async (data: any) => {
        try {
          this.TXN_STATUS =
            data.PolicyData?.Table !== undefined
              ? data.PolicyData.Table.TXN_STATUS
              : "";

          if (this.TXN_STATUS === "Success") {
            // this.paymentStatusSucess = true;
            this.TXN_ID =
              data.PolicyData?.Table !== undefined
                ? data.PolicyData.Table.TXN_REF_NO
                : "";
            const TXNDate = new Date(data.PolicyData?.Table.TXN_TIME);
            const userClickTime = new Date(this.parsed.userClickTime);
            console.log(TXNDate, userClickTime);
            if (userClickTime > TXNDate) {
              const abrdata: any = await this.abrRiderStatusService
                .getABRData(this.parsed.proposalNumber)
                .toPromise();
              const tablesData = abrdata?.NewDataSet?.Table;
              const tables = Array.isArray(tablesData)
                ? tablesData
                : tablesData
                  ? [tablesData]
                  : [];

              // Filter out those where ACTIVE_FLAG !== 'Y'
              const activeTables = tables.filter(
                (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != "Y",
              );
              const checkNstpFlag = activeTables[0]?.RIDER_STP_NSTP_FLAG;

              this.paymentStatusfailed = true;
               if (checkNstpFlag != "N") {
                // await this.abrRidereleigibility.updtABRPropstatus_sc(this.parsed.proposalNumber);
                return;
              }
              this.abrRiderService.UpdateAbrStatusforProcessFlag(
                this.parsed?.proposalNumber,
                "Accepted- Awaiting Premium payment",
                "N",
                "Accepted- Awaiting Premium payment",
                "N",
                "M",
              );
            } else {
              this.paymentStatusSucess = true;
               await this.abrRiderService.uploadPDFABR();
              ///active flag chnaged to N
              await this.abrRiderService.updtABRPropstatus(
                this.parsed?.proposalNumber,
                "N",
              );
              this.abrRiderService.UpdateAbrStatusforProcessFlag(
                this.parsed?.proposalNumber,
                "Accepted- Payment Received- Realisation Awaited",
                "Y",
                "Accepted- Payment Received- Realisation Awaited",
                "N",
                "N",
              );
              this.isMandate = true;
            }
          } else {
            this.paymentStatusfailed = true;
            // this.location.back();
            const abrdata: any = await this.abrRiderStatusService
              .getABRData(this.parsed.proposalNumber)
              .toPromise();
            const tablesData = abrdata?.NewDataSet?.Table;
            const tables = Array.isArray(tablesData)
              ? tablesData
              : tablesData
                ? [tablesData]
                : [];

            // Filter out those where ACTIVE_FLAG !== 'Y'
            const activeTables = tables.filter(
              (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != "Y",
            );
            const checkNstpFlag = activeTables[0]?.RIDER_STP_NSTP_FLAG;
            if (checkNstpFlag != "N") {
              // await this.abrRidereleigibility.updtABRPropstatus_sc(this.parsed.proposalNumber);
              return;
            }
            this.abrRiderService.UpdateAbrStatusforProcessFlag(
              this.parsed?.proposalNumber,
              "Accepted- Awaiting Premium payment",
              "N",
              "Accepted- Awaiting Premium payment",
              "N",
              "M",
            );
          }
        } catch (e) {
          console.error("Error in processing payment status: ", e);
        }
      })
      .catch((err) => {
        console.error("Error fetching payment status:", err);
      });
  }
  onClickViewReceipt() {
    this.revivalService
      .getRPPaymentStatusGlobal(
        this.parsed.policyNumber,
        moment(this.parsed.dob).format("DD-MMM-YYYY"),
        this.parsed.loginType
      )
      .then((data: any) => {
        try {
          this.TXN_STATUS =
            data.PolicyData?.Table !== undefined
              ? data.PolicyData.Table.TXN_STATUS
              : "";

          if (
            this.TXN_STATUS == "Success" ||
            this.TXN_STATUS.includes("Success")
          ) {
            this.documentService
              .getLoanRPreceipt_newscrpre_updt(
                this.parsed.policyNumber,
                moment(this.parsed.dob).format("MM/DD/YYYY"),
                this.parsed.LoanDate,
                "pre"
              )
              .then((data: any) => {
                window.open(data, "_blank");
                // this.initializeFeedback();
              })
              .catch((error: any) => {
                this.displayPopUpComponent.showPopUp(error);
              });
          } else {
            this.displayPopUpComponent.showPopUp(
              "Your Payment is Unsuccessful."
            );
          }
        } catch (e) {
          this.displayPopUpComponent.showPopUp("Your Payment is Unsuccessful.");
        }
      });
  }

  RetryPayment() {
    // this.router.navigate(["/pre/online-loan-repayment"]);
  }
}
