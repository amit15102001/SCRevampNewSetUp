import { TestBed } from '@angular/core/testing';

import { DematRematService } from './demat-remat.service';

describe('DematRematService', () => {
  let service: DematRematService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DematRematService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
