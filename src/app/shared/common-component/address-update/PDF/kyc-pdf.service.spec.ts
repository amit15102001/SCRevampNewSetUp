import { TestBed } from '@angular/core/testing';

import { KycPdfService } from './kyc-pdf.service';

describe('KycPdfService', () => {
  let service: KycPdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KycPdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
