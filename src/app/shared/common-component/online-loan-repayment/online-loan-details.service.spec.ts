import { TestBed } from '@angular/core/testing';

import { OnlineLoanDetailsService } from './online-loan-details.service';

describe('OnlineLoanDetailsService', () => {
  let service: OnlineLoanDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OnlineLoanDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
