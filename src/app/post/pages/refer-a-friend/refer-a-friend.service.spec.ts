import { TestBed } from '@angular/core/testing';

import { ReferAFriendService } from './refer-a-friend.service';

describe('ReferAFriendService', () => {
  let service: ReferAFriendService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReferAFriendService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
