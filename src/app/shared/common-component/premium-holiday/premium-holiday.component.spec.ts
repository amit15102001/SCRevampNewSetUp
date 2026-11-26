import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumHolidayComponent } from './premium-holiday.component';

describe('PremiumHolidayComponent', () => {
  let component: PremiumHolidayComponent;
  let fixture: ComponentFixture<PremiumHolidayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PremiumHolidayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumHolidayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
