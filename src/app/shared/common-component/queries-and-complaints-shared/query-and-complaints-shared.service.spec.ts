import { TestBed } from '@angular/core/testing';

import { QueryAndComplaintsSharedService } from './query-and-complaints-shared.service';

describe('QueryAndComplaintsSharedService', () => {
  let service: QueryAndComplaintsSharedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QueryAndComplaintsSharedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
