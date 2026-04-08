import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeactivateAutoDebitComponent } from './deactivate-auto-debit.component';

describe('DeactivateAutoDebitComponent', () => {
  let component: DeactivateAutoDebitComponent;
  let fixture: ComponentFixture<DeactivateAutoDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeactivateAutoDebitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeactivateAutoDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
