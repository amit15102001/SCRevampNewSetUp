import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignFundValueComponent } from './campaign-fund-value.component';

describe('CampaignFundValueComponent', () => {
  let component: CampaignFundValueComponent;
  let fixture: ComponentFixture<CampaignFundValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignFundValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignFundValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
