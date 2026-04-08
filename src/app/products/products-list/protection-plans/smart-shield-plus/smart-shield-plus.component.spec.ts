import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartShieldPlusComponent } from './smart-shield-plus.component';

describe('SmartShieldPlusComponent', () => {
  let component: SmartShieldPlusComponent;
  let fixture: ComponentFixture<SmartShieldPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartShieldPlusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartShieldPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
