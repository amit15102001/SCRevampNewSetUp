import { TestBed } from '@angular/core/testing';

import { DocumentsListServiceService } from './documents-list-service.service';

describe('DocumentsListServiceService', () => {
  let service: DocumentsListServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentsListServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
