import { TestBed } from '@angular/core/testing';

import { EKycService } from './e-kyc.service';

describe('EKycService', () => {
  let service: EKycService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EKycService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
