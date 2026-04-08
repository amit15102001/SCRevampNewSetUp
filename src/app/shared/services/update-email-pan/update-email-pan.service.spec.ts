import { TestBed } from '@angular/core/testing';

import { UpdateEmailPANService } from './update-email-pan.service';

describe('CustomerDetailService', () => {
  let service: UpdateEmailPANService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateEmailPANService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
