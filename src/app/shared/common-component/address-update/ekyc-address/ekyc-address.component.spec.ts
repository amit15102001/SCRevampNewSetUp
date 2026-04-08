import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EkycAddressComponent } from './ekyc-address.component';

describe('EkycAddressComponent', () => {
  let component: EkycAddressComponent;
  let fixture: ComponentFixture<EkycAddressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EkycAddressComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EkycAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
