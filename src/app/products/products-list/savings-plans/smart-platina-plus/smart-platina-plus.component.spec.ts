import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPlatinaPlusComponent } from './smart-platina-plus.component';

describe('SmartPlatinaPlusComponent', () => {
  let component: SmartPlatinaPlusComponent;
  let fixture: ComponentFixture<SmartPlatinaPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartPlatinaPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPlatinaPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
