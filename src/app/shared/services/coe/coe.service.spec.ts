import { TestBed } from '@angular/core/testing';

import { CoeService } from './coe.service';

describe('CoeService', () => {
  let service: CoeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
