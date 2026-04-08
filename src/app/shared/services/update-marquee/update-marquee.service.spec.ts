import { TestBed } from '@angular/core/testing';

import { UpdateMarqueeService } from './update-marquee.service';

describe('UpdateMarqueeService', () => {
  let service: UpdateMarqueeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateMarqueeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
