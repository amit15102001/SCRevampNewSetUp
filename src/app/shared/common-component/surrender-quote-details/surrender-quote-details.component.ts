import { Component, Input, signal, SimpleChanges, ViewChild } from '@angular/core';
import moment from 'moment';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { DateMethodsService } from '../../services/date-methods/date-methods.service';
import { PolicyIndicatorService } from '../../services/policy-indicator/policy-indicator.service';
import { PolicyService } from '../../services/user-policies/policy.service';
import { SessionStorageService } from '../../services/web-storage/session-storage.service';
import { FundValuedetailsService } from '../fund-details/fund-valuedeatils.service';
import { SurrenderQuoteDetailsService } from './surrender-quote-details.service';
import { BonusDetailsService } from '../bonus-details-s/bouns-details.service';
import { UserDetailsService } from '../../services/user-detail/user-details.service';

@Component({
  selector: 'app-surrender-quote-details',
  standalone: false,
  templateUrl: './surrender-quote-details.component.html',
  styleUrl: './surrender-quote-details.component.scss',
})
export class SurrenderQuoteDetailsComponent {
 constructor(
    public dateMethodsService: DateMethodsService,
    public policyService: PolicyService,
    private policyIndicatorService: PolicyIndicatorService,
    private fundValuedetailsService: FundValuedetailsService,
    private sessionStorageService: SessionStorageService,
    private surrenderQuoteService: SurrenderQuoteDetailsService,
private bonusDetails: BonusDetailsService,  
   private userDetailsService: UserDetailsService,) {}
  @Input() inputData: any;
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;
  // @Output() onCloseModal = new EventEmitter<"confirm" | "close">(); // Emit type

  policyDetails: any;
  isIndigo: boolean;
  policyNumber: any;
  totalFundValue: any = 0;
  fundData: any = {
    isFundAvailable: false,
    data: [],
  };
  // showSurrenderForm: boolean = false;
  showSurrenderForm = signal(false);
  IsGenerate = signal(false);
  surrenderValue: any;
   isUlipPolicy: boolean = false;
   totalBonus: any;
  bonusList: any;
   holderDetail: any;

