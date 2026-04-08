import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreUpdatedDebitDateComponent } from './pre-updated-debit-date.component';

describe('PreUpdatedDebitDateComponent', () => {
  let component: PreUpdatedDebitDateComponent;
  let fixture: ComponentFixture<PreUpdatedDebitDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreUpdatedDebitDateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreUpdatedDebitDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
