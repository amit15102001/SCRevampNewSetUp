import { TestBed } from '@angular/core/testing';

import { CampaignAbrCisService } from './campaign-abr-cis.service';

describe('CampaignAbrCisService', () => {
  let service: CampaignAbrCisService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignAbrCisService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
