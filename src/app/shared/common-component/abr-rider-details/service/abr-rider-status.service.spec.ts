import { TestBed } from '@angular/core/testing';

import { AbrRiderStatusService } from './abr-rider-status.service';

describe('AbrRiderStatusService', () => {
  let service: AbrRiderStatusService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbrRiderStatusService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
