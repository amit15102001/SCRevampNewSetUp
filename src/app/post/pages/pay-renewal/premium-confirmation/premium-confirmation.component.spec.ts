import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumConfirmationComponent } from './premium-confirmation.component';

describe('PremiumConfirmationComponent', () => {
  let component: PremiumConfirmationComponent;
  let fixture: ComponentFixture<PremiumConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumConfirmationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
