import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartIncomeProtectComponent } from './smart-income-protect.component';

describe('SmartIncomeProtectComponent', () => {
  let component: SmartIncomeProtectComponent;
  let fixture: ComponentFixture<SmartIncomeProtectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartIncomeProtectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartIncomeProtectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
