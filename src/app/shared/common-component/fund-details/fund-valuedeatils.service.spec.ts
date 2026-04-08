import { TestBed } from '@angular/core/testing';

import { FundValuedeatilsService } from './fund-valuedeatils.service';

describe('FundValuedeatilsService', () => {
  let service: FundValuedeatilsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FundValuedeatilsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
