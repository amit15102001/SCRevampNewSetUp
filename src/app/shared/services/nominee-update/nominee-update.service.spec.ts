/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { NomineeUpdateService } from './nominee-update.service';

describe('Service: NomineeUpdate', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NomineeUpdateService]
    });
  });

  it('should ...', inject([NomineeUpdateService], (service: NomineeUpdateService) => {
    expect(service).toBeTruthy();
  }));
});
