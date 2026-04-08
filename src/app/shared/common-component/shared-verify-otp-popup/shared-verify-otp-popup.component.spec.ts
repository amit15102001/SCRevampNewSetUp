import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedVerifyOtpPopupComponent } from './shared-verify-otp-popup.component';

describe('SharedVerifyOtpPopupComponent', () => {
  let component: SharedVerifyOtpPopupComponent;
  let fixture: ComponentFixture<SharedVerifyOtpPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SharedVerifyOtpPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedVerifyOtpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
