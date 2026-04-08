import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResidenceAddressComponent } from './residence-address.component';

describe('ResidenceAddressComponent', () => {
  let component: ResidenceAddressComponent;
  let fixture: ComponentFixture<ResidenceAddressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResidenceAddressComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResidenceAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
