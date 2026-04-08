import { TestBed } from '@angular/core/testing';

import { PayoutPdfService } from './payout-pdf.service';

describe('PayoutPdfService', () => {
  let service: PayoutPdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayoutPdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
