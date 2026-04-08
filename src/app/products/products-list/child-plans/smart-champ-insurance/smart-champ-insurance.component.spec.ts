import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartChampInsuranceComponent } from './smart-champ-insurance.component';

describe('SmartChampInsuranceComponent', () => {
  let component: SmartChampInsuranceComponent;
  let fixture: ComponentFixture<SmartChampInsuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartChampInsuranceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartChampInsuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
