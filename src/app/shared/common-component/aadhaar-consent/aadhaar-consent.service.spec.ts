import { TestBed } from '@angular/core/testing';

import { AadhaarConsentService } from './aadhaar-consent.service';

describe('AadhaarConsentService', () => {
  let service: AadhaarConsentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AadhaarConsentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
