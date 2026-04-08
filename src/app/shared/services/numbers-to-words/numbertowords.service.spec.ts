import { TestBed } from '@angular/core/testing';

import { NumbertowordsService } from './numbertowords.service';

describe('NumbertowordsService', () => {
  let service: NumbertowordsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NumbertowordsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
