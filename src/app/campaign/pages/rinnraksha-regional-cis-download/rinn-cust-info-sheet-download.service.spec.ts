import { TestBed } from '@angular/core/testing';

import { RinnCustInfoSheetDownloadService } from './rinn-cust-info-sheet-download.service';

describe('RinnCustInfoSheetDownloadService', () => {
  let service: RinnCustInfoSheetDownloadService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RinnCustInfoSheetDownloadService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
