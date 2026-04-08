import { TestBed } from '@angular/core/testing';

import { DateMethodsService } from './date-methods.service';

describe('DateMethodsService', () => {
  let service: DateMethodsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DateMethodsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
