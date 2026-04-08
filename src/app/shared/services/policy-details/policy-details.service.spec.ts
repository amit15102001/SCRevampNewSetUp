import { TestBed } from '@angular/core/testing';

import { PolicyDetailsService } from './policy-details.service';

describe('PolicyDetailsService', () => {
  let service: PolicyDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
