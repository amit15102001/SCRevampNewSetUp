import { TestBed } from '@angular/core/testing';

import { DownloadBiPdfService } from './download-bi-pdf.service';

describe('DownloadBiPdfService', () => {
  let service: DownloadBiPdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DownloadBiPdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
