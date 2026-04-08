import { TestBed } from '@angular/core/testing';

import { WhatsuppServiceService } from './whatsupp-service.service';

describe('WhatsuppServiceService', () => {
  let service: WhatsuppServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WhatsuppServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
