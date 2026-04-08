import { TestBed } from '@angular/core/testing';

import { UnclaimedDetailsService } from './unclaimed-details.service';

describe('UnclaimedDetailsService', () => {
  let service: UnclaimedDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnclaimedDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
