import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnnuityInputComponent } from './annuity-input.component';

describe('AnnuityInputComponent', () => {
  let component: AnnuityInputComponent;
  let fixture: ComponentFixture<AnnuityInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AnnuityInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnnuityInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
