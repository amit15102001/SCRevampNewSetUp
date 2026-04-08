import { TestBed } from '@angular/core/testing';

import { AbrRiderServiceService } from './abr-rider-service.service';

describe('AbrRiderServiceService', () => {
  let service: AbrRiderServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbrRiderServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