  // policyDetilas: any;
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes?.['inputData']?.currentValue?.policyNumber !==
        changes?.['inputData']?.previousValue?.policyNumber ||
      changes?.['inputData']?.currentValue?.dob !==
        changes?.['inputData']?.previousValue?.dob
    ) {
      console.log(this.inputData);
      this.getDataFormRoute();
      this.getCustomerDetails()
      // this.fetchFunValueDetails();
    }
  }
  async getDataFormRoute() {
    this.policyNumber = this.inputData.policyNumber;
    let policies: any;
    console.log(this.inputData);
    if (this.policyNumber != '' && this.policyNumber != undefined) {
      if (this.inputData.loginType == 'pre') {
        try {
          const response: any = await this.policyService.getAllPoliciespre(
            'campaign',
            moment(this.inputData.dob, 'YYYY-MM-DD').format('DD-MMM-YYYY'),
            this.inputData.customerId,
          );
          console.log(response);

          policies = response || [];

          if (policies.length == 0) {
            this.displayPopUpComponent.showPopUp('please try after some-time');
            return;
          }
          this.fetchFunValueDetails();
        } catch (error) {}
      } else {
        policies = this.sessionStorageService.getUserPolicies();
        console.log(policies);
        policies = policies.filter(
          (policy: any) => policy.policyNumber == this.policyNumber,
        );
 if (policies[0].policyType !== "ULIP") {
         
          await this.fetchBonusDetails();
          // this.istradPolicy=true
        } else {
          this.isUlipPolicy = true;
          this.fetchFunValueDetails();
        }
      }

      this.policyDetails = policies[0];
    }
  }
  fetchFunValueDetails() {
    // debugger;
    this.policyIndicatorService
      .isIndigoPolicy(this.inputData.policyNumber, this.inputData.loginType) // 1.
      .then((response: any) => {
        if (response) {
          // 2.
          this.fundValuedetailsService
            .getMyPolicyDetailsIndigo(
              this.inputData.policyNumber,
              this.inputData.loginType,
            )
            .then((response: any) => {
              console.log(response);
              this.handleFundResponse(response);
            });
        } else {
          // 3.
          this.fundValuedetailsService
            .AsyncFundSwitchDetails(
              this.inputData.policyNumber,
              this.inputData.loginType,
            )
            .then((response: any) => {
              console.log(response);
              this.handleFundResponse(response);
            });
        }
      });
  }

  // process funds response
  handleFundResponse(response: any) {
    console.log(response);
    if(response==undefined){
        this.displayPopUpComponent.showPopUp('please try after some time');
    }
    if (response == 0) {
      // failure
      this.displayPopUpComponent.showPopUp('please try after some time');
      this.resetAll(); // reset in failure
    } else if (response?.fundData?.length > 0) {
      this.fundData = {
        isFundAvailable: true,
        data: response.fundData,
        productName: response.productName,
        holderName: response.holderName,
        fup: response.fup,
      };
      this.showSurrenderForm.set(true);
      // console.log(this.fundData)

      this.totalFundValue =
        this.fundData.data[this.fundData.data.length - 1].totalFundValue;
      console.log(this.totalFundValue);

      // this.getTotalFundValue.emit(this.totalFundValue);
    } else {
      this.resetAll(); // reset in failure
    }
  }

  // reset all
  resetAll() {
    this.fundData = {
      isFundAvailable: false,
      data: [],
        productName: this.fundData?.productName,
      holderName: this.fundData?.holderName,
      fup: this.fundData?.fup,
    };
    this.totalFundValue = 0;
  }
  
  async fetchBonusDetails() {
    try {
      const bonusList: any = await this.bonusDetails.getBonusStatement(
        this.inputData.policyNumber,
        this.inputData.loginType,
      );
      this.isUlipPolicy = false;

      if (bonusList === 0) {
        this.totalBonus = 0;
        this.bonusList = [];
           this.showSurrenderForm.set(true);
        console.log("No bonus data found");
        return;
      }

      this.bonusList = bonusList;
      console.log(bonusList);

      this.totalBonus = bonusList.reduce(
        (sum: number, item: any) => sum + Number(item.BONUS || 0),
        0,
      );
      this.showSurrenderForm.set(true);

      console.log(this.totalBonus);
    } catch (error) {
      this.showSurrenderForm.set(false);
      this.displayPopUpComponent.showPopUp("please try after some time");

      console.error(error);
      this.totalBonus = 0;
    }
  }
 get fupValue() {
  const fup = this.fundData?.fup;

  if (
    fup &&
    typeof fup === 'object' &&
    Object.keys(fup).length === 0
  ) {
    return this.inputData?.premiumfup;
  }

  return fup;
}
getCustomerDetails() {
    this.holderDetail = this.userDetailsService.getPersonalDetailsData(
      this.inputData.loginType
    );
  }

  // genereateQuote() {
  //   this.surrenderQuoteService
  //     .SurrenderQuoteInquiry(this.inputData.policyNumber)
  //     .then((res:any) => {
  //       console.log(res);
  //       this.surrenderValue=res.resSurrenderQuoteInquiryResponse;

  //     })
  //     .catch((e) => {
  //       console.log(e);
  //     });
  //   this.IsGenerate.set(true);
  // }
  async genereateQuote() {
    try {
      const res: any = await this.surrenderQuoteService.SurrenderQuoteInquiry(
        this.inputData?.policyProposalNumber,
      );
      const data = this.replaceHyphensWithUnderscores(res?.SurrenderQuoteInquiryResponse);
      console.log(res)
      console.log(data);
      if(data.RESULT==="NOK"){
        this.displayPopUpComponent.showPopUp("Policy is not Eligible");
        return;
      }
      if (data) {
        this.surrenderValue = data;
        this.IsGenerate.set(true);
      } else {
        this.surrenderValue = null;
        this.IsGenerate.set(false);
        this.displayPopUpComponent.showPopUp('please try after some-time');
        console.warn('Empty or invalid response');
      }
    } catch (e) {
      console.error(e);
      this.surrenderValue = null;
      this.IsGenerate.set(false);
    }
  }
  replaceHyphensWithUnderscores(obj: any): any {
    // console.log("inreplcaefunction");
    if (Array.isArray(obj)) {
      return obj.map((item) => this.replaceHyphensWithUnderscores(item));
    } else if (obj !== null && typeof obj === "object") {
      const result: { [key: string]: any } = {};
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          const newKey = key.replace(/-/g, "_");
          result[newKey] = this.replaceHyphensWithUnderscores(obj[key]);
        }
      }
      return result;
    }
    return obj;
  }
}
