import { TestBed } from '@angular/core/testing';

import { AbrRiderEligibiltyService } from './abr-rider-eligibilty.service';

describe('AbrRiderEligibiltyService', () => {
  let service: AbrRiderEligibiltyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbrRiderEligibiltyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
