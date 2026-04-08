import { TestBed } from '@angular/core/testing';

import { PartialWithdrawalQuoteService } from './partial-withdrawal-quote.service';

describe('PartialWithdrawalQuoteService', () => {
  let service: PartialWithdrawalQuoteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PartialWithdrawalQuoteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
