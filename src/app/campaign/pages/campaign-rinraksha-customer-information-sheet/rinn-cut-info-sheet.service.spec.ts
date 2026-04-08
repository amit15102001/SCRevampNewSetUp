import { TestBed } from '@angular/core/testing';

import { RinnCutInfoSheetService } from './rinn-cut-info-sheet.service';

describe('RinnCutInfoSheetService', () => {
  let service: RinnCutInfoSheetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RinnCutInfoSheetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
