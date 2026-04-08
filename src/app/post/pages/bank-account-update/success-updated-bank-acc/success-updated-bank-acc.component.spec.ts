import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessUpdatedBankAccComponent } from './success-updated-bank-acc.component';

describe('SuccessUpdatedBankAccComponent', () => {
  let component: SuccessUpdatedBankAccComponent;
  let fixture: ComponentFixture<SuccessUpdatedBankAccComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuccessUpdatedBankAccComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuccessUpdatedBankAccComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
