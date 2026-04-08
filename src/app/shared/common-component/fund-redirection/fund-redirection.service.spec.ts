import { TestBed } from '@angular/core/testing';

import { FundRedirectionService } from './fund-redirection.service';

describe('FundRedirectionService', () => {
  let service: FundRedirectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FundRedirectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
