import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartMoneyPlannerComponent } from './smart-money-planner.component';

describe('SmartMoneyPlannerComponent', () => {
  let component: SmartMoneyPlannerComponent;
  let fixture: ComponentFixture<SmartMoneyPlannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartMoneyPlannerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartMoneyPlannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
