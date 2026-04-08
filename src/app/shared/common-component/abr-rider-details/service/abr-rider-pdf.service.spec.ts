import { TestBed } from '@angular/core/testing';

import { AbrRiderPdfService } from './abr-rider-pdf.service';

describe('AbrRiderPdfService', () => {
  let service: AbrRiderPdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbrRiderPdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
