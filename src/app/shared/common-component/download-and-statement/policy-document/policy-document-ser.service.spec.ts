import { TestBed } from '@angular/core/testing';

import { PolicyDocumentSerService } from './policy-document-ser.service';

describe('PolicyDocumentSerService', () => {
  let service: PolicyDocumentSerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PolicyDocumentSerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
