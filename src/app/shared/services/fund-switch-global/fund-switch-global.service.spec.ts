import { TestBed } from '@angular/core/testing';

import { FundSwitchGlobalService } from './fund-switch-global.service';

describe('FundSwitchGlobalService', () => {
  let service: FundSwitchGlobalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FundSwitchGlobalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
