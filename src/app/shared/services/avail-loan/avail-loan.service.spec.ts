import { TestBed } from '@angular/core/testing';

import { AvailLoanService } from './avail-loan.service';

describe('AvailLoanService', () => {
  let service: AvailLoanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvailLoanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
