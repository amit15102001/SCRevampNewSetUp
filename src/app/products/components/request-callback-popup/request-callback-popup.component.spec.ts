import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestCallbackPopupComponent } from './request-callback-popup.component';

describe('RequestCallbackPopupComponent', () => {
  let component: RequestCallbackPopupComponent;
  let fixture: ComponentFixture<RequestCallbackPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RequestCallbackPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RequestCallbackPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
