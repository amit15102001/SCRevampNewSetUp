import { TestBed } from '@angular/core/testing';

import { CampaignGroupCisSbService } from './campaign-group-cis-sb.service';

describe('CampaignGroupCisSbService', () => {
  let service: CampaignGroupCisSbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignGroupCisSbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
