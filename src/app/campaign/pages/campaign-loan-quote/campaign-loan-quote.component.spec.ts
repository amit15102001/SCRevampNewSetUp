import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignLoanQuoteComponent } from './campaign-loan-quote.component';

describe('CampaignLoanQuoteComponent', () => {
  let component: CampaignLoanQuoteComponent;
  let fixture: ComponentFixture<CampaignLoanQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignLoanQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignLoanQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
