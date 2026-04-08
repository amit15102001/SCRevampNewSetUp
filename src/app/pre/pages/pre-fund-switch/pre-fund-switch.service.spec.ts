import { TestBed } from '@angular/core/testing';

import { PreFundSwitchService } from './pre-fund-switch.service';

describe('PreFundSwitchService', () => {
  let service: PreFundSwitchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreFundSwitchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
