import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanRepaymentPostComponent } from './loan-repayment-post.component';

describe('LoanRepaymentPostComponent', () => {
  let component: LoanRepaymentPostComponent;
  let fixture: ComponentFixture<LoanRepaymentPostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanRepaymentPostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanRepaymentPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
