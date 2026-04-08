import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessPaymentFrequencyComponent } from './success-payment-frequency.component';

describe('SuccessPaymentFrequencyComponent', () => {
  let component: SuccessPaymentFrequencyComponent;
  let fixture: ComponentFixture<SuccessPaymentFrequencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessPaymentFrequencyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessPaymentFrequencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
