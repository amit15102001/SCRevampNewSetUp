import { TestBed } from '@angular/core/testing';

import { AbrRiderDetailsService } from './abr-rider-details.service';

describe('AbrRiderDetailsService', () => {
  let service: AbrRiderDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AbrRiderDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
