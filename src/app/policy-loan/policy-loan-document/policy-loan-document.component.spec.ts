import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyLoanDocumentComponent } from './policy-loan-document.component';

describe('PolicyLoanDocumentComponent', () => {
  let component: PolicyLoanDocumentComponent;
  let fixture: ComponentFixture<PolicyLoanDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyLoanDocumentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyLoanDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
