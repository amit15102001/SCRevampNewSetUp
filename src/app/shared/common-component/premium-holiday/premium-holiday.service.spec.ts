import { TestBed } from '@angular/core/testing';

import { PremiumHolidayService } from './premium-holiday.service';

describe('PremiumHolidayService', () => {
  let service: PremiumHolidayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PremiumHolidayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
