import { TestBed } from '@angular/core/testing';

import { VerifyPolicyService } from './verify-policy.service';

describe('VerifyPolicyService', () => {
  let service: VerifyPolicyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VerifyPolicyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
