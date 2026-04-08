import { Component, EventEmitter, HostListener, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { StringConstantService } from '../../app-string/string-constant.service';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { EncryptionService } from '../../services/encryption/encryption.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { AbrRiderDetailsService } from '../abr-rider-details/service/abr-rider-details.service';
import { AbrRiderEligibiltyService } from '../abr-rider-details/service/abr-rider-eligibilty.service';
import { AbrRiderStatusService } from '../abr-rider-details/service/abr-rider-status.service';
import { DoubleActionPopupComponent } from '../double-action-popup/double-action-popup.component';
import { MandateTypesComponent } from '../mandate-types/mandate-types.component';
import { SetAutoDebitService } from '../set-auto-debit-details/set-auto-debit.service';

@Component({
  selector: 'app-mandate-configuration',
  standalone: false,
  templateUrl: './mandate-configuration.component.html',
  styleUrl: './mandate-configuration.component.scss',
})
export class MandateConfigurationComponent {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  @ViewChild(MandateTypesComponent)
  mandateTypesComponent: MandateTypesComponent;
  @Output() refreshParent = new EventEmitter<void>();
  userDetails: any;
  parsed: any;
  private intervalId: any;
  shouldCheckOnFocus = false; // Controls HostListener trigger
  eMandateWindow: Window | null = null; // reference to the opened tab
  @ViewChild(DoubleActionPopupComponent)
  doubleActionPopupComponent: DoubleActionPopupComponent;

  constructor(
    private dateService: DateMethodsService,
    private stringConstant: StringConstantService,
    private router: Router,
    private sessionStorage: SessionStorageService,
    private encryptDecryptionService: EncryptionService,
    private setAutoDebitService: SetAutoDebitService,
    private abrRiderService: AbrRiderDetailsService,
    private abrRiderStatus: AbrRiderStatusService,
    private abrRidereleigibility: AbrRiderEligibiltyService,
    private apiService: ApiServiceService,
  ) { }

  ngOnInit(): void {
    const encrypted = sessionStorage.getItem("payableAmount");

    if (!encrypted) {
      console.warn("payableAmount not found in sessionStorage");
      return;
    }

    try {
      const decrypted =
        this.encryptDecryptionService.decryptUsingAES256(encrypted);
      this.parsed = JSON.parse(decrypted);
      console.log("Decrypted sessionStorage data:", this.parsed);
    } catch (error) {
      console.error("Error decrypting or parsing payableAmount:", error);
    }
  }

  ngOnDestroy(): void {
    // sessionStorage.removeItem('UserLoanDetails'); // manually remove it
    sessionStorage.removeItem("payableAmount");
  }

  onClickSubmit() {
    // let policyData = JSON.parse(
    //   this.sessionStorage.getItemFromSessionStorage("abrData")!,
    // );
    this.abrRiderService
      .getlinkABR(
        this.parsed.policyNumber,
        this.parsed.policyDetails.dob ||
        this.parsed.policyDetails.HOLDERPERSONDOB,
        this.parsed.premiumAmountPayale,
      )
      .then((res) => {
        this.apiService.callServiceHits(
          "deactivateMandateSmsSuccess",
          this.parsed.proposalNumber,
          this.parsed.policyNumber,
        );
      })
      .catch((err) => {
        this.apiService.callServiceHits(
          "deactivateMandateSmsFail",
          this.parsed.proposalNumber,
          this.parsed.policyNumber,
        );
      });
    console.log(this.mandateTypesComponent);
    if (this.mandateTypesComponent.mandateType == "nach") {
      // proceed to validate (nach)bank account mandate
      const validationData: any =
        this.mandateTypesComponent.validateNachDetails();
      if (validationData.isValid) {
        // validate nach(bank account) form
        this.submitEmandateENACHRequest(); // validation successful, proceed to submit
        this.shouldCheckOnFocus = true;
      } else {
        // proceed to submit bsnk account mandate
        this.displayPopUpComponent.showPopUp(validationData.err);
      }
    } else {
      const validationData = this.mandateTypesComponent.validateTNCDetails();
      if (validationData.isValid) {
        this.submitEmandateCCUPIRequest(); // validation successful, proceed to submit
        this.shouldCheckOnFocus = true;
      } else {
        // proceed to submit card/upi mandate
        this.displayPopUpComponent.showPopUp(validationData.err);
      }
    }
  }

  // submit nach(bank account) mandate request
  submitEmandateENACHRequest() {
    let amt = parseInt(this.parsed.premiumAmountPayale);
    console.log(this.parsed.policyDetails.policyType);
    if (this.parsed.policyDetails.policyType.toLowerCase() == "traditional") {
      amt = (parseInt(this.parsed.policyDetails.instantPremium) * 120) / 100;
    }
    var temp: any = this.parsed.policyDetails.DOC;
    temp = temp.split("-");

    var doc = new Date(`${temp[2]}-${temp[1]}-${temp[0]}`);
    var premiumEndDate: any = new Date(
      doc.setFullYear(
        Number(doc.getFullYear()) +
        Number(this.parsed.policyDetails.premiumTerm),
      ),
    );
    premiumEndDate = `${premiumEndDate.getDate()}-${premiumEndDate.getMonth() + 1
      }-${premiumEndDate.getFullYear()}`;

    const params: any = {
      policyNO: this.parsed.policyNumber,
      proposalNo: this.parsed.proposalNumber,
      bankAccNo: this.mandateTypesComponent.bankAccountNumber,
      accType: "SB",
      IFSCCode: this.mandateTypesComponent.ifscCode,
      installmentPrem: Math.floor(amt),
      mandateAmount: Math.floor(amt),
      appCode: "CSS",
      userName: this.parsed.policyDetails.LIFEASSUREDNAME,
      policyHolderName: this.parsed.policyDetails.POLICYHOLDER,
      doc: this.dateService.getTodayInDDMMYYYY1(),
      ppt: this.parsed.pptEndDate,
    };

    // let finalUrl = `${this.stringConstant.emandateCRequest}?AppName=Smartcare&EmandateType=renewal&PolicyNo=${this.parsed?.policyNumber}&paymentMethod=emandate`;
    // window.open(finalUrl, "_blank");

    let finalUrl = this.stringConstant.emandateRequest;
    for (const key in params) {
      const encrypatedData = params[key];
      finalUrl = finalUrl + encrypatedData + "|";
    }

    if (this.mandateTypesComponent.bankBranchDetails.isIFSCValid) {
      // window.location.href = finalUrl;
      this.eMandateWindow = window.open(finalUrl, "_blank");
    } else {
      this.displayPopUpComponent.showPopUp(this.stringConstant.inValidIFSCMsg);
    }
  }

  // submit card/upi mandate request
  submitEmandateCCUPIRequest() {
    const encryptedRiderDetails = sessionStorage.getItem("payableAmount");
    console.log("this.parsed", this.parsed, encryptedRiderDetails);

    let dob = this.dateService.convertDate(
      this.parsed?.policyDetails?.HOLDERPERSONDOB,
    );
    //TODO:Change to ecrypted URL params
    let finalUrl = "";
    if (encryptedRiderDetails && this.parsed.premiumAmountPayale) {
      finalUrl =
        this.stringConstant.emandateCRequest +
        this.parsed.policyNumber +
        "|" +
        dob +
        "|" +
        this.parsed?.premiumAmountPayale;
    } else {
      finalUrl =
        this.stringConstant.emandateCRequest +
        this.parsed.policyNumber +
        "|" +
        dob;
    }
    if (this.mandateTypesComponent.mandateType == "aadhar")
      finalUrl =
        this.stringConstant.emandateUsingAadhar + this.parsed?.proposalNumber;
    this.eMandateWindow = window.open(finalUrl, "_blank");

    // let finalUrl;
    // if (this.mandateTypesComponent.mandateType == "aadhar") {
    //   finalUrl =
    //     this.stringConstant.emandateUsingAadhar + this.parsed?.proposalNumber;
    // } else {
    //   let mandateType =
    //     this.mandateTypesComponent.mandateType == "card" ? "card" : "upi";
    //   finalUrl = `${this.stringConstant.emandateCRequest}?AppName=Smartcare&EmandateType=renewal&PolicyNo=${this.parsed.policyNumber}&paymentMethod=${mandateType}`;
    // }

    // window.open(finalUrl, "_blank");
  }

  redirectToABrHome() {
    this.router.navigate(["post/abr-rider-tracker"], {
      queryParams: { policy: this.parsed.policyNumber },
    });
  }
  private pollingStopped = false;
  async startPolling() {
    // this.intervalId = setInterval(async () => {
    if (this.pollingStopped) {
      console.log("Polling already stopped — skipping execution");
      return;
    }
    try {
      // as per live
      // const isPresent =
      //   await this.setAutoDebitService.getIsAlreadyEmandatePresent(
      //     this.parsed.policyNumber,
      //     this.parsed.loginType,
      //   );
      const isPresent =
        await this.setAutoDebitService.getIsAlreadyEmandatePresent(
          this.parsed.policyNumber,
          this.parsed.loginType,
        );

      console.log("Polling response:", isPresent);
      // const getAbr = await this.abrRiderStatus.getABRData(this.parsed.policyNumber).toPromise();
      if (isPresent === true) {
        console.log(" eMandate is present! Stopping polling.");
        const resofgetMandateAmt: any =
          await this.abrRiderService.getMandateAmt(this.parsed.policyNumber);
        let newMandateAmount = 0;
        if (resofgetMandateAmt) {
          const tableData = Array.isArray(resofgetMandateAmt)
            ? resofgetMandateAmt[0]
            : resofgetMandateAmt;
          newMandateAmount = tableData?.TMD_MANDATE_PREM_AMOUNT ?? 0; // safe default
        }

        const getAbrData: any = await this.abrRiderStatus
          .getABRData(this.parsed.proposalNumber)
          .toPromise();
        // const tables = getAbrData?.NewDataSet?.Table || [];
        const getAbrDatatablesData = getAbrData?.NewDataSet?.Table;
        const tables = Array.isArray(getAbrDatatablesData)
          ? getAbrDatatablesData
          : getAbrDatatablesData
            ? [getAbrDatatablesData]
            : [];

        // Filter out those where ACTIVE_FLAG !== 'Y'
        const activeTables = tables.filter(
          (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != "Y",
        );
        const isPremiumPaid =
          activeTables[0]?.PREMIUM_RECEIVED == "Y" ? "Y" : "N";
        const getExistMaxmandateAmount =
          activeTables[0]?.MAXIMUM_MANDATE_AMOUNT;
        if (getExistMaxmandateAmount >= newMandateAmount) {
          this.pollingStopped = true;
          return;
        }
        if (Number(getExistMaxmandateAmount) <= Number(newMandateAmount)) {
          const flagStatus =
            await this.abrRiderService.UpdateAbrStatusforProcessFlag(
              this.parsed?.proposalNumber,
              "Accepted",
              isPremiumPaid,
              "Accepted",
              "Y",
              "N",
            );
        }

        await this.abrRiderService.uploadPDFABR();

        const getAbr: any = await this.abrRiderStatus
          .getABRData(this.parsed.proposalNumber)
          .toPromise();
        // console.log(getAbr?.NewDataSet?.Table?.IS_NEW_MANDATE == "Y");
        // const getAbrtables = getAbr?.NewDataSet?.Table || [];
        const tablesData = getAbr?.NewDataSet?.Table;
        const getAbrtables = Array.isArray(tablesData)
          ? tablesData
          : tablesData
            ? [tablesData]
            : [];

        // Filter out those where ACTIVE_FLAG !== 'Y'
        const getAbractiveTables = getAbrtables.filter(
          (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != "Y",
        );
        console.log(getAbractiveTables[0]);
        // Determine message using ternary logic
        const message =
          getAbractiveTables[0]?.IS_EXISTING_MANDATE === "Y"
            ? "Thank You, Your Mandate has been modified."
            : "Thank You, Your Mandate has been activated.";
        const isNstpCheck = getAbractiveTables[0]?.RIDER_STP_NSTP_FLAG;
        const PaymentStatus = getAbractiveTables[0]?.REMARKS;
        console.log(getAbractiveTables);
        ///active flag chnaged to N
        await this.abrRiderService.updtABRPropstatus(
          this.parsed?.proposalNumber,
          "N",
        );
        if (getAbractiveTables[0]?.IS_NEW_MANDATE == "Y") {
          await this.apiService.callServiceHits(
            `${getAbractiveTables[0]?.IS_EXISTING_MANDATE === "Y" ? "ABRMandateModified" : "ABRMandateActivated"}`,
            isNstpCheck,
            this.parsed.policyNumber,
          );
          this.displayPopUpComponent.showPopUp(
            message,
            this.redirectToABrHome.bind(this),
          );

          // clearInterval(this.intervalId);
          this.refreshParent.emit();
          this.pollingStopped = true; //Stop polling permanently after success
        } else {
          await this.apiService.callServiceHits(
            "Fail",
            isNstpCheck,
            this.parsed.policyNumber,
          );
          this.pollingStopped = true; //stop polling if failed
          if (
            isNstpCheck != "N" &&
            PaymentStatus != "Accepted- Payment Received- Realisation Awaited"
          ) {
            // await this.abrRidereleigibility.updtABRPropstatus_sc(
            //   this.parsed.proposalNumber
            // );
          }
          // this.redirectHomePage();
        }

        // You can now proceed with the next step
      } else {
        // console.log("your process onging ...waiting")
        // const getAbrData: any = await this.abrRiderStatus.getABRData(this.parsed.proposalNumber).toPromise();
        // // const tables = getAbrData?.NewDataSet?.Table || [];
        // const getAbrDatatablesData = getAbrData?.NewDataSet?.Table;
        // const tables = Array.isArray(getAbrDatatablesData) ? getAbrDatatablesData : getAbrDatatablesData ? [getAbrDatatablesData] : [];
        // // Filter out those where ACTIVE_FLAG !== 'Y'
        // const activeTables = tables.filter(
        //   (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != 'Y'
        // );
        // if (activeTables[0]?.RIDER_STP_NSTP_FLAG != "N") {
        //   // await this.abrRidereleigibility.updtABRPropstatus_sc(this.parsed.proposalNumber);
        //   return;
        // }
      }
    } catch (error) {
      console.error("Error during polling:", error);
    }
    // }, 5000); // 5 seconds
  }
  @HostListener("window:focus", [])
  async onWindowFocus() {
    if (!this.shouldCheckOnFocus) return;
    this.shouldCheckOnFocus = false; // run only once
    await this.startPolling();
    const getAbr: any = await this.abrRiderStatus
      .getABRData(this.parsed.proposalNumber)
      .toPromise();
    // const tables = getAbr?.NewDataSet?.Table || [];
    const tablesData = getAbr?.NewDataSet?.Table;
    const tables = Array.isArray(tablesData)
      ? tablesData
      : tablesData
        ? [tablesData]
        : [];

    // Filter out those where ACTIVE_FLAG !== 'Y'
    const activeTables = tables.filter(
      (t: any) => !t.ACTIVE_FLAG || t.ACTIVE_FLAG[0] != "Y",
    );
    const isModified = activeTables[0]?.IS_NEW_MANDATE === "Y";

    if (isModified) {
      console.log("Mandate already modified — no need to show popup");
      //await this.startPolling(); // run normal logic
      this.eMandateWindow?.close();
      return;
    }

    if (this.eMandateWindow && !this.eMandateWindow.closed) {
      this.doubleActionPopupComponent.popUpMsgg =
        "Do you want to close the eMandate tab and continue?";
      this.doubleActionPopupComponent.action1 = "Try again";
      this.doubleActionPopupComponent.action2 = "Cancel";
      this.doubleActionPopupComponent.show = true;
      this.eMandateWindow.close();
      console.log("eMandate tab closed automatically");
    }
  }

  async redirectHomePage() {
    const getAbr: any = await this.abrRiderStatus
      .getABRData(this.parsed.proposalNumber)
      .toPromise();
    const tablesData = getAbr?.NewDataSet?.Table;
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
    const PaymentStatus = activeTables[0]?.REMARKS;

    await this.apiService.callServiceHits(
      "UserCanceledAbrMandate",
      this.parsed.proposalNumber,
      this.parsed.policyNumber,
    );
    console.log(checkNstpFlag, PaymentStatus);
    if (
      checkNstpFlag != "N" &&
      PaymentStatus != "Accepted- Payment Received- Realisation Awaited"
    ) {
      console.log("i m in ");
      // await this.abrRidereleigibility.updtABRPropstatus_sc(
      //   this.parsed.proposalNumber
      // );
    }

    this.router.navigate(["/post"]);
  }
}
