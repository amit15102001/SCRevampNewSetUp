import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreFundSwitchComponent } from './pre-fund-switch.component';

describe('PreFundSwitchComponent', () => {
  let component: PreFundSwitchComponent;
  let fixture: ComponentFixture<PreFundSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreFundSwitchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreFundSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
