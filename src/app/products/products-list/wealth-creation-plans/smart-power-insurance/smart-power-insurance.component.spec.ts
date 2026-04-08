import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPowerInsuranceComponent } from './smart-power-insurance.component';

describe('SmartPowerInsuranceComponent', () => {
  let component: SmartPowerInsuranceComponent;
  let fixture: ComponentFixture<SmartPowerInsuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartPowerInsuranceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPowerInsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
