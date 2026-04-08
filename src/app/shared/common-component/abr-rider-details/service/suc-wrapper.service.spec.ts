import { TestBed } from '@angular/core/testing';

import { SucWrapperService } from './suc-wrapper.service';

describe('SucWrapperService', () => {
  let service: SucWrapperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SucWrapperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
