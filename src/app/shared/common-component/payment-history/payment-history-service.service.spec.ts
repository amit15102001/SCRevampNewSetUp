import { TestBed } from '@angular/core/testing';

import { PaymentHistoryServiceService } from './payment-history-service.service';

describe('PaymentHistoryServiceService', () => {
  let service: PaymentHistoryServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaymentHistoryServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
