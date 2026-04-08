import { TestBed } from '@angular/core/testing';

import { CoeGlobalService } from './coe-global.service';

describe('CoeService', () => {
    let service: CoeGlobalService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(CoeGlobalService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
