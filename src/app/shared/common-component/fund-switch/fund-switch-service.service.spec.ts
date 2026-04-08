import { TestBed } from '@angular/core/testing';

import { FundSwitchServiceService } from './fund-switch-service.service';

describe('FundSwitchServiceService', () => {
  let service: FundSwitchServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FundSwitchServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
