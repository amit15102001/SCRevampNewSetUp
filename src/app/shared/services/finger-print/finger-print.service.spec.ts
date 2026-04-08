import { TestBed } from '@angular/core/testing';

import { FingerPrintService } from './finger-print.service';

describe('FingerPrintService', () => {
  let service: FingerPrintService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FingerPrintService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
