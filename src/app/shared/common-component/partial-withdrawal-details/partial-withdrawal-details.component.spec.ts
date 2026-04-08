import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartialWithdrawalDetailsComponent } from './partial-withdrawal-details.component';

describe('PartialWithdrawalDetailsComponent', () => {
  let component: PartialWithdrawalDetailsComponent;
  let fixture: ComponentFixture<PartialWithdrawalDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartialWithdrawalDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartialWithdrawalDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
