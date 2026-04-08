import { TestBed } from '@angular/core/testing';

import { ProposalTrackerService } from './proposal-tracker.service';

describe('ProposalTrackerService', () => {
  let service: ProposalTrackerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProposalTrackerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
