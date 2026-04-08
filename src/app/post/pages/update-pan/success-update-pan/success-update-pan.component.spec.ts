import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessUpdatePanComponent } from './success-update-pan.component';

describe('SuccessUpdatePanComponent', () => {
  let component: SuccessUpdatePanComponent;
  let fixture: ComponentFixture<SuccessUpdatePanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessUpdatePanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessUpdatePanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
