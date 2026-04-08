import { TestBed } from '@angular/core/testing';

import { NewrinrakshaservService } from './newrinrakshaserv.service';

describe('NewrinrakshaservService', () => {
  let service: NewrinrakshaservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NewrinrakshaservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
