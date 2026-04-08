import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderStatusDetailsComponent } from './abr-rider-status-details.component';

describe('AbrRiderStatusDetailsComponent', () => {
  let component: AbrRiderStatusDetailsComponent;
  let fixture: ComponentFixture<AbrRiderStatusDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderStatusDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderStatusDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
