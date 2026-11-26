import { AfterViewInit, ChangeDetectorRef, Component, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { PaymentHistoryServiceService } from './payment-history-service.service';
import { PaymentHistoryData } from './payment-history-data';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'app-payment-history-shared',
  standalone: false,
  templateUrl: './payment-history.component.html',
  styleUrl: './payment-history.component.scss',
})
export class PaymentHistoryComponent implements OnInit {
   @Input() formInputs: any;
   @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  claimTypes = new PaymentHistoryData();
  policyNumber = "";
  isDataAvailable = true;
  loaderDiv: any;
  totalBenifitPaid = 0;
  benifitsPaid = new Array();
  paymentsRecived = new Array();
  totalPremiumPaid = 0;
visibleCount: number = 7;
maxRows: number = 7;
isExpanded: boolean = false;
isPaymentReceved : boolean = true;

  constructor(
    private paymentHistoryService: PaymentHistoryServiceService,
  ) { }

  ngOnInit(): void {
    this.setRowLimit();
   }

  toggleOpen(value:boolean){
    this.isPaymentReceved = value;
  }

  // ngAfterViewInit(): void {
  //   console.log("this.formInputs",this.formInputs);
    

  //   this.getPaymentHistory(this.formInputs.policyNumber, this.formInputs.loginType);
  //   this.getClaimsReceived(this.formInputs.policyNumber, this.formInputs.loginType);
  // }

   ngOnChanges(changes: SimpleChanges) {
    if (changes['formInputs']) {
      console.log('policyData changed:', this.formInputs);
 this.getPaymentHistory(this.formInputs.policyNumber, this.formInputs.loginType,this.formInputs.dob,this.formInputs.mobile);
    this.getClaimsReceived(this.formInputs.policyNumber, this.formInputs.loginType,this.formInputs.dob,this.formInputs.mobile);
     }
  }


  async getPaymentHistory(policyNumber: any, loginType: any,dob:any='',mobile:any='') {
  try {
    this.paymentsRecived = [];
    this.totalPremiumPaid = 0;

    const response: any = await this.paymentHistoryService.getPaymentHistory(
      policyNumber,
      loginType,
      dob,
      mobile
    );

    this.policyNumber = policyNumber;

    let paymentRecived = response?.NewDataSet?.Table;

    if (paymentRecived !== undefined) {
      // Ensure it's an array
      if (!Array.isArray(paymentRecived)) {
        paymentRecived = [paymentRecived];
      }
      this.visibleCount = 7;
      for (const payment of paymentRecived) {
        if (payment.PAYMENTTYPE === "Money IN") {
          this.totalPremiumPaid += parseInt(payment.PAYMENTAMOUNT, 10);

          const paytype = this.claimTypes.type_of_payments.find(
            (x: any) =>
              x.type.toLowerCase() === payment.PAY_TYPE.toLowerCase()
          )?.displayValue;

          payment.PAY_TYPE = paytype ? paytype : payment.PAY_TYPE;

          this.paymentsRecived.push(payment);
        }
      }

      // Sort after processing all payments
      this.paymentsRecived = this.sortByLastModifiedDesc();
      this.setRowLimit();
      this.isExpanded = false;
    }
  } catch (error) {
    console.error("Error fetching payment history:", error);
  this.displayPopUpComponent.showPopUp("Data Not Found");
              this.paymentsRecived = [];
    this.totalPremiumPaid = 0;
  }
}


  // getPaymentHistory(policyNumber: any, loginType: any) {
  //   this.paymentsRecived = [];
  //   this.totalPremiumPaid = 0;
  //   this.paymentHistoryService
  //     .getPaymentHistory(policyNumber, loginType)
  //     .then((response: any) => {
  //       this.policyNumber = policyNumber;
  //       var paymentRecived = response?.NewDataSet?.Table;
  //       if (paymentRecived != undefined) {
  //         if (!Array.isArray(paymentRecived)) {
  //           paymentRecived = [paymentRecived];
  //         }
  //         let table_data;

  //         for (let i = 0; i < paymentRecived.length; i++) {
  //           if (paymentRecived[i].PAYMENTTYPE == "Money IN") {
  //             this.totalPremiumPaid =
  //               this.totalPremiumPaid +
  //               parseInt(paymentRecived[i].PAYMENTAMOUNT);
  //             var paytype = this.claimTypes.type_of_payments.filter(
  //               (x: any) =>
  //                 x.type.toLocaleLowerCase() ==
  //                 paymentRecived[i].PAY_TYPE.toLocaleLowerCase(),
  //             )[0]?.displayValue;
  //             paymentRecived[i].PAY_TYPE = paytype
  //               ? paytype
  //               : paymentRecived[i].PAY_TYPE;
  //             table_data = paymentRecived[i];
  //             this.paymentsRecived.push(table_data);
  //           }
  //           this.paymentsRecived = this.sortByLastModifiedDesc();
  //         }
  //       }
  //     });
  // }

