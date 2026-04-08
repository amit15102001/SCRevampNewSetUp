import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartAnnuityPlusComponent } from './smart-annuity-plus.component';

describe('SmartAnnuityPlusComponent', () => {
  let component: SmartAnnuityPlusComponent;
  let fixture: ComponentFixture<SmartAnnuityPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartAnnuityPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartAnnuityPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
