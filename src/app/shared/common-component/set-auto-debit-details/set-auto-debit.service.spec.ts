import { TestBed } from '@angular/core/testing';

import { SetAutoDebitService } from './set-auto-debit.service';

describe('SetAutoDebitService', () => {
  let service: SetAutoDebitService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SetAutoDebitService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
