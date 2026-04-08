import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanQuoteComponent } from './loan-quote.component';

describe('LoanQuoteComponent', () => {
  let component: LoanQuoteComponent;
  let fixture: ComponentFixture<LoanQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
