import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreTransactionStatusComponent } from './pre-transaction-status.component';

describe('PreTransactionStatusComponent', () => {
  let component: PreTransactionStatusComponent;
  let fixture: ComponentFixture<PreTransactionStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreTransactionStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreTransactionStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
