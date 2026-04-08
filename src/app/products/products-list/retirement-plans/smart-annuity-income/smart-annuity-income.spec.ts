import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartAnnuitySupremeComponent } from './smart-annuity-supreme.component';

describe('SmartAnnuitySupremeComponent', () => {
  let component: SmartAnnuitySupremeComponent;
  let fixture: ComponentFixture<SmartAnnuitySupremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartAnnuitySupremeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartAnnuitySupremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
