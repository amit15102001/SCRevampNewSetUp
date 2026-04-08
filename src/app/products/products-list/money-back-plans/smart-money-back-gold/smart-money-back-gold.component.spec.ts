import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartMoneyBackGoldComponent } from './smart-money-back-gold.component';

describe('SmartMoneyBackGoldComponent', () => {
  let component: SmartMoneyBackGoldComponent;
  let fixture: ComponentFixture<SmartMoneyBackGoldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartMoneyBackGoldComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartMoneyBackGoldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
