import { TestBed } from '@angular/core/testing';

import { UpdateDebitDateService } from './update-debit-date.service';

describe('UpdateDebitDateService', () => {
  let service: UpdateDebitDateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateDebitDateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
