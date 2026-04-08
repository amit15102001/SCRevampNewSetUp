import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPlatinaAdavantageComponent } from './smart-platina-adavantage.component';

describe('SmartPlatinaAdavantageComponent', () => {
  let component: SmartPlatinaAdavantageComponent;
  let fixture: ComponentFixture<SmartPlatinaAdavantageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartPlatinaAdavantageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPlatinaAdavantageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