  sortByLastModifiedDesc() {
    return this.paymentsRecived.sort((a: any, b: any) => {
      return (
        <any>new Date(b.PAYMENTENTRYDATE) - <any>new Date(a.PAYMENTENTRYDATE)
      );
    });
  }

  getClaimsReceived(policyNumber: any, loginType: any,dob:any='',mobile:any='') {

    this.policyNumber = policyNumber;
    this.benifitsPaid = [];
    this.totalBenifitPaid = 0;

    const uniqueLoaderId = String(Math.random());
    this.paymentHistoryService
      .getClaimsReceived(policyNumber, loginType,dob,mobile)
      .then((response: any) => {
        if (response != "0") {
          var payoutData = response?.NewDataSet?.Table;
          this.showClaimsReceivedList(payoutData);
        } else this.isDataAvailable = false;
      });
  }

  showClaimsReceivedList(jsonArr: any) {
    if (!Array.isArray(jsonArr)) {
      jsonArr = [jsonArr];
    }
    this.benifitsPaid = [];
    for (var i = 0; i < jsonArr.length; i++) {
      var dataRow = jsonArr[i];
      if (
        dataRow.SAS_PROCESSING_STATUS == "COMPLETED SUCCESSFULLY"
      ) {
        var claimTypes = this.claimTypes.type_of_claim.filter(
          (claimTypes) =>
            claimTypes.type.toLocaleLowerCase() ==
            dataRow.SAS_TYPE_OF_CLAIM.toLocaleLowerCase(),
        );
        claimTypes[0] =
          claimTypes.length > 0
            ? claimTypes[0]
            : {
              type: dataRow.SAS_TYPE_OF_CLAIM.toLocaleLowerCase(),
              displayValue: dataRow.SAS_TYPE_OF_CLAIM
                ? dataRow.SAS_TYPE_OF_CLAIM
                : "-",
            };

        var bankNumber = dataRow.SAS_BANK_AC_NUMBER;
        var trailingCharsIntactCount = 4;
        bankNumber =
          new Array(bankNumber.length - trailingCharsIntactCount + 1).join(
            "*",
          ) + bankNumber.slice(-trailingCharsIntactCount);

        var mode = dataRow.SAS_PAYMENT_TYPE ? dataRow.SAS_PAYMENT_TYPE : "-";
        mode =
          mode.toLocaleLowerCase() == "cheuque" ? "Cheque" : "Bank Transfer";

        var data = {
          SAS_PAYMENT_DATE: dataRow.SAS_PAYMENT_DATE
            ? dataRow.SAS_PAYMENT_DATE
            : "-",
          displayValue: claimTypes[0].displayValue,
          SAS_NET_PAYMENT: dataRow.SAS_NET_PAYMENT
            ? dataRow.SAS_NET_PAYMENT
            : "-",
          mode: mode,
          bankNumber: bankNumber ? bankNumber : "-", 
          SAS_BANK_NAME: dataRow.SAS_BANK_NAME ? dataRow.SAS_BANK_NAME : "-",
          SAS_PAYMENT_NO: dataRow.SAS_PAYMENT_NO ? dataRow.SAS_PAYMENT_NO : "-",
          SAS_PAYMENT_STATUS: dataRow.SAS_PAYMENT_STATUS
            ? dataRow.SAS_PAYMENT_STATUS
            : "-",
          SAS_PAYMENT_REVERSE_REASON:
            dataRow.SAS_PAYMENT_STATUS !== "SUCCESS"
              ? dataRow.SAS_PAYMENT_REVERSE_REASON
                ? dataRow.SAS_PAYMENT_REVERSE_REASON
                : "-"
              : "-",
        }; 
        this.benifitsPaid.push(data);
        console.log('this.benifitsPaid', this.benifitsPaid)
        this.totalBenifitPaid += Number(dataRow.SAS_NET_PAYMENT);
      }
    }
    this.isDataAvailable = true; 
  }


get visiblePayments() {
  return this.paymentsRecived.slice(0, this.visibleCount);
}


toggleRows() {
  if (this.isExpanded) {
    this.visibleCount = this.maxRows; // show only 7
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    this.visibleCount = this.paymentsRecived.length; // show all
  }

  this.isExpanded = !this.isExpanded;
}


setRowLimit() {
  const width = window.innerWidth;

  if (width <= 768) {
    this.maxRows = 9; // phone
  } else {
    this.maxRows = 5; // laptop
  }

  this.visibleCount = this.maxRows;
}
}
