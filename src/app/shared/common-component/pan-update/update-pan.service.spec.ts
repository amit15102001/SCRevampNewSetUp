import { TestBed } from '@angular/core/testing';

import { UpdatePanService } from './update-pan.service';

describe('UpdatePanService', () => {
  let service: UpdatePanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdatePanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
