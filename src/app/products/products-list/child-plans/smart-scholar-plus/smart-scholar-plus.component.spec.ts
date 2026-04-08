import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartScholarPlusComponent } from './smart-scholar-plus.component';

describe('SmartScholarPlusComponent', () => {
  let component: SmartScholarPlusComponent;
  let fixture: ComponentFixture<SmartScholarPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartScholarPlusComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartScholarPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
