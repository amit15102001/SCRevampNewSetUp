import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { PwQuoteModel } from './pw-quote-model/pw-quote-model.module';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';
import { PartialWithdrawalQuoteService } from '../../services/partial-withdrawal-quote/partial-withdrawal-quote.service';
import { StringConstantService } from '../../app-string/string-constant.service';
import { ApiServiceService } from '../../services/api-service/api-service.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-partial-withdrawal-details',
  standalone: false,
  templateUrl: './partial-withdrawal-details.component.html',
  styleUrl: './partial-withdrawal-details.component.scss',
})
export class PartialWithdrawalDetailsComponent {

  @Input() proposalNumber: any;
  @Input() proposalDate: any;
  @Input() loginType: any;
  @Input() inputData: any;

  policyNumber: any;
  productName: any;
  policyType: any;
  status: any;

  pwQuote: PwQuoteModel = new PwQuoteModel();

  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  constructor(
    private pwService: PartialWithdrawalQuoteService,
    private stringConstantService: StringConstantService,
    private apiService: ApiServiceService,
  ) { }

  ngOnInit(): void {
    // if(this.inputData.loginType ){
    //   this.loginType = this.inputData.loginType
    //   this.proposalNumber = this.inputData.policyProposalNumber
    //   this.fetchPartialWithdrawalQuote();
    // }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['inputData']?.currentValue?.policyNumber !==
      changes['inputData']?.previousValue?.policyNumber
    ) {

      const data = changes['inputData'].currentValue;

      if (!data) return;
      console.log('[Response Data]:', data);

      this.proposalNumber = this.inputData.policyProposalNumber || data.proposalNumber;
      this.loginType = data.loginType;
      this.policyNumber = data.policyNumber;
      this.policyType = data.policyType;
      this.productName = data.productName?.toUpperCase();

      this.pwQuote = new PwQuoteModel();

      this.status = data.status?.toLowerCase();
      const policyType = data.policyType?.toLowerCase();

      if (
        (status !== 'in force' && status !== 'inforce') ||
        policyType !== 'ulip'
      ) {
        setTimeout(() => {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.policyNotEligibleMsg
          );
        }, 500);
      } else {
        this.fetchPartialWithdrawalQuote();
      }
    }
  }

  fetchPartialWithdrawalQuote() {
    // if (!this.proposalNumber) {
    //   console.error('Proposal number missing');
    //   return;
    // }

    this.pwService
      .getPartialWithdrawalQuote(
        this.proposalNumber,
        this.loginType
      )
      .then((pwResponse: any) => {

        if (pwResponse === '0') {
          this.displayPopUpComponent.showPopUp(
            this.stringConstantService.policyNotEligibleMsg
          );
          return;
        }

        if (pwResponse?.trim()) {
          const quoteResponse = pwResponse.split('|');

          this.pwQuote = new PwQuoteModel(
            true,
            quoteResponse[0],
            quoteResponse[1]
          );
        }
      });
  }

}
