import { TestBed } from '@angular/core/testing';

import { CampaignAbrRiderDocService } from './campaign-abr-rider-doc.service';

describe('CampaignAbrRiderDocService', () => {
  let service: CampaignAbrRiderDocService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignAbrRiderDocService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
