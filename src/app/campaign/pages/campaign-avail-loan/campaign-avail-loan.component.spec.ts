import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignAvailLoanComponent } from './campaign-avail-loan.component';

describe('CampaignAvailLoanComponent', () => {
  let component: CampaignAvailLoanComponent;
  let fixture: ComponentFixture<CampaignAvailLoanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignAvailLoanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignAvailLoanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
