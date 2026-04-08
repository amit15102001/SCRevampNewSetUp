import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderStatusComponent } from './abr-rider-status.component';

describe('AbrRiderStatusComponent', () => {
  let component: AbrRiderStatusComponent;
  let fixture: ComponentFixture<AbrRiderStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
