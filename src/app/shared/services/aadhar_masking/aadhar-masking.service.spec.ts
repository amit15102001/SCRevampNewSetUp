import { TestBed } from '@angular/core/testing';

import { AadharMaskingService } from './aadhar-masking.service';

describe('AadharMaskingService', () => {
  let service: AadharMaskingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AadharMaskingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
