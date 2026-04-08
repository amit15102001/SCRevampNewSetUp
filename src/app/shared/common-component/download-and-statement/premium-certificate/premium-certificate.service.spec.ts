import { TestBed } from '@angular/core/testing';

import { PremiumCertificateService } from './premium-certificate.service';

describe('PremiumCertificateService', () => {
  let service: PremiumCertificateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PremiumCertificateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
