import { TestBed } from '@angular/core/testing';

import { PolicyDispatchService } from './policy-dispatch.service';

describe('PolicyDispatchService', () => {
  let service: PolicyDispatchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyDispatchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
