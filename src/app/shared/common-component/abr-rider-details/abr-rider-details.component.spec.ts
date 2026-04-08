import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderDetailsComponent } from './abr-rider-details.component';

describe('AbrRiderDetailsComponent', () => {
  let component: AbrRiderDetailsComponent;
  let fixture: ComponentFixture<AbrRiderDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
