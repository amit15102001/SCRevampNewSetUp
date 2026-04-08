import { TestBed } from '@angular/core/testing';

import { GroupCisService } from './group-cis.service';

describe('GroupCisService', () => {
  let service: GroupCisService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GroupCisService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
