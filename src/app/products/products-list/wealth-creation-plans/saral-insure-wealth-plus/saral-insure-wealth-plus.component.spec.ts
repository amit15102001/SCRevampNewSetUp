import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralInsureWealthPlusComponent } from './saral-insure-wealth-plus.component';

describe('SaralInsureWealthPlusComponent', () => {
  let component: SaralInsureWealthPlusComponent;
  let fixture: ComponentFixture<SaralInsureWealthPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralInsureWealthPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralInsureWealthPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
