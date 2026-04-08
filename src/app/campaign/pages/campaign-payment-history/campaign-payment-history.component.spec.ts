import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignPaymentHistoryComponent } from './campaign-payment-history.component';

describe('CampaignPaymentHistoryComponent', () => {
  let component: CampaignPaymentHistoryComponent;
  let fixture: ComponentFixture<CampaignPaymentHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignPaymentHistoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignPaymentHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
