import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanRepaymentPreComponent } from './loan-repayment-pre.component';

describe('LoanRepaymentPreComponent', () => {
  let component: LoanRepaymentPreComponent;
  let fixture: ComponentFixture<LoanRepaymentPreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanRepaymentPreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanRepaymentPreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
