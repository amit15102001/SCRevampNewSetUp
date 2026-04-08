import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPrivilegePlusComponent } from './smart-privilege-plus.component';

describe('SmartPrivilegePlusComponent', () => {
  let component: SmartPrivilegePlusComponent;
  let fixture: ComponentFixture<SmartPrivilegePlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartPrivilegePlusComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartPrivilegePlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
