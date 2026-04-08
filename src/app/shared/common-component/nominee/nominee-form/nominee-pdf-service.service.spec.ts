import { TestBed } from '@angular/core/testing';

import { NomineePdfServiceService } from './nominee-pdf-service.service';

describe('NomineePdfServiceService', () => {
  let service: NomineePdfServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NomineePdfServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
