import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoanAdditionComponent } from './loan-addition.component';

describe('LoanAdditionComponent', () => {
  let component: LoanAdditionComponent;
  let fixture: ComponentFixture<LoanAdditionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoanAdditionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoanAdditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
