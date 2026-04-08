import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineLoanRepaymentComponent } from './online-loan-repayment.component';

describe('OnlineLoanRepaymentComponent', () => {
  let component: OnlineLoanRepaymentComponent;
  let fixture: ComponentFixture<OnlineLoanRepaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnlineLoanRepaymentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineLoanRepaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
