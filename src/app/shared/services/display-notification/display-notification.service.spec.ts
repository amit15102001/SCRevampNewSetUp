import { TestBed } from '@angular/core/testing';

import { DisplayNotificationService } from './display-notification.service';

describe('DisplayNotificationService', () => {
  let service: DisplayNotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DisplayNotificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
