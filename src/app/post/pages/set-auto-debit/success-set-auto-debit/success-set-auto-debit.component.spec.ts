import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessSetAutoDebitComponent } from './success-set-auto-debit.component';

describe('SuccessSetAutoDebitComponent', () => {
  let component: SuccessSetAutoDebitComponent;
  let fixture: ComponentFixture<SuccessSetAutoDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessSetAutoDebitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessSetAutoDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
