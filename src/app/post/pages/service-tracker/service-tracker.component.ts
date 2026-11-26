import { Component, Input, ViewChild } from '@angular/core';
import { DisplayPopUpComponent } from '../../../shared/global-component/display-pop-up/display-pop-up.component';
import { DateMethodsService } from '../../../shared/services/date-methods/date-methods.service';
import { PolicyService } from '../../../shared/services/user-policies/policy.service';
import { StringConstantService } from '../../../shared/app-string/string-constant.service';
import { TransactionsService } from '../../../shared/services/transactions/transactions.service';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';
import { AbstractControl, FormControl, FormGroup } from '@angular/forms';
import moment from 'moment';

@Component({
  selector: 'app-service-tracker',
  standalone: false,
  templateUrl: './service-tracker.component.html',
  styleUrl: './service-tracker.component.scss',
})
export class ServiceTrackerComponent {
  showpolicynumber: boolean = true;
  showsrnumber: boolean = false;
  yesterday: any = "";
  @Input() campaign: boolean;
  validationErr: any = "";
  showTable: boolean = false;
  policyNumber: any;
  fromDate: any;
  toDate: any;
  doc: any;
  formatedoc: any;
  isDataNotFound: boolean = false;
  data: any[] = [];
  searchText: string;
  isMobile: any;
  filteredData: any = [];
  selectedOpt: any = "policyNo";
  policyCard: boolean = true;
  srNoCard: boolean = false;
  pageName: string = "";
  policies: any;
  selectedPolicy: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopupComponent: DisplayPopUpComponent;
  pageSize = 5; // Number of rows per page
  currentPage = 1; // Current page index
  maxPage: any;
  sr_status: any;
  FormattedCreatedDate: any;
  FormattedLastUpdatedDate: any;
  totalItems: number;
  policydata: any[] = [];

  constructor(
    private policyService: PolicyService,
    private dateService: DateMethodsService,
    private stringsService: StringConstantService,
    private transactionService: TransactionsService,
    public deviceVerificationService: DeviceVerificationService
  ) {
    this.setYesterDay();
  }

  isObject(value: any): boolean {
    return value && typeof value === "object" && !Array.isArray(value);
  }

  myTransactionForm = new FormGroup({
    FromDate: new FormControl(),
    ToDate: new FormControl(),
  });
  ngOnInit() {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == "mobile" ? true : false;
    this.dateFormat();
    this.getPoliciesNew();
  }

  showPolicy() {
    this.showpolicynumber = true;
    this.showsrnumber = false;
  }

