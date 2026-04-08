import { TestBed } from '@angular/core/testing';

import { EsignService } from './esign.service';

describe('EsignService', () => {
  let service: EsignService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EsignService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
