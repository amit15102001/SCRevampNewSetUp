import { TestBed } from '@angular/core/testing';

import { BiomatricService } from './biomatric.service';

describe('BiomatricService', () => {
  let service: BiomatricService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BiomatricService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
