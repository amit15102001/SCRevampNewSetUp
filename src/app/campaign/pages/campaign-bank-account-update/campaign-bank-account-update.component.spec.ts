import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignBankAccountUpdateComponent } from './campaign-bank-account-update.component';

describe('CampaignBankAccountUpdateComponent', () => {
  let component: CampaignBankAccountUpdateComponent;
  let fixture: ComponentFixture<CampaignBankAccountUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignBankAccountUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignBankAccountUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
