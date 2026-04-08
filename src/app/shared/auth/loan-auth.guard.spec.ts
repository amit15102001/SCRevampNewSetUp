import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { loanAuthGuard } from './loan-auth.guard';

describe('loanAuthGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => loanAuthGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
