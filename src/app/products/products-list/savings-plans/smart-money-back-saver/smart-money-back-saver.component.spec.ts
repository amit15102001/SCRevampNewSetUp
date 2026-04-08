import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartMoneyBackSaverComponent } from './smart-money-back-saver.component';

describe('SmartMoneyBackSaverComponent', () => {
  let component: SmartMoneyBackSaverComponent;
  let fixture: ComponentFixture<SmartMoneyBackSaverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartMoneyBackSaverComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartMoneyBackSaverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
