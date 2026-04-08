import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanQuotationComponent } from './loan-quotation.component';

describe('LoanQuotationComponent', () => {
  let component: LoanQuotationComponent;
  let fixture: ComponentFixture<LoanQuotationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanQuotationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanQuotationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
