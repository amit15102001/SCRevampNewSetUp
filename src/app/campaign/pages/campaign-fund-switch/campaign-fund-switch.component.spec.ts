import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignFundSwitchComponent } from './campaign-fund-switch.component';

describe('CampaignFundSwitchComponent', () => {
  let component: CampaignFundSwitchComponent;
  let fixture: ComponentFixture<CampaignFundSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignFundSwitchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignFundSwitchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
