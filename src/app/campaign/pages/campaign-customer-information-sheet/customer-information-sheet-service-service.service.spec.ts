import { TestBed } from '@angular/core/testing';

import { CustomerInformationSheetServiceServiceService } from './customer-information-sheet-service-service.service';

describe('CustomerInformationSheetServiceServiceService', () => {
  let service: CustomerInformationSheetServiceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerInformationSheetServiceServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
