import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignFundRedirectionComponent } from './campaign-fund-redirection.component';

describe('CampaignFundRedirectionComponent', () => {
  let component: CampaignFundRedirectionComponent;
  let fixture: ComponentFixture<CampaignFundRedirectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignFundRedirectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignFundRedirectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
