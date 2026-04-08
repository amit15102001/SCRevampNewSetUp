import { TestBed } from '@angular/core/testing';

import { PersonalUpdateService } from './personal-update.service';

describe('PersonalUpdateService', () => {
  let service: PersonalUpdateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PersonalUpdateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
