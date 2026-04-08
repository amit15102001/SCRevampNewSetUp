import { TestBed } from '@angular/core/testing';

import { UnitstatementService } from './unitstatement.service';

describe('UnitstatementService', () => {
  let service: UnitstatementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnitstatementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
