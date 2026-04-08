import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessUpdatedAddressComponent } from './success-updated-address.component';

describe('SuccessUpdatedAddressComponent', () => {
  let component: SuccessUpdatedAddressComponent;
  let fixture: ComponentFixture<SuccessUpdatedAddressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessUpdatedAddressComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessUpdatedAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
