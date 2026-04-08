import { TestBed } from '@angular/core/testing';

import { CampaignPayRenewalService } from './campaign-pay-renewal.service';

describe('CampaignPayRenewalService', () => {
  let service: CampaignPayRenewalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignPayRenewalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
