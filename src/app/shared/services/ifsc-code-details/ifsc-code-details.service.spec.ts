import { TestBed } from '@angular/core/testing';

import { IfscCodeDetailsService } from './ifsc-code-details.service';

describe('IfscCodeDetailsService', () => {
  let service: IfscCodeDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IfscCodeDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
