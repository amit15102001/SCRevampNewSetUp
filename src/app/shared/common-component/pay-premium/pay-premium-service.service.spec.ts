import { TestBed } from '@angular/core/testing';

import { PayPremiumServiceService } from './pay-premium-service.service';

describe('PayPremiumServiceService', () => {
  let service: PayPremiumServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayPremiumServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
