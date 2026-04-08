import { TestBed } from '@angular/core/testing';

import { ProductHeaderDataService } from './product-header-data.service';

describe('HeaderDataService', () => {
  let service: ProductHeaderDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductHeaderDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
