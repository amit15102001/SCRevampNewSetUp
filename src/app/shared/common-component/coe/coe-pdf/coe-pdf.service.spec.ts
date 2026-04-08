import { TestBed } from '@angular/core/testing';

import { CoePdfService } from './coe-pdf.service';

describe('CoePdfService', () => {
  let service: CoePdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoePdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
