import { TestBed } from '@angular/core/testing';

import { DevToolsDetectionService } from './dev-tools-detection.service';

describe('DevToolsDetectionService', () => {
  let service: DevToolsDetectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DevToolsDetectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
