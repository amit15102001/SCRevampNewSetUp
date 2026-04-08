import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoubleActionPopupComponent } from './double-action-popup.component';

describe('DoubleActionPopupComponent', () => {
  let component: DoubleActionPopupComponent;
  let fixture: ComponentFixture<DoubleActionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DoubleActionPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoubleActionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
