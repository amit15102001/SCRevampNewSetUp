import { TestBed } from '@angular/core/testing';

import { FrequencyChangeService } from './frequency-change.service';

describe('FrequencyChangeService', () => {
  let service: FrequencyChangeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FrequencyChangeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
