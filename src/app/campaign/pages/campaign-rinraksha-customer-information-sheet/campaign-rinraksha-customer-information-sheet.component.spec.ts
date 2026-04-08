import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignRinrakshaCustomerInformationSheetComponent } from './campaign-rinraksha-customer-information-sheet.component';

describe('CampaignRinrakshaCustomerInformationSheetComponent', () => {
  let component: CampaignRinrakshaCustomerInformationSheetComponent;
  let fixture: ComponentFixture<CampaignRinrakshaCustomerInformationSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignRinrakshaCustomerInformationSheetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignRinrakshaCustomerInformationSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
