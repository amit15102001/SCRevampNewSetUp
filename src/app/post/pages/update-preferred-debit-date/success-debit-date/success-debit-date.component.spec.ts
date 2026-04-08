import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessDebitDateComponent } from './success-debit-date.component';

describe('SuccessDebitDateComponent', () => {
  let component: SuccessDebitDateComponent;
  let fixture: ComponentFixture<SuccessDebitDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessDebitDateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessDebitDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
