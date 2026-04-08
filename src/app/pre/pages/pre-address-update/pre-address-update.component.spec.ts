import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreAddressUpdateComponent } from './pre-address-update.component';

describe('PreAddressUpdateComponent', () => {
  let component: PreAddressUpdateComponent;
  let fixture: ComponentFixture<PreAddressUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreAddressUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreAddressUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
