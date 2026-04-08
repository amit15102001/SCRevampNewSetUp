import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetireSmartPlusComponent } from './retire-smart-plus.component';

describe('RetireSmartPlusComponent', () => {
  let component: RetireSmartPlusComponent;
  let fixture: ComponentFixture<RetireSmartPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RetireSmartPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetireSmartPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
