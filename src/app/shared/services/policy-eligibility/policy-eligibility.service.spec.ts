import { TestBed } from '@angular/core/testing';

import { PolicyEligibilityService } from './policy-eligibility.service';

describe('PolicyEligibilityService', () => {
  let service: PolicyEligibilityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyEligibilityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
