import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartInsureWealthPlusComponent } from './smart-insure-wealth-plus.component';

describe('SmartInsureWealthPlusComponent', () => {
  let component: SmartInsureWealthPlusComponent;
  let fixture: ComponentFixture<SmartInsureWealthPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartInsureWealthPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartInsureWealthPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
