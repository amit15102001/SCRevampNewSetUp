import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrRiderAdditionComponent } from './abr-rider-addition.component';

describe('AbrRiderAdditionComponent', () => {
  let component: AbrRiderAdditionComponent;
  let fixture: ComponentFixture<AbrRiderAdditionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrRiderAdditionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrRiderAdditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
