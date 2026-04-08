import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignAbrCisComponent } from './campaign-abr-cis.component';

describe('CampaignAbrCisComponent', () => {
  let component: CampaignAbrCisComponent;
  let fixture: ComponentFixture<CampaignAbrCisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignAbrCisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignAbrCisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
