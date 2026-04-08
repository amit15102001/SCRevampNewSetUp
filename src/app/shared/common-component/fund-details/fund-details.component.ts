import { ChangeDetectorRef, Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';
import { FundValuedetailsService } from './fund-valuedeatils.service';
import { PolicyService } from '../../services/user-policies/policy.service';

@Component({
  selector: 'app-fund-details',
  standalone: false,
  templateUrl: './fund-details.component.html',
  styleUrl: './fund-details.component.scss',
})

export class FundDetailsComponent {
  @Input() inputData: any;

  @Input() policyNumber: any;
  @Input() loginType: string;
  @Input() displayFundSwitchLink: boolean = false; // display fund switch link if parent component id policy details
  @Output() getTotalFundValue = new EventEmitter();
  totalFundValue: any = 0;
  fundData: any = {
    isFundAvailable: false,
    data: [],
  };

  constructor(
    private policyIndicatorService: PolicyIndicatorService,
    private fundValuedetailsService: FundValuedetailsService,
  ) { }

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges): void {



    if (
      // check for any changes from parent component
      changes["policyNumber"]["currentValue"] !==
      changes["policyNumber"]["previousValue"]


    ) {
      // changes found then follow below steps
      this.resetAll(); // reset previous data
      // fetch new funds
      this.fetchFunValueDetails(changes["policyNumber"]["currentValue"]);
    }
  }

  // fetch bonus data
  // 1. check wether policy belogs to ingenium or indigo using locator service
  // 2. fetch funds from indigo if policy belongs to it
  // 3. fetch funds from ingenium if policy belongs to it

  fetchFunValueDetails(policyNumber: any) {

    this.policyIndicatorService
      .isIndigoPolicy(policyNumber, this.loginType) // 1.
      .then((response: any) => {
        if (response) {

          console.log("responseresponseresponseresponse", response)
          // 2.
          this.fundValuedetailsService
            .getMyPolicyDetailsIndigo(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response);
            });
        } else {
          // 3.
          this.fundValuedetailsService
            .AsyncFundSwitchDetails(policyNumber, this.loginType)
            .then((response: any) => {
              this.handleFundResponse(response);
            });
        }
      });
  }

  // process funds response
  handleFundResponse(response: any) {
    if (response == 0) {
      // failure
      this.resetAll(); // reset in failure
    } else if (response?.fundData?.length > 0) {
      this.fundData = {
        isFundAvailable: true,
        data: response.fundData.sort((a: any, b: any) => b.VALUE - a.VALUE),
        productName: response.productName,
        totalFundValue :response.totalFundValue
      };
      console.log("testing", this.fundData)
      // this.totalFundValue =
      //   this.fundData.data[this.fundData.data.length - 1].totalFundValue;
      // this.getTotalFundValue.emit(this.totalFundValue);
      console.log("totalFundValuetotalFundValuetotalFundValue", this.totalFundValue)
    } else {
      this.resetAll(); // reset in failure
    }
  }

  // reset all
  resetAll() {
    this.fundData = {
      isFundAvailable: false,
      data: [],
    };
    this.totalFundValue = 0;
  }
  // new code
  getFormattedValue(value: number): string {
    return (value || 0).toFixed(2).replace(/,/g, '');
  }


}
