import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderDropdownComponent } from './abr-rider-dropdown.component';

describe('AbrRiderDropdownComponent', () => {
  let component: AbrRiderDropdownComponent;
  let fixture: ComponentFixture<AbrRiderDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
