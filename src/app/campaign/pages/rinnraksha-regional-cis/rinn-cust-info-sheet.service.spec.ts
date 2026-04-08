import { TestBed } from '@angular/core/testing';

import { RinnCustInfoSheetService } from './rinn-cust-info-sheet.service';

describe('RinnCustInfoSheetService', () => {
  let service: RinnCustInfoSheetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RinnCustInfoSheetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
