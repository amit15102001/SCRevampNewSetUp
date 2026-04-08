import { TestBed } from '@angular/core/testing';

import { MpinService } from './mpin.service';

describe('MpinService', () => {
  let service: MpinService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MpinService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
