import { TestBed } from '@angular/core/testing';

import { OnlineRevivalDeclarationService } from './online-revival-declaration.service';

describe('OnlineRevivalDeclarationService', () => {
  let service: OnlineRevivalDeclarationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OnlineRevivalDeclarationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
