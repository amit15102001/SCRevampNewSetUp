import { TestBed } from '@angular/core/testing';

import { EMandateDeactivateService } from './e-mandate-deactivate.service';

describe('EMandateDeactivateService', () => {
  let service: EMandateDeactivateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EMandateDeactivateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
