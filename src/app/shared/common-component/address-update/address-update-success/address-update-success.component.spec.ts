import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddressUpdateSuccessComponent } from './address-update-success.component';

describe('AddressUpdateSuccessComponent', () => {
  let component: AddressUpdateSuccessComponent;
  let fixture: ComponentFixture<AddressUpdateSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddressUpdateSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddressUpdateSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
