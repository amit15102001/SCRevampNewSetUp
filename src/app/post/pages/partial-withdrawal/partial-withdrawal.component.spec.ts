import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartialWithdrawalComponent } from './partial-withdrawal.component';

describe('PartialWithdrawalComponent', () => {
  let component: PartialWithdrawalComponent;
  let fixture: ComponentFixture<PartialWithdrawalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartialWithdrawalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartialWithdrawalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
