import { TestBed } from '@angular/core/testing';

import { PolicyIndicatorService } from './policy-indicator.service';

describe('PolicyIndicatorService', () => {
  let service: PolicyIndicatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyIndicatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
