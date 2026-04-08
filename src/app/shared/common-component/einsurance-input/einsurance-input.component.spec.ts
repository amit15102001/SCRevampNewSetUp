import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EInsuranceInputComponent } from './einsurance-input.component';

describe('EInsuranceInputComponent', () => {
  let component: EInsuranceInputComponent;
  let fixture: ComponentFixture<EInsuranceInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EInsuranceInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EInsuranceInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
