import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderComponent } from './abr-rider.component';

describe('AbrRiderComponent', () => {
  let component: AbrRiderComponent;
  let fixture: ComponentFixture<AbrRiderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
