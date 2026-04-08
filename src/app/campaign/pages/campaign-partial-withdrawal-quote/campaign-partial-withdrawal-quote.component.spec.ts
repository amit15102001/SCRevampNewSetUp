import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignPartialWithdrawalQuoteComponent } from './campaign-partial-withdrawal-quote.component';

describe('CampaignPartialWithdrawalQuoteComponent', () => {
  let component: CampaignPartialWithdrawalQuoteComponent;
  let fixture: ComponentFixture<CampaignPartialWithdrawalQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignPartialWithdrawalQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignPartialWithdrawalQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
