import { TestBed } from '@angular/core/testing';

import { ESignService } from './e-sign.service';

describe('ESignService', () => {
  let service: ESignService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ESignService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
