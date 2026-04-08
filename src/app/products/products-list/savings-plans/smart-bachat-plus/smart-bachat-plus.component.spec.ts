import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartBachatPlusComponent } from './smart-bachat-plus.component';

describe('SmartBachatPlusComponent', () => {
  let component: SmartBachatPlusComponent;
  let fixture: ComponentFixture<SmartBachatPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartBachatPlusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartBachatPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
