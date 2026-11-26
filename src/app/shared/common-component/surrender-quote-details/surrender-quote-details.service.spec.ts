import { TestBed } from '@angular/core/testing';

import { SurrenderQuoteDetailsService } from './surrender-quote-details.service';

describe('SurrenderQuoteDetailsService', () => {
  let service: SurrenderQuoteDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SurrenderQuoteDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
