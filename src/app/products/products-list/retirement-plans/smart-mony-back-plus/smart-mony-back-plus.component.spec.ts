import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartMonyBackPlusComponent } from './smart-mony-back-plus.component';

describe('SmartMonyBackPlusComponent', () => {
  let component: SmartMonyBackPlusComponent;
  let fixture: ComponentFixture<SmartMonyBackPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartMonyBackPlusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartMonyBackPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
