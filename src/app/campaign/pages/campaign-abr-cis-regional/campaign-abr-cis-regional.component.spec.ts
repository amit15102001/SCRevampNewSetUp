import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignAbrCisRegionalComponent } from './campaign-abr-cis-regional.component';

describe('CampaignAbrCisRegionalComponent', () => {
  let component: CampaignAbrCisRegionalComponent;
  let fixture: ComponentFixture<CampaignAbrCisRegionalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignAbrCisRegionalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignAbrCisRegionalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
