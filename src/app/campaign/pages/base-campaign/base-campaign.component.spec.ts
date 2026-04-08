import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseCampaignComponent } from './base-campaign.component';

describe('BaseCampaignComponent', () => {
  let component: BaseCampaignComponent;
  let fixture: ComponentFixture<BaseCampaignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BaseCampaignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
