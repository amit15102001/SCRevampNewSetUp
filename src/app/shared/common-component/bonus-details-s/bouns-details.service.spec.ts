import { TestBed } from '@angular/core/testing';

import { BounsDetailsService } from './bouns-details.service';

describe('BounsDetailsService', () => {
  let service: BounsDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BounsDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
