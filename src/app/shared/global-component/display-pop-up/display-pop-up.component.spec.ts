import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayPopUpComponent } from './display-pop-up.component';

describe('DisplayPopUpComponent', () => {
  let component: DisplayPopUpComponent;
  let fixture: ComponentFixture<DisplayPopUpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DisplayPopUpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayPopUpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
