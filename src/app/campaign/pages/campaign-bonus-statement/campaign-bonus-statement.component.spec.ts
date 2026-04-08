import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignBonusStatementComponent } from './campaign-bonus-statement.component';

describe('CampaignBonusStatementComponent', () => {
  let component: CampaignBonusStatementComponent;
  let fixture: ComponentFixture<CampaignBonusStatementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignBonusStatementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignBonusStatementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
