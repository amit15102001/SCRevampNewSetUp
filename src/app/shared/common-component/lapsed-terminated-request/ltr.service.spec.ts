import { TestBed } from '@angular/core/testing';

import { LtrService } from './ltr.service';

describe('LtrService', () => {
  let service: LtrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LtrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
