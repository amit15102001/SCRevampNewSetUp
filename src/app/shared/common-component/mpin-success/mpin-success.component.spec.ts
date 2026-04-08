import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MpinSuccessComponent } from './mpin-success.component';

describe('MpinSuccessComponent', () => {
  let component: MpinSuccessComponent;
  let fixture: ComponentFixture<MpinSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MpinSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MpinSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