  showSR() {
    this.showpolicynumber = false;
    this.showsrnumber = true;
  }
  getPoliciesNew() {
    this.policyService.getAllPolicies(this.pageName, "post")
      .then((policies: any) => {
        this.policies = policies;
        this.doc = this.policies[0].dateOfCommencement
        this.formatedoc = moment(this.doc).format("DD/MM/YYYY")
        this.onSelectOfPolicy(this.policies[0].policyNumber);
      });
  }
  get pages(): number[] {
    const totalPages = Math.ceil(this.totalItems / this.pageSize);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  onSelectOfPolicy(policy: any) {
    this.selectedPolicy = policy;
    this.dateFormat();
    this.policyNumber = policy;
    const validationResult = this.isDatesInputsValidated(
      this.myTransactionForm,
      "OnSelectPolicy"
    );
    if (policy == "") {
      this.isDataNotFound = true;
      this.showTable = false;
      this.displayPopupComponent.showPopUp("Please select Policy Number.");
    } else {
      let policyNo = policy;
      this.transactionService
        .getSrDetails(policyNo, this.fromDate, this.toDate)
        .then((value: any) => {
          if (
            value?.Message == "No Data Found" ||
            value == 0 ||
            value == undefined
          ) {
            this.isDataNotFound = true;
            this.showTable = false;
            this.displayPopupComponent.showPopUp("Data Not Found.");
          } else {
            this.isDataNotFound = false;
            this.showTable = true;
            this.data = [];
            this.data.push(value);
            this.data = this.data[0];
            this.data = Array.isArray(value)
              ? value
              : value.someNestedArray || [];
            const allowedSources = [
              "Email",
              "Call Center",
              "Social Media",
              "Walk-in",
              "Letter",
              "Telephone",
              "WEB",
              "Website",
            ].map((source) => source.toLowerCase());
            const allowedStatus = [
              "New",
              "With CC",
              "With Tier II",
              "With Tier I",
              "With RPC",
              "With RT",
              "With Dept",
              "Resolved",
              "Closed",
              "Reopen",
              "Request Processed",
              "In Progress",
              "Assign to Maker",
              "Assign to Checker",
              "Invalid",
              "Request Rejected",
              "Requirement Raised - External",
              "Request Process",
            ];
            this.data = this.data.filter((item) => {
              if (item.SR_Type?.toLowerCase() === "service request") {
                const source = typeof item.SR_Source === 'string' ? item.SR_Source.toLowerCase() : '';
                const status = item.SR_Status || '';
                return (
                  allowedSources.includes(source) &&
                  allowedStatus.includes(status)
                );
              }
              return false;
            });

            if (this.data.length == 0) {
              this.isDataNotFound = true;
              this.showTable = false;
              this.displayPopupComponent.showPopUp("Data Not Found");
            }
            this.data.forEach((val: any, index: any) => {
              if (
                val.SR_Status == "Invalid" ||
                val.SR_Status == "Request Rejected"
              ) {
                this.sr_status = "Rejected";
              } else if (
                val.SR_Status == "Resolved" ||
                val.SR_Status == "Request Process" ||
                val.SR_Status == "Request Processed" ||
                val.SR_Status == "Closed"
              ) {
                this.sr_status = "Processed";
              } else if (val.SR_Status == "Requirement Raised - External") {
                this.sr_status = "Requirement Raised";
              } else {
                this.sr_status = "In Process";
              }
              val.SR_Status = this.sr_status;
            });
          }

          this.data = this.data.map((val: any, index: any) => {
            return {
              ...val,
              SR_CreatedOn: val.SR_CreatedOn.split(" ")[0],
              SR_LastUpdateDate: val.SR_LastUpdateDate.split(" ")[0],
            };
          });
          this.totalItems = this.data.length;
          this.updatePaginatedData(this.data);
        });
    }
  }

  changePage(page: any) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedData(this.data);
    }
  }

  pagesToShow(): (number | string)[] {
    let pages: (number | string)[] = [];
    if (this.currentPage > 1) {
      pages.push(this.currentPage - 1);
    }
    pages.push(this.currentPage);

    if (this.totalPages > 1) {
      if (this.totalPages - this.currentPage > 2) {
        pages.push("...");
      }
      if (!pages.includes(this.totalPages)) {
        pages.push(this.totalPages);
      }
    }

    return pages;
  }

  updatePaginatedData(data: any) {
    this.policydata = [];
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.policydata = data
      .slice(startIndex, endIndex)
      .sort(
        (a: any, b: any) =>
          new Date(b.SR_CreatedOn).getTime() -
          new Date(a.SR_CreatedOn).getTime()
      );
  }

  onClickSubmit() {
    const validationResult = this.isDatesInputsValidated(
      this.myTransactionForm,
      "SelectedDate"
    );
    if (validationResult) {
      this.isDataNotFound = true;
      this.showTable = false;
      return;
    }
    if (this.myTransactionForm.valid) {
      this.transactionService
        .getSrDetails(this.policyNumber, this.fromDate, this.toDate)
        .then((value: any) => {
          if (
            value?.Message == "No Data Found" ||
            value == 0 ||
            value == undefined
          ) {
            this.isDataNotFound = true;
            this.showTable = false;
            this.displayPopupComponent.showPopUp("Data Not Found");
          } else {
            this.isDataNotFound = false;
            this.showTable = true;
            this.data = [];
            this.data.push(value);
            this.data = this.data[0]

            this.data = Array.isArray(value)
              ? value
              : value.someNestedArray || [];
            const allowedSources = [
              "Email",
              "Call Center",
              "Social Media",
              "Walk-in",
              "Letter",
              "Telephone",
              "WEB",
              "Website",
            ].map((source) => source.toLowerCase());
            const allowedStatus = [
              "New",
              "With CC",
              "With Tier II",
              "With Tier I",
              "With RPC",
              "With RT",
              "With Dept",
              "Resolved",
              "Closed",
              "Reopen",
              "Request Processed",
              "In Progress",
              "Assign to Maker",
              "Assign to Checker",
              "Invalid",
              "Request Rejected",
              "Requirement Raised - External",
              "Request Process",
            ];

            this.data = this.data.filter((item) => {
              if (item.SR_Type.toLowerCase() === "service request") {
                const source = typeof item.SR_Source === 'string' ? item.SR_Source.toLowerCase() : '';
                const status = item.SR_Status || '';
                return (
                  allowedSources.includes(item.SR_Source.toLowerCase()) &&
                  allowedStatus.includes(item.SR_Status)
                );
              }
              return false;
            });

            if (this.data.length == 0) {
              this.isDataNotFound = true;
              this.showTable = false;
              this.displayPopupComponent.showPopUp("Data Not Found");
            }
          }

          this.data.forEach((val: any, index: any) => {
            if (
              val.SR_Status == "Invalid" ||
              val.SR_Status == "Request Rejected"
            ) {
              this.sr_status = "Rejected";
            } else if (
              val.SR_Status == "Resolved" ||
              val.SR_Status == "Request Process" ||
              val.SR_Status == "Request Processed" ||
              val.SR_Status == "Closed"
            ) {
              this.sr_status = "Processed";
            } else if (val.SR_Status == "Requirement Raised - External") {
              this.sr_status = "Requirement Raised";
            } else {
              this.sr_status = "In Process";
            }
            val.SR_Status = this.sr_status;
          });
          this.data = this.data.map((val: any, index: any) => {
            return {
              ...val,
              SR_CreatedOn: val.SR_CreatedOn.split(" ")[0],
              SR_LastUpdateDate: val.SR_LastUpdateDate.split(" ")[0],
            };
          });
          this.totalItems = this.data.length;
          this.updatePaginatedData(this.data);
          this.changePage(1);
          this.currentPage = 1;
          this.pagesToShow();
        });
    }
  }

  setYesterDay() {
    this.yesterday = moment().subtract(1, "days").format("YYYY-MM-DD");
  }

  onChange(event: any) {
    let selectedVal = event.target.value;
    if (selectedVal == "srNumber") {
      this.srNoCard = true;
      this.policyCard = false;
      this.isDataNotFound = true;
      this.validationErr = false;
      this.showTable = false;
      this.data = [];
      this.ngOnInit();
    } else {
      this.srNoCard = false;
      this.policyCard = true;
    }
  }

  isDatesInputsValidated(group: AbstractControl, Valdate: any) {
    this.fromDate = group.get("FromDate")?.value;
    this.toDate = group.get("ToDate")?.value;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setHours(0, 0, 0, 0);
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    if (!this.fromDate || this.fromDate.trim() === "") {
      this.validationErr = this.stringsService.fromDateErr;
      return { dateRangeErr: true };
    }
    if (!this.toDate || this.toDate.trim() === "") {
      this.validationErr = this.stringsService.toDateErr;
      return { dateRangeErr: true };
    }
    const [fromDay, fromMonth, fromYear] = this.fromDate.split("/").map(Number);
    const [toDay, toMonth, toYear] = this.toDate.split("/").map(Number);
    const fromDateObj = new Date(fromYear, fromMonth - 1, fromDay);
    const toDateObj = new Date(toYear, toMonth - 1, toDay);
    fromDateObj.setHours(0, 0, 0, 0);
    toDateObj.setHours(0, 0, 0, 0);
    const timeDiff = toDateObj.getTime() - fromDateObj.getTime();
    const diffInDays = timeDiff / (1000 * 3600 * 24);
    if (fromDateObj > today) {
      this.validationErr = "Future dates are not allowed for From Date.";
      return { dateRangeErr: true };
    }
    if (toDateObj > today) {
      this.validationErr = "Future dates are not allowed for To Date.";
      return { dateRangeErr: true };
    }
    function parseDate(dateStr: string) {
      const [day, month, year] = dateStr.split('/').map(Number);
      return new Date(year, month - 1, day);
    }
    const toDate = parseDate(this.toDate);
    const fromDate = parseDate(this.fromDate);
    const policyDate = parseDate(this.formatedoc);
    if (toDate < policyDate || fromDate < policyDate) {
      this.validationErr = "The selected date range is before policy commencement.";
      return { dateRangeErr: true };
    }
    const diffInMonths = timeDiff / (1000 * 3600 * 24 * 30);
    if (diffInMonths > 6 && Valdate === "SelectedDate") {
      this.validationErr = "Date range must be within 6 months";
      return { dateRangeErr: true };
    }
    if (fromDateObj > toDateObj) {
      this.validationErr = "From Date cannot be after To Date.";
      return { dateRangeErr: true };
    }
    this.validationErr = "";
    return null;
  }




  dateFormat() {
    let todate: any = Date.now();
    todate = moment().format("DD/MM/YYYY");
    let today = moment();
    let date180DaysAgo = today.clone().startOf("day").subtract(180, "days");
    if (date180DaysAgo.isBefore(today)) {
      date180DaysAgo.add(1, "days");
    }
    const formattedDate = date180DaysAgo.format("DD/MM/YYYY");
    this.myTransactionForm.controls.ToDate.setValue(todate);
    this.myTransactionForm.controls.FromDate.setValue(formattedDate);
    this.fromDate = this.myTransactionForm.controls.FromDate.value;
    this.toDate = this.myTransactionForm.controls.ToDate.value;
  }

}


