import { TestBed } from '@angular/core/testing';

import { StringConstantService } from './string-constant1.service';

describe('StringConstantService', () => {
  let service: StringConstantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StringConstantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
