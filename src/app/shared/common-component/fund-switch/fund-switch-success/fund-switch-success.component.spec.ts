import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundSwitchSuccessComponent } from './fund-switch-success.component';

describe('FundSwitchSuccessComponent', () => {
  let component: FundSwitchSuccessComponent;
  let fixture: ComponentFixture<FundSwitchSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundSwitchSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundSwitchSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
