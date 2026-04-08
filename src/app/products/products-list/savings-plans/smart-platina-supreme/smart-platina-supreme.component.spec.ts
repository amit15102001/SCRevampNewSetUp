import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPlatinaSupremeComponent } from './smart-platina-supreme.component';

describe('SmartPlatinaSupremeComponent', () => {
  let component: SmartPlatinaSupremeComponent;
  let fixture: ComponentFixture<SmartPlatinaSupremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartPlatinaSupremeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPlatinaSupremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
