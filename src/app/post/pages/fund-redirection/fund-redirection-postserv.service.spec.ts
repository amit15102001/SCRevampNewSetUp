import { TestBed } from '@angular/core/testing';

import { FundRedirectionPostservService } from './fund-redirection-postserv.service';

describe('FundRedirectionPostservService', () => {
  let service: FundRedirectionPostservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FundRedirectionPostservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
