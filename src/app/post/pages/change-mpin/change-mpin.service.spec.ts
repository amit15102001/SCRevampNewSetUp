import { TestBed } from '@angular/core/testing';

import { ChangeMpinService } from './change-mpin.service';

describe('ChangeMpinService', () => {
  let service: ChangeMpinService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChangeMpinService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
