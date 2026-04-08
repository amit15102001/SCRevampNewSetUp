import { TestBed } from '@angular/core/testing';

import { LoadScriptServiceService } from './load-script-service.service';

describe('LoadScriptServiceService', () => {
  let service: LoadScriptServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoadScriptServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
