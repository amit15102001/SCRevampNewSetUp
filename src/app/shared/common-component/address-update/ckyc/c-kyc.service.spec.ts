import { TestBed } from '@angular/core/testing';

import { CKycService } from './c-kyc.service';

describe('CKycService', () => {
  let service: CKycService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CKycService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
