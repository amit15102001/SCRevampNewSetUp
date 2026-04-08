import { TestBed } from '@angular/core/testing';

import { CkycCreationRequestService } from './ckyc-creation-request.service';

describe('CkycCreationRequestService', () => {
  let service: CkycCreationRequestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CkycCreationRequestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
