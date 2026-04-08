import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignPayRenewalComponent } from './campaign-pay-renewal.component';

describe('CampaignPayRenewalComponent', () => {
  let component: CampaignPayRenewalComponent;
  let fixture: ComponentFixture<CampaignPayRenewalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignPayRenewalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignPayRenewalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
