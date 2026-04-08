import { TestBed } from '@angular/core/testing';

import { KeyWordSearchService } from './key-word-search.service';

describe('KeyWordSearchService', () => {
  let service: KeyWordSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KeyWordSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
