import { TestBed } from '@angular/core/testing';

import { PolicyVerificationService } from './policy-verification.service';

describe('PolicyVerificationService', () => {
  let service: PolicyVerificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyVerificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
