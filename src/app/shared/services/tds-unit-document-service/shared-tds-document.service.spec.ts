import { TestBed } from '@angular/core/testing';

import { SharedTdsDocumentService } from './shared-tds-document.service';

describe('SharedTdsDocumentService', () => {
  let service: SharedTdsDocumentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedTdsDocumentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
