import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignCustomerInformationSheetComponent } from './campaign-customer-information-sheet.component';

describe('CampaignCustomerInformationSheetComponent', () => {
  let component: CampaignCustomerInformationSheetComponent;
  let fixture: ComponentFixture<CampaignCustomerInformationSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignCustomerInformationSheetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignCustomerInformationSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
